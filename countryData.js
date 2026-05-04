// countryData.js (FULL LIST)

const countries = {
  AF: { name: "Afghanistan", flag: "🇦🇫" },
  AL: { name: "Albania", flag: "🇦🇱" },
  DZ: { name: "Algeria", flag: "🇩🇿" },
  AD: { name: "Andorra", flag: "🇦🇩" },
  AO: { name: "Angola", flag: "🇦🇴" },
  AR: { name: "Argentina", flag: "🇦🇷" },
  AM: { name: "Armenia", flag: "🇦🇲" },
  AU: { name: "Australia", flag: "🇦🇺" },
  AT: { name: "Austria", flag: "🇦🇹" },
  AZ: { name: "Azerbaijan", flag: "🇦🇿" },

  BH: { name: "Bahrain", flag: "🇧🇭" },
  BD: { name: "Bangladesh", flag: "🇧🇩" },
  BY: { name: "Belarus", flag: "🇧🇾" },
  BE: { name: "Belgium", flag: "🇧🇪" },
  BJ: { name: "Benin", flag: "🇧🇯" },
  BT: { name: "Bhutan", flag: "🇧🇹" },
  BO: { name: "Bolivia", flag: "🇧🇴" },
  BA: { name: "Bosnia and Herzegovina", flag: "🇧🇦" },
  BW: { name: "Botswana", flag: "🇧🇼" },
  BR: { name: "Brazil", flag: "🇧🇷" },
  BN: { name: "Brunei", flag: "🇧🇳" },
  BG: { name: "Bulgaria", flag: "🇧🇬" },
  BF: { name: "Burkina Faso", flag: "🇧🇫" },
  BI: { name: "Burundi", flag: "🇧🇮" },

  KH: { name: "Cambodia", flag: "🇰🇭" },
  CM: { name: "Cameroon", flag: "🇨🇲" },
  CA: { name: "Canada", flag: "🇨🇦" },
  TD: { name: "Chad", flag: "🇹🇩" },
  CL: { name: "Chile", flag: "🇨🇱" },
  CN: { name: "China", flag: "🇨🇳" },
  CO: { name: "Colombia", flag: "🇨🇴" },
  CR: { name: "Costa Rica", flag: "🇨🇷" },
  HR: { name: "Croatia", flag: "🇭🇷" },
  CU: { name: "Cuba", flag: "🇨🇺" },
  CY: { name: "Cyprus", flag: "🇨🇾" },
  CZ: { name: "Czech Republic", flag: "🇨🇿" },

  DK: { name: "Denmark", flag: "🇩🇰" },
  DO: { name: "Dominican Republic", flag: "🇩🇴" },

  EC: { name: "Ecuador", flag: "🇪🇨" },
  EG: { name: "Egypt", flag: "🇪🇬" },
  SV: { name: "El Salvador", flag: "🇸🇻" },
  EE: { name: "Estonia", flag: "🇪🇪" },
  ET: { name: "Ethiopia", flag: "🇪🇹" },

  FI: { name: "Finland", flag: "🇫🇮" },
  FR: { name: "France", flag: "🇫🇷" },

  GE: { name: "Georgia", flag: "🇬🇪" },
  DE: { name: "Germany", flag: "🇩🇪" },
  GH: { name: "Ghana", flag: "🇬🇭" },
  GR: { name: "Greece", flag: "🇬🇷" },

  HK: { name: "Hong Kong", flag: "🇭🇰" },
  HU: { name: "Hungary", flag: "🇭🇺" },

  IS: { name: "Iceland", flag: "🇮🇸" },
  IN: { name: "India", flag: "🇮🇳" },
  ID: { name: "Indonesia", flag: "🇮🇩" },
  IR: { name: "Iran", flag: "🇮🇷" },
  IQ: { name: "Iraq", flag: "🇮🇶" },
  IE: { name: "Ireland", flag: "🇮🇪" },
  IL: { name: "Israel", flag: "🇮🇱" },
  IT: { name: "Italy", flag: "🇮🇹" },

  JP: { name: "Japan", flag: "🇯🇵" },
  JO: { name: "Jordan", flag: "🇯🇴" },

  KZ: { name: "Kazakhstan", flag: "🇰🇿" },
  KE: { name: "Kenya", flag: "🇰🇪" },
  KW: { name: "Kuwait", flag: "🇰🇼" },

  LA: { name: "Laos", flag: "🇱🇦" },
  LV: { name: "Latvia", flag: "🇱🇻" },
  LB: { name: "Lebanon", flag: "🇱🇧" },
  LY: { name: "Libya", flag: "🇱🇾" },
  LT: { name: "Lithuania", flag: "🇱🇹" },

  MY: { name: "Malaysia", flag: "🇲🇾" },
  MV: { name: "Maldives", flag: "🇲🇻" },
  MX: { name: "Mexico", flag: "🇲🇽" },
  MA: { name: "Morocco", flag: "🇲🇦" },

  NP: { name: "Nepal", flag: "🇳🇵" },
  NL: { name: "Netherlands", flag: "🇳🇱" },
  NZ: { name: "New Zealand", flag: "🇳🇿" },
  NG: { name: "Nigeria", flag: "🇳🇬" },
  NO: { name: "Norway", flag: "🇳🇴" },

  OM: { name: "Oman", flag: "🇴🇲" },

  PK: { name: "Pakistan", flag: "🇵🇰" },
  PE: { name: "Peru", flag: "🇵🇪" },
  PH: { name: "Philippines", flag: "🇵🇭" },
  PL: { name: "Poland", flag: "🇵🇱" },
  PT: { name: "Portugal", flag: "🇵🇹" },

  QA: { name: "Qatar", flag: "🇶🇦" },

  RO: { name: "Romania", flag: "🇷🇴" },
  RU: { name: "Russia", flag: "🇷🇺" },

  SA: { name: "Saudi Arabia", flag: "🇸🇦" },
  SG: { name: "Singapore", flag: "🇸🇬" },
  ZA: { name: "South Africa", flag: "🇿🇦" },
  KR: { name: "South Korea", flag: "🇰🇷" },
  ES: { name: "Spain", flag: "🇪🇸" },
  LK: { name: "Sri Lanka", flag: "🇱🇰" },
  SE: { name: "Sweden", flag: "🇸🇪" },
  CH: { name: "Switzerland", flag: "🇨🇭" },

  TH: { name: "Thailand", flag: "🇹🇭" },
  TR: { name: "Turkey", flag: "🇹🇷" },

  UA: { name: "Ukraine", flag: "🇺🇦" },
  AE: { name: "United Arab Emirates", flag: "🇦🇪" },
  GB: { name: "United Kingdom", flag: "🇬🇧" },
  US: { name: "United States", flag: "🇺🇸" },

  UZ: { name: "Uzbekistan", flag: "🇺🇿" },

  VN: { name: "Vietnam", flag: "🇻🇳" },

  YE: { name: "Yemen", flag: "🇾🇪" },
  ZW: { name: "Zimbabwe", flag: "🇿🇼" }
};

module.exports = countries;