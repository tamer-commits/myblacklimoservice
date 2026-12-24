import { sql } from '@vercel/postgres';
import { sendEmail } from './email';

// A production-only, anonymous fare-check alert. No names, contact details,
// exact addresses, IPs or cookies are collected or sent. The durable daily
// quota protects the shared transactional email account from public API abuse.
const DAILY_ALERTS = 30;
let schemaReady;
async function reserveAlert(){
 if (!schemaReady) {
  schemaReady = (async () => {
   await sql`CREATE TABLE IF NOT EXISTS website_quote_alert_quota (
    day DATE PRIMARY KEY,
    attempt_count INTEGER NOT NULL DEFAULT 0
   )`;
  })().catch(e => { schemaReady = undefined; throw e; });
 }
 await schemaReady;
 const {rows} = await sql`INSERT INTO website_quote_alert_quota(day, attempt_count)
  VALUES ((CURRENT_TIMESTAMP AT TIME ZONE 'Australia/Sydney')::date, 1)
  ON CONFLICT(day) DO UPDATE SET attempt_count = website_quote_alert_quota.attempt_count + 1
  WHERE website_quote_alert_quota.attempt_count < ${DAILY_ALERTS + 1}
  RETURNING attempt_count`;
 return Number(rows[0]?.attempt_count || 0);
}

export async function notifyWebsiteQuote(attempt){
 if (process.env.VERCEL_ENV !== 'production') return;
 const to = (process.env.QUOTE_ALERT_EMAIL || '').trim();
 if (!to || !process.env.RESEND_API_KEY || !process.env.POSTGRES_URL) {
  console.warn('MBLS_QUOTE_ALERT_NOT_CONFIGURED');
  return;
 }
 // Every complete request gets a non-identifying diagnostic log. No booking
 // is created, and the customer's response is independent of delivery.
 console.info('MBLS_WEBSITE_FARE_CHECK', JSON.stringify(attempt));
 try {
  const slot = await reserveAlert();
  if (!slot) return;
  const summary = slot === DAILY_ALERTS + 1
   ? 'The daily website fare-check email limit was reached. Further attempts today are recorded in the server logs but individual emails are paused to protect booking and login emails.'
   : [
    'Someone submitted the live fare calculator. This is an anonymous price check, not a booking or payment.',
    'Quote time: ' + attempt.at,
    'Vehicle: ' + attempt.vehicle,
    'Pickup date/time: ' + [attempt.date, attempt.time].filter(Boolean).join(' '),
    'Outcome: ' + attempt.outcome,
    attempt.fare != null ? 'Indicative fare: AUD $' + attempt.fare : '',
    attempt.km != null ? 'Route distance: ' + attempt.km + ' km' : '',
   ].filter(Boolean).join('\n');
  const result = await sendEmail({to, subject:'MBLS website fare check', text:summary});
  if (!result.ok) console.warn('MBLS_QUOTE_ALERT_DELIVERY_FAILED', result.reason || 'unknown');
 } catch {
  console.warn('MBLS_QUOTE_ALERT_DELIVERY_FAILED');
 }
}
