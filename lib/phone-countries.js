// Country list offered by the mobile-number country selector on /quote.
// Default is 'AU' (most bookings are domestic), with the UK/US/NZ and the
// international markets our airport-transfer customers most often fly in
// from. Codes are ISO 3166-1 alpha-2, matched against libphonenumber-js.
export const PHONE_COUNTRIES = [
 { code:'AU', name:'Australia', dial:'+61' },
 { code:'GB', name:'United Kingdom', dial:'+44' },
 { code:'US', name:'United States', dial:'+1' },
 { code:'NZ', name:'New Zealand', dial:'+64' },
 { code:'AE', name:'United Arab Emirates', dial:'+971' },
 { code:'SG', name:'Singapore', dial:'+65' },
 { code:'HK', name:'Hong Kong', dial:'+852' },
 { code:'CN', name:'China', dial:'+86' },
 { code:'JP', name:'Japan', dial:'+81' },
 { code:'IN', name:'India', dial:'+91' },
 { code:'CA', name:'Canada', dial:'+1' },
 { code:'IE', name:'Ireland', dial:'+353' },
 { code:'DE', name:'Germany', dial:'+49' },
 { code:'FR', name:'France', dial:'+33' },
 { code:'IT', name:'Italy', dial:'+39' },
 { code:'ES', name:'Spain', dial:'+34' },
 { code:'NL', name:'Netherlands', dial:'+31' },
 { code:'CH', name:'Switzerland', dial:'+41' },
 { code:'SE', name:'Sweden', dial:'+46' },
 { code:'NO', name:'Norway', dial:'+47' },
 { code:'DK', name:'Denmark', dial:'+45' },
 { code:'BE', name:'Belgium', dial:'+32' },
 { code:'AT', name:'Austria', dial:'+43' },
 { code:'PT', name:'Portugal', dial:'+351' },
 { code:'GR', name:'Greece', dial:'+30' },
 { code:'ZA', name:'South Africa', dial:'+27' },
 { code:'KR', name:'South Korea', dial:'+82' },
 { code:'MY', name:'Malaysia', dial:'+60' },
 { code:'TH', name:'Thailand', dial:'+66' },
 { code:'ID', name:'Indonesia', dial:'+62' },
];

export const DEFAULT_PHONE_COUNTRY = 'AU';
export const PHONE_COUNTRY_CODES = PHONE_COUNTRIES.map(c => c.code);
