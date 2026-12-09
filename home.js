```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kori Samaj India — एकता, परिवार और रिश्ते</title>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
body {
  font-family: 'Inter', 'Noto Sans Devanagari', system-ui, -apple-system, sans-serif;
  background-color: #FFF7F7;
}

.ksi-header-gradient {
  background: linear-gradient(135deg, #4C0519 0%, #881337 52%, #BE123C 100%);
}

.ksi-card {
  background: #FFFFFF;
  border-radius: 18px;
  box-shadow: 0 4px 20px -2px rgba(136, 19, 55, 0.08), 0 1px 4px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(251, 113, 133, 0.16);
}

.ksi-btn-primary {
  background-color: #E11D48;
  color: #FFFFFF;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.15s ease;
}
.ksi-btn-primary:hover { background-color: #BE123C; }

.ksi-btn-secondary {
  background-color: #FACC15;
  color: #422006;
  border-radius: 12px;
  font-weight: 700;
  transition: all 0.15s ease;
}
.ksi-btn-secondary:hover { background-color: #EAB308; }

.ksi-btn-success {
  background-color: #059669;
  color: #FFFFFF;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.15s ease;
}
.ksi-btn-success:hover { background-color: #047857; }

.ksi-nav-tab {
  white-space: nowrap;
  border-radius: 12px;
  padding: 8px 14px;
  font-size: 0.875rem;
  font-weight: 600;
  transition: all 0.15s ease;
}
.ksi-nav-tab.active {
  background-color: #E11D48;
  color: #FFFFFF;
  box-shadow: 0 2px 8px rgba(225, 29, 72, 0.28);
}
.ksi-nav-tab:not(.active) {
  color: #FFE4E6;
}
.ksi-nav-tab:not(.active):hover {
  background-color: rgba(255, 255, 255, 0.14);
  color: #FFFFFF;
}

.ksi-blur-photo {
  filter: blur(8px);
  transform: scale(1.06);
}

.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

</style>
</head>
<body class="bg-[#FFF7F7] text-slate-800 min-h-screen flex flex-col">
  <div id="lang-setup-screen" class="hidden fixed inset-0 z-50 bg-gradient-to-br from-[#4C0519] via-[#881337] to-[#BE123C] flex items-center justify-center p-4"></div>

  <div id="app-shell" class="hidden flex-1 flex flex-col">
    <header id="app-header"></header>
    <main id="app-main" class="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5">
      <section id="tab-home" class="tab-panel"></section>
      <section id="tab-matches" class="tab-panel hidden"></section>
      <section id="tab-directory" class="tab-panel hidden"></section>
      <section id="tab-family-tree" class="tab-panel hidden"></section>
      <section id="tab-connectors" class="tab-panel hidden"></section>
      <section id="tab-admin" class="tab-panel hidden"></section>
      <section id="tab-extras" class="tab-panel hidden"></section>
    </main>
    <footer id="app-footer" class="bg-white border-t border-rose-100 py-4 px-4 text-xs text-slate-500"></footer>
  </div>

  <div id="modal-root"></div>
  <div id="toast-root" class="fixed bottom-4 right-4 z-[70] flex flex-col gap-2 max-w-sm"></div>

  <script>
window.KSI_LANG_EN = {
  app_name: "Kori Samaj India",
  app_tagline: "स्वागत है • एकता, परिवार और रिश्ते",
  choose_language_title: "Welcome to Kori Samaj India",
  choose_language_sub: "Please select your preferred language to continue",
  lang_en: "English",
  lang_hi: "हिन्दी (Hindi)",
  continue_btn: "Continue",
  messaging_bar: "Messaging: Premium Only (₹199/Monthly)",
  admin_contact_label: "Admin Contact",
  role_free: "Free Member",
  role_premium: "Premium",
  role_admin: "Admin",
  dnd_label: "DND",
  dnd_on: "ON",
  dnd_off: "OFF",
  nav_home: "Home",
  nav_matches: "Matches & Biodata",
  nav_directory: "Directory",
  nav_family_tree: "Family Tree",
  nav_connectors: "Connectors",
  nav_admin: "Admin",
  nav_extras: "Community Hub",

  // Home
  hero_title: "Uniting Kori Samaj Across India",
  hero_sub: "Verified Directory, Matrimonial Biodata, Family Tree & Regional Leadership",
  search_by_pin_state: "Search Members by PIN Code or Location",
  pin_placeholder: "Enter 6-digit PIN (e.g. 284001)",
  lookup_pin: "Auto-Fill PIN",
  state_label: "State",
  district_label: "District",
  city_label: "City",
  tahsil_label: "Tahsil / Block",
  gram_label: "Gram / Locality",
  search_members_btn: "Find Members",
  clear_filters: "Clear",
  inspiration_title: "Our Guiding Inspiration",
  jhalkari_name: "Veerangana Jhalkari Bai Kori",
  jhalkari_desc: "Symbol of fearless courage, sacrifice, and pride of the Kori community in India's 1857 freedom struggle.",
  ambedkar_name: "Bharat Ratna Dr. B.R. Ambedkar",
  ambedkar_desc: "Architect of the Indian Constitution, champion of equality, education, and social justice.",
  suvichar_title: "Daily Suvichar",
  news_title: "Samajik News & Updates",
  upgrade_banner_title: "Avail the features to upgrade",
  upgrade_banner_sub: "Unlock direct messaging, full contact numbers, matrimonial connect, WhatsApp sync & CSV export.",
  upgrade_btn: "Upgrade to Premium - ₹199/Monthly",
  contact_admin_btn: "Contact Admin",

  // Lock Modal
  lock_title: "This feature is for Premium Members",
  lock_benefits: [
    "View full +91 mobile numbers of all verified members",
    "Send Direct Messages & Matrimonial Interest",
    "Priority listing in Matches & Biodata",
    "Export Directory to CSV & Sync Connectors"
  ],

  // Leaders
  leaders_title: "All India Samaj Leaders",
  leaders_subtitle: "National, State & District Representatives",
  leaders_add: "Add Leader",
  leaders_edit: "Edit Leader",
  leaders_name: "Leader Name",
  leaders_post: "Post / Designation",
  leaders_city: "City / Region",
  leaders_phone: "Phone (+91)",
  leaders_post_national: "Rashtriya Leader",
  leaders_post_state: "Pradesh Leader",
  leaders_post_district: "Zila Leader",
  leaders_empty: "No leaders added yet.",

  // Matches
  matches_title: "Matches & Biodata",
  create_biodata: "Create / Edit My Biodata",
  age_range: "Age",
  education: "Education",
  profession: "Profession",
  gotra: "Gotra",
  marital_status: "Marital Status",
  send_interest: "Send Interest / Connect",
  interest_sent: "Interest Sent",
  privacy_blur_label: "Blur photo until interest is accepted",

  // Directory
  directory_title: "Community Directory",
  search_dir_placeholder: "Search by Name, Mobile or KSI-ID...",
  sort_new: "Newest First",
  sort_old: "Oldest First",
  sort_relevance: "Relevance",
  sort_popular: "Most Connected",
  add_member: "Add Member",
  export_csv: "Export CSV",
  import_csv: "Import CSV",
  bulk_hide: "Hide Selected",
  bulk_delete: "Delete Selected",

  // Family Tree
  tree_title: "Family Tree Builder",
  tree_select_member: "Select Member",
  tree_add_relative: "Add Relative Link",
  tree_no_parents: "No parent linked yet",
  tree_aadhaar_label: "Aadhaar (Optional, masked XXXX-XXXX-1234)",

  // Connectors
  connectors_title: "Community Connectors & Bulk Sync",
  connectors_wa: "WhatsApp Groups (Admin Sync)",
  connectors_fb: "Facebook Pages",
  connectors_ig: "Instagram",
  connectors_bulk: "Bulk Member Import (Name, Mobile required)",
  connectors_vcf: "Download .VCF Contacts",
  connectors_welcome_q: "+2 Hr Welcome Queue",

  // Admin
  admin_title: "Admin Control Center",
  admin_role_switcher: "Demo Role Switcher (Test Visibility)",
  admin_otp_title: "Messaging, OTP & WhatsApp Controls",
  admin_payment_title: "Premium Payment Gateway & Banking",
  admin_approvals_title: "Pending Premium Upgrade Approvals",
  admin_logs_title: "Dispute & Data Control Audit Log",
  admin_sync_now: "Sync Now",
  admin_reset_data: "Reset Demo Data",

  // Footer
  last_synced: "Last synced",
  offline_mode: "Offline Cache Active",
  save: "Save",
  cancel: "Cancel",
  delete: "Delete",
  edit: "Edit",
  close: "Close"
};

</script>
  <script>
window.KSI_LANG_HI = {
  app_name: "कोरी समाज इंडिया",
  app_tagline: "स्वागत है • एकता, परिवार और रिश्ते",
  choose_language_title: "कोरी समाज इंडिया में आपका स्वागत है",
  choose_language_sub: "आगे बढ़ने के लिए कृपया अपनी पसंदीदा भाषा चुनें",
  lang_en: "English",
  lang_hi: "हिन्दी (Hindi)",
  continue_btn: "आगे बढ़ें",
  messaging_bar: "मैसेजिंग: केवल प्रीमियम (₹199/माह)",
  admin_contact_label: "एडमिन संपर्क",
  role_free: "फ्री मेंबर",
  role_premium: "प्रीमियम",
  role_admin: "एडमिन",
  dnd_label: "DND",
  dnd_on: "चालू",
  dnd_off: "बंद",
  nav_home: "होम",
  nav_matches: "रिश्ते और बायोडाटा",
  nav_directory: "डायरेक्टरी",
  nav_family_tree: "परिवार वृक्ष",
  nav_connectors: "कनेक्टर्स",
  nav_admin: "एडमिन",
  nav_extras: "समाज हब",

  // Home
  hero_title: "पूरे भारत में कोरी समाज को जोड़ता मंच",
  hero_sub: "सत्यापित डायरेक्टरी, वैवाहिक बायोडाटा, परिवार वृक्ष और क्षेत्रीय नेतृत्व",
  search_by_pin_state: "पिन कोड या स्थान से सदस्य खोजें",
  pin_placeholder: "6 अंकों का पिन दर्ज करें (जैसे 284001)",
  lookup_pin: "पिन से भरें",
  state_label: "राज्य",
  district_label: "जिला",
  city_label: "शहर",
  tahsil_label: "तहसील / ब्लॉक",
  gram_label: "ग्राम / मोहल्ला",
  search_members_btn: "सदस्य खोजें",
  clear_filters: "साफ़ करें",
  inspiration_title: "हमारे प्रेरणास्रोत",
  jhalkari_name: "वीरांगना झलकारी बाई कोरी",
  jhalkari_desc: "1857 के स्वतंत्रता संग्राम में अदम्य साहस, बलिदान और कोरी समाज के गौरव की प्रतीक।",
  ambedkar_name: "भारत रत्न डॉ. बी.आर. अम्बेडकर",
  ambedkar_desc: "भारतीय संविधान के शिल्पकार, समानता, शिक्षा और सामाजिक न्याय के महानायक।",
  suvichar_title: "दैनिक सुविचार",
  news_title: "सामाजिक समाचार और अपडेट",
  upgrade_banner_title: "प्रीमियम सुविधाओं का लाभ उठाएं",
  upgrade_banner_sub: "डायरेक्ट मैसेजिंग, पूरा मोबाइल नंबर, रिश्ते भेजना, व्हाट्सएप सिंक और CSV एक्सपोर्ट अनलॉक करें।",
  upgrade_btn: "प्रीमियम में अपग्रेड करें - ₹199/माह",
  contact_admin_btn: "एडमिन से संपर्क करें",

  // Lock Modal
  lock_title: "यह सुविधा प्रीमियम सदस्यों के लिए है",
  lock_benefits: [
    "सभी सत्यापित सदस्यों के पूरे +91 मोबाइल नंबर देखें",
    "डायरेक्ट मैसेज और वैवाहिक प्रस्ताव भेजें",
    "रिश्ते और बायोडाटा में प्राथमिकता पाएं",
    "डायरेक्टरी CSV एक्सपोर्ट और कनेक्टर्स सिंक करें"
  ],

  // Leaders
  leaders_title: "राष्ट्रीय व प्रदेश नेता",
  leaders_subtitle: "राष्ट्रीय, प्रदेश एवं जिला प्रतिनिधि",
  leaders_add: "नेता जोड़ें",
  leaders_edit: "नेता संपादित करें",
  leaders_name: "नेता का नाम",
  leaders_post: "पद / दायित्व",
  leaders_city: "शहर / क्षेत्र",
  leaders_phone: "मोबाइल (+91)",
  leaders_post_national: "राष्ट्रीय नेता",
  leaders_post_state: "प्रदेश नेता",
  leaders_post_district: "जिला नेता",
  leaders_empty: "अभी कोई नेता नहीं जोड़ा गया है।",

  // Matches
  matches_title: "रिश्ते और बायोडाटा",
  create_biodata: "मेरा बायोडाटा बनाएं / संपादित करें",
  age_range: "आयु",
  education: "शिक्षा",
  profession: "व्यवसाय",
  gotra: "गोत्र",
  marital_status: "वैवाहिक स्थिति",
  send_interest: "प्रस्ताव भेजें / जुड़ें",
  interest_sent: "प्रस्ताव भेजा गया",
  privacy_blur_label: "प्रस्ताव स्वीकार होने तक फोटो धुंधली रखें",

  // Directory
  directory_title: "समाज डायरेक्टरी",
  search_dir_placeholder: "नाम, मोबाइल या KSI-ID से खोजें...",
  sort_new: "नए पहले",
  sort_old: "पुराने पहले",
  sort_relevance: "प्रासंगिकता",
  sort_popular: "लोकप्रिय",
  add_member: "सदस्य जोड़ें",
  export_csv: "CSV एक्सपोर्ट",
  import_csv: "CSV इम्पोर्ट",
  bulk_hide: "चयनित छुपाएं",
  bulk_delete: "चयनित हटाएं",

  // Family Tree
  tree_title: "परिवार वृक्ष निर्माण",
  tree_select_member: "सदस्य चुनें",
  tree_add_relative: "रिश्तेदार जोड़ें",
  tree_no_parents: "अभी कोई माता-पिता लिंक नहीं हैं",
  tree_aadhaar_label: "आधार (वैकल्पिक, मास्क्ड XXXX-XXXX-1234)",

  // Connectors
  connectors_title: "समाज कनेक्टर्स और बल्क सिंक",
  connectors_wa: "व्हाट्सएप ग्रुप (एडमिन सिंक)",
  connectors_fb: "फेसबुक पेज",
  connectors_ig: "इंस्टाग्राम",
  connectors_bulk: "बल्क सदस्य इम्पोर्ट (नाम, मोबाइल आवश्यक)",
  connectors_vcf: ".VCF कॉन्टैक्ट डाउनलोड करें",
  connectors_welcome_q: "+2 घंटे वेलकम कतार",

  // Admin
  admin_title: "एडमिन कंट्रोल सेंटर",
  admin_role_switcher: "डेमो रोल स्विचर (दृश्यता जांचें)",
  admin_otp_title: "मैसेजिंग, OTP और व्हाट्सएप नियंत्रण",
  admin_payment_title: "प्रीमियम पेमेंट गेटवे और बैंकिंग",
  admin_approvals_title: "लंबित प्रीमियम अपग्रेड अनुरोध",
  admin_logs_title: "विवाद और डेटा नियंत्रण ऑडिट लॉग",
  admin_sync_now: "अभी सिंक करें",
  admin_reset_data: "डेटा रीसेट करें",

  // Footer
  last_synced: "अंतिम सिंक",
  offline_mode: "ऑफलाइन कैश सक्रिय",
  save: "सहेजें",
  cancel: "रद्द करें",
  delete: "हटाएं",
  edit: "संपादित करें",
  close: "बंद करें"
};

</script>
  <script>
window.KSI_SEED_DATA = {
  locations: [
    { pin: "284001", state: "Uttar Pradesh", district: "Jhansi", city: "Jhansi", tahsil: "Jhansi", gram: "Sadar Bazar" },
    { pin: "284205", state: "Uttar Pradesh", district: "Jhansi", city: "Mauranipur", tahsil: "Mauranipur", gram: "Kachneo" },
    { pin: "208001", state: "Uttar Pradesh", district: "Kanpur Nagar", city: "Kanpur", tahsil: "Kanpur Sadar", gram: "Geeta Nagar" },
    { pin: "282001", state: "Uttar Pradesh", district: "Agra", city: "Agra", tahsil: "Agra", gram: "Shahganj" },
    { pin: "226001", state: "Uttar Pradesh", district: "Lucknow", city: "Lucknow", tahsil: "Lucknow", gram: "Hazratganj" },
    { pin: "474001", state: "Madhya Pradesh", district: "Gwalior", city: "Gwalior", tahsil: "Gwalior", gram: "Sikander Kampoo" },
    { pin: "462001", state: "Madhya Pradesh", district: "Bhopal", city: "Bhopal", tahsil: "Huzur", gram: "Pari Bazar" },
    { pin: "452001", state: "Madhya Pradesh", district: "Indore", city: "Indore", tahsil: "Indore", gram: "Palasiya" },
    { pin: "482001", state: "Madhya Pradesh", district: "Jabalpur", city: "Jabalpur", tahsil: "Jabalpur", gram: "Milloniganj" },
    { pin: "492001", state: "Chhattisgarh", district: "Raipur", city: "Raipur", tahsil: "Raipur", gram: "Sadar Bazar" },
    { pin: "495001", state: "Chhattisgarh", district: "Bilaspur", city: "Bilaspur", tahsil: "Bilaspur", gram: "Civil Lines" },
    { pin: "110001", state: "Delhi", district: "Central Delhi", city: "New Delhi", tahsil: "Connaught Place", gram: "Baroda House" },
    { pin: "302001", state: "Rajasthan", district: "Jaipur", city: "Jaipur", tahsil: "Jaipur", gram: "Johari Bazar" },
    { pin: "400001", state: "Maharashtra", district: "Mumbai", city: "Mumbai", tahsil: "Mumbai City", gram: "Fort" },
    { pin: "800001", state: "Bihar", district: "Patna", city: "Patna", tahsil: "Patna Sadar", gram: "Kankarbagh" }
  ],
  members: [
    {
      id: "KSI-1001", name: "Rajesh Kumar Kori", mobile: "9826101001", gender: "Male", dob: "1994-05-14",
      state: "Uttar Pradesh", district: "Jhansi", city: "Jhansi", tahsil: "Jhansi", gram: "Sadar Bazar", pin: "284001",
      education: "B.Tech (CSE)", profession: "Software Engineer", gotra: "Kabir", maritalStatus: "Unmarried",
      photo: "", status: "Verified", role: "Premium", createdAt: "2026-11-15T10:30:00Z", popular: 42,
      bio: "Working in Bengaluru, family settled in Jhansi. Values education and community service.", blurPhoto: false
    },
    {
      id: "KSI-1002", name: "Priya Kori", mobile: "9826101002", gender: "Female", dob: "1997-08-22",
      state: "Madhya Pradesh", district: "Gwalior", city: "Gwalior", tahsil: "Gwalior", gram: "Sikander Kampoo", pin: "474001",
      education: "M.Sc. Mathematics", profession: "Government Teacher", gotra: "Shakyawar", maritalStatus: "Unmarried",
      photo: "", status: "Verified", role: "Free", createdAt: "2026-11-18T14:20:00Z", popular: 38,
      bio: "Teaching in Gwalior Govt Higher Secondary School. Respects family traditions.", blurPhoto: true
    },
    {
      id: "KSI-1003", name: "Mahendra Singh Kori", mobile: "9826101003", gender: "Male", dob: "1968-03-10",
      state: "Uttar Pradesh", district: "Jhansi", city: "Jhansi", tahsil: "Jhansi", gram: "Sadar Bazar", pin: "284001",
      education: "B.A.", profession: "Textile Business", gotra: "Kabir", maritalStatus: "Married",
      photo: "", status: "Verified", role: "Premium", createdAt: "2026-11-10T09:00:00Z", popular: 55,
      bio: "Active social worker in Jhansi Samaj Mandal.", blurPhoto: false
    },
    {
      id: "KSI-1004", name: "Sunita Devi Kori", mobile: "9826101004", gender: "Female", dob: "1972-11-02",
      state: "Uttar Pradesh", district: "Jhansi", city: "Jhansi", tahsil: "Jhansi", gram: "Sadar Bazar", pin: "284001",
      education: "M.A. Hindi", profession: "Homemaker & Mahila Mandal", gotra: "Mahawar", maritalStatus: "Married",
      photo: "", status: "Verified", role: "Free", createdAt: "2026-11-11T09:15:00Z", popular: 31,
      bio: "Leading women's self-help initiatives in Jhansi.", blurPhoto: false
    },
    {
      id: "KSI-1005", name: "Ankit Kori", mobile: "9826101005", gender: "Male", dob: "1996-01-19",
      state: "Chhattisgarh", district: "Raipur", city: "Raipur", tahsil: "Raipur", gram: "Sadar Bazar", pin: "492001",
      education: "MBA Finance", profession: "Bank Manager (SBI)", gotra: "Mahawar", maritalStatus: "Unmarried",
      photo: "", status: "Verified", role: "Free", createdAt: "2026-11-25T11:45:00Z", popular: 29,
      bio: "Posted in Raipur. Looking for an educated, caring partner.", blurPhoto: false
    },
    {
      id: "KSI-1006", name: "Neha Kori", mobile: "9826101006", gender: "Female", dob: "1998-12-04",
      state: "Uttar Pradesh", district: "Kanpur Nagar", city: "Kanpur", tahsil: "Kanpur Sadar", gram: "Geeta Nagar", pin: "208001",
      education: "BDS (Dentist)", profession: "Dental Surgeon", gotra: "Verma", maritalStatus: "Unmarried",
      photo: "", status: "Verified", role: "Premium", createdAt: "2026-12-01T08:00:00Z", popular: 47,
      bio: "Running own dental clinic in Kanpur.", blurPhoto: true
    },
    {
      id: "KSI-1007", name: "Deepak Kumar Kori", mobile: "9826101007", gender: "Male", dob: "1993-07-09",
      state: "Madhya Pradesh", district: "Bhopal", city: "Bhopal", tahsil: "Huzur", gram: "Pari Bazar", pin: "462001",
      education: "LLB", profession: "Advocate High Court", gotra: "Koli", maritalStatus: "Unmarried",
      photo: "", status: "Details Pending", role: "Free", createdAt: "2026-12-03T16:10:00Z", popular: 19,
      bio: "Practicing advocate in Bhopal & Jabalpur.", blurPhoto: false
    },
    {
      id: "KSI-1008", name: "Kavita Kori", mobile: "9826101008", gender: "Female", dob: "1999-04-27",
      state: "Delhi", district: "Central Delhi", city: "New Delhi", tahsil: "Connaught Place", gram: "Baroda House", pin: "110001",
      education: "B.Com (Hons), CA Inter", profession: "Audit Associate", gotra: "Kabir", maritalStatus: "Unmarried",
      photo: "", status: "Verified", role: "Free", createdAt: "2026-12-06T12:00:00Z", popular: 25,
      bio: "Working in New Delhi, native of Agra.", blurPhoto: false
    }
  ],
  treeLinks: [
    { id: "TR-1", fromId: "KSI-1001", toId: "KSI-1003", relation: "Father", aadhaarMasked: "XXXX-XXXX-4821" },
    { id: "TR-2", fromId: "KSI-1001", toId: "KSI-1004", relation: "Mother", aadhaarMasked: "XXXX-XXXX-9104" },
    { id: "TR-3", fromId: "KSI-1003", toId: "KSI-1004", relation: "Spouse", aadhaarMasked: "" }
  ],
  leaders: [
    { id: "LD-1", name: "Shri Rameshwar Dayal Kori", post: "Rashtriya Leader", city: "New Delhi", phone: "9811001122" },
    { id: "LD-2", name: "Smt. Meena Devi Kori", post: "Pradesh Leader", city: "Jhansi, UP", phone: "9415002233" },
    { id: "LD-3", name: "Shri Devendra Kori", post: "Zila Leader", city: "Raipur, CG", phone: "9827003344" }
  ],
  suvicharList: [
    { hi: "शिक्षा वह शेरनी का दूध है, जो पिएगा वह दहाड़ेगा। — डॉ. बी.आर. अम्बेडकर", en: "Education is the milk of a lioness; whoever drinks it will roar. — Dr. B.R. Ambedkar" },
    { hi: "संगठन में ही शक्ति है; एकता से हर समाज आगे बढ़ता है।", en: "Strength lies in unity; every community rises together." },
    { hi: "साहस और स्वाभिमान ही सच्ची पहचान है। — वीरांगना झलकारी बाई कोरी", en: "Courage and self-respect are our true identity. — Veerangana Jhalkari Bai Kori" }
  ],
  news: [
    { id: "NW-1", date: "2026-12-08", titleHi: "अखिल भारतीय कोरी समाज परिचय सम्मेलन — झांसी", titleEn: "All India Kori Samaj Parichay Sammelan — Jhansi", body: "Registration open for 2027 annual matrimonial & youth career meet at Jhansi." },
    { id: "NW-2", date: "2026-12-05", titleHi: "छात्रवृत्ति एवं प्रतियोगी परीक्षा मार्गदर्शन शिविर", titleEn: "Scholarship & Competitive Exam Guidance Camp", body: "Free UPSC/SSC mentorship batch starting next Sunday in Kanpur, Bhopal, and Raipur." },
    { id: "NW-3", date: "2026-12-01", titleHi: "डिजिटल परिवार वृक्ष अभियान शुरू", titleEn: "Digital Family Tree Drive Launched", body: "Link your parents and siblings via KSI-ID to preserve family heritage across India." }
  ],
  connectors: [
    { id: "CN-1", platform: "WhatsApp", name: "Kori Samaj UP-MP Official Group", url: "https://chat.whatsapp.com/KoriSamajUPMP", syncedCount: 142, permission: true, lastSync: "2026-12-08 18:30" },
    { id: "CN-2", platform: "Facebook", name: "Kori Samaj India Samiti Page", url: "https://facebook.com/KoriSamajIndia", syncedCount: 89, permission: true, lastSync: "2026-12-07 11:15" },
    { id: "CN-3", platform: "Instagram", name: "@korisamajindia_official", url: "https://instagram.com/korisamajindia_official", syncedCount: 54, permission: true, lastSync: "2026-12-06 09:40" }
  ],
  events: [
    { id: "EV-1", title: "Jhansi Parichay Sammelan 2027", date: "2027-01-24", city: "Jhansi, UP", rsvps: ["KSI-1001", "KSI-1003"] },
    { id: "EV-2", title: "Raipur Samaj Youth & Career Summit", date: "2027-02-14", city: "Raipur, CG", rsvps: ["KSI-1005"] }
  ],
  jobs: [
    { id: "JB-1", title: "Junior Accounts Officer", org: "Kori Cooperative Society", city: "Kanpur, UP", type: "Full-Time", contact: "9826101006" },
    { id: "JB-2", title: "Free NEET / JEE Coaching Scholarship", org: "Ambedkar Shiksha Kendra", city: "Bhopal, MP", type: "Education", contact: "9826101007" }
  ],
  donations: [
    { id: "DN-1", donor: "Shri Mahendra Singh Kori", amount: 5100, purpose: "Parichay Sammelan Fund", date: "2026-12-02", utr: "UTR492019283" }
  ],
  payments: [
    { id: "PAY-1", memberId: "KSI-1001", memberName: "Rajesh Kumar Kori", amount: 199, utr: "412890123456", status: "Approved", date: "2026-12-01", expiry: "2027-01-01" },
    { id: "PAY-2", memberId: "KSI-1002", memberName: "Priya Kori", amount: 199, utr: "412890654321", status: "Pending (Stuck)", date: "2026-12-08", expiry: "" }
  ],
  logs: [
    { id: "LG-1", time: "2026-12-08 18:30", actor: "Admin", action: "SYNC_CONNECTOR", detail: "Synced WhatsApp group Kori Samaj UP-MP (142 members)" },
    { id: "LG-2", time: "2026-12-08 14:15", actor: "KSI-1002", action: "PAYMENT_STUCK", detail: "Reported stuck payment UTR 412890654321 for ₹199/Monthly Premium" }
  ],
  settings: {
    adminName: "Amit Tantuway",
    adminEmail: "atantuway@gmail.com",
    adminContact: "Amit Tantuway • atantuway@gmail.com",
    upiId: "korisamajindia@upi",
    bankName: "State Bank of India",
    accountNo: "39481029384",
    ifsc: "SBIN0001234",
    gatewayLink: "https://rzp.io/l/kori-samaj-premium",
    qrDataUrl: "",
    otpLiveMode: false,
    demoOtp: "123456",
    whatsappAutoWelcome: true,
    dndGlobal: false
  }
};

</script>
  <script>
window.KsiToast = (function () {
  function show(message, type) {
    type = type || 'info';
    var root = document.getElementById('toast-root');
    if (!root) return;
    var colors = {
      success: 'bg-[#059669] text-white',
      error: 'bg-[#E11D48] text-white',
      warning: 'bg-[#FACC15] text-slate-900',
      info: 'bg-slate-900 text-white'
    };
    var el = document.createElement('div');
    el.className = (colors[type] || colors.info) + ' px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center justify-between gap-3 transition-all';
    el.innerHTML = '<span>' + escapeHtml(message) + '</span><button type="button" class="opacity-80 hover:opacity-100 font-bold">&times;</button>';
    el.querySelector('button').addEventListener('click', function () { el.remove(); });
    root.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 3800);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function openModal(html) {
    var root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = '<div id="ksi-modal-backdrop" class="fixed inset-0 z-[60] bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">' +
      '<div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 relative border border-rose-100">' +
      html + '</div></div>';
    var bd = document.getElementById('ksi-modal-backdrop');
    if (bd) {
      bd.addEventListener('click', function (e) {
        if (e.target === bd) closeModal();
      });
    }
  }

  function closeModal() {
    var root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  return { show: show, openModal: openModal, closeModal: closeModal, escapeHtml: escapeHtml };
})();

</script>
  <script>
window.KsiStore = (function () {
  var DB_NAME = 'KoriSamajIndiaDB';
  var DB_VER = 1;
  var STORE_NAME = 'app_state';
  var LS_KEY = 'ksi_app_state_v1';
  var dbInstance = null;
  var state = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getInitialState() {
    var seed = clone(window.KSI_SEED_DATA);
    return {
      version: '1.0.0',
      lang: null,
      activeTab: 'home',
      currentRole: 'Free', // 'Admin' | 'Free' | 'Premium'
      currentUserId: 'KSI-1002',
      premiumExpiry: null,
      dnd: false,
      lastSynced: null,
      locations: seed.locations,
      members: seed.members,
      treeLinks: seed.treeLinks,
      leaders: seed.leaders,
      suvicharList: seed.suvicharList,
      news: seed.news,
      connectors: seed.connectors,
      events: seed.events,
      jobs: seed.jobs,
      donations: seed.donations,
      payments: seed.payments,
      logs: seed.logs,
      welcomeQueue: [],
      interestsSent: [],
      acceptedInterests: [],
      settings: seed.settings
    };
  }

  function openIndexedDB() {
    return new Promise(function (resolve) {
      try {
        if (!window.indexedDB) return resolve(null);
        var req = indexedDB.open(DB_NAME, DB_VER);
        req.onupgradeneeded = function (e) {
          var db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = function (e) { resolve(e.target.result); };
        req.onerror = function () { resolve(null); };
      } catch (err) {
        resolve(null);
      }
    });
  }

  function readFromIDB(db) {
    return new Promise(function (resolve) {
      if (!db) return resolve(null);
      try {
        var tx = db.transaction(STORE_NAME, 'readonly');
        var st = tx.objectStore(STORE_NAME);
        var req = st.get('state');
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { resolve(null); };
      } catch (e) { resolve(null); }
    });
  }

  function writeToIDB(db, data) {
    return new Promise(function (resolve) {
      if (!db) return resolve(false);
      try {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        var st = tx.objectStore(STORE_NAME);
        st.put(data, 'state');
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      } catch (e) { resolve(false); }
    });
  }

  async function init() {
    dbInstance = await openIndexedDB();
    var saved = await readFromIDB(dbInstance);
    if (!saved) {
      try {
        var raw = localStorage.getItem(LS_KEY);
        if (raw) saved = JSON.parse(raw);
      } catch (e) { /* sandbox safe */ }
    }
    state = saved ? Object.assign(getInitialState(), saved) : getInitialState();
    try {
      var savedLang = localStorage.getItem('ksi_lang');
      if (savedLang === 'en' || savedLang === 'hi') state.lang = savedLang;
    } catch (e) {}
    await persist();
    return state;
  }

  async function persist() {
    if (!state) return;
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
      if (state.lang) localStorage.setItem('ksi_lang', state.lang);
    } catch (e) {}
    await writeToIDB(dbInstance, state);
  }

  function get() { return state; }

  function nextKsiId() {
    var maxNum = 1000;
    (state.members || []).forEach(function (m) {
      var match = /^KSI-(\d+)$/.exec(m.id || '');
      if (match) {
        var n = parseInt(match[1], 10);
        if (n > maxNum) maxNum = n;
      }
    });
    return 'KSI-' + (maxNum + 1);
  }

  function addLog(action, detail, actor) {
    var now = new Date();
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    var ts = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()) +
      ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes());
    state.logs.unshift({
      id: 'LG-' + Date.now(),
      time: ts,
      actor: actor || state.currentRole,
      action: action,
      detail: detail
    });
    if (state.logs.length > 200) state.logs.length = 200;
    persist();
  }

  function exportBackupJson() {
    return JSON.stringify(state, null, 2);
  }

  async function restoreBackupJson(jsonStr) {
    var parsed = JSON.parse(jsonStr);
    if (!parsed || !Array.isArray(parsed.members)) throw new Error('Invalid backup format');
    state = Object.assign(getInitialState(), parsed);
    await persist();
    return state;
  }

  async function resetDemoData() {
    var keepLang = state ? state.lang : 'en';
    state = getInitialState();
    state.lang = keepLang;
    await persist();
    return state;
  }

  return {
    init: init,
    get: get,
    persist: persist,
    nextKsiId: nextKsiId,
    addLog: addLog,
    exportBackupJson: exportBackupJson,
    restoreBackupJson: restoreBackupJson,
    resetDemoData: resetDemoData
  };
})();

</script>
  <script>
window.KsiAuth = (function () {
  function t(key) {
    var st = window.KsiStore.get();
    var pack = (st && st.lang === 'hi') ? window.KSI_LANG_HI : window.KSI_LANG_EN;
    return pack[key] || window.KSI_LANG_EN[key] || key;
  }

  function ensureAdminContactDefaults() {
    var st = window.KsiStore.get();
    if (!st || !st.settings) return;
    if (!st.settings.adminName) st.settings.adminName = 'Amit Tantuway';
    if (!st.settings.adminEmail) st.settings.adminEmail = 'atantuway@gmail.com';
    if (!st.settings.adminContact || st.settings.adminContact.indexOf('98261') !== -1) {
      st.settings.adminContact = st.settings.adminName + ' • ' + st.settings.adminEmail;
    }
  }

  function checkPremiumExpiry() {
    ensureAdminContactDefaults();
    var st = window.KsiStore.get();
    if (!st) return;
    if (st.currentRole === 'Premium' && st.premiumExpiry) {
      var exp = new Date(st.premiumExpiry);
      if (!isNaN(exp.getTime()) && exp.getTime() < Date.now()) {
        st.currentRole = 'Free';
        st.premiumExpiry = null;
        window.KsiStore.addLog('PREMIUM_EXPIRED', 'Auto-downgraded to Free Member after 1 month expiry', 'System');
        window.KsiStore.persist();
      }
    }
  }

  // STRICT ROLE CHECK: When Admin is active, skip ALL premium checks & hide ALL premium UI
  function isAdmin() {
    var st = window.KsiStore.get();
    return !!(st && st.currentRole === 'Admin');
  }

  function isPremium() {
    checkPremiumExpiry();
    var st = window.KsiStore.get();
    if (!st) return false;
    return st.currentRole === 'Admin' || st.currentRole === 'Premium';
  }

  function isFreeMember() {
    checkPremiumExpiry();
    var st = window.KsiStore.get();
    return !!(st && st.currentRole === 'Free');
  }

  function setRole(role) {
    var st = window.KsiStore.get();
    if (!st) return;
    st.currentRole = role;
    if (role === 'Premium' && !st.premiumExpiry) {
      var d = new Date();
      d.setMonth(d.getMonth() + 1);
      st.premiumExpiry = d.toISOString().slice(0, 10);
    }
    if (role !== 'Admin' && st.activeTab === 'admin') {
      st.activeTab = 'home';
    }
    window.KsiStore.persist();
    if (window.KsiApp) window.KsiApp.renderAll();
  }

  function maskMobile(mobile) {
    var s = String(mobile || '');
    if (s.length < 6) return '+91 ******';
    return '+91 ' + s.slice(0, 2) + '*** **' + s.slice(-3);
  }

  function displayMobile(mobile) {
    if (isAdmin() || isPremium()) {
      return '+91 ' + String(mobile || '');
    }
    return maskMobile(mobile);
  }

  function requirePremium(featureName, onUnlocked) {
    if (isAdmin() || isPremium()) {
      if (typeof onUnlocked === 'function') onUnlocked();
      return true;
    }
    showLockModal(featureName);
    return false;
  }

  function showLockModal(featureName) {
    ensureAdminContactDefaults();
    var esc = window.KsiToast.escapeHtml;
    var st = window.KsiStore.get();
    var benefits = (st.lang === 'hi' ? window.KSI_LANG_HI.lock_benefits : window.KSI_LANG_EN.lock_benefits) || [];
    var html = '<div class="flex items-start justify-between gap-3 mb-4">' +
      '<div class="flex items-center gap-3">' +
        '<div class="w-11 h-11 rounded-full bg-rose-100 text-[#E11D48] flex items-center justify-center text-xl font-bold">🔒</div>' +
        '<div><h3 class="text-lg font-bold text-slate-900">' + esc(t('lock_title')) + '</h3>' +
        (featureName ? '<p class="text-xs text-slate-500 mt-0.5">' + esc(featureName) + '</p>' : '') +
        '</div></div>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-slate-400 hover:text-slate-700 text-2xl leading-none">&times;</button>' +
      '</div>' +
      '<ul class="space-y-2 mb-5 bg-rose-50/70 p-4 rounded-xl border border-rose-100">' +
      benefits.map(function (b) {
        return '<li class="text-sm text-slate-700 flex items-center gap-2"><span class="text-[#059669] font-bold">✓</span><span>' + esc(b) + '</span></li>';
      }).join('') +
      '</ul>' +
      '<div class="flex flex-col sm:flex-row gap-2.5">' +
        '<button type="button" onclick="window.KsiAuth.openUpgradeModal()" class="ksi-btn-primary px-4 py-2.5 text-sm flex-1">' + esc(t('upgrade_btn')) + '</button>' +
        '<button type="button" onclick="window.KsiToast.show(\'' + esc(t('admin_contact_label')) + ': ' + esc(st.settings.adminContact) + '\', \'info\')" class="px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 hover:bg-slate-50">' + esc(t('contact_admin_btn')) + '</button>' +
      '</div>';
    window.KsiToast.openModal(html);
  }

  function openUpgradeModal() {
    if (isAdmin()) return; // Never show upgrade modal to Admin
    ensureAdminContactDefaults();
    var st = window.KsiStore.get();
    var s = st.settings;
    var esc = window.KsiToast.escapeHtml;
    var qrHtml = s.qrDataUrl
      ? '<img src="' + s.qrDataUrl + '" alt="UPI QR" class="w-36 h-36 mx-auto rounded-xl border border-slate-200 object-contain" />'
      : '<div class="w-36 h-36 mx-auto rounded-xl border-2 border-dashed border-rose-200 bg-rose-50 flex flex-col items-center justify-center text-center p-2">' +
          '<span class="text-2xl">📱</span><span class="text-[11px] font-semibold text-rose-800 mt-1">UPI QR</span><span class="text-[10px] text-slate-500">' + esc(s.upiId) + '</span></div>';

    var html = '<div class="flex items-center justify-between mb-4">' +
      '<h3 class="text-lg font-bold text-slate-900">Upgrade to Premium — ₹199/Monthly</h3>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-slate-400 hover:text-slate-700 text-2xl leading-none">&times;</button>' +
      '</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">' +
        '<div class="bg-slate-50 rounded-xl p-4 border border-slate-200 text-center">' +
          qrHtml +
          '<p class="text-xs font-semibold text-slate-700 mt-2">UPI ID: <span class="text-[#E11D48]">' + esc(s.upiId) + '</span></p>' +
          (s.gatewayLink ? '<a href="' + esc(s.gatewayLink) + '" target="_blank" rel="noopener noreferrer" class="inline-block mt-2 text-xs font-semibold text-[#059669] underline">Pay via Payment Gateway ↗</a>' : '') +
        '</div>' +
        '<div class="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs space-y-1.5">' +
          '<p class="font-bold text-slate-800 text-sm mb-2">Bank Transfer Details</p>' +
          '<p><span class="text-slate-500">Bank:</span> <span class="font-semibold">' + esc(s.bankName) + '</span></p>' +
          '<p><span class="text-slate-500">Account No:</span> <span class="font-semibold">' + esc(s.accountNo) + '</span></p>' +
          '<p><span class="text-slate-500">IFSC:</span> <span class="font-semibold">' + esc(s.ifsc) + '</span></p>' +
          '<p><span class="text-slate-500">Amount:</span> <span class="font-bold text-[#059669]">₹199 (1 Month Validity)</span></p>' +
          '<p class="text-[11px] text-emerald-700 pt-1">✓ Instant auto-approval on successful payment</p>' +
        '</div>' +
      '</div>' +
      '<form id="ksi-upgrade-form" class="space-y-3">' +
        '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Enter UTR / Transaction ID *</label>' +
        '<input id="ksi-utr-input" required placeholder="e.g. 412890987654" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400" /></div>' +
        '<label class="flex items-center gap-2 text-xs text-slate-600">' +
          '<input id="ksi-pay-stuck" type="checkbox" class="w-4 h-4 accent-[#E11D48]" />' +
          '<span>Payment stuck / unsuccessful / not confirmed? (Send to Admin Pending Approval)</span>' +
        '</label>' +
        '<div class="flex gap-2 justify-end">' +
          '<button type="button" onclick="window.KsiToast.closeModal()" class="px-4 py-2 text-sm rounded-xl border border-slate-200">Cancel</button>' +
          '<button type="submit" class="ksi-btn-success px-5 py-2 text-sm">Confirm & Upgrade</button>' +
        '</div>' +
      '</form>';

    window.KsiToast.openModal(html);
    var form = document.getElementById('ksi-upgrade-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var utr = (document.getElementById('ksi-utr-input').value || '').trim();
        var isStuck = !!(document.getElementById('ksi-pay-stuck') && document.getElementById('ksi-pay-stuck').checked);
        if (utr.length < 6) {
          window.KsiToast.show('Please enter a valid UTR / Transaction ID', 'error');
          return;
        }
        var currentMember = st.members.find(function (m) { return m.id === st.currentUserId; }) || { id: st.currentUserId, name: 'Member' };

        if (isStuck) {
          // Only stuck/unsuccessful/unreceived payments go to Admin Pending Approval
          st.payments.unshift({
            id: 'PAY-' + Date.now(),
            memberId: currentMember.id,
            memberName: currentMember.name,
            amount: 199,
            utr: utr,
            status: 'Pending (Stuck)',
            date: new Date().toISOString().slice(0, 10),
            expiry: ''
          });
          window.KsiStore.addLog('PAYMENT_STUCK', 'Stuck payment UTR ' + utr + ' sent to Admin for verification', currentMember.id);
          window.KsiStore.persist();
          window.KsiToast.closeModal();
          window.KsiToast.show('Sent to Admin (' + s.adminName + ') for verification.', 'warning');
        } else {
          // Successful payment -> Automatically approved to Premium Member
          var exp = new Date();
          exp.setMonth(exp.getMonth() + 1);
          var expStr = exp.toISOString().slice(0, 10);
          st.payments.unshift({
            id: 'PAY-' + Date.now(),
            memberId: currentMember.id,
            memberName: currentMember.name,
            amount: 199,
            utr: utr,
            status: 'Approved',
            date: new Date().toISOString().slice(0, 10),
            expiry: expStr
          });
          if (currentMember) currentMember.role = 'Premium';
          st.currentRole = 'Premium';
          st.premiumExpiry = expStr;
          window.KsiStore.addLog('AUTO_APPROVE_PREMIUM', 'Auto-approved ' + currentMember.id + ' (UTR ' + utr + ') until ' + expStr, 'System');
          window.KsiStore.persist();
          window.KsiToast.closeModal();
          window.KsiToast.show('Payment successful! You are now a Premium Member until ' + expStr, 'success');
        }
        if (window.KsiApp) window.KsiApp.renderAll();
      });
    }
  }

  return {
    t: t,
    isAdmin: isAdmin,
    isPremium: isPremium,
    isFreeMember: isFreeMember,
    setRole: setRole,
    displayMobile: displayMobile,
    requirePremium: requirePremium,
    showLockModal: showLockModal,
    openUpgradeModal: openUpgradeModal,
    checkPremiumExpiry: checkPremiumExpiry
  };
})();

</script>
  <script>
window.KsiLocation = (function () {
  // Verified Pan-India dataset covering all 28 States & 8 Union Territories
  var PAN_INDIA_LOCATIONS = [
    { pin: "520001", state: "Andhra Pradesh", district: "Krishna", city: "Vijayawada", tahsil: "Vijayawada (Urban)", gram: "Vijayawada H.O." },
    { pin: "791111", state: "Arunachal Pradesh", district: "Papum Pare", city: "Itanagar", tahsil: "Itanagar", gram: "Itanagar H.O." },
    { pin: "781001", state: "Assam", district: "Kamrup", city: "Guwahati", tahsil: "GMC", gram: "Guwahati G.P.O." },
    { pin: "800001", state: "Bihar", district: "Patna", city: "Patna", tahsil: "Phulwari", gram: "Patna G.P.O." },
    { pin: "492001", state: "Chhattisgarh", district: "Raipur", city: "Raipur", tahsil: "Raipur", gram: "Raipur H.O." },
    { pin: "495001", state: "Chhattisgarh", district: "Bilaspur", city: "Bilaspur", tahsil: "Bilaspur", gram: "Civil Lines" },
    { pin: "403001", state: "Goa", district: "North Goa", city: "Panaji", tahsil: "Tiswadi", gram: "Altinho (Panaji)" },
    { pin: "380001", state: "Gujarat", district: "Ahmedabad", city: "Ahmedabad", tahsil: "Ahmadabad City", gram: "Ahmedabad G.P.O." },
    { pin: "122001", state: "Haryana", district: "Gurugram", city: "Gurugram", tahsil: "Sadar Bazar", gram: "Gurgaon H.O." },
    { pin: "171001", state: "Himachal Pradesh", district: "Shimla", city: "Shimla", tahsil: "Shimla Urban", gram: "Shimla G.P.O." },
    { pin: "834001", state: "Jharkhand", district: "Ranchi", city: "Ranchi", tahsil: "Ranchi", gram: "Ranchi G.P.O." },
    { pin: "560001", state: "Karnataka", district: "Bengaluru", city: "Bengaluru", tahsil: "Bengaluru North", gram: "Bengaluru G.P.O." },
    { pin: "695001", state: "Kerala", district: "Thiruvananthapuram", city: "Thiruvananthapuram", tahsil: "Thiruvananthapuram", gram: "Thiruvananthapuram G.P.O." },
    { pin: "462001", state: "Madhya Pradesh", district: "Bhopal", city: "Bhopal", tahsil: "Huzur", gram: "Bhopal G.P.O." },
    { pin: "474001", state: "Madhya Pradesh", district: "Gwalior", city: "Gwalior", tahsil: "Gwalior", gram: "Sikander Kampoo" },
    { pin: "452001", state: "Madhya Pradesh", district: "Indore", city: "Indore", tahsil: "Indore", gram: "Palasiya" },
    { pin: "482001", state: "Madhya Pradesh", district: "Jabalpur", city: "Jabalpur", tahsil: "Jabalpur", gram: "Milloniganj" },
    { pin: "400001", state: "Maharashtra", district: "Mumbai", city: "Mumbai", tahsil: "Mumbai", gram: "Mumbai G.P.O." },
    { pin: "795001", state: "Manipur", district: "Imphal West", city: "Imphal", tahsil: "Imphal West-I", gram: "Imphal H.O." },
    { pin: "793001", state: "Meghalaya", district: "East Khasi Hills", city: "Shillong", tahsil: "Shillong", gram: "Shillong G.P.O." },
    { pin: "796001", state: "Mizoram", district: "Aizawl", city: "Aizawl", tahsil: "Tlangnuam", gram: "Aizawl H.O." },
    { pin: "797001", state: "Nagaland", district: "Kohima", city: "Kohima", tahsil: "Kohima", gram: "Kohima H.O." },
    { pin: "751001", state: "Odisha", district: "Khordha", city: "Bhubaneswar", tahsil: "Bhubaneswar", gram: "Bhubaneswar G.P.O." },
    { pin: "141001", state: "Punjab", district: "Ludhiana", city: "Ludhiana", tahsil: "Bharat Nagar Chowk", gram: "Ludhiana H.O." },
    { pin: "302001", state: "Rajasthan", district: "Jaipur", city: "Jaipur", tahsil: "Jaipur", gram: "Jaipur G.P.O." },
    { pin: "737101", state: "Sikkim", district: "East Sikkim", city: "Gangtok", tahsil: "Gangtok", gram: "Gangtok H.O." },
    { pin: "600001", state: "Tamil Nadu", district: "Chennai", city: "Chennai", tahsil: "Chennai", gram: "Chennai G.P.O." },
    { pin: "500001", state: "Telangana", district: "Hyderabad", city: "Hyderabad", tahsil: "Hyderabad", gram: "Hyderabad G.P.O." },
    { pin: "799001", state: "Tripura", district: "West Tripura", city: "Agartala", tahsil: "Sadar", gram: "Agartala H.O." },
    { pin: "226001", state: "Uttar Pradesh", district: "Lucknow", city: "Lucknow", tahsil: "Lucknow", gram: "Secretariat Lucknow S.O." },
    { pin: "284001", state: "Uttar Pradesh", district: "Jhansi", city: "Jhansi", tahsil: "Jhansi", gram: "Sadar Bazar" },
    { pin: "284205", state: "Uttar Pradesh", district: "Jhansi", city: "Mauranipur", tahsil: "Mauranipur", gram: "Kachneo" },
    { pin: "208001", state: "Uttar Pradesh", district: "Kanpur Nagar", city: "Kanpur", tahsil: "Kanpur Sadar", gram: "Geeta Nagar" },
    { pin: "282001", state: "Uttar Pradesh", district: "Agra", city: "Agra", tahsil: "Agra", gram: "Shahganj" },
    { pin: "248001", state: "Uttarakhand", district: "Dehradun", city: "Dehradun", tahsil: "Dehradun", gram: "Dehradun G.P.O." },
    { pin: "700001", state: "West Bengal", district: "Kolkata", city: "Kolkata", tahsil: "Kolkata", gram: "Kolkata G.P.O." },
    { pin: "744101", state: "Andaman and Nicobar Islands", district: "South Andaman", city: "Port Blair", tahsil: "Port Blair", gram: "Port Blair H.O." },
    { pin: "160017", state: "Chandigarh", district: "Chandigarh", city: "Chandigarh", tahsil: "Chandigarh", gram: "Chandigarh G.P.O." },
    { pin: "396230", state: "Dadra and Nagar Haveli and Daman and Diu", district: "Dadra and Nagar Haveli", city: "Silvassa", tahsil: "Dadra and Nagar Haveli", gram: "Silvassa S.O." },
    { pin: "110001", state: "Delhi", district: "Central Delhi", city: "New Delhi", tahsil: "New Delhi", gram: "Connaught Place S.O." },
    { pin: "190001", state: "Jammu and Kashmir", district: "Srinagar", city: "Srinagar", tahsil: "Srinagar", gram: "Srinagar G.P.O." },
    { pin: "194101", state: "Ladakh", district: "Leh", city: "Leh", tahsil: "Leh", gram: "Leh H.O." },
    { pin: "682555", state: "Lakshadweep", district: "Lakshadweep", city: "Kavaratti", tahsil: "Lakshadweep", gram: "Kavaratti" },
    { pin: "605001", state: "Puducherry", district: "Puducherry", city: "Puducherry", tahsil: "Puducherry", gram: "Botanical Garden S.O. (Puducherry)" }
  ];

  function getAll() {
    var st = window.KsiStore && window.KsiStore.get ? window.KsiStore.get() : null;
    var storeList = (st && Array.isArray(st.locations)) ? st.locations : [];
    var merged = [];
    var seen = {};
    PAN_INDIA_LOCATIONS.concat(storeList).forEach(function (row) {
      if (!row || !row.pin) return;
      var key = row.pin + '|' + (row.gram || '');
      if (!seen[key]) {
        seen[key] = true;
        merged.push(row);
      }
    });
    return merged;
  }

  function uniqueValues(list, key, filters) {
    var seen = {};
    var out = [];
    list.forEach(function (row) {
      var match = true;
      Object.keys(filters || {}).forEach(function (fk) {
        if (filters[fk] && row[fk] !== filters[fk]) match = false;
      });
      if (match && row[key] && !seen[row[key]]) {
        seen[row[key]] = true;
        out.push(row[key]);
      }
    });
    return out.sort();
  }

  function getStates() { return uniqueValues(getAll(), 'state', {}); }
  function getDistricts(state) { return uniqueValues(getAll(), 'district', { state: state }); }
  function getCities(state, district) { return uniqueValues(getAll(), 'city', { state: state, district: district }); }
  function getTahsils(state, district, city) { return uniqueValues(getAll(), 'tahsil', { state: state, district: district, city: city }); }
  function getGrams(state, district, city, tahsil) { return uniqueValues(getAll(), 'gram', { state: state, district: district, city: city, tahsil: tahsil }); }

  async function lookupPin(pin) {
    var clean = String(pin || '').replace(/\D/g, '').slice(0, 6);
    if (clean.length !== 6) return null;

    var list = getAll();
    var cached = list.find(function (r) { return r.pin === clean; });
    if (cached) return cached;

    try {
      var res = await fetch('https://api.postalpincode.in/pincode/' + clean);
      if (res.ok) {
        var data = await res.json();
        if (Array.isArray(data) && data[0] && data[0].Status === 'Success' && Array.isArray(data[0].PostOffice) && data[0].PostOffice.length > 0) {
          var st = window.KsiStore && window.KsiStore.get ? window.KsiStore.get() : null;
          var added = [];
          data[0].PostOffice.forEach(function (po) {
            var entry = {
              pin: clean,
              state: po.State || '',
              district: po.District || '',
              city: po.Region || po.Division || po.District || '',
              tahsil: po.Block || po.Taluk || po.District || '',
              gram: po.Name || ''
            };
            added.push(entry);
            if (st && Array.isArray(st.locations)) {
              st.locations.push(entry);
            }
          });
          if (st && window.KsiStore.persist) window.KsiStore.persist();
          return added[0];
        }
      }
    } catch (e) {
      // Offline or blocked — fall back gracefully
    }
    return null;
  }

  async function searchByPlaceName(placeName) {
    var q = String(placeName || '').trim();
    if (q.length < 3) return [];
    try {
      var res = await fetch('https://api.postalpincode.in/postoffice/' + encodeURIComponent(q));
      if (res.ok) {
        var data = await res.json();
        if (Array.isArray(data) && data[0] && data[0].Status === 'Success' && Array.isArray(data[0].PostOffice)) {
          return data[0].PostOffice.map(function (po) {
            return {
              pin: po.Pincode || '',
              state: po.State || '',
              district: po.District || '',
              city: po.Region || po.Division || po.District || '',
              tahsil: po.Block || po.Taluk || po.District || '',
              gram: po.Name || ''
            };
          });
        }
      }
    } catch (e) {}
    return [];
  }

  return {
    getAll: getAll,
    getStates: getStates,
    getDistricts: getDistricts,
    getCities: getCities,
    getTahsils: getTahsils,
    getGrams: getGrams,
    lookupPin: lookupPin,
    searchByPlaceName: searchByPlaceName
  };
})();

</script>
  <script>
window.KsiSync = (function () {
  var timer = null;

  function formatDateTime(d) {
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    return pad(d.getDate()) + '-' + pad(d.getMonth() + 1) + '-' + d.getFullYear() + ' ' +
      pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function getDailySuvichar() {
    var st = window.KsiStore.get();
    var list = (st && st.suvicharList && st.suvicharList.length) ? st.suvicharList : [];
    if (!list.length) return { hi: '', en: '' };
    var dayIdx = Math.floor(Date.now() / 86400000) % list.length;
    return list[dayIdx];
  }

  async function syncNow(manual) {
    var st = window.KsiStore.get();
    if (!st) return;
    // Try a lightweight live PIN check if online to refresh cache
    if (navigator.onLine) {
      try {
        await window.KsiLocation.lookupPin('284001');
      } catch (e) {}
    }
    st.lastSynced = formatDateTime(new Date());
    if (manual) {
      window.KsiStore.addLog('DAILY_SYNC', 'Manual sync completed at ' + st.lastSynced, 'Admin');
    }
    await window.KsiStore.persist();
    if (window.KsiApp) window.KsiApp.renderFooter();
    return st.lastSynced;
  }

  function startScheduler() {
    var st = window.KsiStore.get();
    if (!st.lastSynced) {
      syncNow(false);
    }
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      syncNow(false);
    }, 24 * 60 * 60 * 1000);
  }

  return {
    syncNow: syncNow,
    startScheduler: startScheduler,
    getDailySuvichar: getDailySuvichar
  };
})();

</script>
  <script>
window.KsiLeaders = (function () {
  function getInitials(name) {
    return String(name || 'L').split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) {
      return w[0].toUpperCase();
    }).join('');
  }

  function renderInto(containerId) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var isAdmin = window.KsiAuth.isAdmin();
    var leaders = st.leaders || [];

    var gridCols = leaders.length === 1
      ? 'grid-cols-1 max-w-md'
      : (leaders.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3');

    var cardsHtml = leaders.length === 0
      ? '<div class="text-center py-8 text-sm text-slate-500 bg-rose-50/50 rounded-xl border border-dashed border-rose-200">' + esc(t('leaders_empty')) + '</div>'
      : '<div class="grid ' + gridCols + ' gap-4">' + leaders.map(function (ld) {
        return '<div class="bg-rose-50/50 border border-rose-100 rounded-2xl p-4 flex items-center gap-3.5 justify-between">' +
          '<div class="flex items-center gap-3 min-w-0">' +
            '<div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#881337] to-[#E11D48] text-white font-bold flex items-center justify-center shrink-0 shadow-sm">' + esc(getInitials(ld.name)) + '</div>' +
            '<div class="min-w-0">' +
              '<h4 class="font-bold text-slate-900 text-sm truncate">' + esc(ld.name) + '</h4>' +
              '<span class="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FACC15]/30 text-amber-950 mt-0.5">' + esc(ld.post) + '</span>' +
              '<p class="text-xs text-slate-600 mt-1 truncate">📍 ' + esc(ld.city) + ' • 📞 ' + esc(window.KsiAuth.displayMobile(ld.phone)) + '</p>' +
            '</div>' +
          '</div>' +
          (isAdmin
            ? '<div class="flex flex-col gap-1 shrink-0">' +
                '<button type="button" onclick="window.KsiLeaders.openFormModal(\'' + esc(ld.id) + '\')" class="text-xs px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 font-medium">' + esc(t('edit')) + '</button>' +
                '<button type="button" onclick="window.KsiLeaders.removeLeader(\'' + esc(ld.id) + '\')" class="text-xs px-2.5 py-1 rounded-lg bg-rose-100 text-[#E11D48] hover:bg-rose-200 font-medium">' + esc(t('delete')) + '</button>' +
              '</div>'
            : '') +
        '</div>';
      }).join('') + '</div>';

    el.innerHTML = '<div class="ksi-card p-5">' +
      '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">' +
        '<div>' +
          '<h3 class="text-base sm:text-lg font-bold text-[#881337]">' + esc(t('leaders_title')) + '</h3>' +
          '<p class="text-xs text-slate-500">' + esc(t('leaders_subtitle')) + '</p>' +
        '</div>' +
        (isAdmin
          ? '<button type="button" onclick="window.KsiLeaders.openFormModal()" class="ksi-btn-primary px-3.5 py-2 text-xs sm:text-sm">+ ' + esc(t('leaders_add')) + '</button>'
          : '') +
      '</div>' +
      cardsHtml +
    '</div>';
  }

  function openFormModal(leaderId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var existing = leaderId ? st.leaders.find(function (l) { return l.id === leaderId; }) : null;

    var html = '<div class="flex items-center justify-between mb-4">' +
      '<h3 class="text-lg font-bold text-slate-900">' + esc(existing ? t('leaders_edit') : t('leaders_add')) + '</h3>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-2xl text-slate-400 hover:text-slate-700">&times;</button>' +
      '</div>' +
      '<form id="ksi-leader-form" class="space-y-3">' +
        '<div><label class="block text-xs font-semibold text-slate-700 mb-1">' + esc(t('leaders_name')) + ' *</label>' +
        '<input id="ld-name" required value="' + esc(existing ? existing.name : '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
        '<div><label class="block text-xs font-semibold text-slate-700 mb-1">' + esc(t('leaders_post')) + ' *</label>' +
        '<select id="ld-post" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm">' +
          '<option value="Rashtriya Leader"' + (existing && existing.post === 'Rashtriya Leader' ? ' selected' : '') + '>' + esc(t('leaders_post_national')) + '</option>' +
          '<option value="Pradesh Leader"' + (existing && existing.post === 'Pradesh Leader' ? ' selected' : '') + '>' + esc(t('leaders_post_state')) + '</option>' +
          '<option value="Zila Leader"' + (existing && existing.post === 'Zila Leader' ? ' selected' : '') + '>' + esc(t('leaders_post_district')) + '</option>' +
        '</select></div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1">' + esc(t('leaders_city')) + ' *</label>' +
          '<input id="ld-city" required value="' + esc(existing ? existing.city : '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1">' + esc(t('leaders_phone')) + ' *</label>' +
          '<input id="ld-phone" required pattern="\\d{10}" maxlength="10" placeholder="10-digit mobile" value="' + esc(existing ? existing.phone : '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
        '</div>' +
        '<div class="flex justify-end gap-2 pt-2">' +
          '<button type="button" onclick="window.KsiToast.closeModal()" class="px-4 py-2 text-sm rounded-xl border border-slate-200">' + esc(t('cancel')) + '</button>' +
          '<button type="submit" class="ksi-btn-primary px-5 py-2 text-sm">' + esc(t('save')) + '</button>' +
        '</div>' +
      '</form>';

    window.KsiToast.openModal(html);
    document.getElementById('ksi-leader-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('ld-name').value.trim();
      var post = document.getElementById('ld-post').value;
      var city = document.getElementById('ld-city').value.trim();
      var phone = document.getElementById('ld-phone').value.replace(/\D/g, '').slice(0, 10);
      if (phone.length !== 10) {
        window.KsiToast.show('Enter a valid 10-digit phone number', 'error');
        return;
      }
      if (existing) {
        existing.name = name; existing.post = post; existing.city = city; existing.phone = phone;
        window.KsiStore.addLog('EDIT_LEADER', 'Updated leader ' + name);
      } else {
        st.leaders.push({ id: 'LD-' + Date.now(), name: name, post: post, city: city, phone: phone });
        window.KsiStore.addLog('ADD_LEADER', 'Added leader ' + name + ' (' + post + ')');
      }
      window.KsiStore.persist();
      window.KsiToast.closeModal();
      window.KsiToast.show('Leader saved', 'success');
      if (window.KsiApp) window.KsiApp.renderAll();
    });
  }

  function removeLeader(leaderId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var target = st.leaders.find(function (l) { return l.id === leaderId; });
    st.leaders = st.leaders.filter(function (l) { return l.id !== leaderId; });
    if (target) window.KsiStore.addLog('DELETE_LEADER', 'Removed leader ' + target.name);
    window.KsiStore.persist();
    window.KsiToast.show('Leader removed', 'info');
    if (window.KsiApp) window.KsiApp.renderAll();
  }

  return { renderInto: renderInto, openFormModal: openFormModal, removeLeader: removeLeader };
})();

</script>
  <script>
window.KsiApp = (function () {
  function renderLangSetup() {
    var st = window.KsiStore.get();
    var setupEl = document.getElementById('lang-setup-screen');
    var shellEl = document.getElementById('app-shell');
    if (st.lang === 'en' || st.lang === 'hi') {
      setupEl.classList.add('hidden');
      shellEl.classList.remove('hidden');
      return false;
    }
    setupEl.classList.remove('hidden');
    shellEl.classList.add('hidden');
    setupEl.innerHTML = '<div class="bg-white rounded-3xl shadow-2xl max-w-md w-full p-7 text-center border border-rose-100">' +
      '<div class="w-16 h-16 mx-auto rounded-2xl ksi-header-gradient text-white flex items-center justify-center text-2xl font-extrabold shadow-md mb-4">KS</div>' +
      '<h1 class="text-2xl font-extrabold text-[#881337]">Kori Samaj India</h1>' +
      '<p class="text-sm text-rose-600 font-medium mt-1">स्वागत है • एकता, परिवार और रिश्ते</p>' +
      '<p class="text-xs text-slate-500 mt-4 mb-5">Please select your preferred language / कृपया अपनी भाषा चुनें</p>' +
      '<div class="grid grid-cols-2 gap-3">' +
        '<button type="button" onclick="window.KsiApp.chooseLanguage(\'hi\')" class="p-4 rounded-2xl border-2 border-rose-200 hover:border-[#E11D48] hover:bg-rose-50 transition text-center">' +
          '<div class="text-lg font-bold text-slate-900">हिन्दी</div>' +
          '<div class="text-xs text-slate-500 mt-0.5">Hindi</div>' +
        '</button>' +
        '<button type="button" onclick="window.KsiApp.chooseLanguage(\'en\')" class="p-4 rounded-2xl border-2 border-rose-200 hover:border-[#E11D48] hover:bg-rose-50 transition text-center">' +
          '<div class="text-lg font-bold text-slate-900">English</div>' +
          '<div class="text-xs text-slate-500 mt-0.5">अंग्रेज़ी</div>' +
        '</button>' +
      '</div>' +
    '</div>';
    return true;
  }

  function chooseLanguage(lang) {
    var st = window.KsiStore.get();
    st.lang = lang;
    window.KsiStore.persist();
    renderAll();
  }

  function toggleLanguage() {
    var st = window.KsiStore.get();
    st.lang = st.lang === 'hi' ? 'en' : 'hi';
    window.KsiStore.persist();
    renderAll();
  }

  function toggleDnd() {
    var st = window.KsiStore.get();
    st.dnd = !st.dnd;
    window.KsiStore.addLog('DND_TOGGLE', 'DND turned ' + (st.dnd ? 'ON' : 'OFF'));
    window.KsiStore.persist();
    window.KsiToast.show('DND is now ' + (st.dnd ? 'ON (Messages & Connect paused)' : 'OFF'), 'info');
    renderHeader();
  }

  function switchTab(tabId) {
    var st = window.KsiStore.get();
    if (tabId === 'admin' && !window.KsiAuth.isAdmin()) {
      window.KsiToast.show('Admin access required', 'error');
      return;
    }
    st.activeTab = tabId;
    window.KsiStore.persist();
    renderAll();
  }

  function renderHeader() {
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var isAdmin = window.KsiAuth.isAdmin();
    var isPremium = window.KsiAuth.isPremium();

    // STRICT ROLE VISIBILITY:
    // Admin sees NO Premium/Free tag and NO "Messaging: Premium Only (₹199/Monthly)" bar.
    var roleBadgeHtml = '';
    if (!isAdmin) {
      if (isPremium) {
        roleBadgeHtml = '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-[#FACC15] text-amber-950 shadow-xs">★ ' + esc(t('role_premium')) + '</span>';
      } else {
        roleBadgeHtml = '<button type="button" onclick="window.KsiAuth.openUpgradeModal()" class="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/15 text-white border border-white/30 hover:bg-white/25">' + esc(t('role_free')) + '</button>';
      }
    }

    var secondBarHtml = isAdmin ? '' :
      '<div class="bg-rose-950/95 text-rose-100 text-xs py-1.5 px-3 sm:px-6 border-t border-white/10">' +
        '<div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">' +
          '<span class="font-medium">' + esc(t('messaging_bar')) + '</span>' +
          '<span>' + esc(t('admin_contact_label')) + ': <strong class="text-[#FACC15]">' + esc(st.settings.adminContact) + '</strong></span>' +
        '</div>' +
      '</div>';

    var tabs = [
      { id: 'home', label: t('nav_home') },
      { id: 'matches', label: t('nav_matches') },
      { id: 'directory', label: t('nav_directory') },
      { id: 'family-tree', label: t('nav_family_tree') },
      { id: 'connectors', label: t('nav_connectors') }
    ];
    if (isAdmin) {
      tabs.push({ id: 'admin', label: t('nav_admin') });
    }
    tabs.push({ id: 'extras', label: t('nav_extras') });

    var headerEl = document.getElementById('app-header');
    headerEl.innerHTML = '<div class="ksi-header-gradient text-white shadow-md">' +
      '<div class="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">' +
        '<div class="flex items-center gap-3 cursor-pointer" onclick="window.KsiApp.switchTab(\'home\')">' +
          '<div class="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center font-extrabold text-lg text-[#FACC15]">KS</div>' +
          '<div>' +
            '<h1 class="text-lg sm:text-xl font-extrabold tracking-tight leading-tight">' + esc(t('app_name')) + '</h1>' +
            '<p class="text-[11px] sm:text-xs text-rose-100">' + esc(t('app_tagline')) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="flex flex-wrap items-center gap-2">' +
          roleBadgeHtml +
          '<button type="button" onclick="window.KsiApp.toggleLanguage()" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold border border-white/20">' + (st.lang === 'hi' ? 'EN' : 'हिन्दी') + '</button>' +
          '<button type="button" onclick="window.KsiApp.toggleDnd()" class="px-2.5 py-1 rounded-lg text-xs font-bold border ' + (st.dnd ? 'bg-amber-400 text-slate-900 border-amber-300' : 'bg-white/15 text-white border-white/20 hover:bg-white/25') + '">' +
            esc(t('dnd_label')) + ': ' + esc(st.dnd ? t('dnd_on') : t('dnd_off')) +
          '</button>' +
          '<div class="relative">' +
            '<select id="ksi-header-role-select" aria-label="Role Switcher" class="px-2.5 py-1 rounded-lg bg-rose-950/70 text-white text-xs font-semibold border border-white/25 cursor-pointer focus:outline-none">' +
              '<option value="Free"' + (st.currentRole === 'Free' ? ' selected' : '') + '>View: Free Member</option>' +
              '<option value="Premium"' + (st.currentRole === 'Premium' ? ' selected' : '') + '>View: Premium</option>' +
              '<option value="Admin"' + (st.currentRole === 'Admin' ? ' selected' : '') + '>View: Admin</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
      '</div>' +
      secondBarHtml +
      '<nav class="max-w-7xl mx-auto px-3 sm:px-6 pb-2.5 pt-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar">' +
        tabs.map(function (tb) {
          return '<button type="button" onclick="window.KsiApp.switchTab(\'' + tb.id + '\')" class="ksi-nav-tab ' + (st.activeTab === tb.id ? 'active' : '') + '">' + esc(tb.label) + '</button>';
        }).join('') +
      '</nav>' +
    '</div>';

    var sel = document.getElementById('ksi-header-role-select');
    if (sel) {
      sel.addEventListener('change', function (e) {
        window.KsiAuth.setRole(e.target.value);
      });
    }
  }

  function renderFooter() {
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var footerEl = document.getElementById('app-footer');
    if (!footerEl) return;
    footerEl.innerHTML = '<div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">' +
      '<span>© 2026 ' + esc(t('app_name')) + ' • v' + esc(st.version) + '</span>' +
      '<div class="flex items-center gap-3">' +
        '<span>' + esc(t('last_synced')) + ': <strong>' + esc(st.lastSynced || 'Pending...') + '</strong></span>' +
        (!navigator.onLine ? '<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold">' + esc(t('offline_mode')) + '</span>' : '') +
      '</div>' +
    '</div>';
  }

  function renderActiveTab() {
    var st = window.KsiStore.get();
    var panels = ['home', 'matches', 'directory', 'family-tree', 'connectors', 'admin', 'extras'];
    panels.forEach(function (id) {
      var el = document.getElementById('tab-' + id);
      if (!el) return;
      if (st.activeTab === id) el.classList.remove('hidden');
      else el.classList.add('hidden');
    });

    if (st.activeTab === 'home' && window.KsiHome) window.KsiHome.render();
    if (st.activeTab === 'matches' && window.KsiMatches) window.KsiMatches.render();
    if (st.activeTab === 'directory' && window.KsiDirectory) window.KsiDirectory.render();
    if (st.activeTab === 'family-tree' && window.KsiFamilyTree) window.KsiFamilyTree.render();
    if (st.activeTab === 'connectors' && window.KsiConnectors) window.KsiConnectors.render();
    if (st.activeTab === 'admin' && window.KsiAdmin) window.KsiAdmin.render();
    if (st.activeTab === 'extras' && window.KsiExtras) window.KsiExtras.render();
  }

  function renderAll() {
    if (renderLangSetup()) return;
    window.KsiAuth.checkPremiumExpiry();
    renderHeader();
    renderActiveTab();
    renderFooter();
  }

  async function init() {
    await window.KsiStore.init();
    window.KsiSync.startScheduler();
    renderAll();
  }

  return {
    init: init,
    renderAll: renderAll,
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    switchTab: switchTab,
    chooseLanguage: chooseLanguage,
    toggleLanguage: toggleLanguage,
    toggleDnd: toggleDnd
  };
})();

</script>
  <script>
window.KsiHome = (function () {
  var filters = { pin: '', state: '', district: '', city: '', tahsil: '', gram: '' };

  function render() {
    var el = document.getElementById('tab-home');
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var isAdmin = window.KsiAuth.isAdmin();
    var isFree = window.KsiAuth.isFreeMember();
    var suvichar = window.KsiSync.getDailySuvichar();
    var suvicharText = st.lang === 'hi' ? suvichar.hi : suvichar.en;

    var states = window.KsiLocation.getStates();
    var districts = filters.state ? window.KsiLocation.getDistricts(filters.state) : [];
    var cities = (filters.state && filters.district) ? window.KsiLocation.getCities(filters.state, filters.district) : [];
    var tahsils = (filters.state && filters.district && filters.city) ? window.KsiLocation.getTahsils(filters.state, filters.district, filters.city) : [];
    var grams = (filters.state && filters.district && filters.city && filters.tahsil) ? window.KsiLocation.getGrams(filters.state, filters.district, filters.city, filters.tahsil) : [];

    var opt = function (arr, selected, placeholder) {
      return '<option value="">' + esc(placeholder) + '</option>' +
        arr.map(function (v) { return '<option value="' + esc(v) + '"' + (v === selected ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join('');
    };

    // STRICT: Upgrade banner is ONLY shown to Free Members (never Admin, and Premium already has it)
    var upgradeHtml = (!isAdmin && isFree)
      ? '<div class="ksi-card p-5 bg-gradient-to-r from-amber-50 to-rose-50 border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">' +
          '<div>' +
            '<h3 class="text-base font-bold text-[#881337]">' + esc(t('upgrade_banner_title')) + '</h3>' +
            '<p class="text-xs sm:text-sm text-slate-600 mt-1">' + esc(t('upgrade_banner_sub')) + '</p>' +
          '</div>' +
          '<button type="button" onclick="window.KsiAuth.openUpgradeModal()" class="ksi-btn-primary px-4 py-2.5 text-sm shrink-0">' + esc(t('upgrade_btn')) + '</button>' +
        '</div>'
      : '';

    var newsListHtml = (st.news || []).length === 0
      ? '<div class="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-xs text-slate-500 text-center">No news or updates posted yet.</div>'
      : st.news.map(function (n) {
          var title = st.lang === 'hi' ? (n.titleHi || n.titleEn) : (n.titleEn || n.titleHi);
          return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start justify-between gap-3">' +
            '<div class="min-w-0 flex-1">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<h4 class="font-bold text-sm text-slate-900">' + esc(title) + '</h4>' +
                '<span class="text-[11px] text-slate-400 shrink-0">' + esc(n.date) + '</span>' +
              '</div>' +
              '<p class="text-xs text-slate-600 mt-1">' + esc(n.body) + '</p>' +
            '</div>' +
            (isAdmin
              ? '<div class="flex items-center gap-1.5 shrink-0">' +
                  '<button type="button" onclick="window.KsiHome.openNewsModal(\'' + esc(n.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-white border border-slate-200 hover:bg-slate-100">' + esc(t('edit')) + '</button>' +
                  '<button type="button" onclick="window.KsiHome.deleteNews(\'' + esc(n.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-rose-100 text-[#E11D48] hover:bg-rose-200">' + esc(t('delete')) + '</button>' +
                '</div>'
              : '') +
          '</div>';
        }).join('');

    el.innerHTML = '<div class="space-y-5">' +
      // Hero Banner
      '<div class="ksi-header-gradient rounded-2xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-5">' +
        '<div class="max-w-2xl">' +
          '<span class="inline-block px-3 py-1 rounded-full bg-white/15 text-[#FACC15] text-xs font-bold mb-2">' + esc(t('app_tagline')) + '</span>' +
          '<h2 class="text-2xl sm:text-3xl font-extrabold leading-snug">' + esc(t('hero_title')) + '</h2>' +
          '<p class="text-sm text-rose-100 mt-2">' + esc(t('hero_sub')) + '</p>' +
          '<div class="flex flex-wrap gap-2.5 mt-4">' +
            '<button type="button" onclick="window.KsiApp.switchTab(\'directory\')" class="ksi-btn-secondary px-4 py-2 text-sm">' + esc(t('nav_directory')) + ' (' + st.members.length + ')</button>' +
            '<button type="button" onclick="window.KsiApp.switchTab(\'matches\')" class="px-4 py-2 text-sm font-semibold rounded-xl bg-white/15 hover:bg-white/25 border border-white/25">' + esc(t('nav_matches')) + '</button>' +
            '<button type="button" onclick="window.KsiApp.switchTab(\'extras\')" class="px-4 py-2 text-sm font-semibold rounded-xl bg-white/15 hover:bg-white/25 border border-white/25">' + esc(t('nav_extras')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="grid grid-cols-2 gap-3 w-full md:w-auto shrink-0">' +
          '<div class="bg-white/10 rounded-xl p-3 text-center border border-white/15"><div class="text-xl font-extrabold">' + st.members.length + '</div><div class="text-[11px] text-rose-100">Members</div></div>' +
          '<div class="bg-white/10 rounded-xl p-3 text-center border border-white/15"><div class="text-xl font-extrabold">' + states.length + '</div><div class="text-[11px] text-rose-100">States</div></div>' +
        '</div>' +
      '</div>' +

      upgradeHtml +

      // PIN + Cascading Location Search
      '<div class="ksi-card p-5">' +
        '<h3 class="text-base font-bold text-[#881337] mb-3">📍 ' + esc(t('search_by_pin_state')) + '</h3>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">' +
          '<div class="lg:col-span-2 flex gap-2">' +
            '<input id="home-pin-input" maxlength="6" value="' + esc(filters.pin) + '" placeholder="' + esc(t('pin_placeholder')) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />' +
            '<button type="button" id="home-pin-btn" class="ksi-btn-primary px-3 py-2 text-xs shrink-0">' + esc(t('lookup_pin')) + '</button>' +
          '</div>' +
          '<select id="home-state" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' + opt(states, filters.state, t('state_label')) + '</select>' +
          '<select id="home-district" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' + opt(districts, filters.district, t('district_label')) + '</select>' +
          '<select id="home-city" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' + opt(cities, filters.city, t('city_label')) + '</select>' +
          '<select id="home-tahsil" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' + opt(tahsils, filters.tahsil, t('tahsil_label')) + '</select>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3 items-center">' +
          '<select id="home-gram" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' + opt(grams, filters.gram, t('gram_label')) + '</select>' +
          '<div class="sm:col-span-2 flex flex-wrap gap-2 justify-end">' +
            '<button type="button" id="home-clear-loc" class="px-4 py-2 text-sm rounded-xl border border-slate-200 hover:bg-slate-50">' + esc(t('clear_filters')) + '</button>' +
            '<button type="button" id="home-search-go" class="ksi-btn-success px-5 py-2 text-sm">' + esc(t('search_members_btn')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // Inspiration Banner: Jhalkari Bai Kori + Dr. B.R. Ambedkar
      '<div class="ksi-card p-5">' +
        '<h3 class="text-base font-bold text-[#881337] mb-3">' + esc(t('inspiration_title')) + '</h3>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
          '<div class="flex items-start gap-3.5 p-4 rounded-2xl bg-rose-50/70 border border-rose-100">' +
            '<div class="w-14 h-14 rounded-2xl bg-[#881337] text-[#FACC15] flex items-center justify-center font-extrabold text-lg shrink-0">JB</div>' +
            '<div><h4 class="font-bold text-slate-900 text-sm">' + esc(t('jhalkari_name')) + '</h4><p class="text-xs text-slate-600 mt-1 leading-relaxed">' + esc(t('jhalkari_desc')) + '</p></div>' +
          '</div>' +
          '<div class="flex items-start gap-3.5 p-4 rounded-2xl bg-amber-50/70 border border-amber-100">' +
            '<div class="w-14 h-14 rounded-2xl bg-blue-900 text-white flex items-center justify-center font-extrabold text-lg shrink-0">BA</div>' +
            '<div><h4 class="font-bold text-slate-900 text-sm">' + esc(t('ambedkar_name')) + '</h4><p class="text-xs text-slate-600 mt-1 leading-relaxed">' + esc(t('ambedkar_desc')) + '</p></div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // Daily Suvichar + Samajik News
      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-5">' +
        '<div class="ksi-card p-5 bg-gradient-to-br from-rose-50 to-white">' +
          '<span class="text-xs font-bold uppercase tracking-wider text-[#E11D48]">✨ ' + esc(t('suvichar_title')) + '</span>' +
          '<p class="text-sm sm:text-base font-semibold text-slate-800 mt-3 leading-relaxed">“' + esc(suvicharText) + '”</p>' +
        '</div>' +
        '<div class="ksi-card p-5 lg:col-span-2">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 mb-3">' +
            '<h3 class="text-base font-bold text-[#881337]">📰 ' + esc(t('news_title')) + '</h3>' +
            (isAdmin
              ? '<button type="button" onclick="window.KsiHome.openNewsModal()" class="ksi-btn-primary px-3.5 py-1.5 text-xs">+ Add News</button>'
              : '') +
          '</div>' +
          '<div class="space-y-3">' + newsListHtml + '</div>' +
        '</div>' +
      '</div>' +

      // Reusable Leaders Component (includes Admin "+ Add Leader" button)
      '<div id="home-leaders-slot"></div>' +
    '</div>';

    window.KsiLeaders.renderInto('home-leaders-slot');
    bindEvents();
  }

  function openNewsModal(newsId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var esc = window.KsiToast.escapeHtml;
    var existing = newsId ? (st.news || []).find(function (n) { return n.id === newsId; }) : null;

    var html = '<div class="flex items-center justify-between mb-4">' +
      '<h3 class="text-lg font-bold text-slate-900">' + (existing ? 'Edit News & Update' : 'Add News & Update') + '</h3>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-2xl text-slate-400">&times;</button>' +
      '</div>' +
      '<form id="home-news-form" class="space-y-3 text-sm">' +
        '<div><label class="block text-xs font-semibold mb-1">Title (English) *</label>' +
        '<input id="nw-title-en" required value="' + esc(existing ? existing.titleEn : '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
        '<div><label class="block text-xs font-semibold mb-1">Title (Hindi)</label>' +
        '<input id="nw-title-hi" value="' + esc(existing ? existing.titleHi : '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
        '<div><label class="block text-xs font-semibold mb-1">Date *</label>' +
        '<input id="nw-date" type="date" required value="' + esc(existing ? existing.date : new Date().toISOString().slice(0, 10)) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
        '<div><label class="block text-xs font-semibold mb-1">Details *</label>' +
        '<textarea id="nw-body" rows="3" required class="w-full px-3 py-2 rounded-xl border border-slate-300">' + esc(existing ? existing.body : '') + '</textarea></div>' +
        '<div class="flex justify-end gap-2 pt-2">' +
          '<button type="button" onclick="window.KsiToast.closeModal()" class="px-4 py-2 rounded-xl border">Cancel</button>' +
          '<button type="submit" class="ksi-btn-primary px-5 py-2">Save News</button>' +
        '</div>' +
      '</form>';

    window.KsiToast.openModal(html);
    document.getElementById('home-news-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var titleEn = document.getElementById('nw-title-en').value.trim();
      var titleHi = document.getElementById('nw-title-hi').value.trim() || titleEn;
      var date = document.getElementById('nw-date').value;
      var body = document.getElementById('nw-body').value.trim();
      if (existing) {
        existing.titleEn = titleEn;
        existing.titleHi = titleHi;
        existing.date = date;
        existing.body = body;
        window.KsiStore.addLog('EDIT_NEWS', 'Updated news: ' + titleEn);
      } else {
        st.news.unshift({
          id: 'NW-' + Date.now(),
          date: date,
          titleEn: titleEn,
          titleHi: titleHi,
          body: body
        });
        window.KsiStore.addLog('ADD_NEWS', 'Added news: ' + titleEn);
      }
      window.KsiStore.persist();
      window.KsiToast.closeModal();
      window.KsiToast.show('News saved', 'success');
      render();
    });
  }

  function deleteNews(newsId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var target = (st.news || []).find(function (n) { return n.id === newsId; });
    st.news = (st.news || []).filter(function (n) { return n.id !== newsId; });
    if (target) window.KsiStore.addLog('DELETE_NEWS', 'Deleted news: ' + target.titleEn);
    window.KsiStore.persist();
    window.KsiToast.show('News deleted', 'info');
    render();
  }

  function bindEvents() {
    var pinInput = document.getElementById('home-pin-input');
    var pinBtn = document.getElementById('home-pin-btn');
    if (pinBtn) {
      pinBtn.addEventListener('click', async function () {
        var pin = (pinInput.value || '').trim();
        filters.pin = pin;
        var res = await window.KsiLocation.lookupPin(pin);
        if (res) {
          filters.state = res.state;
          filters.district = res.district;
          filters.city = res.city;
          filters.tahsil = res.tahsil;
          filters.gram = res.gram;
          window.KsiToast.show('PIN ' + pin + ' matched: ' + res.city + ', ' + res.state, 'success');
          render();
        } else {
          window.KsiToast.show('PIN not found in cache or offline', 'warning');
        }
      });
    }
    var bindSel = function (id, key, resets) {
      var s = document.getElementById(id);
      if (!s) return;
      s.addEventListener('change', function () {
        filters[key] = s.value;
        resets.forEach(function (rk) { filters[rk] = ''; });
        render();
      });
    };
    bindSel('home-state', 'state', ['district', 'city', 'tahsil', 'gram']);
    bindSel('home-district', 'district', ['city', 'tahsil', 'gram']);
    bindSel('home-city', 'city', ['tahsil', 'gram']);
    bindSel('home-tahsil', 'tahsil', ['gram']);
    bindSel('home-gram', 'gram', []);

    var clr = document.getElementById('home-clear-loc');
    if (clr) clr.addEventListener('click', function () {
      filters = { pin: '', state: '', district: '', city: '', tahsil: '', gram: '' };
      render();
    });

    var go = document.getElementById('home-search-go');
    if (go) go.addEventListener('click', function () {
      if (window.KsiDirectory) {
        window.KsiDirectory.applyLocationFilter(Object.assign({}, filters));
      }
      window.KsiApp.switchTab('directory');
    });
  }

  return {
    render: render,
    openNewsModal: openNewsModal,
    deleteNews: deleteNews
  };
})();

</script>
  <script>
window.KsiMatches = (function () {
  var filters = { minAge: '', maxAge: '', education: '', profession: '', gotra: '', location: '' };
  var appliedFilters = { minAge: '', maxAge: '', education: '', profession: '', gotra: '', location: '' };

  function calcAge(dob) {
    if (!dob) return 0;
    var b = new Date(dob);
    if (isNaN(b.getTime())) return 0;
    var diff = Date.now() - b.getTime();
    return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
  }

  function render() {
    var el = document.getElementById('tab-matches');
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var isAdmin = window.KsiAuth.isAdmin();

    var candidates = (st.members || []).filter(function (m) {
      if (m.status === 'Hidden' && !isAdmin) return false;
      if (m.maritalStatus !== 'Unmarried' && m.maritalStatus !== 'Divorced' && m.maritalStatus !== 'Widowed') return false;
      var age = calcAge(m.dob);
      if (appliedFilters.minAge && age < parseInt(appliedFilters.minAge, 10)) return false;
      if (appliedFilters.maxAge && age > parseInt(appliedFilters.maxAge, 10)) return false;
      if (appliedFilters.education && (m.education || '').toLowerCase().indexOf(appliedFilters.education.toLowerCase()) === -1) return false;
      if (appliedFilters.profession && (m.profession || '').toLowerCase().indexOf(appliedFilters.profession.toLowerCase()) === -1) return false;
      if (appliedFilters.gotra && (m.gotra || '').toLowerCase().indexOf(appliedFilters.gotra.toLowerCase()) === -1) return false;
      if (appliedFilters.location) {
        var loc = ((m.state || '') + ' ' + (m.district || '') + ' ' + (m.city || '') + ' ' + (m.pin || '')).toLowerCase();
        if (loc.indexOf(appliedFilters.location.toLowerCase()) === -1) return false;
      }
      return true;
    });

    // Priority listing for Premium members
    candidates.sort(function (a, b) {
      var pa = a.role === 'Premium' ? 1 : 0;
      var pb = b.role === 'Premium' ? 1 : 0;
      return pb - pa;
    });

    var cardsHtml = candidates.length === 0
      ? '<div class="ksi-card p-8 text-center text-sm text-slate-500">No matching biodata profiles found. Try clearing filters.</div>'
      : '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">' + candidates.map(function (m) {
        var age = calcAge(m.dob);
        var sent = st.interestsSent.indexOf(m.id) !== -1;
        var accepted = st.acceptedInterests.indexOf(m.id) !== -1;
        var isOwner = m.id === st.currentUserId;
        var shouldBlur = m.blurPhoto && !accepted && !isAdmin && !isOwner;
        var initials = m.name.split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
        var avatarHtml = m.photo
          ? '<img src="' + m.photo + '" alt="' + esc(m.name) + '" class="w-16 h-16 rounded-2xl object-cover border border-rose-100 ' + (shouldBlur ? 'ksi-blur-photo' : '') + '" />'
          : '<div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#881337] to-[#E11D48] text-white font-bold text-lg flex items-center justify-center shrink-0">' + esc(initials) + '</div>';

        // STRICT: Admin does NOT see Premium badge on members
        var memberBadge = (!isAdmin && m.role === 'Premium')
          ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FACC15] text-amber-950">★ Priority</span>'
          : '';
        var hiddenBadge = (isAdmin && m.status === 'Hidden')
          ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-700">Hidden</span>'
          : '';

        return '<div class="ksi-card p-5 flex flex-col justify-between gap-4">' +
          '<div>' +
            '<div class="flex items-start gap-3.5">' +
              '<div class="overflow-hidden rounded-2xl shrink-0">' + avatarHtml + '</div>' +
              '<div class="min-w-0 flex-1">' +
                '<div class="flex items-center justify-between gap-2">' +
                  '<h4 class="font-bold text-slate-900 text-base truncate">' + esc(m.name) + '</h4>' +
                  memberBadge + hiddenBadge +
                '</div>' +
                '<p class="text-xs text-[#E11D48] font-semibold">' + esc(m.id) + ' • ' + age + ' yrs • ' + esc(m.gender) + '</p>' +
                '<p class="text-xs text-slate-600 mt-1">🎓 ' + esc(m.education) + '</p>' +
                '<p class="text-xs text-slate-600">💼 ' + esc(m.profession) + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="mt-3 pt-3 border-t border-rose-50 text-xs text-slate-600 space-y-1">' +
              '<p>🏷️ <strong>' + esc(t('gotra')) + ':</strong> ' + esc(m.gotra) + ' • ' + esc(m.maritalStatus) + '</p>' +
              '<p>📍 ' + esc(m.city) + ', ' + esc(m.state) + ' (' + esc(m.pin) + ')</p>' +
              '<p>📞 ' + esc(window.KsiAuth.displayMobile(m.mobile)) + '</p>' +
              (m.bio ? '<p class="text-slate-500 italic mt-1">"' + esc(m.bio) + '"</p>' : '') +
            '</div>' +
          '</div>' +
          '<div class="space-y-2">' +
            '<div class="flex gap-2">' +
              '<button type="button" onclick="window.KsiMatches.sendInterest(\'' + esc(m.id) + '\')" class="' + (sent ? 'bg-slate-200 text-slate-700 rounded-xl font-semibold' : 'ksi-btn-primary') + ' flex-1 py-2 text-xs">' +
                esc(sent ? t('interest_sent') : t('send_interest')) +
              '</button>' +
              '<button type="button" onclick="window.KsiDirectory.openMemberModal(\'' + esc(m.id) + '\')" class="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 hover:bg-slate-50">View</button>' +
              ((isOwner && !isAdmin) ? '<button type="button" onclick="window.KsiMatches.openBiodataModal(\'' + esc(m.id) + '\')" class="px-3 py-2 text-xs font-semibold rounded-xl bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100">Edit</button>' : '') +
            '</div>' +
            (isAdmin
              ? '<div class="flex gap-1.5 pt-2 border-t border-rose-50">' +
                  '<button type="button" onclick="window.KsiMatches.openBiodataModal(\'' + esc(m.id) + '\')" class="flex-1 py-1.5 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200">Edit</button>' +
                  '<button type="button" onclick="window.KsiMatches.toggleHide(\'' + esc(m.id) + '\')" class="flex-1 py-1.5 text-[11px] font-semibold rounded-lg bg-amber-100 text-amber-900 hover:bg-amber-200">' + (m.status === 'Hidden' ? 'Unhide' : 'Hide') + '</button>' +
                  '<button type="button" onclick="window.KsiMatches.deleteProfile(\'' + esc(m.id) + '\')" class="flex-1 py-1.5 text-[11px] font-semibold rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200">Delete</button>' +
                '</div>'
              : '') +
          '</div>' +
        '</div>';
      }).join('') + '</div>';

    el.innerHTML = '<div class="space-y-5">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">' + esc(t('matches_title')) + '</h2><p class="text-xs text-slate-500">Verified Kori Samaj Matrimonial Biodata</p></div>' +
        '<button type="button" onclick="window.KsiMatches.openBiodataModal()" class="ksi-btn-primary px-4 py-2 text-sm">+ ' + esc(t('create_biodata')) + '</button>' +
      '</div>' +
      '<form id="mf-search-form" class="ksi-card p-4 space-y-3">' +
        '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">' +
          '<input id="mf-min-age" type="number" placeholder="Min Age" value="' + esc(filters.minAge) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
          '<input id="mf-max-age" type="number" placeholder="Max Age" value="' + esc(filters.maxAge) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
          '<input id="mf-edu" placeholder="' + esc(t('education')) + '" value="' + esc(filters.education) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
          '<input id="mf-prof" placeholder="' + esc(t('profession')) + '" value="' + esc(filters.profession) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
          '<input id="mf-gotra" placeholder="' + esc(t('gotra')) + '" value="' + esc(filters.gotra) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
          '<input id="mf-loc" placeholder="City / State / PIN" value="' + esc(filters.location) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
        '</div>' +
        '<div class="flex flex-wrap items-center justify-end gap-2">' +
          '<button type="button" id="mf-clear-btn" class="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 hover:bg-slate-50">' + esc(t('clear_filters')) + '</button>' +
          '<button type="submit" id="mf-search-btn" class="ksi-btn-primary px-5 py-2 text-xs">🔍 Search</button>' +
        '</div>' +
      '</form>' +
      cardsHtml +
    '</div>';

    var bindInp = function (id, key) {
      var inp = document.getElementById(id);
      if (inp) inp.addEventListener('input', function () { filters[key] = inp.value; });
    };
    bindInp('mf-min-age', 'minAge');
    bindInp('mf-max-age', 'maxAge');
    bindInp('mf-edu', 'education');
    bindInp('mf-prof', 'profession');
    bindInp('mf-gotra', 'gotra');
    bindInp('mf-loc', 'location');

    var form = document.getElementById('mf-search-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        appliedFilters = Object.assign({}, filters);
        render();
      });
    }
    var clr = document.getElementById('mf-clear-btn');
    if (clr) {
      clr.addEventListener('click', function () {
        filters = { minAge: '', maxAge: '', education: '', profession: '', gotra: '', location: '' };
        appliedFilters = { minAge: '', maxAge: '', education: '', profession: '', gotra: '', location: '' };
        render();
      });
    }
  }

  function sendInterest(targetId) {
    var st = window.KsiStore.get();
    if (st.dnd || st.settings.dndGlobal) {
      window.KsiToast.show('DND is ON — Cannot send Connect / Interest right now.', 'warning');
      return;
    }
    window.KsiAuth.requirePremium('Send Matrimonial Interest & Connect', function () {
      if (st.interestsSent.indexOf(targetId) === -1) {
        st.interestsSent.push(targetId);
        st.acceptedInterests.push(targetId);
        window.KsiStore.addLog('SEND_INTEREST', 'Sent matrimonial interest to ' + targetId);
        window.KsiStore.persist();
        window.KsiToast.show('Interest sent & photo privacy unlocked for ' + targetId, 'success');
        render();
      } else {
        window.KsiToast.show('Interest already sent to ' + targetId, 'info');
      }
    });
  }

  function toggleHide(id) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var m = st.members.find(function (x) { return x.id === id; });
    if (!m) return;
    m.status = m.status === 'Hidden' ? 'Verified' : 'Hidden';
    window.KsiStore.addLog('HIDE_BIODATA', m.id + ' marked ' + m.status);
    window.KsiStore.persist();
    window.KsiToast.show(m.id + ' is now ' + m.status, 'info');
    render();
  }

  function deleteProfile(id) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    st.members = st.members.filter(function (x) { return x.id !== id; });
    window.KsiStore.addLog('DELETE_BIODATA', 'Deleted profile ' + id);
    window.KsiStore.persist();
    window.KsiToast.show('Profile ' + id + ' deleted', 'info');
    render();
  }

  function openBiodataModal(memberId) {
    var st = window.KsiStore.get();
    var esc = window.KsiToast.escapeHtml;
    var targetId = memberId || st.currentUserId;
    var me = st.members.find(function (m) { return m.id === targetId; }) || st.members[0];
    if (!me) return;
    var uploadedPhoto = me.photo || '';

    var previewHtml = uploadedPhoto
      ? '<img id="bd-photo-preview" src="' + uploadedPhoto + '" alt="Profile" class="w-16 h-16 rounded-2xl object-cover border border-rose-200" />'
      : '<div id="bd-photo-preview" class="w-16 h-16 rounded-2xl bg-rose-100 text-[#881337] font-bold flex items-center justify-center text-xs">No Photo</div>';

    var html = '<div class="flex items-center justify-between mb-4">' +
      '<h3 class="text-lg font-bold text-slate-900">Edit Biodata & Profile (' + esc(me.id) + ')</h3>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-2xl text-slate-400">&times;</button>' +
      '</div>' +
      '<form id="ksi-biodata-form" class="space-y-3">' +
        '<div class="flex items-center gap-3 p-3 rounded-xl bg-rose-50/60 border border-rose-100">' +
          previewHtml +
          '<div class="flex-1">' +
            '<label class="block text-xs font-semibold mb-1">Upload Profile Photo</label>' +
            '<input id="bd-photo" type="file" accept="image/*" class="w-full text-xs" />' +
          '</div>' +
          (uploadedPhoto ? '<button type="button" id="bd-photo-remove" class="text-xs text-rose-700 font-semibold px-2 py-1 rounded-lg bg-white border border-rose-200">Remove</button>' : '') +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
          '<div><label class="block text-xs font-semibold mb-1">Full Name *</label><input id="bd-name" required value="' + esc(me.name) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Mobile *</label><input id="bd-mobile" required maxlength="10" value="' + esc(me.mobile) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Gotra *</label><input id="bd-gotra" required value="' + esc(me.gotra) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Education *</label><input id="bd-edu" required value="' + esc(me.education) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Profession *</label><input id="bd-prof" required value="' + esc(me.profession) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Marital Status</label><select id="bd-ms" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"><option>Unmarried</option><option>Married</option><option>Divorced</option><option>Widowed</option></select></div>' +
          '<div><label class="block text-xs font-semibold mb-1">City</label><input id="bd-city" value="' + esc(me.city || '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">PIN Code</label><input id="bd-pin" maxlength="6" value="' + esc(me.pin || '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
        '</div>' +
        '<div><label class="block text-xs font-semibold mb-1">About / Bio</label><textarea id="bd-bio" rows="2" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm">' + esc(me.bio || '') + '</textarea></div>' +
        '<label class="flex items-center gap-2 text-xs font-medium text-slate-700"><input id="bd-blur" type="checkbox"' + (me.blurPhoto ? ' checked' : '') + ' /> ' + esc(window.KsiAuth.t('privacy_blur_label')) + '</label>' +
        '<div class="flex justify-end gap-2 pt-2">' +
          '<button type="button" onclick="window.KsiToast.closeModal()" class="px-4 py-2 text-sm rounded-xl border">Cancel</button>' +
          '<button type="submit" class="ksi-btn-primary px-5 py-2 text-sm">Save Biodata</button>' +
        '</div>' +
      '</form>';

    window.KsiToast.openModal(html);
    document.getElementById('bd-ms').value = me.maritalStatus || 'Unmarried';
    document.getElementById('bd-photo').addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        uploadedPhoto = ev.target.result;
        var prev = document.getElementById('bd-photo-preview');
        if (prev) prev.outerHTML = '<img id="bd-photo-preview" src="' + uploadedPhoto + '" alt="Profile" class="w-16 h-16 rounded-2xl object-cover border border-rose-200" />';
      };
      reader.readAsDataURL(file);
    });
    var remBtn = document.getElementById('bd-photo-remove');
    if (remBtn) {
      remBtn.addEventListener('click', function () {
        uploadedPhoto = '';
        var prev = document.getElementById('bd-photo-preview');
        if (prev) prev.outerHTML = '<div id="bd-photo-preview" class="w-16 h-16 rounded-2xl bg-rose-100 text-[#881337] font-bold flex items-center justify-center text-xs">No Photo</div>';
      });
    }
    document.getElementById('ksi-biodata-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var mob = document.getElementById('bd-mobile').value.replace(/\D/g, '');
      if (mob.length !== 10) { window.KsiToast.show('Valid 10-digit mobile required', 'error'); return; }
      me.name = document.getElementById('bd-name').value.trim();
      me.mobile = mob;
      me.gotra = document.getElementById('bd-gotra').value.trim();
      me.education = document.getElementById('bd-edu').value.trim();
      me.profession = document.getElementById('bd-prof').value.trim();
      me.maritalStatus = document.getElementById('bd-ms').value;
      me.city = document.getElementById('bd-city').value.trim();
      me.pin = document.getElementById('bd-pin').value.trim();
      me.bio = document.getElementById('bd-bio').value.trim();
      me.blurPhoto = document.getElementById('bd-blur').checked;
      me.photo = uploadedPhoto;
      window.KsiStore.addLog('EDIT_BIODATA', 'Updated biodata & profile for ' + me.id);
      window.KsiStore.persist();
      window.KsiToast.closeModal();
      window.KsiToast.show('Biodata & profile updated', 'success');
      render();
    });
  }

  return {
    render: render,
    sendInterest: sendInterest,
    openBiodataModal: openBiodataModal,
    toggleHide: toggleHide,
    deleteProfile: deleteProfile
  };
})();

</script>
  <script>
window.KsiDirectory = (function () {
  var stateFilter = { query: '', pin: '', state: '', district: '', city: '', tahsil: '', gram: '', sort: 'new' };
  var selectedIds = {};
  var debounceTimer = null;

  function applyLocationFilter(loc) {
    stateFilter.pin = loc.pin || '';
    stateFilter.state = loc.state || '';
    stateFilter.district = loc.district || '';
    stateFilter.city = loc.city || '';
    stateFilter.tahsil = loc.tahsil || '';
    stateFilter.gram = loc.gram || '';
  }

  function getFilteredMembers() {
    var st = window.KsiStore.get();
    var isAdmin = window.KsiAuth.isAdmin();
    var q = stateFilter.query.trim().toLowerCase();

    var list = (st.members || []).filter(function (m) {
      if (m.status === 'Hidden' && !isAdmin) return false;
      if (q) {
        var hay = (m.name + ' ' + m.mobile + ' ' + m.id + ' ' + m.city + ' ' + m.gotra).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      if (stateFilter.pin && m.pin !== stateFilter.pin) return false;
      if (stateFilter.state && m.state !== stateFilter.state) return false;
      if (stateFilter.district && m.district !== stateFilter.district) return false;
      if (stateFilter.city && m.city !== stateFilter.city) return false;
      if (stateFilter.tahsil && m.tahsil !== stateFilter.tahsil) return false;
      if (stateFilter.gram && m.gram !== stateFilter.gram) return false;
      return true;
    });

    list.sort(function (a, b) {
      if (stateFilter.sort === 'old') return new Date(a.createdAt) - new Date(b.createdAt);
      if (stateFilter.sort === 'popular') return (b.popular || 0) - (a.popular || 0);
      if (stateFilter.sort === 'relevance' && q) {
        var sa = a.name.toLowerCase().indexOf(q) === 0 ? 1 : 0;
        var sb = b.name.toLowerCase().indexOf(q) === 0 ? 1 : 0;
        return sb - sa;
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    return list;
  }

  function render() {
    var el = document.getElementById('tab-directory');
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var isAdmin = window.KsiAuth.isAdmin();
    var list = getFilteredMembers();
    var states = window.KsiLocation.getStates();
    var selCount = Object.keys(selectedIds).filter(function (k) { return selectedIds[k]; }).length;

    var cardsHtml = list.length === 0
      ? '<div class="ksi-card p-8 text-center text-sm text-slate-500">No members match your search criteria.</div>'
      : '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">' + list.map(function (m) {
        var isOwner = m.id === st.currentUserId;
        var initials = m.name.split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
        var avatarHtml = m.photo
          ? '<img src="' + m.photo + '" alt="' + esc(m.name) + '" class="w-11 h-11 rounded-full object-cover border border-rose-200 shrink-0" />'
          : '<div class="w-11 h-11 rounded-full bg-gradient-to-br from-[#881337] to-[#E11D48] text-white font-bold text-sm flex items-center justify-center shrink-0">' + esc(initials) + '</div>';
        var statusCls = m.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : (m.status === 'Hidden' ? 'bg-slate-200 text-slate-700' : 'bg-amber-100 text-amber-800');
        // STRICT: Admin does NOT see Premium badge on members
        var roleTag = (!isAdmin && m.role === 'Premium') ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FACC15] text-amber-950">★ Premium</span>' : '';

        return '<div class="ksi-card p-4 flex flex-col justify-between gap-3">' +
          '<div>' +
            '<div class="flex items-start justify-between gap-2">' +
              '<div class="flex items-center gap-3 min-w-0 cursor-pointer" onclick="window.KsiDirectory.openMemberModal(\'' + esc(m.id) + '\')">' +
                avatarHtml +
                '<div class="min-w-0">' +
                  '<h4 class="font-bold text-slate-900 text-sm truncate hover:text-[#E11D48]">' + esc(m.name) + '</h4>' +
                  '<p class="text-[11px] font-semibold text-[#E11D48]">' + esc(m.id) + ' ' + roleTag + '</p>' +
                '</div>' +
              '</div>' +
              (isAdmin ? '<input type="checkbox" data-sel-id="' + esc(m.id) + '"' + (selectedIds[m.id] ? ' checked' : '') + ' class="dir-bulk-chk w-4 h-4 accent-[#E11D48]" />' : '') +
            '</div>' +
            '<div class="mt-3 text-xs text-slate-600 space-y-1 cursor-pointer" onclick="window.KsiDirectory.openMemberModal(\'' + esc(m.id) + '\')">' +
              '<p>📞 ' + esc(window.KsiAuth.displayMobile(m.mobile)) + '</p>' +
              '<p>📍 ' + esc(m.city) + ', ' + esc(m.district) + ', ' + esc(m.state) + ' - ' + esc(m.pin) + '</p>' +
              '<p>🎓 ' + esc(m.education) + ' • ' + esc(m.profession) + '</p>' +
              '<div class="pt-1 flex items-center gap-2"><span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ' + statusCls + '">' + esc(m.status) + '</span><span class="text-[11px] text-slate-400">Gotra: ' + esc(m.gotra) + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap gap-1.5 pt-2 border-t border-rose-50">' +
            '<button type="button" onclick="window.KsiMatches.sendInterest(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-rose-50 text-[#E11D48] hover:bg-rose-100">Connect</button>' +
            '<button type="button" onclick="window.KsiFamilyTree.openForMember(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-amber-50 text-amber-900 hover:bg-amber-100">Tree</button>' +
            ((isOwner && !isAdmin) ? '<button type="button" onclick="window.KsiDirectory.openMemberForm(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200">Edit</button>' : '') +
            (isAdmin
              ? '<button type="button" onclick="window.KsiDirectory.openMemberForm(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200">Edit</button>' +
                '<button type="button" onclick="window.KsiDirectory.toggleHide(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200">' + (m.status === 'Hidden' ? 'Unhide' : 'Hide') + '</button>' +
                '<button type="button" onclick="window.KsiDirectory.deleteMember(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200">Del</button>'
              : '') +
          '</div>' +
        '</div>';
      }).join('') + '</div>';

    el.innerHTML = '<div class="space-y-4">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">' + esc(t('directory_title')) + ' (' + list.length + ')</h2><p class="text-xs text-slate-500">Search, Filter, Connect & Manage Members</p></div>' +
        '<div class="flex flex-wrap gap-2">' +
          '<button type="button" onclick="window.KsiDirectory.openMemberForm()" class="ksi-btn-primary px-3.5 py-2 text-xs">+ ' + esc(t('add_member')) + '</button>' +
          '<button type="button" onclick="window.KsiDirectory.exportCsv()" class="ksi-btn-success px-3.5 py-2 text-xs">' + esc(t('export_csv')) + '</button>' +
          (isAdmin ? '<label class="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-white cursor-pointer hover:bg-slate-50">' + esc(t('import_csv')) + '<input id="dir-import-csv" type="file" accept=".csv" class="hidden" /></label>' : '') +
        '</div>' +
      '</div>' +

      '<div class="ksi-card p-4 space-y-3">' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">' +
          '<input id="dir-search" value="' + esc(stateFilter.query) + '" placeholder="' + esc(t('search_dir_placeholder')) + '" class="lg:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />' +
          '<input id="dir-pin" maxlength="6" value="' + esc(stateFilter.pin) + '" placeholder="PIN Code" class="px-3 py-2 rounded-xl border border-slate-300 text-sm" />' +
          '<select id="dir-sort" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' +
            '<option value="new"' + (stateFilter.sort === 'new' ? ' selected' : '') + '>' + esc(t('sort_new')) + '</option>' +
            '<option value="old"' + (stateFilter.sort === 'old' ? ' selected' : '') + '>' + esc(t('sort_old')) + '</option>' +
            '<option value="relevance"' + (stateFilter.sort === 'relevance' ? ' selected' : '') + '>' + esc(t('sort_relevance')) + '</option>' +
            '<option value="popular"' + (stateFilter.sort === 'popular' ? ' selected' : '') + '>' + esc(t('sort_popular')) + '</option>' +
          '</select>' +
        '</div>' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<select id="dir-state" class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs">' +
              '<option value="">All States</option>' +
              states.map(function (s) { return '<option value="' + esc(s) + '"' + (s === stateFilter.state ? ' selected' : '') + '>' + esc(s) + '</option>'; }).join('') +
            '</select>' +
            '<button type="button" onclick="window.KsiDirectory.clearFilters()" class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs hover:bg-slate-50">' + esc(t('clear_filters')) + '</button>' +
          '</div>' +
          (isAdmin && selCount > 0
            ? '<div class="flex items-center gap-2">' +
                '<span class="text-xs font-semibold text-slate-600">' + selCount + ' selected</span>' +
                '<button type="button" onclick="window.KsiDirectory.bulkHide()" class="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-semibold">' + esc(t('bulk_hide')) + '</button>' +
                '<button type="button" onclick="window.KsiDirectory.bulkDelete()" class="px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700 text-xs font-semibold">' + esc(t('bulk_delete')) + '</button>' +
              '</div>'
            : '') +
        '</div>' +
      '</div>' +
      cardsHtml +
    '</div>';

    var srch = document.getElementById('dir-search');
    if (srch) {
      srch.addEventListener('input', function () {
        clearTimeout(debounceTimer);
        var val = srch.value;
        debounceTimer = setTimeout(function () {
          stateFilter.query = val;
          render();
          var elAgain = document.getElementById('dir-search');
          if (elAgain) { elAgain.focus(); elAgain.setSelectionRange(val.length, val.length); }
        }, 300);
      });
    }
    var pinEl = document.getElementById('dir-pin');
    if (pinEl) pinEl.addEventListener('input', function () { stateFilter.pin = pinEl.value.trim(); render(); });
    var sortEl = document.getElementById('dir-sort');
    if (sortEl) sortEl.addEventListener('change', function () { stateFilter.sort = sortEl.value; render(); });
    var stEl = document.getElementById('dir-state');
    if (stEl) stEl.addEventListener('change', function () { stateFilter.state = stEl.value; render(); });

    document.querySelectorAll('.dir-bulk-chk').forEach(function (chk) {
      chk.addEventListener('change', function () {
        selectedIds[chk.getAttribute('data-sel-id')] = chk.checked;
        render();
      });
    });

    var imp = document.getElementById('dir-import-csv');
    if (imp) {
      imp.addEventListener('change', function (e) {
        var file = e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) { importCsvText(ev.target.result); };
        reader.readAsText(file);
      });
    }
  }

  function clearFilters() {
    stateFilter = { query: '', pin: '', state: '', district: '', city: '', tahsil: '', gram: '', sort: 'new' };
    render();
  }

  function openMemberModal(id) {
    var st = window.KsiStore.get();
    var m = st.members.find(function (x) { return x.id === id; });
    if (!m) return;
    var esc = window.KsiToast.escapeHtml;
    var photoHtml = m.photo
      ? '<img src="' + m.photo + '" alt="' + esc(m.name) + '" class="w-14 h-14 rounded-2xl object-cover border border-rose-200 shrink-0" />'
      : '';
    var html = '<div class="flex items-center justify-between mb-4">' +
      '<div class="flex items-center gap-3">' + photoHtml +
      '<div><h3 class="text-lg font-extrabold text-[#881337]">' + esc(m.name) + '</h3><p class="text-xs font-semibold text-slate-500">' + esc(m.id) + ' • ' + esc(m.status) + '</p></div></div>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-2xl text-slate-400">&times;</button>' +
      '</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-rose-50/50 p-4 rounded-2xl border border-rose-100">' +
        '<p><strong>Mobile:</strong> ' + esc(window.KsiAuth.displayMobile(m.mobile)) + '</p>' +
        '<p><strong>Gender / DOB:</strong> ' + esc(m.gender) + ' / ' + esc(m.dob) + '</p>' +
        '<p><strong>Education:</strong> ' + esc(m.education) + '</p>' +
        '<p><strong>Profession:</strong> ' + esc(m.profession) + '</p>' +
        '<p><strong>Gotra:</strong> ' + esc(m.gotra) + '</p>' +
        '<p><strong>Marital Status:</strong> ' + esc(m.maritalStatus) + '</p>' +
        '<p class="sm:col-span-2"><strong>Address:</strong> ' + esc(m.gram + ', ' + m.tahsil + ', ' + m.city + ', ' + m.district + ', ' + m.state + ' - ' + m.pin) + '</p>' +
        (m.bio ? '<p class="sm:col-span-2 text-slate-600 italic">"' + esc(m.bio) + '"</p>' : '') +
      '</div>' +
      '<div class="flex justify-end gap-2 mt-4">' +
        '<button type="button" onclick="window.KsiToast.closeModal();window.KsiMatches.sendInterest(\'' + esc(m.id) + '\')" class="ksi-btn-primary px-4 py-2 text-xs">Connect / Message</button>' +
        '<button type="button" onclick="window.KsiToast.closeModal();window.KsiFamilyTree.openForMember(\'' + esc(m.id) + '\')" class="ksi-btn-secondary px-4 py-2 text-xs">View Family Tree</button>' +
      '</div>';
    window.KsiToast.openModal(html);
  }

  function openMemberForm(memberId) {
    var st = window.KsiStore.get();
    var esc = window.KsiToast.escapeHtml;
    var m = memberId ? st.members.find(function (x) { return x.id === memberId; }) : null;
    var uploadedPhoto = m ? (m.photo || '') : '';
    var previewHtml = uploadedPhoto
      ? '<img id="dm-photo-preview" src="' + uploadedPhoto + '" alt="Photo" class="w-12 h-12 rounded-xl object-cover border border-rose-200" />'
      : '<div id="dm-photo-preview" class="w-12 h-12 rounded-xl bg-rose-100 text-[#881337] text-[10px] font-bold flex items-center justify-center">Photo</div>';

    var html = '<div class="flex items-center justify-between mb-4">' +
      '<h3 class="text-lg font-bold text-slate-900">' + (m ? 'Edit Member (' + esc(m.id) + ')' : 'Add New Member') + '</h3>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-2xl text-slate-400">&times;</button>' +
      '</div>' +
      '<form id="dir-member-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">' +
        '<div class="sm:col-span-2 flex items-center gap-3 p-2.5 rounded-xl bg-rose-50/60 border border-rose-100">' +
          previewHtml +
          '<div class="flex-1"><label class="block text-xs font-semibold mb-1">Profile Photo</label><input id="dm-photo" type="file" accept="image/*" class="w-full text-xs" /></div>' +
        '</div>' +
        '<input id="dm-name" required placeholder="Full Name *" value="' + esc(m ? m.name : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-mobile" required maxlength="10" placeholder="10-digit Mobile *" value="' + esc(m ? m.mobile : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<select id="dm-gender" class="px-3 py-2 rounded-xl border border-slate-300"><option>Male</option><option>Female</option></select>' +
        '<input id="dm-dob" type="date" value="' + esc(m ? m.dob : '1996-01-01') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-pin" maxlength="6" placeholder="PIN Code (e.g. 284001)" value="' + esc(m ? m.pin : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-state" placeholder="State" value="' + esc(m ? m.state : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-district" placeholder="District" value="' + esc(m ? m.district : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-city" placeholder="City" value="' + esc(m ? m.city : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-edu" placeholder="Education" value="' + esc(m ? m.education : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-prof" placeholder="Profession" value="' + esc(m ? m.profession : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-gotra" placeholder="Gotra" value="' + esc(m ? m.gotra : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<select id="dm-ms" class="px-3 py-2 rounded-xl border border-slate-300"><option>Unmarried</option><option>Married</option><option>Divorced</option></select>' +
        '<div class="sm:col-span-2 flex justify-end gap-2 pt-2">' +
          '<button type="button" onclick="window.KsiToast.closeModal()" class="px-4 py-2 rounded-xl border">Cancel</button>' +
          '<button type="submit" class="ksi-btn-primary px-5 py-2">Save Member</button>' +
        '</div>' +
      '</form>';
    window.KsiToast.openModal(html);
    if (m) {
      document.getElementById('dm-gender').value = m.gender || 'Male';
      document.getElementById('dm-ms').value = m.maritalStatus || 'Unmarried';
    }
    document.getElementById('dm-photo').addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        uploadedPhoto = ev.target.result;
        var prev = document.getElementById('dm-photo-preview');
        if (prev) prev.outerHTML = '<img id="dm-photo-preview" src="' + uploadedPhoto + '" alt="Photo" class="w-12 h-12 rounded-xl object-cover border border-rose-200" />';
      };
      reader.readAsDataURL(file);
    });
    document.getElementById('dm-pin').addEventListener('blur', async function () {
      var res = await window.KsiLocation.lookupPin(this.value);
      if (res) {
        document.getElementById('dm-state').value = res.state;
        document.getElementById('dm-district').value = res.district;
        document.getElementById('dm-city').value = res.city;
      }
    });
    document.getElementById('dir-member-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var mob = document.getElementById('dm-mobile').value.replace(/\D/g, '');
      if (mob.length !== 10) { window.KsiToast.show('Valid 10-digit mobile required', 'error'); return; }
      var payload = {
        name: document.getElementById('dm-name').value.trim(),
        mobile: mob,
        gender: document.getElementById('dm-gender').value,
        dob: document.getElementById('dm-dob').value,
        pin: document.getElementById('dm-pin').value.trim(),
        state: document.getElementById('dm-state').value.trim(),
        district: document.getElementById('dm-district').value.trim(),
        city: document.getElementById('dm-city').value.trim(),
        tahsil: document.getElementById('dm-city').value.trim(),
        gram: '',
        education: document.getElementById('dm-edu').value.trim(),
        profession: document.getElementById('dm-prof').value.trim(),
        gotra: document.getElementById('dm-gotra').value.trim(),
        maritalStatus: document.getElementById('dm-ms').value,
        photo: uploadedPhoto
      };
      if (m) {
        Object.assign(m, payload);
        window.KsiStore.addLog('EDIT_MEMBER', 'Updated ' + m.id + ' (' + m.name + ')');
      } else {
        var newId = window.KsiStore.nextKsiId();
        st.members.unshift(Object.assign({
          id: newId, status: 'Verified', role: 'Free',
          createdAt: new Date().toISOString(), popular: 1, bio: '', blurPhoto: false
        }, payload));
        window.KsiStore.addLog('ADD_MEMBER', 'Added ' + newId + ' (' + payload.name + ')');
      }
      window.KsiStore.persist();
      window.KsiToast.closeModal();
      window.KsiToast.show('Member saved', 'success');
      render();
    });
  }

  function toggleHide(id) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var m = st.members.find(function (x) { return x.id === id; });
    if (!m) return;
    m.status = m.status === 'Hidden' ? 'Verified' : 'Hidden';
    window.KsiStore.addLog('HIDE_MEMBER', m.id + ' marked ' + m.status);
    window.KsiStore.persist();
    render();
  }

  function deleteMember(id) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    st.members = st.members.filter(function (x) { return x.id !== id; });
    delete selectedIds[id];
    window.KsiStore.addLog('DELETE_MEMBER', 'Deleted member ' + id);
    window.KsiStore.persist();
    window.KsiToast.show('Member deleted', 'info');
    render();
  }

  function bulkHide() {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var count = 0;
    st.members.forEach(function (m) {
      if (selectedIds[m.id]) { m.status = 'Hidden'; count++; }
    });
    selectedIds = {};
    window.KsiStore.addLog('BULK_HIDE', 'Hid ' + count + ' members');
    window.KsiStore.persist();
    render();
  }

  function bulkDelete() {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var before = st.members.length;
    st.members = st.members.filter(function (m) { return !selectedIds[m.id]; });
    var count = before - st.members.length;
    selectedIds = {};
    window.KsiStore.addLog('BULK_DELETE', 'Deleted ' + count + ' members');
    window.KsiStore.persist();
    render();
  }

  function exportCsv() {
    window.KsiAuth.requirePremium('Bulk Directory CSV Export', function () {
      var list = getFilteredMembers();
      var rows = [['KSI-ID', 'Name', 'Mobile', 'Gender', 'State', 'District', 'City', 'PIN', 'Education', 'Profession', 'Gotra', 'Status']];
      list.forEach(function (m) {
        rows.push([m.id, m.name, m.mobile, m.gender, m.state, m.district, m.city, m.pin, m.education, m.profession, m.gotra, m.status]);
      });
      var csv = rows.map(function (r) {
        return r.map(function (c) { return '"' + String(c || '').replace(/"/g, '""') + '"'; }).join(',');
      }).join('\n');
      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'kori-samaj-directory.csv';
      a.click();
      URL.revokeObjectURL(url);
      window.KsiStore.addLog('EXPORT_CSV', 'Exported ' + list.length + ' members to CSV');
      window.KsiToast.show('CSV downloaded (' + list.length + ' rows)', 'success');
    });
  }

  function importCsvText(text) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var lines = text.split(/\r?\n/).filter(Boolean);
    var added = 0;
    lines.slice(1).forEach(function (line) {
      var cols = line.split(',').map(function (c) { return c.replace(/^"|"$/g, '').trim(); });
      if (cols.length >= 2 && cols[0]) {
        var mob = (cols[1] || '').replace(/\D/g, '').slice(-10);
        if (mob.length === 10) {
          st.members.unshift({
            id: window.KsiStore.nextKsiId(),
            name: cols[0], mobile: mob, gender: cols[2] || 'Male', dob: '1995-01-01',
            state: cols[3] || 'Uttar Pradesh', district: cols[4] || '', city: cols[5] || '',
            tahsil: '', gram: '', pin: cols[6] || '', education: '', profession: '',
            gotra: '', maritalStatus: 'Unmarried', photo: '', status: 'Verified', role: 'Free',
            createdAt: new Date().toISOString(), popular: 1, bio: '', blurPhoto: false
          });
          added++;
        }
      }
    });
    window.KsiStore.addLog('IMPORT_CSV', 'Imported ' + added + ' members via CSV');
    window.KsiStore.persist();
    window.KsiToast.show('Imported ' + added + ' members', 'success');
    render();
  }

  return {
    render: render,
    applyLocationFilter: applyLocationFilter,
    clearFilters: clearFilters,
    openMemberModal: openMemberModal,
    openMemberForm: openMemberForm,
    toggleHide: toggleHide,
    deleteMember: deleteMember,
    bulkHide: bulkHide,
    bulkDelete: bulkDelete,
    exportCsv: exportCsv
  };
})();

</script>
  <script>
window.KsiFamilyTree = (function () {
  var selectedMemberId = 'KSI-1001';

  function openForMember(id) {
    selectedMemberId = id;
    window.KsiApp.switchTab('family-tree');
  }

  function maskAadhaar(raw) {
    var digits = String(raw || '').replace(/\D/g, '');
    if (digits.length < 4) return '';
    return 'XXXX-XXXX-' + digits.slice(-4);
  }

  function hasCircularPath(links, startId, targetId) {
    var visited = {};
    var queue = [targetId];
    while (queue.length) {
      var curr = queue.shift();
      if (curr === startId) return true;
      if (visited[curr]) continue;
      visited[curr] = true;
      links.forEach(function (lk) {
        if (lk.fromId === curr) queue.push(lk.toId);
      });
    }
    return false;
  }

  function render() {
    var el = document.getElementById('tab-family-tree');
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var members = st.members || [];
    var current = members.find(function (m) { return m.id === selectedMemberId; }) || members[0];
    if (current) selectedMemberId = current.id;

    var links = (st.treeLinks || []).filter(function (lk) {
      return lk.fromId === selectedMemberId || lk.toId === selectedMemberId;
    });

    var parents = links.filter(function (lk) {
      return lk.fromId === selectedMemberId && (lk.relation === 'Father' || lk.relation === 'Mother');
    });

    var others = links.filter(function (lk) {
      return !(lk.fromId === selectedMemberId && (lk.relation === 'Father' || lk.relation === 'Mother'));
    });

    var findName = function (id) {
      var m = members.find(function (x) { return x.id === id; });
      return m ? (m.name + ' (' + m.id + ')') : id;
    };

    var parentsHtml = parents.length === 0
      ? '<div class="p-4 rounded-xl bg-amber-50 border border-dashed border-amber-300 text-xs text-amber-900 text-center">' + esc(t('tree_no_parents')) + '</div>'
      : '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' + parents.map(function (lk) {
        return '<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-2">' +
          '<div><span class="text-[10px] font-bold uppercase text-[#E11D48]">' + esc(lk.relation) + '</span>' +
          '<p class="text-sm font-bold text-slate-900">' + esc(findName(lk.toId)) + '</p>' +
          (lk.aadhaarMasked ? '<p class="text-[11px] text-slate-500">Aadhaar: ' + esc(lk.aadhaarMasked) + '</p>' : '') + '</div>' +
          '<button type="button" onclick="window.KsiFamilyTree.removeLink(\'' + esc(lk.id) + '\')" class="text-xs text-rose-700 hover:underline">Remove</button>' +
        '</div>';
      }).join('') + '</div>';

    var othersHtml = others.length === 0
      ? '<p class="text-xs text-slate-400">No spouse, children, or siblings linked yet.</p>'
      : '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' + others.map(function (lk) {
        var relLabel = lk.fromId === selectedMemberId ? lk.relation : ('Linked as ' + lk.relation);
        var targetId = lk.fromId === selectedMemberId ? lk.toId : lk.fromId;
        return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">' +
          '<div><span class="text-[10px] font-bold uppercase text-slate-500">' + esc(relLabel) + '</span>' +
          '<p class="text-sm font-semibold text-slate-900 cursor-pointer hover:text-[#E11D48]" onclick="window.KsiFamilyTree.openForMember(\'' + esc(targetId) + '\')">' + esc(findName(targetId)) + '</p>' +
          (lk.aadhaarMasked ? '<p class="text-[11px] text-slate-500">Aadhaar: ' + esc(lk.aadhaarMasked) + '</p>' : '') + '</div>' +
          '<button type="button" onclick="window.KsiFamilyTree.removeLink(\'' + esc(lk.id) + '\')" class="text-xs text-rose-700 hover:underline">Remove</button>' +
        '</div>';
      }).join('') + '</div>';

    el.innerHTML = '<div class="space-y-5">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">' + esc(t('tree_title')) + '</h2><p class="text-xs text-slate-500">Link parents, spouse, children & siblings safely</p></div>' +
        '<div class="flex items-center gap-2">' +
          '<label class="text-xs font-semibold text-slate-600">' + esc(t('tree_select_member')) + ':</label>' +
          '<select id="tree-member-select" class="px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold">' +
            members.map(function (m) { return '<option value="' + esc(m.id) + '"' + (m.id === selectedMemberId ? ' selected' : '') + '>' + esc(m.name + ' (' + m.id + ')') + '</option>'; }).join('') +
          '</select>' +
        '</div>' +
      '</div>' +

      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-5">' +
        '<div class="ksi-card p-5 lg:col-span-2 space-y-4">' +
          '<div class="text-center pb-3 border-b border-rose-100">' +
            '<span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Selected Profile</span>' +
            '<h3 class="text-lg font-extrabold text-[#881337]">' + esc(current ? current.name : '') + ' (' + esc(selectedMemberId) + ')</h3>' +
          '</div>' +
          '<div><h4 class="text-xs font-bold uppercase text-slate-500 mb-2">Parents</h4>' + parentsHtml + '</div>' +
          '<div><h4 class="text-xs font-bold uppercase text-slate-500 mb-2">Spouse / Children / Siblings</h4>' + othersHtml + '</div>' +
        '</div>' +

        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">+ ' + esc(t('tree_add_relative')) + '</h3>' +
          '<form id="tree-add-form" class="space-y-3">' +
            '<div><label class="block text-xs font-semibold mb-1">Relation *</label>' +
              '<select id="tr-relation" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm">' +
                '<option>Father</option><option>Mother</option><option>Spouse</option><option>Son</option><option>Daughter</option><option>Brother</option><option>Sister</option>' +
              '</select></div>' +
            '<div><label class="block text-xs font-semibold mb-1">Relative KSI-ID or 10-digit Mobile *</label>' +
              '<input id="tr-lookup" required placeholder="e.g. KSI-1003 or 9826101003" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
            '<div><label class="block text-xs font-semibold mb-1">' + esc(t('tree_aadhaar_label')) + '</label>' +
              '<input id="tr-aadhaar" maxlength="12" placeholder="12 digits (stored masked only)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
            '<button type="submit" class="ksi-btn-primary w-full py-2.5 text-sm">Link Relative</button>' +
          '</form>' +
        '</div>' +
      '</div>' +

      '<div id="tree-leaders-slot"></div>' +
    '</div>';

    window.KsiLeaders.renderInto('tree-leaders-slot');

    document.getElementById('tree-member-select').addEventListener('change', function (e) {
      selectedMemberId = e.target.value;
      render();
    });

    document.getElementById('tree-add-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var rel = document.getElementById('tr-relation').value;
      var q = document.getElementById('tr-lookup').value.trim().toLowerCase();
      var aadhaar = maskAadhaar(document.getElementById('tr-aadhaar').value);
      var target = members.find(function (m) {
        return m.id.toLowerCase() === q || m.mobile === q;
      });
      if (!target) {
        window.KsiToast.show('No member found with that KSI-ID or Mobile', 'error');
        return;
      }
      if (target.id === selectedMemberId) {
        window.KsiToast.show('Cannot link a member to themselves', 'error');
        return;
      }
      var dup = st.treeLinks.some(function (lk) {
        return lk.fromId === selectedMemberId && lk.toId === target.id && lk.relation === rel;
      });
      if (dup) {
        window.KsiToast.show('This relative link already exists', 'warning');
        return;
      }
      if (hasCircularPath(st.treeLinks, selectedMemberId, target.id)) {
        window.KsiToast.show('Circular family link prevented!', 'error');
        return;
      }
      st.treeLinks.push({
        id: 'TR-' + Date.now(),
        fromId: selectedMemberId,
        toId: target.id,
        relation: rel,
        aadhaarMasked: aadhaar
      });
      window.KsiStore.addLog('TREE_LINK', 'Linked ' + target.id + ' as ' + rel + ' of ' + selectedMemberId);
      window.KsiStore.persist();
      window.KsiToast.show('Relative linked successfully', 'success');
      render();
    });
  }

  function removeLink(linkId) {
    var st = window.KsiStore.get();
    st.treeLinks = st.treeLinks.filter(function (lk) { return lk.id !== linkId; });
    window.KsiStore.addLog('TREE_UNLINK', 'Removed family link ' + linkId);
    window.KsiStore.persist();
    window.KsiToast.show('Link removed', 'info');
    render();
  }

  return { render: render, openForMember: openForMember, removeLink: removeLink };
})();

</script>
  <script>
window.KsiConnectors = (function () {
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        window.KsiToast.show('Link copied to clipboard', 'success');
      }).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); window.KsiToast.show('Link copied', 'success'); }
    catch (e) { window.KsiToast.show('Copy failed', 'error'); }
    ta.remove();
  }

  function downloadVcf() {
    window.KsiAuth.requirePremium('Download .VCF Contact File', function () {
      var st = window.KsiStore.get();
      var vcf = st.members.map(function (m) {
        return 'BEGIN:VCARD\nVERSION:3.0\nFN:' + m.name + ' (' + m.id + ')\nTEL;TYPE=CELL:+91' + m.mobile + '\nADR;TYPE=HOME:;;' + m.city + ';' + m.state + ';;' + m.pin + ';India\nEND:VCARD';
      }).join('\n');
      var blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'kori-samaj-contacts.vcf';
      a.click();
      URL.revokeObjectURL(url);
      window.KsiStore.addLog('EXPORT_VCF', 'Downloaded .VCF for ' + st.members.length + ' members');
      window.KsiToast.show('Downloaded .VCF contacts', 'success');
    });
  }

  function render() {
    var el = document.getElementById('tab-connectors');
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;

    var cardsHtml = st.connectors.map(function (c) {
      var badge = c.platform === 'WhatsApp' ? 'bg-emerald-100 text-emerald-800' : (c.platform === 'Facebook' ? 'bg-blue-100 text-blue-800' : 'bg-pink-100 text-pink-800');
      return '<div class="ksi-card p-4 flex flex-col justify-between gap-3">' +
        '<div>' +
          '<div class="flex items-center justify-between gap-2">' +
            '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ' + badge + '">' + esc(c.platform) + '</span>' +
            '<span class="text-[11px] text-slate-400">Synced: ' + esc(c.syncedCount) + '</span>' +
          '</div>' +
          '<h4 class="font-bold text-slate-900 text-sm mt-2">' + esc(c.name) + '</h4>' +
          '<p class="text-xs text-slate-500 truncate mt-0.5">' + esc(c.url) + '</p>' +
          '<p class="text-[11px] text-slate-400 mt-1">Last sync: ' + esc(c.lastSync) + '</p>' +
        '</div>' +
        '<div class="flex gap-2">' +
          '<button type="button" onclick="window.KsiConnectors.syncConnector(\'' + esc(c.id) + '\')" class="ksi-btn-primary flex-1 py-1.5 text-xs">Sync</button>' +
          '<button type="button" onclick="window.KsiConnectors.copyText(\'' + esc(c.url) + '\')" class="px-3 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 hover:bg-slate-50">Copy Link</button>' +
        '</div>' +
      '</div>';
    }).join('');

    var queueHtml = st.welcomeQueue.length === 0
      ? '<p class="text-xs text-slate-400">No pending +2 Hr welcome messages in queue.</p>'
      : '<div class="space-y-2">' + st.welcomeQueue.map(function (q) {
        return '<div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-between text-xs">' +
          '<span><strong>' + esc(q.name) + '</strong> (' + esc(q.id) + ')</span>' +
          '<span class="text-emerald-800 font-semibold">Scheduled: ' + esc(q.scheduledFor) + '</span>' +
        '</div>';
      }).join('') + '</div>';

    el.innerHTML = '<div class="space-y-5">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">' + esc(t('connectors_title')) + '</h2><p class="text-xs text-slate-500">WhatsApp Groups, Facebook Pages, Instagram & Bulk Member Import</p></div>' +
        '<button type="button" onclick="window.KsiConnectors.downloadVcf()" class="ksi-btn-success px-4 py-2 text-xs">' + esc(t('connectors_vcf')) + '</button>' +
      '</div>' +

      '<div class="grid grid-cols-1 md:grid-cols-3 gap-4">' + cardsHtml + '</div>' +

      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">Add Social / WhatsApp Connector</h3>' +
          '<form id="conn-add-form" class="space-y-3">' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
              '<select id="cn-platform" class="px-3 py-2 rounded-xl border border-slate-300 text-sm"><option>WhatsApp</option><option>Facebook</option><option>Instagram</option></select>' +
              '<input id="cn-name" required placeholder="Group / Page Name *" class="px-3 py-2 rounded-xl border border-slate-300 text-sm" />' +
            '</div>' +
            '<input id="cn-url" required type="url" placeholder="https://chat.whatsapp.com/..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />' +
            '<label class="flex items-center gap-2 text-xs text-slate-700"><input id="cn-perm" type="checkbox" required /> I confirm Admin permission to sync this community link</label>' +
            '<button type="submit" class="ksi-btn-primary px-4 py-2 text-sm">Add & Sync Connector</button>' +
          '</form>' +
        '</div>' +

        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">' + esc(t('connectors_bulk')) + '</h3>' +
          '<form id="conn-bulk-form" class="space-y-3">' +
            '<textarea id="cn-bulk-text" rows="4" placeholder="Paste one per line: Name, 10-digit Mobile, City&#10;Ramesh Kori, 9826109901, Jhansi&#10;Anita Kori, 9826109902, Bhopal" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"></textarea>' +
            '<button type="submit" class="ksi-btn-success px-4 py-2 text-sm">Bulk Import & Queue +2 Hr Welcome</button>' +
          '</form>' +
        '</div>' +
      '</div>' +

      '<div class="ksi-card p-5">' +
        '<h3 class="text-base font-bold text-[#881337] mb-2">⏱️ ' + esc(t('connectors_welcome_q')) + '</h3>' +
        queueHtml +
      '</div>' +

      '<div id="connectors-leaders-slot"></div>' +
    '</div>';

    window.KsiLeaders.renderInto('connectors-leaders-slot');

    document.getElementById('conn-add-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var platform = document.getElementById('cn-platform').value;
      var name = document.getElementById('cn-name').value.trim();
      var url = document.getElementById('cn-url').value.trim();
      var perm = document.getElementById('cn-perm').checked;
      if (!perm) return;
      st.connectors.unshift({
        id: 'CN-' + Date.now(), platform: platform, name: name, url: url,
        syncedCount: 0, permission: true, lastSync: new Date().toISOString().slice(0, 16).replace('T', ' ')
      });
      window.KsiStore.addLog('ADD_CONNECTOR', 'Added ' + platform + ': ' + name);
      window.KsiStore.persist();
      window.KsiToast.show('Connector added', 'success');
      render();
    });

    document.getElementById('conn-bulk-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = document.getElementById('cn-bulk-text').value.trim();
      if (!raw) return;
      var lines = raw.split(/\r?\n/).filter(Boolean);
      var added = 0;
      var plus2 = new Date(Date.now() + 2 * 60 * 60 * 1000);
      var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
      var sched = pad(plus2.getHours()) + ':' + pad(plus2.getMinutes()) + ' (' + plus2.toISOString().slice(0, 10) + ')';

      lines.forEach(function (line) {
        var parts = line.split(',').map(function (p) { return p.trim(); });
        var name = parts[0];
        var mob = (parts[1] || '').replace(/\D/g, '').slice(-10);
        var city = parts[2] || 'Jhansi';
        if (name && mob.length === 10) {
          var newId = window.KsiStore.nextKsiId();
          st.members.unshift({
            id: newId, name: name, mobile: mob, gender: 'Male', dob: '1995-01-01',
            state: 'Uttar Pradesh', district: city, city: city, tahsil: city, gram: '', pin: '',
            education: '', profession: '', gotra: '', maritalStatus: 'Unmarried',
            photo: '', status: 'Verified', role: 'Free', createdAt: new Date().toISOString(),
            popular: 1, bio: '', blurPhoto: false
          });
          st.welcomeQueue.unshift({ id: newId, name: name, mobile: mob, scheduledFor: sched, status: 'Scheduled (+2 Hr)' });
          added++;
        }
      });
      if (added > 0) {
        window.KsiStore.addLog('BULK_IMPORT', 'Imported ' + added + ' members & queued +2 Hr welcome');
        window.KsiStore.persist();
        window.KsiToast.show('Imported ' + added + ' members (+2 Hr Welcome queued)', 'success');
        render();
      } else {
        window.KsiToast.show('Provide valid "Name, 10-digit Mobile" lines', 'error');
      }
    });
  }

  function syncConnector(id) {
    window.KsiAuth.requirePremium('Sync Community Connector', function () {
      var st = window.KsiStore.get();
      var c = st.connectors.find(function (x) { return x.id === id; });
      if (!c) return;
      c.syncedCount += 5;
      c.lastSync = new Date().toISOString().slice(0, 16).replace('T', ' ');
      window.KsiStore.addLog('SYNC_CONNECTOR', 'Synced ' + c.name + ' (' + c.syncedCount + ' total)');
      window.KsiStore.persist();
      window.KsiToast.show('Synced ' + c.name, 'success');
      render();
    });
  }

  return { render: render, syncConnector: syncConnector, copyText: copyText, downloadVcf: downloadVcf };
})();

</script>
  <script>
window.KsiAdmin = (function () {
  function render() {
    var el = document.getElementById('tab-admin');
    if (!el || !window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var s = st.settings;
    if (!s.adminName) s.adminName = 'Amit Tantuway';
    if (!s.adminEmail) s.adminEmail = 'atantuway@gmail.com';
    if (!s.adminContact || s.adminContact.indexOf('98261') !== -1) {
      s.adminContact = s.adminName + ' • ' + s.adminEmail;
    }

    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;

    // Pending Approval is ONLY needed for stuck, unsuccessful, or unreceived payments;
    // normal successful payments auto-approve to Premium.
    var pendingOnly = st.payments.filter(function (p) {
      return p.status && p.status.indexOf('Pending') === 0;
    });
    var recentApproved = st.payments.filter(function (p) {
      return p.status === 'Approved' || p.status === 'Rejected';
    });

    var approvalsHtml = (pendingOnly.length === 0 && recentApproved.length === 0)
      ? '<p class="text-xs text-slate-400">No stuck or unverified payments.</p>'
      : '<div class="space-y-2">' +
          (pendingOnly.length === 0
            ? '<p class="text-xs text-emerald-700 bg-emerald-50 p-2.5 rounded-xl border border-emerald-100">✓ No stuck/unsuccessful payments pending. All successful payments auto-approve to Premium.</p>'
            : pendingOnly.map(function (p) {
              return '<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">' +
                '<div><p class="font-bold text-slate-900">' + esc(p.memberName) + ' (' + esc(p.memberId) + ')</p>' +
                '<p class="text-slate-600">UTR: <strong>' + esc(p.utr) + '</strong> • ₹' + esc(p.amount) + ' • ' + esc(p.date) + '</p></div>' +
                '<div class="flex items-center gap-2">' +
                  '<span class="px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-800">' + esc(p.status) + '</span>' +
                  '<button type="button" onclick="window.KsiAdmin.approvePayment(\'' + esc(p.id) + '\')" class="ksi-btn-success px-2.5 py-1">Approve</button>' +
                  '<button type="button" onclick="window.KsiAdmin.rejectPayment(\'' + esc(p.id) + '\')" class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 font-semibold">Not Received</button>' +
                '</div>' +
              '</div>';
            }).join('')) +
          recentApproved.slice(0, 5).map(function (p) {
            var badge = p.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800';
            return '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">' +
              '<div><span class="font-semibold text-slate-800">' + esc(p.memberName) + '</span> • UTR: <strong>' + esc(p.utr) + '</strong></div>' +
              '<div class="flex items-center gap-2">' +
                '<span class="px-2 py-0.5 rounded-full font-bold ' + badge + '">' + esc(p.status) + '</span>' +
                (p.status === 'Approved' ? '<button type="button" onclick="window.KsiAdmin.rejectPayment(\'' + esc(p.id) + '\')" class="px-2 py-0.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 font-medium">Mark Unreceived</button>' : '') +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';

    var logsHtml = st.logs.slice(0, 25).map(function (lg) {
      return '<div class="py-1.5 border-b border-slate-100 flex items-start justify-between gap-2 text-xs">' +
        '<div><span class="font-bold text-[#881337]">[' + esc(lg.action) + ']</span> <span class="text-slate-700">' + esc(lg.detail) + '</span></div>' +
        '<span class="text-[11px] text-slate-400 shrink-0">' + esc(lg.time) + '</span>' +
      '</div>';
    }).join('');

    el.innerHTML = '<div class="space-y-5">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">' + esc(t('admin_title')) + '</h2><p class="text-xs text-slate-500">Full Control: Members, OTP, Banking, Approvals, Logs & Sync</p></div>' +
        '<div class="flex flex-wrap gap-2">' +
          '<button type="button" onclick="window.KsiAdmin.manualSync()" class="ksi-btn-success px-3.5 py-2 text-xs">' + esc(t('admin_sync_now')) + '</button>' +
          '<button type="button" onclick="window.KsiDirectory.exportCsv()" class="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-white">' + esc(t('export_csv')) + '</button>' +
          '<button type="button" onclick="window.KsiAdmin.downloadBackup()" class="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-white">Backup JSON</button>' +
          '<button type="button" onclick="window.KsiAdmin.resetAll()" class="px-3.5 py-2 text-xs font-semibold rounded-xl bg-rose-100 text-rose-800">' + esc(t('admin_reset_data')) + '</button>' +
        '</div>' +
      '</div>' +

      // Demo Role Switcher
      '<div class="ksi-card p-4 bg-amber-50/60 border-amber-200 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h3 class="text-sm font-bold text-slate-900">' + esc(t('admin_role_switcher')) + '</h3><p class="text-xs text-slate-600">Test Admin vs Free Member vs Premium Member UI visibility</p></div>' +
        '<div class="flex gap-2">' +
          '<button type="button" onclick="window.KsiAuth.setRole(\'Admin\')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#881337] text-white">Admin</button>' +
          '<button type="button" onclick="window.KsiAuth.setRole(\'Free\')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-300">Free Member</button>' +
          '<button type="button" onclick="window.KsiAuth.setRole(\'Premium\')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FACC15] text-amber-950">Premium Member</button>' +
        '</div>' +
      '</div>' +

      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
        // Payment & Banking Settings
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">' + esc(t('admin_payment_title')) + '</h3>' +
          '<form id="adm-pay-form" class="space-y-2.5 text-xs">' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
              '<div><label class="font-semibold block mb-1">Admin Name</label><input id="ap-name" value="' + esc(s.adminName) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
              '<div><label class="font-semibold block mb-1">Admin Email</label><input id="ap-email" type="email" value="' + esc(s.adminEmail) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
              '<div><label class="font-semibold block mb-1">UPI ID</label><input id="ap-upi" value="' + esc(s.upiId) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
              '<div><label class="font-semibold block mb-1">Bank Name</label><input id="ap-bank" value="' + esc(s.bankName) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
              '<div><label class="font-semibold block mb-1">Account No</label><input id="ap-acc" value="' + esc(s.accountNo) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
              '<div><label class="font-semibold block mb-1">IFSC Code</label><input id="ap-ifsc" value="' + esc(s.ifsc) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
            '</div>' +
            '<div><label class="font-semibold block mb-1">Gateway Link</label><input id="ap-gw" value="' + esc(s.gatewayLink) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
            '<div><label class="font-semibold block mb-1">Upload UPI QR Image</label><input id="ap-qr" type="file" accept="image/*" class="text-xs" /></div>' +
            '<button type="submit" class="ksi-btn-primary px-4 py-2 text-xs">Save Banking Settings</button>' +
          '</form>' +
        '</div>' +

        // OTP & WhatsApp Controls
        '<div class="ksi-card p-5 space-y-4">' +
          '<h3 class="text-base font-bold text-[#881337]">' + esc(t('admin_otp_title')) + '</h3>' +
          '<div class="space-y-3 text-xs">' +
            '<label class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">' +
              '<span><strong>OTP Live Mode</strong> (OFF = Demo OTP <code>123456</code>)</span>' +
              '<input id="adm-otp-live" type="checkbox"' + (s.otpLiveMode ? ' checked' : '') + ' class="w-4 h-4 accent-[#E11D48]" />' +
            '</label>' +
            '<label class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">' +
              '<span><strong>WhatsApp +2 Hr Auto-Welcome</strong></span>' +
              '<input id="adm-wa-welcome" type="checkbox"' + (s.whatsappAutoWelcome ? ' checked' : '') + ' class="w-4 h-4 accent-[#E11D48]" />' +
            '</label>' +
            '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">' +
              '<span>Restore Data from JSON Backup</span>' +
              '<label class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold cursor-pointer">Upload JSON<input id="adm-restore-json" type="file" accept=".json" class="hidden" /></label>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // Approvals & Audit Logs
      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337]">' + esc(t('admin_approvals_title')) + '</h3>' +
          '<p class="text-[11px] text-slate-500 mb-3">Only needed when payment is stuck, unsuccessful, or money not received. Successful payments auto-approve.</p>' +
          approvalsHtml +
        '</div>' +
        '<div class="ksi-card p-5"><h3 class="text-base font-bold text-[#881337] mb-3">' + esc(t('admin_logs_title')) + '</h3><div class="max-h-64 overflow-y-auto">' + logsHtml + '</div></div>' +
      '</div>' +

      '<div id="admin-leaders-slot"></div>' +
    '</div>';

    window.KsiLeaders.renderInto('admin-leaders-slot');

    var qrData = s.qrDataUrl || '';
    document.getElementById('ap-qr').addEventListener('change', function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function (ev) { qrData = ev.target.result; };
      r.readAsDataURL(f);
    });
    document.getElementById('adm-pay-form').addEventListener('submit', function (e) {
      e.preventDefault();
      s.adminName = document.getElementById('ap-name').value.trim();
      s.adminEmail = document.getElementById('ap-email').value.trim();
      s.adminContact = s.adminName + ' • ' + s.adminEmail;
      s.upiId = document.getElementById('ap-upi').value.trim();
      s.bankName = document.getElementById('ap-bank').value.trim();
      s.accountNo = document.getElementById('ap-acc').value.trim();
      s.ifsc = document.getElementById('ap-ifsc').value.trim();
      s.gatewayLink = document.getElementById('ap-gw').value.trim();
      s.qrDataUrl = qrData;
      window.KsiStore.addLog('UPDATE_PAYMENT_SETTINGS', 'Updated Admin/UPI/Bank details');
      window.KsiStore.persist();
      window.KsiToast.show('Admin & Banking settings saved', 'success');
      if (window.KsiApp) window.KsiApp.renderHeader();
    });

    document.getElementById('adm-otp-live').addEventListener('change', function () {
      s.otpLiveMode = this.checked;
      window.KsiStore.addLog('OTP_MODE', 'OTP Live Mode: ' + (s.otpLiveMode ? 'ON' : 'OFF (Demo 123456)'));
      window.KsiStore.persist();
      window.KsiToast.show('OTP Live Mode ' + (s.otpLiveMode ? 'ON' : 'OFF (Demo: 123456)'), 'info');
    });

    document.getElementById('adm-wa-welcome').addEventListener('change', function () {
      s.whatsappAutoWelcome = this.checked;
      window.KsiStore.persist();
    });

    document.getElementById('adm-restore-json').addEventListener('change', function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = async function (ev) {
        try {
          await window.KsiStore.restoreBackupJson(ev.target.result);
          window.KsiToast.show('Backup restored successfully', 'success');
          window.KsiApp.renderAll();
        } catch (err) {
          window.KsiToast.show('Invalid JSON backup', 'error');
        }
      };
      r.readAsText(f);
    });
  }

  function approvePayment(payId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var p = st.payments.find(function (x) { return x.id === payId; });
    if (!p) return;
    var exp = new Date();
    exp.setMonth(exp.getMonth() + 1);
    p.status = 'Approved';
    p.expiry = exp.toISOString().slice(0, 10);
    var m = st.members.find(function (x) { return x.id === p.memberId; });
    if (m) m.role = 'Premium';
    if (p.memberId === st.currentUserId) st.premiumExpiry = p.expiry;
    window.KsiStore.addLog('APPROVE_PREMIUM', 'Manually approved stuck payment for ' + p.memberId + ' until ' + p.expiry);
    window.KsiStore.persist();
    window.KsiToast.show('Approved Premium for ' + p.memberName, 'success');
    render();
  }

  function rejectPayment(payId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var p = st.payments.find(function (x) { return x.id === payId; });
    if (!p) return;
    p.status = 'Rejected';
    var m = st.members.find(function (x) { return x.id === p.memberId; });
    if (m && m.role === 'Premium') m.role = 'Free';
    if (p.memberId === st.currentUserId && st.currentRole === 'Premium') {
      st.currentRole = 'Free';
      st.premiumExpiry = null;
    }
    window.KsiStore.addLog('REJECT_PREMIUM', 'Marked payment ' + p.utr + ' as not received for ' + p.memberId);
    window.KsiStore.persist();
    window.KsiToast.show('Payment marked as not received', 'info');
    render();
  }

  async function manualSync() {
    var ts = await window.KsiSync.syncNow(true);
    window.KsiToast.show('Synced at ' + ts, 'success');
    render();
  }

  function downloadBackup() {
    var json = window.KsiStore.exportBackupJson();
    var blob = new Blob([json], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'kori-samaj-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    window.KsiToast.show('Backup JSON downloaded', 'success');
  }

  async function resetAll() {
    if (!window.KsiAuth.isAdmin()) return;
    await window.KsiStore.resetDemoData();
    window.KsiToast.show('Demo data reset', 'info');
    window.KsiApp.renderAll();
  }

  return {
    render: render,
    approvePayment: approvePayment,
    rejectPayment: rejectPayment,
    manualSync: manualSync,
    downloadBackup: downloadBackup,
    resetAll: resetAll
  };
})();

</script>
  <script>
window.KsiExtras = (function () {
  function render() {
    var el = document.getElementById('tab-extras');
    if (!el) return;
    var st = window.KsiStore.get();
    var esc = window.KsiToast.escapeHtml;

    el.innerHTML = '<div class="space-y-5">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">Community Hub & Future Modules</h2>' +
        '<p class="text-xs text-slate-500">Parichay Sammelan Events, Samaj Fund, Jobs & Education, Help & Changelog</p></div>' +
        '<span class="px-3 py-1 rounded-full bg-rose-50 text-[#881337] text-xs font-bold">v' + esc(st.version) + '</span>' +
      '</div>' +

      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
        // Events + RSVP
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">📅 Parichay Sammelan & Events</h3>' +
          '<div class="space-y-3">' +
            st.events.map(function (ev) {
              var going = ev.rsvps.indexOf(st.currentUserId) !== -1;
              return '<div class="p-3 rounded-xl bg-rose-50/60 border border-rose-100 flex items-center justify-between gap-2">' +
                '<div><h4 class="font-bold text-sm text-slate-900">' + esc(ev.title) + '</h4>' +
                '<p class="text-xs text-slate-600">' + esc(ev.date) + ' • ' + esc(ev.city) + ' • ' + ev.rsvps.length + ' RSVPs</p></div>' +
                '<button type="button" onclick="window.KsiExtras.toggleRsvp(\'' + esc(ev.id) + '\')" class="' + (going ? 'ksi-btn-success' : 'ksi-btn-primary') + ' px-3 py-1.5 text-xs">' + (going ? '✓ Going' : 'RSVP') + '</button>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        // Samaj Fund Donation
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">🙏 Samaj Fund & Donations</h3>' +
          '<p class="text-xs text-slate-600 mb-3">UPI: <strong>' + esc(st.settings.upiId) + '</strong> • Bank: ' + esc(st.settings.bankName) + '</p>' +
          '<form id="ex-donate-form" class="flex flex-wrap gap-2 mb-3">' +
            '<input id="ex-don-amt" type="number" min="11" required placeholder="Amount (₹)" class="w-28 px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
            '<input id="ex-don-utr" required placeholder="UTR / Ref No." class="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
            '<button type="submit" class="ksi-btn-success px-4 py-2 text-xs">Record Donation</button>' +
          '</form>' +
          '<div class="space-y-1.5 max-h-32 overflow-y-auto">' +
            st.donations.map(function (d) {
              return '<div class="text-xs p-2 rounded-lg bg-slate-50 flex justify-between"><span>' + esc(d.donor) + '</span><strong>₹' + esc(d.amount) + '</strong></div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
        // Jobs & Education
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">💼 Jobs & Education Opportunities</h3>' +
          '<div class="space-y-2.5">' +
            st.jobs.map(function (j) {
              return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center text-xs">' +
                '<div><h4 class="font-bold text-slate-900">' + esc(j.title) + '</h4><p class="text-slate-600">' + esc(j.org) + ' • ' + esc(j.city) + '</p></div>' +
                '<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-semibold">' + esc(j.type) + '</span>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        // Help / FAQ & Changelog
        '<div class="ksi-card p-5 space-y-3">' +
          '<h3 class="text-base font-bold text-[#881337]">❓ Help, FAQ & Changelog</h3>' +
          '<div class="text-xs text-slate-600 space-y-1.5">' +
            '<p><strong>Q: How do I get a KSI-ID?</strong> — Add your profile in Directory; KSI-ID is auto-assigned.</p>' +
            '<p><strong>Q: How is Aadhaar handled?</strong> — Only masked last-4 digits (XXXX-XXXX-1234) are stored for family linking.</p>' +
            '<p><strong>Changelog v1.0.0:</strong> Initial release with Directory, Matrimonial Privacy, Family Tree, Connectors, Leaders & Admin Control Center.</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

    document.getElementById('ex-donate-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var amt = parseInt(document.getElementById('ex-don-amt').value, 10);
      var utr = document.getElementById('ex-don-utr').value.trim();
      if (!amt || !utr) return;
      st.donations.unshift({ id: 'DN-' + Date.now(), donor: st.currentUserId, amount: amt, purpose: 'Samaj Fund', date: new Date().toISOString().slice(0, 10), utr: utr });
      window.KsiStore.addLog('DONATION', 'Recorded ₹' + amt + ' (UTR: ' + utr + ')');
      window.KsiStore.persist();
      window.KsiToast.show('Thank you for your ₹' + amt + ' contribution!', 'success');
      render();
    });
  }

  function toggleRsvp(evId) {
    var st = window.KsiStore.get();
    var ev = st.events.find(function (x) { return x.id === evId; });
    if (!ev) return;
    var idx = ev.rsvps.indexOf(st.currentUserId);
    if (idx === -1) ev.rsvps.push(st.currentUserId);
    else ev.rsvps.splice(idx, 1);
    window.KsiStore.persist();
    render();
  }

  return { render: render, toggleRsvp: toggleRsvp };
})();

</script>
  <script>
    window.addEventListener('DOMContentLoaded', function () {
      if (window.KsiApp && typeof window.KsiApp.init === 'function') {
        window.KsiApp.init();
      }
    });
  </script>
</body>
</html>
```
