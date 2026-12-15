export type Language = 'en' | 'gu';

export interface EventItem {
  id: string;
  nameEn: string;
  nameGu: string;
  subtitleEn: string;
  subtitleGu: string;
  timeEn: string;
  timeGu: string;
  venueId: 'deepak' | 'gk-parekh' | 'rk-mangalam';
  iconType:
    | 'music'
    | 'mandap'
    | 'kalash'
    | 'yagnopavit'
    | 'kashi'
    | 'feast'
    | 'haldi'
    | 'garba'
    | 'jaan'
    | 'hastamelap';
  badgeEn?: string;
  badgeGu?: string;
  highlight?: boolean;
}

export interface EventDay {
  id: string;
  dayNumber: string;
  dayNumberGu: string;
  dateEn: string;
  dayEn: string;
  dateGu: string;
  dayGu: string;
  bannerEn: string;
  bannerGu: string;
  isWeddingDay?: boolean;
  events: EventItem[];
}

export interface VenueInfo {
  id: 'deepak' | 'gk-parekh' | 'rk-mangalam';
  nameEn: string;
  nameGu: string;
  roleEn: string;
  roleGu: string;
  addressEn: string;
  addressGu: string;
  occasionsEn: string[];
  occasionsGu: string[];
  mapsUrl: string;
}

export interface PhoneContact {
  displayEn: string;
  displayGu: string;
  tel: string;
  whatsapp: string;
}

