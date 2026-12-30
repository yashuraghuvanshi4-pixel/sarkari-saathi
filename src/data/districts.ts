import type { DistrictInfo } from '../types';

/** All 75 districts of Uttar Pradesh with region, ODOP craft and primary dialect. */
export const DISTRICTS: DistrictInfo[] = [
  { name: 'Agra', aliases: ['आगरा', 'agra'], region: 'Braj', odop: 'Agra Petha & Marble', dialect: 'Braj Bhasha' },
  { name: 'Aligarh', aliases: ['अलीगढ़', 'aligarh'], region: 'Braj', odop: 'Aligarh Locks', dialect: 'Braj Bhasha' },
  { name: 'Ambedkar Nagar', aliases: ['अंबेडकर नगर', 'ambedkarnagar'], region: 'Awadh', odop: 'Tarakashi & Sujni Craft', dialect: 'Awadhi' },
  { name: 'Amethi', aliases: ['अमेठी', 'amethi'], region: 'Awadh', odop: 'Amethi Handloom', dialect: 'Awadhi' },
  { name: 'Amroha', aliases: ['अमरोहा', 'amroha'], region: 'Rohilkhand', odop: 'Amroha Handloom & Embroidery', dialect: 'Hindi' },
  { name: 'Auraiya', aliases: ['औरैया', 'auraiya'], region: 'Doab', odop: 'Auraiya Chikankari', dialect: 'Kannauji' },
  { name: 'Ayodhya', aliases: ['अयोध्या', 'ayodhya', 'faizabad', 'फैज़ाबाद'], region: 'Awadh', odop: 'Ayodhya Wooden Toys & Bedi', dialect: 'Awadhi' },
  { name: 'Azamgarh', aliases: ['आज़मगढ़', 'azamgarh'], region: 'Purvanchal', odop: 'Azamgarh Black Pottery', dialect: 'Bhojpuri' },
  { name: 'Baghpat', aliases: ['बाग़पत', 'baghpat'], region: 'NCR West', odop: 'Baghpat Kinnow & Handloom', dialect: 'Hindi' },
  { name: 'Bahraich', aliases: ['बहराइच', 'bahraich'], region: 'Awadh', odop: 'Bahraich Terracotta', dialect: 'Awadhi' },
  { name: 'Ballia', aliases: ['बलिया', 'ballia'], region: 'Purvanchal', odop: 'Ballia Handloom', dialect: 'Bhojpuri' },
  { name: 'Balrampur', aliases: ['बलरामपुर', 'balrampur'], region: 'Awadh', odop: 'Balrampur Wood Craft', dialect: 'Awadhi' },
  { name: 'Banda', aliases: ['बाँदा', 'banda'], region: 'Bundelkhand', odop: 'Banda Shazar Stone', dialect: 'Bundeli' },
  { name: 'Barabanki', aliases: ['बाराबँकी', 'barabanki'], region: 'Awadh', odop: 'Barabanki Grass & Bamboo Craft', dialect: 'Awadhi' },
  { name: 'Bareilly', aliases: ['बरेली', 'bareilly'], region: 'Rohilkhand', odop: 'Bareilly Cane Furniture', dialect: 'Bhojpuri / Kumaoni' },
  { name: 'Basti', aliases: ['बस्ती', 'basti'], region: 'Purvanchal', odop: 'Basti Black & Red Pottery', dialect: 'Awadhi' },
  { name: 'Bhadohi', aliases: ['भदोही', 'bhadohi'], region: 'Purvanchal', odop: 'Bhadohi Carpets (Hand-knotted)', dialect: 'Bhojpuri' },
  { name: 'Bijnor', aliases: ['बिजनौर', 'bijnor'], region: 'Rohilkhand', odop: 'Bijnor handmade paper & wood', dialect: 'Hindi' },
  { name: 'Budaun', aliases: ['बदायूँ', 'budaun', 'badayun'], region: 'Rohilkhand', odop: 'Budaun Wooden Toys', dialect: 'Hindi' },
  { name: 'Bulandshahr', aliases: ['बुलंदशहर', 'bulandshahr'], region: 'NCR West', odop: 'Bulandshahr Khurja Pottery', dialect: 'Hindi' },
  { name: 'Chandauli', aliases: ['चंदौली', 'chandauli'], region: 'Purvanchal', odop: 'Chandauli Silk & Handloom', dialect: 'Bhojpuri' },
  { name: 'Chitrakoot', aliases: ['चित्रकूट', 'chitrakoot'], region: 'Bundelkhand', odop: 'Chitrakoot Stone & Wood Craft', dialect: 'Bundeli' },
  { name: 'Deoria', aliases: ['देवरिया', 'deoria'], region: 'Purvanchal', odop: 'Deoria Handloom & Pottery', dialect: 'Bhojpuri' },
  { name: 'Etah', aliases: ['इटाह', 'etah'], region: 'Braj', odop: 'Etah Brass & Wood Craft', dialect: 'Braj Bhasha' },
  { name: 'Etawah', aliases: ['इटावा', 'etawah'], region: 'Doab', odop: 'Etawah Chikankari & Cotton', dialect: 'Kannauji' },
  { name: 'Farrukhabad', aliases: ['फ़र्रूख़ाबाद', 'farrukhabad'], region: 'Doab', odop: 'Farrukhabad Printed Fabric & Gota', dialect: 'Kannauji' },
  { name: 'Fatehpur', aliases: ['फ़तेहपुर', 'fatehpur'], region: 'Doab', odop: 'Fatehpur Terracotta', dialect: 'Kannauji' },
  { name: 'Firozabad', aliases: ['फ़िरोज़ाबाद', 'firozabad'], region: 'Braj', odop: 'Firozabad Glassware', dialect: 'Braj Bhasha' },
  { name: 'Gautam Buddha Nagar', aliases: ['गौतम बुद्ध नगर', 'noida', 'नोएडा', 'greater noida', 'gnoida'], region: 'NCR West', odop: 'Noida Handicrafts & Textiles', dialect: 'Hindi' },
  { name: 'Ghaziabad', aliases: ['ग़ाज़ियाबाद', 'ghaziabad'], region: 'NCR West', odop: 'Ghaziabad Metal & Leather Craft', dialect: 'Hindi' },
  { name: 'Ghazipur', aliases: ['ग़ाज़ीपुर', 'ghazipur'], region: 'Purvanchal', odop: 'Ghazipur Rose & Handloom', dialect: 'Bhojpuri' },
  { name: 'Gonda', aliases: ['गोंडा', 'gonda'], region: 'Awadh', odop: 'Gonda Handloom', dialect: 'Awadhi' },
  { name: 'Gorakhpur', aliases: ['गोरखपुर', 'gorakhpur'], region: 'Purvanchal', odop: 'Gorakhpur Bamboo & Terracotta', dialect: 'Bhojpuri' },
  { name: 'Hamirpur', aliases: ['हमीरपुर', 'hamirpur'], region: 'Bundelkhand', odop: 'Hamirpur Kachori & Stone Craft', dialect: 'Bundeli' },
  { name: 'Hapur', aliases: ['हापुड़', 'hapur'], region: 'NCR West', odop: 'Hapur Handloom & Metalware', dialect: 'Hindi' },
  { name: 'Hardoi', aliases: ['हरदोई', 'hardoi'], region: 'Awadh', odop: 'Hardoi Chikankari & Handloom', dialect: 'Awadhi' },
  { name: 'Hathras', aliases: ['हाथरस', 'hathras'], region: 'Braj', odop: 'Hathras Brassware', dialect: 'Braj Bhasha' },
  { name: 'Jalaun', aliases: ['जालौन', 'jalaun', 'orai', 'ओरई'], region: 'Bundelkhand', odop: 'Jalaun Ceramics & Wood', dialect: 'Bundeli' },
  { name: 'Jaunpur', aliases: ['जौनपुर', 'jaunpur'], region: 'Purvanchal', odop: 'Jaunpur Muslin & Perfume (Itra)', dialect: 'Bhojpuri' },
  { name: 'Jhansi', aliases: ['झाँसी', 'jhansi'], region: 'Bundelkhand', odop: 'Jhansi Leather & Wood Craft', dialect: 'Bundeli' },
  { name: 'Kannauj', aliases: ['कन्नौज', 'kannauj'], region: 'Doab', odop: 'Kannauj Perfume (Itra)', dialect: 'Kannauji' },
  { name: 'Kanpur Dehat', aliases: ['कानपुर देहात', 'kanpur dehat'], region: 'Doab', odop: 'Kanpur Dehat Leather & Handloom', dialect: 'Kannauji' },
  { name: 'Kanpur Nagar', aliases: ['कानपुर', 'kanpur', 'kanpur nagar'], region: 'Doab', odop: 'Kanpur Leather Goods', dialect: 'Kannauji' },
  { name: 'Kasganj', aliases: ['कासगंज', 'kasganj'], region: 'Braj', odop: 'Kasganj Handloom', dialect: 'Braj Bhasha' },
  { name: 'Kaushambi', aliases: ['कौशाम्बी', 'kaushambi'], region: 'Doab', odop: 'Kaushambi Stone & Pottery', dialect: 'Kannauji' },
  { name: 'Lakhimpur Kheri', aliases: ['लखीमपुर खीरी', 'kheri', 'lakhimpur kheri', 'खीरी'], region: 'Awadh', odop: 'Kheri Wooden & Cane Craft', dialect: 'Awadhi' },
  { name: 'Kushinagar', aliases: ['कुशीनगर', 'kushinagar'], region: 'Purvanchal', odop: 'Kushinagar Handloom & Bamboo', dialect: 'Bhojpuri' },
  { name: 'Lalitpur', aliases: ['ललितपुर', 'lalitpur'], region: 'Bundelkhand', odop: 'Lalitpur Stone Carving', dialect: 'Bundeli' },
  { name: 'Lucknow', aliases: ['लखनऊ', 'lucknow', 'lakhnau'], region: 'Awadh', odop: 'Lucknow Chikankari', dialect: 'Awadhi' },
  { name: 'Maharajganj', aliases: ['महाराजगंज', 'maharajganj'], region: 'Purvanchal', odop: 'Maharajganj Bamboo & Handloom', dialect: 'Bhojpuri' },
  { name: 'Mahoba', aliases: ['महोबा', 'mahoba'], region: 'Bundelkhand', odop: 'Mahoba Granite & Stone', dialect: 'Bundeli' },
  { name: 'Mainpuri', aliases: ['मैनपुरी', 'mainpuri'], region: 'Braj', odop: 'Mainpuri Handloom & Wood', dialect: 'Braj Bhasha' },
  { name: 'Mathura', aliases: ['मथुरा', 'mathura'], region: 'Braj', odop: 'Mathura Holi Colours & Wood Craft', dialect: 'Braj Bhasha' },
  { name: 'Mau', aliases: ['मऊ', 'mau'], region: 'Purvanchal', odop: 'Mau Handloom & Textiles', dialect: 'Bhojpuri' },
  { name: 'Meerut', aliases: ['मेरठ', 'meerut'], region: 'NCR West', odop: 'Meerut Scissors & Sports Goods', dialect: 'Hindi' },
  { name: 'Mirzapur', aliases: ['मिर्ज़ापुर', 'mirzapur'], region: 'Purvanchal', odop: 'Mirzapur Carpet & Stone', dialect: 'Bhojpuri' },
  { name: 'Moradabad', aliases: ['मुरादाबाद', 'moradabad'], region: 'Rohilkhand', odop: 'Moradabad Brassware', dialect: 'Hindi' },
  { name: 'Muzaffarnagar', aliases: ['मुज़फ़्फ़रनगर', 'muzaffarnagar'], region: 'NCR West', odop: 'Muzaffarnagar Handloom & Sugar', dialect: 'Hindi' },
  { name: 'Pilibhit', aliases: ['पीलीभीत', 'pilibhit'], region: 'Rohilkhand', odop: 'Pilibhit Wood & Cane Craft', dialect: 'Hindi' },
  { name: 'Pratapgarh', aliases: ['प्रतापगढ़', 'pratapgarh'], region: 'Doab', odop: 'Pratapgarh Handloom & Amla', dialect: 'Awadhi' },
  { name: 'Prayagraj', aliases: ['प्रयागराज', 'prayagraj', 'allahabad', 'इलाहाबाद'], region: 'Bundelkhand', odop: 'Prayagraj Handmade Paper & Rope', dialect: 'Hindi' },
  { name: 'Raebareli', aliases: ['रायबरेली', 'raebareli'], region: 'Awadh', odop: 'Raebareli Handloom', dialect: 'Awadhi' },
  { name: 'Rampur', aliases: ['रामपुर', 'rampur'], region: 'Rohilkhand', odop: 'Rampur Handloom & Wood Craft', dialect: 'Hindi' },
  { name: 'Saharanpur', aliases: ['सहारनपुर', 'saharanpur'], region: 'NCR West', odop: 'Saharanpur Wood Carving', dialect: 'Hindi' },
  { name: 'Sambhal', aliases: ['संभल', 'sambhal'], region: 'Rohilkhand', odop: 'Sambhal Horn & Wood Craft', dialect: 'Hindi' },
  { name: 'Sant Kabir Nagar', aliases: ['संत कबीर नगर', 'sant kabir nagar', 'khalilabad'], region: 'Purvanchal', odop: 'Sant Kabir Nagar Wood & Handloom', dialect: 'Bhojpuri' },
  { name: 'Shahjahanpur', aliases: ['शाहजहाँपुर', 'shahjahanpur'], region: 'Rohilkhand', odop: 'Shahjahanpur Tile & Pottery', dialect: 'Hindi' },
  { name: 'Shamli', aliases: ['शामली', 'shamli'], region: 'NCR West', odop: 'Shamli Handloom', dialect: 'Hindi' },
  { name: 'Shravasti', aliases: ['श्रावस्ती', 'shravasti'], region: 'Awadh', odop: 'Shravasti Bamboo Craft', dialect: 'Awadhi' },
  { name: 'Siddharthnagar', aliases: ['सिद्धार्थनगर', 'siddharthnagar', 'navgarh', 'नौगढ़'], region: 'Purvanchal', odop: 'Siddharthnagar Handloom', dialect: 'Bhojpuri' },
  { name: 'Sitapur', aliases: ['सीतापुर', 'sitapur'], region: 'Awadh', odop: 'Sitapur Handloom & Wood', dialect: 'Awadhi' },
  { name: 'Sonbhadra', aliases: ['सोनभद्र', 'sonbhadra'], region: 'Purvanchal', odop: 'Sonbhadra Bamboo & Stone', dialect: 'Bhojpuri' },
  { name: 'Sultanpur', aliases: ['सुलतानपुर', 'sultanpur'], region: 'Awadh', odop: 'Sultanpur Handloom', dialect: 'Awadhi' },
  { name: 'Unnao', aliases: ['उन्नाव', 'unnao'], region: 'Awadh', odop: 'Unnao Leather & Handloom', dialect: 'Awadhi' },
  { name: 'Varanasi', aliases: ['वाराणसी', 'varanasi', 'बनारस', 'banaras', 'kashi', 'काशी'], region: 'Purvanchal', odop: 'Varanasi Silk Brocade & Banarasi Saree', dialect: 'Bhojpuri' },
];

export const REGIONS = ['All', 'Awadh', 'Purvanchal', 'Doab', 'Braj', 'Bundelkhand', 'NCR West', 'Rohilkhand'];

export function findDistrict(query: string): DistrictInfo | undefined {
  const q = query.trim().toLowerCase();
  if (!q) return undefined;
  return DISTRICTS.find(
    (d) =>
      d.name.toLowerCase() === q ||
      d.aliases.some((a) => a.toLowerCase() === q) ||
      d.name.toLowerCase().includes(q) ||
      (q.length >= 4 && d.aliases.some((a) => a.toLowerCase().includes(q))),
  );
}
