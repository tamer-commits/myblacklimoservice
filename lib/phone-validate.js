// Server-side gate for phone numbers before an OTP SMS is sent. Rejects
// incomplete/malformed numbers up front (instead of letting Twilio bounce
// them) and tells the customer exactly what to fix, since the old behaviour
// — assume anything starting with '0' is Australian, otherwise just prefix
// '+' — silently mangled international numbers like a UK local-format
// mobile (07912 492897) into an invalid AU one (+617912492897).
import { parsePhoneNumberFromString, validatePhoneNumberLength } from 'libphonenumber-js';
import { PHONE_COUNTRY_CODES, DEFAULT_PHONE_COUNTRY } from './phone-countries';

export function validatePhoneNumber(raw, country){
 const value = String(raw || '').trim();
 if(!value) return { ok:false, error:'Enter a mobile number.' };

 const cc = PHONE_COUNTRY_CODES.includes(country) ? country : DEFAULT_PHONE_COUNTRY;

 const lengthIssue = validatePhoneNumberLength(value, cc);
 if(lengthIssue === 'TOO_SHORT') return { ok:false, error:`That number is missing digits for ${cc} — check you entered the full mobile number.` };
 if(lengthIssue === 'TOO_LONG') return { ok:false, error:`That number has too many digits for ${cc} — check the number and the selected country.` };
 if(lengthIssue === 'INVALID_COUNTRY') return { ok:false, error:'Select the country this mobile number belongs to.' };
 if(lengthIssue === 'NOT_A_NUMBER') return { ok:false, error:'Enter a valid mobile number.' };

 const parsed = parsePhoneNumberFromString(value, cc);
 if(!parsed || !parsed.isValid()){
  return { ok:false, error:'That doesn’t look like a valid mobile number. Double-check the digits, or pick the correct country from the list next to the field.' };
 }

 return { ok:true, e164: parsed.number };
}