export const WEDDING_DATA = {
  // Exact IST timestamp for Hastamelap: 2 Feb 2027, 11:35 AM IST (+05:30)
  hastamelapIsoIST: '2027-02-02T11:35:00+05:30',

  mantras: {
    ganeshGu: '।। શ્રી ગણેશાય નમઃ ।।',
    kuldeviGu: '।। શ્રી ભવાની માતાય નમઃ ।।',
    ganeshEn: '|| Shree Ganeshay Namah ||',
    kuldeviEn: '|| Shree Bhavani Matay Namah ||',
  },

  couple: {
    groom: {
      titleEn: 'Chir. Parth',
      firstEn: 'Parth',
      titleGu: 'ચિ. પાર્થ',
      parentsLabelEn: 'Son of',
      parentsEn: 'A.Sau. Nilamben & Shri Dharmeshbhai Mansukhbhai Pajwani',
      parentsGu: 'અ.સૌ. નિલમબેન તથા શ્રી ધર્મેશભાઈ મનસુખભાઈ પજવાણીના સુપુત્ર',
    },
    bride: {
      titleEn: 'Chir. Heli',
      firstEn: 'Heli',
      titleGu: 'ચિ. હેલી',
      parentsLabelEn: 'Daughter of',
      parentsEn: 'A.Sau. Gitaben & Shri Bipinbhai Trikamlal Bhavsar',
      parentsGu: 'અ.સૌ. ગીતાબેન તથા શ્રી બીપીનભાઈ ત્રિકમલાલ ભાવસારની સુપુત્રી',
    },
  },

  weddingDate: {
    dateEn: '2 February 2027',
    dayEn: 'Tuesday',
    fullEn: 'Tuesday, 2 February 2027',
    fullGu: 'તા. ૨-૨-૨૦૨૭, મંગળવાર',
    samvatEn: 'Vikram Samvat 2083 · Posh Vad Agiyaras · Tuesday, 2 Feb 2027',
    samvatGu: 'સંવત ૨૦૮૩ · પોષ વદ અગિયારસ, મંગળવાર · તા. ૨-૨-૨૦૨૭',
    locationEn: 'Adhevada , Bhavnagar, Gujarat',
    locationGu: 'મુ. અધેવાડા, તા. જી. ભાવનગર, ગુજરાત',
  },

  invitationText: {
    heroEn:
      'With the boundless grace of our Kuldevi Shree Bhavani Mataji, the Pajwani family joyfully invites you to grace and bless the sacred union of Parth & Heli.',
    heroGu:
      'અમારા કુળદેવી શ્રી ભવાની માતાજીની અસીમકૃપાથી, પજવાણી પરિવાર આપ સૌ સ્નેહીજનોને ચિ. પાર્થ અને ચિ. હેલીના શુભ લગ્ન પ્રસંગે પધારવા ભાવભર્યું આમંત્રણ પાઠવે છે.',
    cardOpeningEn:
      'With immense joy and the boundless blessings of our Kuldevi Shree Bhavani Mataji,',
    cardOpeningGu:
      'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી શ્રી ભવાની માતાજીની અસીમકૃપાથી',
    cardClosingGu:
      'સાથે સંવત ૨૦૮૩ ના પોષ વદ અગિયારસને મંગળવાર તા. ૨-૨-૨૦૨૭ના શુભ દિવસે નિર્ધાર્યા છે. તો આ શુભ પ્રસંગે આપ નવદંપત્તિને આશીર્વાદ આપવા પધારી શોભામાં અભિવૃદ્ધિ કરશોજી.',
    cardClosingEn:
      'The auspicious wedding ceremony has been fixed on Tuesday, 2 February 2027 (Vikram Samvat 2083, Posh Vad 11). Your warm presence and blessings upon the newlyweds will illuminate our celebration.',
  },

  venues: {
    deepak: {
      id: 'deepak',
      nameEn: 'Deepak Memorial Hall',
      nameGu: 'દિપક મેમોરીયલ હોલ',
      roleEn: 'Saanjina Geet Venue · 31 Jan',
      roleGu: 'સાંજીના ગીતનું શુભ સ્થળ · ૩૧ જાન્યુ.',
      addressEn: 'Sanskar Mandal Chowk, Bhavnagar, Gujarat',
      addressGu: 'સંસ્કાર મંડળ ચોક, ભાવનગર.',
      occasionsEn: ['Saanjina Geet (3:00 PM – 6:00 PM)'],
      occasionsGu: ['સાંજીના ગીત (બપોરે ૩-૦૦ થી ૬-૦૦ કલાકે)'],
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Deepak+Memorial+Hall+Sanskar+Mandal+Chowk+Bhavnagar+Gujarat',
    },
    'gk-parekh': {
      id: 'gk-parekh',
      nameEn: 'G.K. Parekh Banquet Hall',
      nameGu: 'જી.કે. પારેખ બેન્કવેટ હોલ',
      roleEn: 'Pre-Wedding Rituals, Feast & Yagnopavit · 1 Feb',
      roleGu: 'મંડપ મુહુર્ત, ભોજન, રાસ ગરબા અને યજ્ઞોપવિત · ૧ ફેબ્રુ.',
      addressEn: 'Beside Skyway Hotel, Ring Road, Bhavnagar, Gujarat',
      addressGu: 'સ્કાયવે હોટલની બાજુમાં, રીંગ રોડ, ભાવનગર.',
      occasionsEn: [
        'Mandap Muhurat · 7:31 AM',
        'Grah Shanti · 9:05 AM',
        'Yagnopavit Sanskar (Jill) · 10:35 AM',
        'Bhojan Samarambh · 12:30 PM',
        'Haldi · 6:00 PM',
        'Raas Garba · 7:00 PM – 10:00 PM',
      ],
      occasionsGu: [
        'મંડપ મુહુર્ત · સવારે ૭-૩૧',
        'ગ્રહશાંતિ · સવારે ૯-૦૫',
        'યજ્ઞોપવિત સંસ્કાર (ચિ. જીલ) · સવારે ૧૦-૩૫',
        'ભોજન સમારંભ · બપોરે ૧૨-૩૦',
        'હલ્દી · સાંજે ૬-૦૦',
        'રાસ ગરબા · રાત્રે ૭ થી ૧૦',
      ],
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=G.K.+Parekh+Banquet+Hall+Skyway+Hotel+Ring+Road+Bhavnagar+Gujarat',
    },
    'rk-mangalam': {
      id: 'rk-mangalam',
      nameEn: 'R.K. Mangalam Hall',
      nameGu: 'આર.કે. મંગલમ હોલ',
      roleEn: 'Shubh Lagna Sthal · 2 Feb',
      roleGu: 'શુભ લગ્ન સ્થળ · ૨ ફેબ્રુ.',
      addressEn: 'Beside Shrinathji Nagar, Bharatnagar, Bhavnagar, Gujarat',
      addressGu: 'શ્રી નાથાજીનગર બાજુમાં, ભરતનગર, ભાવનગર.',
      occasionsEn: ['Jaan Prasthan · 7:31 AM', 'Hastamelap · 11:35 AM'],
      occasionsGu: ['જાન પ્રસ્થાન · સવારે ૭-૩૧', 'હસ્તમેળાપ · સવારે ૧૧-૩૫'],
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=R.K.+Mangalam+Hall+Shrinathji+Society+Bharatnagar+Bhavnagar+Gujarat',
    },
  } as Record<'deepak' | 'gk-parekh' | 'rk-mangalam', VenueInfo>,

  eventDays: [
    {
      id: 'day-1',
      dayNumber: 'Day I',
      dayNumberGu: 'પ્રથમ દિવસ',
      dateEn: '31 January 2027',
      dayEn: 'Sunday',
      dateGu: 'તા. ૩૧-૧-૨૦૨૭',
      dayGu: 'રવિવાર',
      bannerEn: 'Musical Afternoon Prelude',
      bannerGu: 'સંગીતમય શુભ આરંભ',
      events: [
        {
          id: 'sangeet-geet',
          nameEn: 'Saanjina Geet (Sangeet Geet)',
          nameGu: 'સાંજીના ગીત',
          subtitleEn: 'Traditional Folk & Wedding Melodies',
          subtitleGu: 'પરંપરાગત લગ્નગીતો અને લોકસંગીત',
          timeEn: '3:00 PM to 6:00 PM',
          timeGu: 'બપોરે ૩-૦૦ થી ૬-૦૦ કલાકે',
          venueId: 'deepak',
          iconType: 'music',
        },
      ],
    },
    {
      id: 'day-2',
      dayNumber: 'Day II',
      dayNumberGu: 'દ્વિતીય દિવસ',
      dateEn: '1 February 2027',
      dayEn: 'Monday',
      dateGu: 'તા. ૧-૨-૨૦૨૭',
      dayGu: 'સોમવાર',
      bannerEn: 'Sacred Rituals, Yagnopavit, Feast, Haldi & Garba',
      bannerGu: 'માંગલિક વિધિઓ, યજ્ઞોપવિત, ભોજન સમારંભ અને રાસ ગરબા',
      events: [
        {
          id: 'mandap-muhurat',
          nameEn: 'Mandap Muhurat',
          nameGu: 'મંડપ મુહુર્ત',
          subtitleEn: 'Sanctifying the Wedding Canopy',
          subtitleGu: 'શુભ મંડપ સ્થાપન વિધિ',
          timeEn: '7:31 AM',
          timeGu: 'સવારે ૭-૩૧ કલાકે',
          venueId: 'gk-parekh',
          iconType: 'mandap',
        },
        {
          id: 'grah-shanti',
          nameEn: 'Grah Shanti',
          nameGu: 'ગ્રહશાંતિ',
          subtitleEn: 'Invoking Celestial Peace & Harmony',
          subtitleGu: 'નવગ્રહ શાંતિ અને પૂજન વિધિ',
          timeEn: '9:05 AM',
          timeGu: 'સવારે ૯-૦૫ કલાકે',
          venueId: 'gk-parekh',
          iconType: 'kalash',
        },
        {
          id: 'yagnopavit-vidhi',
          nameEn: 'Yagnopavit Sanskar Vidhi',
          nameGu: 'યજ્ઞો પવિત સંસ્કાર વિધી',
          subtitleEn: 'Sacred Thread Ceremony of Chir. Jeel',
          subtitleGu: 'ચિ. જીલનો પાવન ઉપનયન સંસ્કાર',
          timeEn: '10:35 AM',
          timeGu: 'સવારે ૧૦-૩૫ કલાકે',
          venueId: 'gk-parekh',
          iconType: 'yagnopavit',
          badgeEn: 'Chir. Jeel',
          badgeGu: 'ચિ. જીલ',
        },
        {
          id: 'kashi-prayan',
          nameEn: 'Kashi Prayan',
          nameGu: 'કાશી પ્રયાણ',
          subtitleEn: 'Traditional Ceremonial Procession of Chir. Jeel',
          subtitleGu: 'ચિ. જીલનું માંગલિક કાશી પ્રયાણ',
          timeEn: '11:11 AM',
          timeGu: 'સવારે ૧૧-૧૧ કલાકે',
          venueId: 'gk-parekh',
          iconType: 'kashi',
          badgeEn: 'Chir. Jeel',
          badgeGu: 'ચિ. જીલ',
        },
        {
          id: 'bhojan-samarambh',
          nameEn: 'Bhojan Samarambh',
          nameGu: 'ભોજન સમારંભ',
          subtitleEn: 'Grand Festive Luncheon',
          subtitleGu: 'સૌ સ્નેહીજનો માટે સ્વરુચિ ભોજન',
          timeEn: '12:30 PM',
          timeGu: 'બપોરે ૧૨-૩૦ કલાકે',
          venueId: 'gk-parekh',
          iconType: 'feast',
        },
        {
          id: 'haldi',
          nameEn: 'Haldi Ceremony',
          nameGu: 'હલ્દી',
          subtitleEn: 'Golden Turmeric Blessings',
          subtitleGu: 'મંગલમય પીઠી અને હલ્દી ઉત્સવ',
          timeEn: '6:00 PM',
          timeGu: 'સાંજે ૬-૦૦ કલાકે',
          venueId: 'gk-parekh',
          iconType: 'haldi',
        },
        {
          id: 'raas-garba',
          nameEn: 'Raas Garba',
          nameGu: 'રાસ ગરબા',
          subtitleEn: 'Traditional Gujarati Folk Dance Evening',
          subtitleGu: 'પરંપરાગત રાસ અને ગરબાની રમઝટ',
          timeEn: '7:00 PM to 10:00 PM',
          timeGu: 'રાત્રે ૭ થી ૧૦ કલાકે',
          venueId: 'gk-parekh',
          iconType: 'garba',
        },
      ],
    },
    {
      id: 'day-3',
      dayNumber: 'Day III · Shubh Vivah',
      dayNumberGu: 'તૃતીય દિવસ · શુભ વિવાહ',
      dateEn: '2 February 2027',
      dayEn: 'Tuesday',
      dateGu: 'તા. ૨-૨-૨૦૨૭',
      dayGu: 'મંગળવાર',
      bannerEn: 'The Auspicious Wedding Day',
      bannerGu: 'શુભ લગ્નોત્સવ',
      isWeddingDay: true,
      events: [
        {
          id: 'jaan-prasthan',
          nameEn: 'Jaan Prasthan',
          nameGu: 'જાન પ્રસ્થાન',
          subtitleEn: 'Departure of the Groom’s Wedding Procession',
          subtitleGu: 'વરરાજાની ભવ્ય જાનનું પ્રસ્થાન',
          timeEn: '7:31 AM',
          timeGu: 'સવારે ૭-૩૧ કલાકે',
          venueId: 'rk-mangalam',
          iconType: 'jaan',
        },
        {
          id: 'hastamelap',
          nameEn: 'Hastamelap',
          nameGu: 'હસ્તમેળાપ',
          subtitleEn: 'The Sacred Joining of Hands',
          subtitleGu: 'પાવન હસ્તમેળાપ અને સપ્તપદી વિધિ',
          timeEn: '11:35 AM',
          timeGu: 'સવારે ૧૧-૩૫ કલાકે',
          venueId: 'rk-mangalam',
          iconType: 'hastamelap',
          highlight: true,
        },
      ],
    },
  ] as EventDay[],

  yagnopavit: {
    titleEn: 'Yagnopavit Sanskar',
    titleGu: 'યજ્ઞોપવિત સંસ્કાર',
    childNameEn: 'Chir. Jeel',
    childNameGu: 'ચિ. જીલ',
    parentsEn: 'Son of A.Sau. Riddhiben & Shri Jitendrabhai Mansukhbhai Pajwani',
    parentsGu: 'અ.સૌ. રિધ્ધિબેન તથા શ્રી જીતેન્દ્રભાઈ મનસુખભાઈ પજવાણીના સુપુત્ર',
    dateEn: 'Monday, 1 February 2027',
    dateGu: 'તા. ૧-૨-૨૦૨૭, સોમવાર',
    samvatGu:
      'ધારણ કરવાનું શુભ મુહુર્ત સંવત ૨૦૮૩ ના પોષ વદ દશમને સોમવાર તા. ૧-૨-૨૦૨૭ના શુભ દિવસે રાખેલ છે.',
    samvatEn:
      'The auspicious muhurat for the sacred thread ceremony is set on Monday, 1 February 2027 (Vikram Samvat 2083, Posh Vad Dasham).',
    blessingRequestGu: 'તો બટુકને આશિર્વાદ આપવા અવશ્ય પધારશો.',
    blessingRequestEn: 'Please grace the occasion with your presence and bless the young Batuk.',
    ceremonies: [
      {
        nameEn: 'Yagnopavit Sanskar Vidhi',
        nameGu: 'યજ્ઞો પવિત સંસ્કાર વિધી',
        timeEn: '10:35 AM',
        timeGu: 'સવારે ૧૦-૩૫ કલાકે',
      },
      {
        nameEn: 'Kashi Prayan',
        nameGu: 'કાશી પ્રયાણ',
        timeEn: '11:11 AM',
        timeGu: 'સવારે ૧૧-૧૧ કલાકે',
      },
    ],
    venueId: 'gk-parekh' as const,
  },

  family: {
    snehadhinLeftGu: [
      'સ્વ. પરશોત્તમદાસ રામજીભાઈ પજવાણી',
      'સ્વ. મનસુખભાઈ પરશોત્તમદાસ પજવાણી',
      'શ્રી ભુપતભાઈ પરશોત્તમદાસ પજવાણી',
      'શ્રી અરવીંદભાઈ પરશોત્તમદાસ પજવાણી',
      'સ્વ. રાજુભાઈ પરશોત્તમદાસ પજવાણી',
      'સ્વ. વીપુલભાઈ ભુપતભાઈ પજવાણી',
    ],
    snehadhinRightGu: [
      'સ્વ. રમાબેન પરશોત્તમદાસ પજવાણી',
      'સ્વ. મંગળાબેન મનસુખભાઈ પજવાણી',
      'અ.સૌ. ભારતીબેન ભુપતભાઈ પજવાણી',
      'અ.સૌ. રેખાબેન અરવીંદભાઈ પજવાણી',
    ],
    snehadhinLeftEn: [
      'Late Parshottamdas Ramjibhai Pajwani',
      'Late Mansukhbhai Parshottamdas Pajwani',
      'Shri Bhupatbhai Parshottamdas Pajwani',
      'Shri Arvindbhai Parshottamdas Pajwani',
      'Late Rajubhai Parshottamdas Pajwani',
      'Late Vipulbhai Bhupatbhai Pajwani',
    ],
    snehadhinRightEn: [
      'Late Ramaben Parshottamdas Pajwani',
      'Late Manglaben Mansukhbhai Pajwani',
      'A.Sau. Bhartiben Bhupatbhai Pajwani',
      'A.Sau. Rekhaben Arvindbhai Pajwani',
    ],
    snehathiSatkarsheLeftGu: [
      'શ્રી જીગ્નેશભાઈ ભુપતભાઈ પજવાણી',
      'શ્રી સુમીત અરવીંદભાઈ પજવાણી',
      'કુ. જીલ જીતેન્દ્રભાઈ પજવાણી',
    ],
    snehathiSatkarsheRightGu: [
      'અ.સૌ. રીન્કુબેન જીગ્નેશભાઈ પજવાણી',
      'અ.સૌ. નંદનીબેન સુમીતભાઈ પજવાણી',
      'કુ. ખુશાલી - કુ. નવ્યા',
    ],
    snehathiSatkarsheLeftEn: [
      'Shri Jigneshbhai Bhupatbhai Pajwani',
      'Shri Sumit Arvindbhai Pajwani',
      'Ku. Jill Jitendrabhai Pajwani',
    ],
    snehathiSatkarsheRightEn: [
      'A.Sau. Rinkuben Jigneshbhai Pajwani',
      'A.Sau. Nandaniben Sumitbhai Pajwani',
      'Ku. Khushali - Ku. Navya',
    ],
    tahukoVerseGu:
      'કંકુ છાંટી પાઠવી કંકોત્રી, આપ સ્નેહથી સ્વીકારજો, પ્રસંગ આપનો સમજી અમ આંગણું દીપાવજો...',
    tahukoChildrenGu:
      'શ્યામ, દેવ, શિવાંગી, ગ્રંથ, હેમ, કેશ્વી, નંદીકા, હેનીલ, આનંદી, ક્રિશા, જિવાંશ, જેશ્વી',
    noGiftNoteGu: 'ગીફ્ટ તેમજ ચાંદલા પ્રથા બંધ છે.',
    noGiftNoteEn: 'Kindly no gifts or cash envelopes (Chandla) — your presence and blessings are our greatest treasure.',
    firm: 'Wromip Industries LLP, Ahmedabad.',
    nimantrakGu: [
      'ધર્મેશભાઈ મનસુખભાઈ પજવાણી',
      'જીતેન્દ્રભાઈ મનસુખભાઈ પજવાણી',
    ],
    nimantrakEn: [
      'Dharmeshbhai Mansukhbhai Pajwani',
      'Jitendrabhai Mansukhbhai Pajwani',
    ],
    residenceAddressGu: 'પંચાયત ઓફિસ પાછળ, મુ. અધેવાડા, તા. જી. ભાવનગર.',
    residenceAddressEn: 'Behind Panchayat Office, Adhevada (Aghavada), Ta. Dist. Bhavnagar, Gujarat',
    phones: [
      {
        displayEn: '+91 99259 54503',
        displayGu: '૯૯૨૫૯૫૪૫૦૩',
        tel: 'tel:+919925954503',
        whatsapp: '919925954503',
      },
      {
        displayEn: '+91 93282 97575',
        displayGu: '૯૩૨૮૨૯૭૫૭૫',
        tel: 'tel:+919328297575',
        whatsapp: '919328297575',
      },
      {
        displayEn: '+91 93772 97575',
        displayGu: '૯૩૭૭૨૯૭૫૭૫',
        tel: 'tel:+919377297575',
        whatsapp: '919377297575',
      },
    ] satisfies PhoneContact[],
  },
} as const;
