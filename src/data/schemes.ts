import type { Scheme } from '../types';

/**
 * Curated, source-linked scheme knowledge base for Uttar Pradesh citizens.
 * Every response produced by the assistant is grounded strictly in this dataset
 * so the system never fabricates eligibility, benefit amounts or application steps.
 * Figures are indicative; official portals are the final authority.
 */
export const SCHEMES: Scheme[] = [
  {
    id: 'pm-kisan',
    name: { en: 'PM-KISAN (PM-Kisan Samman Nidhi)', hi: 'प्रधानमंत्री किसान सम्मान निधि' },
    aliases: ['pm kisan', 'pmkisan', 'pm kisan samman nidhi', 'किसान सम्मान निधि', 'किसान योजना', 'kisan yojana'],
    category: 'agriculture',
    summary: {
      en: 'Income support of ₹6,000 per year in three equal instalments to eligible landholding farmer families, transferred directly to their bank accounts.',
      hi: 'पात्र भूमिधारक किसान परिवारों को ₹6,000 प्रति वर्ष तीन समान किस्तों में सीधे बैंक खाते में आय सहायता।',
    },
    benefit: { en: '₹6,000 / year (₹2,000 × 3 instalments)', hi: '₹6,000 प्रति वर्ष (₹2,000 × 3 किस्तें)' },
    criteria: {
      minLandAcres: 0.01,
      requiresAadhaar: true,
      requiresBankAccount: true,
      description: {
        en: 'Small and marginal landholding farmer families with cultivable land; institutional landholders and income-tax payers are excluded.',
        hi: 'कृषि योग्य भूमि रखने वाले छोटे व सीमांत किसान परिवार; संस्थागत भूमिधारक और आयकरदाता पात्र नहीं हैं।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Land records (Khatauni /patta)', 'Bank passbook with IFSC', 'Mobile number for OTP'],
      hi: ['आधार कार्ड', 'भूमि अभिलेख (खतौनी / पट्टा)', 'बैंक पासबुक व IFSC', 'OTP हेतु मोबाइल नंबर'],
    },
    steps: {
      en: [
        'Register at pmkisan.gov.in → "New Farmer Registration" with Aadhaar and land records.',
        'Complete e-KYC (Aadhaar OTP / biometric) and verify bank details.',
        'Check status with "Beneficiary Status" using Aadhaar or registration number.',
      ],
      hi: [
        'pmkisan.gov.in पर "नया किसान पंजीकरण" में आधार व खतौनी विवरण भरें।',
        'ई-केवाईसी (आधार OTP / जैविक) पूरा करें और बैंक विवरण सत्यापित करें।',
        '"लाभार्थी स्थिति" में आधार या पंजीकरण संख्या से स्थिति देखें।',
      ],
    },
    officialUrl: 'https://pmkisan.gov.in/',
    helpline: '155255 / 1800-180-1551',
    source: 'Ministry of Agriculture & Farmers Welfare',
    tags: ['farmer', 'kisan', 'land', 'income', 'agriculture', 'किसान', 'खेती', 'अनुदान'],
    featured: true,
  },
  {
    id: 'ayushman-bharat',
    name: { en: 'Ayushman Bharat – PM-JAY', hi: 'आयुष्मान भारत – प्रधानमंत्री जन आरोग्य योजना' },
    aliases: ['ayushman', 'pmjay', 'pm jay', 'आयुष्मान भारत', 'आयुष्मान कार्ड', 'आयुष्मान', 'golden card', 'pm jan arogya'],
    category: 'health',
    summary: {
      en: 'Cashless secondary and tertiary hospitalisation cover up to ₹5 lakh per family per year at empanelled public and private hospitals.',
      hi: 'सरकारी व सूचीबद्ध निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5 लाख तक कैशलेस अस्पताल उपचार सुविधा।',
    },
    benefit: { en: 'Up to ₹5 lakh / family / year', hi: '₹5 लाख तक / परिवार / वर्ष' },
    criteria: {
      description: {
        en: 'Eligible families identified via SECC / ration-card based lists (rural and urban poor), including PM-KISAN and e-Shram linked households.',
        hi: 'SECC / राशनकार्ड आधारित सूची के पात्र परिवार (ग्रामीण व शहरी गरीब), जिसमें PM-KISAN व ई-श्रम से जुड़े परिवार शामिल हैं।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Ration card / SECC list proof', 'Ayushman card after verification', 'Mobile number'],
      hi: ['आधार कार्ड', 'राशन कार्ड / SECC सूची प्रमाण', 'सत्यापन के बाद आयुष्मान कार्ड', 'मोबाइल नंबर'],
    },
    steps: {
      en: [
        'Check eligibility at beneficiary.pmjay.gov.in or the "Ayushman App" using Aadhaar / ration card.',
        'Complete verification at a CSC, empanelled hospital or Ayushman Mitra kiosk.',
        'Download the Ayushman card and use it for cashless treatment at empanelled hospitals.',
      ],
      hi: [
        'beneficiary./pmjay.gov.in या "आयुष्मान ऐप" पर आधार / राशन कार्ड से पात्रता जाँचें।',
        'CSC, सूचीबद्ध अस्पताल या आयुष्मान मित्र केंद्र पर सत्यापन कराएँ।',
        'आयुष्मान कार्ड डाउनलोड करें और सूचीबद्ध अस्पताल में कैशलेस उपचार लें।',
      ],
    },
    officialUrl: 'https://beneficiary.nha.gov.in/',
    helpline: '14555',
    source: 'National Health Authority',
    tags: ['health', 'hospital', 'insurance', 'medical', 'स्वास्थ्य', 'अस्पताल', 'इलाज'],
    featured: true,
  },
  {
    id: 'pm-awas',
    name: { en: 'PM Awas Yojana – Gramin', hi: 'प्रधानमंत्री आवास योजना – ग्रामीण' },
    aliases: ['pm awas', 'pm awas yojana', 'आवास योजना', 'प्रधानमंत्री आवास', 'pmayg'],
    category: 'housing',
    summary: {
      en: 'Financial assistance to eligible rural families for constructing a pucca house with basic amenities, selected through the Gram Sabha and SECC list.',
      hi: 'ग्राम सभा व SECC सूची से चयनित पात्र ग्रामीण परिवारों को बुनियादी सुविधाओं सहित पक्का घर बनाने हेतु सहायता।',
    },
    benefit: { en: 'Construction assistance as per current central/state norms', hi: 'केंद्र/राज्य के वर्तमान मानदंडों अनुसार निर्माण सहायता' },
    criteria: {
      description: {
        en: 'Rural households without a pucca house, or living in a kutcha / dilapidated house, identified in the SECC-based priority list.',
        hi: 'जिन ग्रामीण परिवारों के पास पक्का घर नहीं है या कच्चा/जर्जर घर है और वे SECC प्राथमिकता सूची में हैं।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Ration card', 'Land / house site proof', 'Bank account details', 'Job card (if MGNREGA)'],
      hi: ['आधार कार्ड', 'राशन कार्ड', 'भूमि / भवन स्थल प्रमाण', 'बैंक खाता विवरण', 'जॉब कार्ड (यदि MGNREGA)'],
    },
    steps: {
      en: [
        'Get your name included in the village SECC priority list; verify at the Gram Panchayat.',
        'Submit application to the Gram Sabha / Panchayat with Aadhaar and bank details.',
        'Track beneficiary status on pmayg.nic.in after Panchayat and district approval.',
      ],
      hi: [
        'ग्राम पंचायत में अपना नाम SECC प्राथमिकता सूची में सत्यापित कराएँ।',
        'आधार व बैंक विवरण सहित ग्राम सभा / पंचायत में आवेदन दें।',
        'पंचायत व ज़िला स्वीकृति के बाद pmayg.nic.in पर स्थिति देखें।',
      ],
    },
    officialUrl: 'https://pmayg.nic.in/',
    helpline: '1800-180-1177',
    source: 'Ministry of Rural Development',
    tags: ['house', 'housing', 'ghar', 'घर', 'आवास', 'मकान'],
  },
  {
    id: 'mgnrega',
    name: { en: 'MGNREGA – 100 Days Wage Employment', hi: 'महात्मा गांधी रोजगार गारंटी अधिनियम' },
    aliases: ['mgnrega', 'nrega', 'मग्नरेगा', 'महात्मा गांधी रोजगार', 'job card', 'जॉब कार्ड'],
    category: 'livelihood',
    summary: {
      en: 'Guarantees 100 days of wage employment per year to rural households whose adult members volunteer for unskilled manual work.',
      hi: 'ग्रामीण परिवारों के वयस्क सदस्यों को अकुशल श्रम हेतु प्रति वर्ष 100 दिन का रोजगार गारंटी देता है।',
    },
    benefit: { en: '100 days of guaranteed wage work per household / year', hi: 'प्रति परिवार 100 दिन का गारंटीड रोजगार' },
    criteria: {
      occupations: ['farmer', 'informal_worker', 'unemployed', 'homemaker'],
      description: {
        en: 'Rural household with at least one adult (18+) willing to do unskilled manual work; work is demand-driven and must be registered locally.',
        hi: 'ग्रामीण परिवार जिसमें कम से कम एक वयस्क (18+) अकुशल मैनुअल कार्य करने को तैयार हो।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Ration card', 'Bank / post-office account', 'Job card (created at Gram Panchayat)'],
      hi: ['आधार कार्ड', 'राशन कार्ड', 'बैंक / डाकघर खाता', 'जॉब कार्ड (ग्राम पंचायत में बनता है)'],
    },
    steps: {
      en: [
        'Apply at the Gram Panchayat for a Job Card with Aadhaar and bank account details.',
        'Demand work at the Panchayat / MGNREGA Seva Kendra and receive a dated acknowledgement.',
        'Track muster rolls, wage payments and job card on nrega.nic.in or the MGNREGA Mobile app.',
      ],
      hi: [
        'ग्राम पंचायत में आधार व बैंक विवरण के साथ जॉब कार्ड हेतु आवेदन दें।',
        'पंचायत / सेवा केंद्र पर काम की माँग दर्ज कराएँ और तारीख़ वाला पावती लें।',
        'nrega.nic.in या मोबाइल ऐप पर मस्टर रोल व मज़दूरी भुगतान देखें।',
      ],
    },
    officialUrl: 'https://nrega.nic.in/',
    helpline: '1800-345-044',
    source: 'Ministry of Rural Development',
    tags: ['job', 'employment', 'wage', 'रोजगार', 'मज़दूरी', 'काम', 'ग्रामीण'],
  },
  {
    id: 'sukanya',
    name: { en: 'Sukanya Samriddhi Yojana', hi: 'सुकन्या समृद्धि योजना' },
    aliases: ['sukanya', 'सुकन्या', 'sukanya samriddhi', 'सुकन्या समृद्धि'],
    category: 'women_child',
    summary: {
      en: 'A small-deposit savings scheme for a girl child under 10 years, meant to fund her higher education and marriage, with interest and tax benefits.',
      hi: '10 वर्ष से कम आयु की बालिका के उच्च शिक्षा व विवाह हेतु बचत योजना, जिसमें ब्याज व कर लाभ मिलता है।',
    },
    benefit: { en: 'High-interest small savings deposit with tax benefits (Section 80C)', hi: 'उच्च ब्याज दर पर बचत व कर लाभ (धारा 80C)' },
    criteria: {
      genders: ['female'],
      ageRange: [0, 10],
      description: {
        en: 'Girl child below 10 years of age; maximum two accounts per family (three in case of twins). Account opened by parent/guardian.',
        hi: '10 वर्ष से कम आयु की बालिका; प्रति परिवार अधिकतम दो खाते (जुड़वाँ में तीन)। माता-पिता/अभिभावक खाता खोलते हैं।',
      },
    },
    documents: {
      en: ['Girl child birth certificate', 'Aadhaar of guardian and child', 'Guardian address proof', 'Initial deposit'],
      hi: ['बालिका का जन्म प्रमाणपत्र', 'अभिभावक व बालिका का आधार', 'अभिभावक का पता प्रमाण', 'प्रारंभिक जमा राशि'],
    },
    steps: {
      en: [
        'Visit a post office or authorised bank with the birth certificate and guardian Aadhaar.',
        'Open the Sukanya Samriddhi account in the girl child’s name and deposit the minimum amount.',
        'Deposit annually until the girl turns 15; track via passbook or net-banking.',
      ],
      hi: [
        'जन्म प्रमाणपत्र व अभिभावक के आधार के साथ डाकघर या अधिकृत बैंक जाएँ।',
        'बालिका के नाम पर खाता खोलकर न्यूनतम राशि जमा करें।',
        'बालिका के 15 वर्ष तक वार्षिक जमा करते रहें; पासबुक/नेट-बैंकिंग से ट्रैक करें।',
      ],
    },
    officialUrl: 'https://www.indiapost.gov.in/',
    helpline: '1800-103-1911',
    source: 'Ministry of Finance / India Post',
    tags: ['girl', 'beti', 'savings', 'education', 'بچی', 'बेटी', 'लड़की', 'बालिका'],
  },
  {
    id: 'up-scholarship',
    name: { en: 'UP State & National Scholarship (NSP)', hi: 'उत्तर प्रदेश राज्य छात्रवृत्ति / राष्ट्रीय छात्रवृत्ति' },
    aliases: ['up scholarship', 'उत्तर प्रदेश छात्रवृत्ति', 'राष्ट्रीय छात्रवृत्ति', 'scholarship', 'छात्रवृत्ति', 'scholership', 'nsp'],
    category: 'education',
    summary: {
      en: 'Pre-matric, post-matric and merit scholarships for students studying in UP and across India, including SC/ST/OBC/minority and economically weaker sections.',
      hi: 'उत्तर प्रदेश व देशभर में पढ़ने वाले छात्रों के लिए प्री-मैट्रिक, पोस्ट-मैट्रिक व मेरिट छात्रवृत्तियाँ।',
    },
    benefit: { en: 'Tuition fee reimbursement + maintenance allowance (varies by scheme)', hi: 'शुल्क प्रतिपूर्ति + निर्वाह भत्ता (योजना अनुसार)' },
    criteria: {
      occupations: ['student'],
      maxAnnualIncome: 250000,
      description: {
        en: 'Enrolled student with required attendance and prescribed family income ceiling (commonly ₹2.5 lakh for many central/state schemes; check scheme-specific norm).',
        hi: 'निर्धारित उपस्थिति व आय सीमा (अनेक योजनाओं में ₹2.5 लाख; योजना-विशेष मानदंड जाँचें) वाला पंजीकृत छात्र।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Previous marksheet / bonafide certificate', 'Income certificate', 'Caste / category certificate (if applicable)', 'Bank passbook'],
      hi: ['आधार कार्ड', 'पिछली अंकतालिका / बोनाफाइड प्रमाणपत्र', 'आय प्रमाणपत्र', 'जाति प्रमाणपत्र (यदि लागू)', 'बैंक पासबुक'],
    },
    steps: {
      en: [
        'Register on scholarships.gov.in (NSP) or the UP Scholarship portal at scholarship.up.gov.in.',
        'Fill the pre-matric / post-matric application and upload income, caste and bonafide certificates.',
        'Renew every academic year and track payment status on the portal.',
      ],
      hi: [
        'scholarships.gov.in (NSP) या उत्तर प्रदेश छात्रवृत्ति पोर्टल scholarship.up.gov.in पर पंजीकरण करें।',
        'प्री-मैट्रिक / पोस्ट-मैट्रिक आवेदन भरें व आय, जाति, बोनाफाइड प्रमाणपत्र अपलोड करें।',
        'प्रत्येक शैक्षणिक वर्ष नवीनीकरण करें और पोर्टल पर भुगतान स्थिति देखें।',
      ],
    },
    officialUrl: 'https://scholarship.up.gov.in/',
    helpline: '1800-181-333',
    source: 'UP Social Welfare / Ministry of Education',
    tags: ['student', 'scholarship', 'study', 'fees', 'छात्र', 'छात्रवृत्ति', 'पढ़ाई'],
    featured: true,
  },
  {
    id: 'pm-ujjwala',
    name: { en: 'PM Ujjwala Yojana 2.0', hi: 'प्रधानमंत्री उज्ज्वला योजना' },
    aliases: ['pm ujjwala', 'ujjwala', 'उज्ज्वला', 'उज्जला', 'lpg', 'pm ujjwala yojana'],
    category: 'social',
    summary: {
      en: 'LPG connection support for adult women from economically weaker households, including deposit assistance and the first refill/free refill benefits.',
      hi: 'आर्थिक रूप से कमज़ोर परिवारों की वयस्क महिलाओं को LPG कनेक्शन व जमा सहायता।',
    },
    benefit: { en: 'LPG connection with deposit support / free refill benefits', hi: 'LPG कनेक्शन व जमा/रिफ़िल सहायता' },
    criteria: {
      genders: ['female'],
      minAge: 18,
      description: {
        en: 'Adult woman (18+) from a BPL / SECC / Antyodaya household with no existing LPG connection in the family.',
        hi: 'BPL / SECC / अंत्योदय परिवार की 18+ वयस्क महिला जिसके परिवार में पहले से LPG कनेक्शन न हो।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Ration card / BPL proof', 'Bank account details', 'Address proof'],
      hi: ['आधार कार्ड', 'राशन कार्ड / BPL प्रमाण', 'बैंक खाता विवरण', 'पता प्रमाण'],
    },
    steps: {
      en: [
        'Apply online at pmuy.gov.in or at your nearest LPG distributorship / CSC.',
        'Submit Aadhaar, ration card and bank details for verification.',
        'On approval, the LPG connection is released and the subsidy/deposit support is credited.',
      ],
      hi: [
        'pmuy.gov.in या नज़दीकी LPG वितरक / CSC पर आवेदन करें।',
        'आधार, राशन कार्ड व बैंक विवरण सत्यापन हेतु जमा करें।',
        'स्वीकृति के बाद कनेक्शन जारी होता है और सहायता खाते में आती है।',
      ],
    },
    officialUrl: 'https://pmuy.gov.in/',
    helpline: '1800-161-8696',
    source: 'Ministry of Petroleum & Natural Gas',
    tags: ['gas', 'lpg', 'cylinder', 'women', 'गैस', 'सिलेंडर', 'महिला'],
  },
  {
    id: 'pm-mudra',
    name: { en: 'PM MUDRA Yojana', hi: 'प्रधानमंत्री मुद्रा योजना' },
    aliases: ['pm mudra', 'mudra', 'मुद्रा', 'mudra loan', 'मुद्रा योजना'],
    category: 'finance',
    summary: {
      en: 'Collateral-free institutional credit up to ₹20 lakh for non-corporate, non-farm micro and small enterprises under Shishu, Kishore and Tarun categories.',
      hi: 'गैर-कॉर्पोरेट सूक्ष्म व लघु उद्यमों को बिना गारंटी ₹20 लाख तक ऋण (शिशु, किशोर, तरुण श्रेणियाँ)।',
    },
    benefit: { en: 'Collateral-free loans up to ₹20 lakh', hi: 'बिना संपार्श्विक ₹20 लाख तक ऋण' },
    criteria: {
      ageRange: [18, 65],
      description: {
        en: 'Indian citizen running or starting a non-farm micro/small business (manufacturing, trading, services); no loan default history.',
        hi: 'गैर-कृषि सूक्ष्म/लघु व्यवसाय चलाने वाले या शुरू करने वाले भारतीय नागरिक; ऋण चूक इतिहास न हो।',
      },
    },
    documents: {
      en: ['Aadhaar & PAN', 'Business plan / activity proof', 'Bank statement (6 months)', 'Address proof', 'Passport-size photo'],
      hi: ['आधार व PAN', 'व्यवसाय योजना / गतिविधि प्रमाण', 'बैंक स्टेटमेंट (6 माह)', 'पता प्रमाण', 'फ़ोटो'],
    },
    steps: {
      en: [
        'Prepare a short business plan and approach a bank, NBFC or MFI, or apply via Jan Samarth / Udyamimitra.',
        'Submit KYC and business documents; the lender assesses the Shishu/Kishore/Tarun loan tier.',
        'On sanction, credit is disbursed directly to the business account.',
      ],
      hi: [
        'संक्षिप्त व्यवसाय योजना बनाकर बैंक / NBFC / MFI या Jan Samarth पोर्टल पर आवेदन करें।',
        'KYC व व्यवसाय दस्तावेज़ जमा करें; बैंक श्रेणी तय करता है।',
        'स्वीकृति के बाद राशि सीधे व्यवसाय खाते में जारी होती है।',
      ],
    },
    officialUrl: 'https://www.mudra.org.in/',
    helpline: '1800-180-1111',
    source: 'Ministry of Finance / MUDRA Ltd.',
    tags: ['loan', 'business', 'udyog', 'vyapar', 'लोन', 'कर्ज', 'व्यापार', 'दुकान'],
  },
  {
    id: 'atal-pension',
    name: { en: 'Atal Pension Yojana (APY)', hi: 'अटल पेंशन योजना' },
    aliases: ['atal pension', 'अटल पेंशन', 'apy', 'atal pension yojana'],
    category: 'social',
    summary: {
      en: 'Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60 for citizens aged 18–40 who contribute regularly through their bank account.',
      hi: '18–40 वर्ष की आयु में नियमित योगदान से 60 वर्ष के बाद ₹1,000 से ₹5,000 तक मासिक गारंटीड पेंशन।',
    },
    benefit: { en: '₹1,000 – ₹5,000 monthly pension after 60 (+ spouse pension)', hi: '60 वर्ष के बाद ₹1,000 – ₹5,000 मासिक पेंशन' },
    criteria: {
      ageRange: [18, 40],
      requiresBankAccount: true,
      description: {
        en: 'Indian citizen aged 18–40 with a savings bank account; Aadhaar and mobile number recommended; not an income-tax payer for subsidy eligibility.',
        hi: '18–40 वर्ष का भारतीय नागरिक जिसका बचत बैंक खाता हो; आधार/मोबाइल अनुशंसित।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Savings bank account', 'Mobile number', 'Nomination details'],
      hi: ['आधार कार्ड', 'बचत बैंक खाता', 'मोबाइल नंबर', 'नॉमिनेशन विवरण'],
    },
    steps: {
      en: [
        'Enrol at your bank branch or through net-banking / APY portal with the desired pension amount.',
        'Set up auto-debit for the monthly/quarterly contribution.',
        'Receive guaranteed pension from the month following your 60th birthday.',
      ],
      hi: [
        'बैंक शाखा या नेट-बैंकिंग / APY पोर्टल पर इच्छित पेंशन राशि चुनकर नामांकन करें।',
        'मासिक/त्रैमासिक योगदान के लिए ऑटो-डेबिट सेट करें।',
        '60 वर्ष पूर्ण होने के अगले महीने से पेंशन मिलना आरंभ होती है।',
      ],
    },
    officialUrl: 'https://en.psa.gov.in/atal-pension-yojana',
    helpline: '1800-180-1111',
    source: 'Pension Fund Regulatory and Development Authority (PFRDA)',
    tags: ['pension', 'पेंशन', 'retirement', 'सार्वजनिक', 'निवृत्ति'],
  },
  {
    id: 'pmfby',
    name: { en: 'PM Fasal Bima Yojana', hi: 'प्रधानमंत्री फसल बीमा योजना' },
    aliases: ['pm fasal bima', 'fasal bima', 'फसल बीमा', 'pmfby', 'crop insurance'],
    category: 'agriculture',
    summary: {
      en: 'Crop insurance covering yield loss and unforeseen calamities (drought, flood, hail, pest/disease) for loanee and non-loanee farmers.',
      hi: 'सूखा, बाढ़, ओले व कीट/रोग सहित फसल हानि से किसानों को बीमा सुरक्षा (लोनधारक व गैर-लोनधारक)।',
    },
    benefit: { en: 'Insured sum per acre based on crop and season (subsidised premium)', hi: 'फसल व मौसम अनुसार प्रति एकड़ बीमित राशि (प्रीमियम पर रियायत)' },
    criteria: {
      occupations: ['farmer'],
      description: {
        en: 'Farmers growing notified crops in notified areas; enrolment through banks, CSCs or the PMFBY portal within the crop cut-off date.',
        hi: 'अधिसूचित क्षेत्रों में अधिसूचित फसल उगाने वाले किसान; कट-ऑफ़ तिथि के भीतर बैंक/CSC/पोर्टल पर पंजीकरण।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Land records / sowing certificate', 'Bank account', 'Loan details (if any)'],
      hi: ['आधार कार्ड', 'खतौनी / बुवाई प्रमाणपत्र', 'बैंक खाता', 'ऋण विवरण (यदि हो)'],
    },
    steps: {
      en: [
        'Apply through your bank, CSC or pmfby.gov.in before the notified cut-off date for the season.',
        'Pay the subsidised farmer premium (2% Kharif, 1.5% Rabi, 5% commercial/horticultural).',
        'Report crop loss to the Patwari / block office within 72 hours and track claim status online.',
      ],
      hi: [
        'मौसम की अधिसूचित अंतिम तिथि से पहले बैंक, CSC या pmfby.gov.in पर आवेदन करें।',
        'रियायती प्रीमियम जमा करें (खरीफ 2%, रबी 1.5%, वाणिज्यिक/बागवानी 5%)।',
        'फसल हानि की सूचना 72 घंटे में पटवारी/खंड कार्यालय को दें और दावा स्थिति ऑनलाइन देखें।',
      ],
    },
    officialUrl: 'https://pmfby.gov.in/',
    helpline: '1800-180-1551',
    source: 'Ministry of Agriculture & Farmers Welfare',
    tags: ['crop', 'insurance', 'farmer', 'फसल', 'बीमा', 'किसान', 'खेती'],
  },
  {
    id: 'pm-jan-dhan',
    name: { en: 'PM Jan Dhan Yojana', hi: 'प्रधानमंत्री जन-धन योजना' },
    aliases: ['pm jan dhan', 'jan dhan', 'जन धन', 'जन-धन', 'pmjdy', 'jan dhan yojana'],
    category: 'finance',
    summary: {
      en: 'Zero-balance basic savings bank account with RuPay debit card, ACC credit overdraft and access to Direct Benefit Transfer (DBT).',
      hi: 'शून्य-शेष बचत बैंक खाता, RuPay कार्ड, ओवरड्राफ्ट सुविधा और सीधे लाभ हस्तांतरण (DBT) की सुविधा।',
    },
    benefit: { en: 'Free zero-balance account + RuPay card + accidental cover / overdraft', hi: 'निःशुल्क शून्य-शेष खाता + RuPay कार्ड + ओवरड्राफ्ट' },
    criteria: {
      description: {
        en: 'Any Indian citizen without a bank account (Aadhaar/approved ID and address proof; simplified KYC for low-risk customers).',
        hi: 'बिना बैंक खाता रखने वाला कोई भी भारतीय नागरिक (आधार/मान्य पहचान व पता प्रमाण)।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Voter ID / ration card / approved address proof', 'Passport-size photo', 'Mobile number'],
      hi: ['आधार कार्ड', 'मतदाता पहचान पत्र / राशन कार्ड', 'फ़ोटो', 'मोबाइल नंबर'],
    },
    steps: {
      en: [
        'Visit any bank branch or Business Correspondent (Banking Correspondent) in your village.',
        'Submit simplified KYC documents and complete the account opening form.',
        'Link Aadhaar for DBT and collect your RuPay card / passbook.',
      ],
      hi: [
        'किसी भी बैंक शाखा या गाँव के बैंकिंग कॉरेस्पोंडेंट (BC) के पास जाएँ।',
        'सरलीकृत KYC दस्तावेज़ जमा कर खाता खोलें।',
        'DBT हेतु आधार लिंक करें और RuPay कार्ड / पासबुक लें।',
      ],
    },
    officialUrl: 'https://www.pmjdy.gov.in/',
    helpline: '1800-180-1111',
    source: 'Ministry of Finance / RBI',
    tags: ['bank', 'खाता', 'jan dhan', 'dbt', 'बैंक', 'रुपे'],
  },
  {
    id: 'stand-up-india',
    name: { en: 'Stand-Up India', hi: 'स्टैंड-अप इंडिया' },
    aliases: ['stand up india', 'स्टैंड अप इंडिया', 'standup india'],
    category: 'finance',
    summary: {
      en: 'Bank loans between ₹10 lakh and ₹1 crore for SC/ST or women entrepreneurs to set up a new greenfield enterprise.',
      hi: 'SC/ST या महिला उद्यमियों को नया (ग्रीनफ़ील्ड) उद्यम शुरू करने हेतु ₹10 लाख से ₹1 करोड़ तक बैंक ऋण।',
    },
    benefit: { en: '₹10 lakh – ₹1 crore term loan (greenfield enterprise)', hi: '₹10 लाख – ₹1 करोड़ ऋण (नया उद्यम)' },
    criteria: {
      anyOf: ['female', 'sc', 'st'],
      ageRange: [18, 65],
      description: {
        en: 'SC/ST or woman entrepreneur, 18+, setting up a new greenfield enterprise in manufacturing, services or trading (not existing business take-over).',
        hi: '18+ SC/ST या महिला उद्यमी जो विनिर्माण, सेवा या व्यापार में नया उद्यम स्थापित कर रही हों।',
      },
    },
    documents: {
      en: ['Aadhaar, PAN', 'Caste certificate (SC/ST, if applicable)', 'Detailed project report', 'KYC & bank statement', 'Udyam registration (if available)'],
      hi: ['आधार, PAN', 'जाति प्रमाणपत्र (SC/ST)', 'प्रोजेक्ट रिपोर्ट', 'KYC व बैंक स्टेटमेंट', 'उद्यम पंजीकरण (यदि हो)'],
    },
    steps: {
      en: [
        'Prepare a project report for your greenfield unit and register on the Stand-Up India portal.',
        'Submit the application to a scheduled commercial bank branch; the bank assigns a dedicated officer.',
        'Complete appraisal, guarantee / collateral norms and loan disbursement.',
      ],
      hi: [
        'नए उद्यम की प्रोजेक्ट रिपोर्ट बनाएँ और Stand-Up India पोर्टल पर पंजीकरण करें।',
        'बैंक शाखा में आवेदन जमा करें; बैंक एक समर्पित अधिकारी नियुक्त करता है।',
        'मूल्यांकन व औपचारिकताएँ पूरी कर ऋण स्वीकृत कराएँ।',
      ],
    },
    officialUrl: 'https://www.standupindia.in/',
    helpline: '1800-180-1111',
    source: 'Ministry of Finance / Department of Financial Services',
    tags: ['loan', 'women', 'sc', 'st', 'entrepreneur', 'उद्यम', 'महिला', 'कर्ज'],
  },
  {
    id: 'pm-vishwakarma',
    name: { en: 'PM Vishwakarma', hi: 'प्रधानमंत्री विश्वकर्मा योजना' },
    aliases: ['pm vishwakarma', 'विश्वकर्मा', 'pm vishwakarma yojana'],
    category: 'livelihood',
    summary: {
      en: 'Skill training, toolkit voucher, and collateral-free credit for traditional artisans and craftspeople across 18 trades, including weavers, potters and carpenters.',
      hi: 'बुनकर, कुम्हार, बढ़ई सहित 18 पारंपरिक शिल्पों के कारीगरों के लिए कौशल प्रशिक्षण, टूलकिट व सस्ता ऋण।',
    },
    benefit: { en: 'Free skill training + toolkit voucher (₹15,000) + collateral-free credit', hi: 'निःशुल्क प्रशिक्षण + टूलकिट वाउचर + बिना गारंटी ऋण' },
    criteria: {
      ageRange: [18, 65],
      description: {
        en: 'Artisan / craftsperson aged 18+ working in one of the 18 notified traditional trades, with Aadhaar-based registration.',
        hi: '18 वर्ष से अधिक कारीगर जो 18 अधिसूचित पारंपरिक शिल्पों में से किसी में कार्य करते हों।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Bank account', 'Mobile number', 'Proof of craft / trade (if available)'],
      hi: ['आधार कार्ड', 'बैंक खाता', 'मोबाइल नंबर', 'शिल्प / व्यवसाय प्रमाण (यदि हो)'],
    },
    steps: {
      en: [
        'Register on pmvishwakarma.gov.in or at a CSC / Common Service Centre with Aadhaar.',
        'Complete basic or advanced skill training and receive the toolkit voucher.',
        'Apply for collateral-free term and working-capital credit through the portal after certification.',
      ],
      hi: [
        'pmvishwakarma.gov.in या CSC पर आधार से पंजीकरण करें।',
        'बुनियादी/उन्नत कौशल प्रशिक्षण पूरा करें और टूलकिट वाउचर पाएँ।',
        'प्रमाणन के बाद पोर्टल से बिना गारंटी ऋण हेतु आवेदन करें।',
      ],
    },
    officialUrl: 'https://pmvishwakarma.gov.in/',
    helpline: '1800-180-1111',
    source: 'Ministry of MSME',
    tags: ['artisan', 'craft', 'weaving', 'बुनकर', 'कारीगर', 'हस्तकला', 'odop', 'chikankari', 'काशी'],
  },
  {
    id: 'pm-fme',
    name: { en: 'PM-FME (Micro Food Processing / ODOP)', hi: 'प्रधानमंत्री फ़ॉर्मलाइज़ेशन ऑफ़ माइक्रो फ़ूड प्रोसेसिंग' },
    aliases: ['pm fme', 'pm-fme', 'खाद्य प्रसंस्करण', 'food processing', 'फ़ॉर्मलाइज़ेशन'],
    category: 'livelihood',
    summary: {
      en: 'Credit-linked subsidy and capacity building for micro food-processing enterprises and Self Help Groups, with priority for One District One Product (ODOP) value chains.',
      hi: 'सूक्ष्म खाद्य-प्रसंस्करण इकाइयों व स्वयं सहायता समूहों को ऋण-लिंक्ड सब्सिडी, विशेषकर ODOP उत्पादों हेतु।',
    },
    benefit: { en: 'Credit-linked subsidy up to 35% (max ₹2 lakh) for individuals / SHGs', hi: '35% तक ऋण-लिंक्ड सब्सिडी (अधिकतम ₹2 लाख)' },
    criteria: {
      ageRange: [18, 65],
      description: {
        en: 'Individual micro food processor, FPO, SHG or cooperative in the food-processing value chain; Aadhaar and bank account required.',
        hi: 'खाद्य प्रसंस्करण में संलग्न व्यक्ति, FPO, SHG या सहकारी समिति; आधार व बैंक खाता आवश्यक।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Bank account', 'Udyam / FSSAI registration (as applicable)', 'Project cost estimate', 'SHG / FPO proof (if applicable)'],
      hi: ['आधार कार्ड', 'बैंक खाता', 'उद्यम / FSSAI पंजीकरण (यदि लागू)', 'प्रोजेक्ट लागत अनुमान', 'SHG / FPO प्रमाण'],
    },
    steps: {
      en: [
        'Register on the PM-FME portal / through the State Nodal Agency (UP: Directorate of Food Processing).',
        'Complete the mandatory training and submit your business plan with proposed capital investment.',
        'Get the loan sanctioned from a bank and claim the credit-linked subsidy post-disbursement.',
      ],
      hi: [
        'PM-FME पोर्टल / राज्य नोडल एजेंसी (उप्र: खाद्य प्रसंस्करण निदेशालय) पर पंजीकरण करें।',
        'अनिवार्य प्रशिक्षण पूरा कर व्यवसाय योजना व निवेश विवरण जमा करें।',
        'बैंक से ऋण स्वीकृत कराएँ और भुगतान के बाद सब्सिडी का दावा करें।',
      ],
    },
    officialUrl: 'https://pmfme.mofpi.gov.in/',
    helpline: '1800-180-1111',
    source: 'Ministry of Food Processing Industries',
    tags: ['food', 'odop', 'shg', 'खाद्य', 'सब्सिडी', 'महिला', 'स्वयं सहायता'],
  },
  {
    id: 'nsap',
    name: { en: 'National Social Assistance Programme (Pensions)', hi: 'राष्ट्रीय सामाजिक सहायता कार्यक्रम (पेंशन)' },
    aliases: ['nsap', 'राष्ट्रीय सामाजिक सहायता', 'old age pension', 'वृद्धावस्था पेंशन', 'widow pension', 'विधवा पेंशन', 'divyang pension'],
    category: 'social',
    summary: {
      en: 'Social pensions for elderly (60+), widows and persons with disabilities from BPL / eligible low-income households.',
      hi: 'BPL / पात्र कम आय वाले परिवारों के वृद्धजन (60+), विधवाओं व दिव्यांगजनों के लिए सामाजिक पेंशन।',
    },
    benefit: { en: 'Monthly social pension as per central + UP state norms', hi: 'केंद्र + उप्र राज्य मानदंडों अनुसार मासिक सामाजिक पेंशन' },
    criteria: {
      ageRange: [60, 120],
      description: {
        en: 'Elderly citizen aged 60+ (or widow / person with disability of any age) belonging to a BPL or eligible low-income household.',
        hi: '60 वर्ष से अधिक वृद्धजन (या विधवा / दिव्यांगजन), जो BPL / पात्र कम आय परिवार से हों।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Ration card / BPL proof', 'Age proof', 'Bank / post-office account', 'Disability certificate (if applicable)'],
      hi: ['आधार कार्ड', 'राशन कार्ड / BPL प्रमाण', 'आयु प्रमाण', 'बैंक / डाकघर खाता', 'दिव्यांग प्रमाणपत्र (यदि लागू)'],
    },
    steps: {
      en: [
        'Apply at the Gram Panchayat / Municipal body / District Social Welfare Office.',
        'Submit Aadhaar, ration card, age and bank details for BPL verification.',
        'Track sanction and payment through the state social pension portal / bank passbook.',
      ],
      hi: [
        'ग्राम पंचायत / नगरपालिका / ज़िला समाज कल्याण कार्यालय में आवेदन करें।',
        'BPL सत्यापन हेतु आधार, राशन कार्ड, आयु व बैंक विवरण जमा करें।',
        'राज्य सामाजिक पेंशन पोर्टल / पासबुक में स्वीकृति व भुगतान देखें।',
      ],
    },
    officialUrl: 'https://nsap.nic.in/',
    helpline: '1800-181-333',
    source: 'Ministry of Rural Development / UP Social Welfare',
    tags: ['pension', 'old age', 'वृद्ध', 'बुज़ुर्ग', 'विधवा', 'पेंशन', 'दिव्यांग'],
  },
  {
    id: 'e-shram',
    name: { en: 'e-Shram – Unorganised Worker Registration', hi: 'ई-श्रम – असंगठित श्रमिक पंजीकरण' },
    aliases: ['e shram', 'esharm', 'e-shram', 'ई श्रम', 'ई-श्रम'],
    category: 'social',
    summary: {
      en: 'Universal registration for unorganised workers creating a verified database for scheme linkage, PMSBY accidental cover and welfare benefits.',
      hi: 'असंगठित श्रमिकों का पंजीकरण जिससे योजना लिंक, दुर्घटना बीमा व कल्याण लाभ मिलते हैं।',
    },
    benefit: { en: 'UAN card + ₹2 lakh accidental insurance coverage (PMSBY) + scheme eligibility', hi: 'UAN कार्ड + ₹2 लाख दुर्घटना बीमा + योजना पात्रता लिंक' },
    criteria: {
      ageRange: [16, 59],
      occupations: ['informal_worker', 'farmer', 'artisan', 'homemaker', 'unemployed'],
      description: {
        en: 'Unorganised / informal worker aged 16–59 not employed in organised sector with EPFO/ESIC coverage.',
        hi: '16–59 वर्ष का असंगठित/अनौपचारिक श्रमिक जो EPFO/ESIC कवरेज वाला न हो।',
      },
    },
    documents: {
      en: ['Aadhaar card', 'Mobile number linked to Aadhaar', 'Bank account (optional, for DBT)', 'Occupation details'],
      hi: ['आधार कार्ड', 'आधार से लिंक मोबाइल नंबर', 'बैंक खाता (DBT हेतु वैकल्पिक)', 'व्यवसाय विवरण'],
    },
    steps: {
      en: [
        'Register at eshram.gov.in or at a CSC using Aadhaar OTP and your occupation details.',
        'Download your e-Shram UAN card after successful registration.',
        'Link your bank account and check linked welfare schemes / PMSBY cover.',
      ],
      hi: [
        'eshram.gov.in या CSC पर आधार OTP व व्यवसाय विवरण से पंजीकरण करें।',
        'सफल पंजीकरण के बाद ई-श्रम UAN कार्ड डाउनलोड करें।',
        'बैंक खाता लिंक करें और जुड़ी योजनाएँ / दुर्घटना बीमा देखें।',
      ],
    },
    officialUrl: 'https://eshram.gov.in/',
    helpline: '1800-345-044',
    source: 'Ministry of Labour & Employment',
    tags: ['worker', 'shramik', 'labour', 'ईश्रम', 'श्रमिक', 'मज़दूर', 'बीमा'],
    featured: true,
  },
];

export const SCHEME_BY_ID: Record<string, Scheme> = Object.fromEntries(SCHEMES.map((s) => [s.id, s]));

export const CATEGORY_LABELS: Record<Scheme['category'], { en: string; hi: string }> = {
  agriculture: { en: 'Agriculture', hi: 'कृषि' },
  health: { en: 'Health', hi: 'स्वास्थ्य' },
  housing: { en: 'Housing', hi: 'आवास' },
  education: { en: 'Education', hi: 'शिक्षा' },
  livelihood: { en: 'Livelihood & Skills', hi: 'रोजगार व कौशल' },
  social: { en: 'Social Security', hi: 'सामाजिक सुरक्षा' },
  finance: { en: 'Finance & Credit', hi: 'वित्त व ऋण' },
  women_child: { en: 'Women & Child', hi: 'महिला व बाल विकास' },
};
