// ===== NANO-NEWS DATA & RENDERING ENGINE =====

// 1. CONSTRUCTION NEWS DATA
const constructionNews = [
  { title:"Chennai Metro Phase 2 Construction Reaches 60% Completion", source:"The Hindu", time:"2 hours ago", category:"projects", badge:"breaking", summary:"Over 45km of new metro lines under active construction across Chennai suburbs, targeting completion by late 2026.", icon:"🚇", link:"https://www.thehindu.com" },
  { title:"Cement Prices Rise ₹30/bag in Tamil Nadu — April 2026", source:"Construction World", time:"5 hours ago", category:"material", badge:"trending", summary:"Major cement brands including Ultratech and ACC have revised prices upward due to rising coal and logistics costs.", icon:"🧱", link:"https://www.constructionworld.in" },
  { title:"PM Awas Yojana 2.0 — 1 Crore new homes approved for Tamil Nadu", source:"NDTV", time:"1 day ago", category:"government", badge:"new", summary:"Central government formally approves housing scheme expansion targeting rural and semi-urban beneficiaries across 38 districts.", icon:"🏘️", link:"https://ndtv.com" },
  { title:"AI-Powered BIM Technology Adopted by 200+ Indian Builders", source:"BuildingToday", time:"3 hours ago", category:"technology", badge:"trending", summary:"Building Information Modeling using AI algorithms is now mainstream for large projects, cutting costs by 20–30%.", icon:"🤖", link:"https://www.buildingtoday.in" },
  { title:"Steel Prices Drop 8% in Q1 2026 Boosting Construction Sector", source:"Economic Times", time:"6 hours ago", category:"material", badge:"new", summary:"TMT steel prices see downward correction providing relief to mid-size builders and housing developers.", icon:"⚙️", link:"https://economictimes.com" },
  { title:"Tamil Nadu Smart City Mission — 14 Cities Get New Funds", source:"Times of India", time:"1 day ago", category:"government", badge:"govt", summary:"₹8,400 crore allocated for infrastructure upgrades in Salem, Vellore, Trichy, Coimbatore and 10 other smart cities.", icon:"🌆", link:"https://timesofindia.com" },
  { title:"Green Building Certification Becomes Mandatory for Commercial Projects", source:"Realty+", time:"4 hours ago", category:"technology", badge:"new", summary:"New TN government circular mandates IGBC or GRIHA certification for all commercial buildings above 5,000 sq.ft.", icon:"🌿", link:"https://www.realtyplusmag.com" },
  { title:"Real Estate Registration Surges 45% in Chennai — Q1 2026", source:"MagicBricks News", time:"8 hours ago", category:"realestate", badge:"trending", summary:"Property registrations hit a 5-year high in Chennai driven by IT sector growth and improved metro connectivity.", icon:"🏠", link:"https://www.magicbricks.com" },
  { title:"Coimbatore Emerges as Tamil Nadu's Second Real Estate Hub", source:"99acres", time:"2 days ago", category:"realestate", badge:"new", summary:"Investment in Coimbatore real estate grew 38% YoY, with IT parks and textile industries driving residential demand.", icon:"📍", link:"https://www.99acres.com" },
  { title:"Construction Labour Wages Revised — New Minimum Wage Notified", source:"Government of TN", time:"3 days ago", category:"government", badge:"govt", summary:"Tamil Nadu Labour Department revises minimum daily wage for skilled construction workers to ₹650/day effective April 2026.", icon:"👷", link:"https://tn.gov.in" },
  { title:"BIM Adoption in Indian Infrastructure Projects Crosses 40%", source:"Construction Week", time:"1 day ago", category:"technology", badge:"tech", summary:"Government infrastructure projects now mandatorily require BIM submissions, driving rapid industry adoption.", icon:"💻", link:"https://www.constructionweekonline.in" },
  { title:"Madurai Smart City Ring Road Project — Tenders Floated", source:"Dinamalar", time:"5 hours ago", category:"projects", badge:"new", summary:"65km ring road project around Madurai with ₹3,200 crore budget opens for contractor bids.", icon:"🛣️", link:"https://www.dinamalar.com" }
];

// 2. NEWSPAPER DATA
const newspapers = {
  tamil: [
    { name:"Dinamalar", emoji:"📰", lang:"தமிழ்", link:"https://www.dinamalar.com", headlines:[
      { title:"தமிழகத்தில் மழை எச்சரிக்கை — 8 மாவட்டங்களுக்கு அலர்ட்", cat:"Weather", time:"1h ago", link:"https://www.dinamalar.com" },
      { title:"TNPSC குரூப் 4 தேர்வு — புதிய தேதி அறிவிப்பு", cat:"Education", time:"3h ago", link:"https://www.dinamalar.com" },
      { title:"சென்னை மெட்ரோ நிலையங்கள் விரிவாக்கம்", cat:"Infrastructure", time:"5h ago", link:"https://www.dinamalar.com" },
      { title:"விவசாயிகளுக்கு புதிய மானிய திட்டம்", cat:"Agriculture", time:"6h ago", link:"https://www.dinamalar.com" },
      { title:"தமிழ்நாட்டில் புதிய IT பார்க் திட்டம்", cat:"Business", time:"8h ago", link:"https://www.dinamalar.com" }
    ]},
    { name:"Dinakaran", emoji:"📄", lang:"தமிழ்", link:"https://www.dinakaran.com", headlines:[
      { title:"தமிழக பட்ஜெட் 2026 — கல்வி துறைக்கு ₹12,000 கோடி", cat:"Education", time:"2h ago", link:"https://www.dinakaran.com" },
      { title:"NEET 2026 விண்ணப்பம் தொடங்கியது", cat:"Exam", time:"4h ago", link:"https://www.dinakaran.com" },
      { title:"வேலூரில் புதிய மருத்துவமனை திறப்பு", cat:"Health", time:"7h ago", link:"https://www.dinakaran.com" },
      { title:"தமிழ் சினிமா தொழில் — 2026 முதல் பட ரிலீஸ்", cat:"Entertainment", time:"9h ago", link:"https://www.dinakaran.com" }
    ]},
    { name:"Vikatan", emoji:"📗", lang:"தமிழ்", link:"https://www.vikatan.com", headlines:[
      { title:"UPSC 2026 — தமிழக மாணவர்கள் வெற்றி பட்டியல்", cat:"Education", time:"1h ago", link:"https://www.vikatan.com" },
      { title:"அரசு வேலை — 5000 காலிப்பணியிடங்கள்", cat:"Jobs", time:"3h ago", link:"https://www.vikatan.com" }
    ]}
  ],
  english: [
    { name:"The Hindu", emoji:"🗞️", lang:"English", link:"https://www.thehindu.com", headlines:[
      { title:"India GDP Growth Expected at 7.2% in FY2026-27", cat:"Economy", time:"2h ago", link:"https://www.thehindu.com" },
      { title:"UPSC Civil Services 2026 Notification Released", cat:"Education", time:"4h ago", link:"https://www.thehindu.com" },
      { title:"Chennai Metro Phase 2 on Track for 2026 Completion", cat:"Infrastructure", time:"5h ago", link:"https://www.thehindu.com" },
      { title:"TN Budget 2026: Major Boost for Infrastructure & Education", cat:"Politics", time:"8h ago", link:"https://www.thehindu.com" }
    ]},
    { name:"Times of India", emoji:"📰", lang:"English", link:"https://timesofindia.com", headlines:[
      { title:"JEE Advanced 2026 — IIT Bombay to Host Exam", cat:"Education", time:"1h ago", link:"https://timesofindia.com" },
      { title:"Real Estate Market Boom in Tamil Nadu Tier-2 Cities", cat:"Business", time:"3h ago", link:"https://timesofindia.com" },
      { title:"India's Infrastructure Spend to Hit $2 Trillion by 2030", cat:"Economy", time:"6h ago", link:"https://timesofindia.com" }
    ]}
  ],
  hindi:[
    { name:"Dainik Bhaskar", emoji:"📰", lang:"हिंदी", link:"https://www.bhaskar.com", headlines:[
      { title:"UPSC 2026 अधिसूचना जारी — अंतिम तिथि 28 अप्रैल", cat:"Education", time:"2h ago", link:"https://www.bhaskar.com" },
      { title:"PM आवास योजना में 10 लाख नए घर शामिल", cat:"Government", time:"5h ago", link:"https://www.bhaskar.com" }
    ]}
  ],
  telugu:[
    { name:"Eenadu", emoji:"📰", lang:"తెలుగు", link:"https://www.eenadu.net", headlines:[
      { title:"AP లో నూతన IT పార్కుల ఏర్పాటు — 50,000 ఉద్యోగాలు", cat:"Jobs", time:"3h ago", link:"https://www.eenadu.net" },
      { title:"EAMCET 2026 పరీక్ష తేదీ ప్రకటన", cat:"Education", time:"6h ago", link:"https://www.eenadu.net" }
    ]}
  ],
  bengali:[
    { name:"Anandabazar", emoji:"📰", lang:"বাংলা", link:"https://www.anandabazar.com", headlines:[
      { title:"পশ্চিমবঙ্গে উচ্চমাধ্যমিক ফলাফল প্রকাশ", cat:"Education", time:"2h ago", link:"https://www.anandabazar.com" }
    ]}
  ],
  malayalam:[
    { name:"Mathrubhumi", emoji:"📰", lang:"മലയാളം", link:"https://www.mathrubhumi.com", headlines:[
      { title:"കേരളത്തിൽ പ്രളയ മുന്നറിയിപ്പ് — ജില്ലകൾ അലർട്ടിൽ", cat:"Weather", time:"1h ago", link:"https://www.mathrubhumi.com" }
    ]}
  ]
};

// 3. STUDY MATERIALS
const studyMaterials = [
  { subject:"Civil Engineering", icon:"🏗️", color:"#f97316", bg:"#fff7ed", type:"Notes + PDF", desc:"Structural Analysis, RCC Design, Soil Mechanics, Highway Engineering & Surveying.", links:[
    { name:"NPTEL Civil Engineering Lectures", url:"https://nptel.ac.in/courses/105/106/105106118/" },
    { name:"CivilDigital Notes", url:"https://civildigital.com" },
    { name:"Gate Civil Notes (PDF)", url:"https://www.gatecse.in" }
  ]},
  { subject:"Computer Science (CSE)", icon:"💻", color:"#6366f1", bg:"#eef2ff", type:"Notes + Video", desc:"Data Structures, Algorithms, DBMS, OS, Networks, AI/ML with solved examples.", links:[
    { name:"NPTEL CSE Courses", url:"https://nptel.ac.in" },
    { name:"GeeksForGeeks DSA", url:"https://www.geeksforgeeks.org" },
    { name:"TutorialsPoint CS", url:"https://www.tutorialspoint.com" }
  ]},
  { subject:"Mechanical Engineering", icon:"⚙️", color:"#0ea5e9", bg:"#f0f9ff", type:"PDF + Notes", desc:"Thermodynamics, Machine Design, Manufacturing, Fluid Mechanics notes.", links:[
    { name:"NPTEL Mechanical", url:"https://nptel.ac.in" },
    { name:"ME Notes PDF", url:"https://www.mechanicalengineeringsite.com" }
  ]},
  { subject:"Mathematics", icon:"📐", color:"#10b981", bg:"#ecfdf5", type:"Video + Practice", desc:"Engineering Maths: Matrices, Calculus, Differential Equations, Statistics & Transforms.", links:[
    { name:"Khan Academy Maths", url:"https://www.khanacademy.org" },
    { name:"BYJU's Maths Notes", url:"https://byjus.com" },
    { name:"MIT OpenCourseWare Math", url:"https://ocw.mit.edu" }
  ]},
  { subject:"Physics", icon:"🧪", color:"#f59e0b", bg:"#fffbeb", type:"Notes + Video", desc:"Optics, Electromagnetism, Semiconductor Physics, Quantum Mechanics basics.", links:[
    { name:"PhysicsWallah", url:"https://www.pw.live" },
    { name:"NCERT Physics", url:"https://ncert.nic.in" }
  ]},
  { subject:"Architecture & Design", icon:"🏛️", color:"#8b5cf6", bg:"#f5f3ff", type:"PDF + Projects", desc:"AutoCAD tutorials, Revit BIM, Building Design principles, Structural detailing.", links:[
    { name:"AutoCAD Free Tutorials", url:"https://www.autodesk.com/learning" },
    { name:"Revit BIM Courses", url:"https://www.autodesk.com/products/revit" },
    { name:"ArchDaily Learning", url:"https://www.archdaily.com" }
  ]},
  { subject:"Arts & Literature", icon:"📚", color:"#ec4899", bg:"#fdf2f8", type:"PDF + Notes", desc:"Tamil Literature, History of Art, English Literature, Social Sciences.", links:[
    { name:"Tamil Virtual Academy", url:"https://www.tamilvu.org" },
    { name:"IGNOU Study Materials", url:"https://egyankosh.ac.in" }
  ]},
  { subject:"Electronics & Electrical (EEE)", icon:"⚡", color:"#f97316", bg:"#fff7ed", type:"Notes + PDF", desc:"Circuit Theory, Microprocessors, Control Systems, Power Electronics.", links:[
    { name:"NPTEL EEE Courses", url:"https://nptel.ac.in" },
    { name:"Electronics Tutorials", url:"https://www.electronics-tutorials.ws" }
  ]}
];

// 4. EXAM UPDATES
const examData = [
  { name:"UPSC Civil Services 2026", date:"May 25, 2026", lastDate:"April 28, 2026", status:"upcoming", type:"govt", desc:"Prelims exam for IAS, IPS, IFS and 24 other All India Services. 1056 vacancies.", link:"https://upsc.gov.in" },
  { name:"TNPSC Group 2 2026", date:"June 15, 2026", lastDate:"April 30, 2026", status:"upcoming", type:"govt", desc:"Combined Civil Services Exam II for Tamil Nadu Government posts. Over 800 vacancies.", link:"https://www.tnpsc.gov.in" },
  { name:"SSC CGL 2026", date:"July 10, 2026", lastDate:"May 15, 2026", status:"upcoming", type:"govt", desc:"Staff Selection Commission Combined Graduate Level exam for central govt posts.", link:"https://ssc.nic.in" },
  { name:"TNPSC Group 4 2026", date:"August 3, 2026", lastDate:"June 10, 2026", status:"upcoming", type:"govt", desc:"Village Administrative Officer, Junior Assistant & Typist — 2000+ posts.", link:"https://www.tnpsc.gov.in" },
  { name:"RRB NTPC 2026", date:"September 5, 2026", lastDate:"May 30, 2026", status:"upcoming", type:"govt", desc:"Railway Recruitment Board — Non-Technical Popular Category. 11,558 vacancies.", link:"https://indianrailways.gov.in" },
  { name:"JEE Main 2026 Session 1", date:"January 22, 2026", lastDate:"Closed", status:"closed", type:"entrance", desc:"Joint Entrance Exam for B.Tech admissions at NITs, IIITs and GFTIs.", link:"https://jeemain.nta.nic.in" },
  { name:"NEET UG 2026", date:"May 4, 2026", lastDate:"March 31, 2026", status:"ongoing", type:"entrance", desc:"National Eligibility cum Entrance Test for MBBS, BDS and other medical courses.", link:"https://neet.nta.nic.in" },
  { name:"JEE Advanced 2026", date:"May 18, 2026", lastDate:"May 2, 2026", status:"upcoming", type:"entrance", desc:"IIT entrance exam — for Top 2.5 lakh JEE Main qualifiers only.", link:"https://jeeadv.ac.in" },
  { name:"TCS Ninja & Digital Hiring 2026", date:"Rolling", lastDate:"Rolling", status:"ongoing", type:"private", desc:"TCS hiring freshers for 2026 batch across India in IT and digital roles.", link:"https://www.tcs.com/careers" },
  { name:"Infosys Fresher Drive 2026", date:"Rolling", lastDate:"Rolling", status:"ongoing", type:"private", desc:"Infosys InfyTQ based hiring program for engineering graduates 2025/2026 batch.", link:"https://www.infosys.com/careers" },
  { name:"Wipro Elite NLTH 2026", date:"Rolling", lastDate:"Rolling", status:"ongoing", type:"private", desc:"Wipro National Level Talent Hunt — open for 60% and above engineering graduates.", link:"https://careers.wipro.com" }
];

// 5. JOBS DATA (District Wise)
const jobsData = {
  "Chennai": [
    { company:"TCS", logo:"TCS", color:"#1d4ed8", role:"Software Engineer", type:"IT", skills:["Java","Python","Cloud"], salary:"₹3.5L–₹8L", link:"https://www.tcs.com/careers", internship:false },
    { company:"L&T Construction", logo:"L&T", color:"#dc2626", role:"Civil Engineer", type:"Core", skills:["AutoCAD","Project Mgmt"], salary:"₹4L–₹7L", link:"https://www.lntecc.com/careers", internship:false },
    { company:"Zoho Corp", logo:"ZO", color:"#16a34a", role:"UI/UX Designer Intern", type:"Internship", skills:["Figma","CSS","React"], salary:"₹15K/month", link:"https://careers.zoho.com", internship:true },
    { company:"Info Park Chennai", logo:"IP", color:"#7c3aed", role:"Data Analyst", type:"IT", skills:["Excel","SQL","Power BI"], salary:"₹3L–₹5L", link:"https://naukri.com", internship:false }
  ],
  "Coimbatore": [
    { company:"Sakthi Finance", logo:"SF", color:"#0ea5e9", role:"Finance Analyst", type:"Finance", skills:["Excel","Tally"], salary:"₹2.5L–₹4L", link:"https://naukri.com", internship:false },
    { company:"Roots Multiclean", logo:"RM", color:"#f97316", role:"Mechanical Engineer", type:"Core", skills:["SolidWorks","AutoCAD"], salary:"₹3L–₹5L", link:"https://www.rootsmulticlean.com", internship:false },
    { company:"CRI Pumps", logo:"CP", color:"#10b981", role:"Intern – Electrical", type:"Internship", skills:["Circuit Design","MATLAB"], salary:"₹8K/month", link:"https://www.cripumps.com", internship:true }
  ],
  "Madurai": [
    { company:"TVS Group Madurai", logo:"TV", color:"#1d4ed8", role:"Production Engineer", type:"Core", skills:["Lean Mfg","CAD"], salary:"₹3L–₹5L", link:"https://www.tvsmotor.com/careers", internship:false },
    { company:"ADB Airtronics", logo:"AD", color:"#dc2626", role:"Electronics Intern", type:"Internship", skills:["Arduino","IoT"], salary:"₹6K/month", link:"https://naukri.com", internship:true }
  ],
  "Salem": [
    { company:"JSW Steel", logo:"JS", color:"#78350f", role:"Metallurgy Engineer", type:"Core", skills:["Steel Processing","QC"], salary:"₹4L–₹7L", link:"https://www.jsw.in", internship:false },
    { company:"Salem Software Park", logo:"SS", color:"#6366f1", role:"Full Stack Developer", type:"IT", skills:["React","Node.js"], salary:"₹3L–₹6L", link:"https://naukri.com", internship:false }
  ],
  "Trichy": [
    { company:"BHEL Trichy", logo:"BH", color:"#0284c7", role:"Mechanical Engineer (Govt PSU)", type:"Govt", skills:["Fabrication","Welding","AutoCAD"], salary:"₹5L–₹9L", link:"https://www.bhel.com/careers", internship:false },
    { company:"NLC India", logo:"NL", color:"#15803d", role:"Graduate Apprentice", type:"Internship", skills:["Electrical","Mining"], salary:"₹9K/month", link:"https://www.nlcindia.gov.in", internship:true }
  ]
};

// 6. SKILLS
const skillsData = [
  { name:"AI / Machine Learning", emoji:"🤖", desc:"In-demand skill for 2026 — Python, TensorFlow, Scikit-learn, LLMs.", platforms:[{ name:"Coursera", url:"https://www.coursera.org/specializations/machine-learning-introduction" },{ name:"NPTEL AI", url:"https://nptel.ac.in" },{ name:"YouTube: Krish Naik", url:"https://www.youtube.com/@krishnaik06" }]},
  { name:"Web Development", emoji:"🌐", desc:"Full-Stack with React, Node.js, MongoDB, REST APIs, Deployment.", platforms:[{ name:"FreeCodeCamp", url:"https://www.freecodecamp.org" },{ name:"The Odin Project", url:"https://www.theodinproject.com" },{ name:"W3Schools", url:"https://www.w3schools.com" }]},
  { name:"AutoCAD & Revit (BIM)", emoji:"📐", desc:"Essential for Civil & Architecture — 2D drafting, 3D modelling, BIM.", platforms:[{ name:"Autodesk Learning", url:"https://www.autodesk.com/learning" },{ name:"Udemy AutoCAD", url:"https://www.udemy.com" },{ name:"NPTEL CAD", url:"https://nptel.ac.in" }]},
  { name:"Digital Marketing", emoji:"📣", desc:"SEO, Social Media Marketing, Google Ads, Email Marketing, Analytics.", platforms:[{ name:"Google Digital Garage", url:"https://learndigital.withgoogle.com/digitalgarage" },{ name:"HubSpot Academy", url:"https://academy.hubspot.com" },{ name:"SEMRUSH Academy", url:"https://www.semrush.com/academy" }]},
  { name:"Data Science & Analytics", emoji:"📊", desc:"Excel, SQL, Power BI, Tableau, Python for data analysis.", platforms:[{ name:"Kaggle Free Courses", url:"https://www.kaggle.com/learn" },{ name:"Udacity Data Science", url:"https://www.udacity.com" },{ name:"IBM Data Science (Coursera)", url:"https://www.coursera.org" }]},
  { name:"Cloud Computing (AWS/Azure)", emoji:"☁️", desc:"AWS Solutions Architect, Azure fundamentals — high demand in 2026.", platforms:[{ name:"AWS Free Tier Training", url:"https://aws.amazon.com/training/" },{ name:"Microsoft Learn Azure", url:"https://learn.microsoft.com/azure" },{ name:"Google Cloud Skills", url:"https://cloudskillsboost.google" }]}
];

// 7. SCHOLARSHIPS
const scholarshipsData = [
  { name:"NSP Post-Matric Scholarship", by:"Govt. of India", category:"SC/ST/OBC Students", eligibility:"Class 11 onwards — income < ₹2.5L", start:"June 1, 2026", last:"July 31, 2026", desc:"Central scholarship for minority, SC/ST, OBC students pursuing higher education.", link:"https://scholarships.gov.in", daysLeft:108, isNew:true },
  { name:"TN Chief Minister Merit Scholarship", by:"Govt. of Tamil Nadu", category:"Merit Based", eligibility:"TN Board 12th — top 10% students", start:"May 15, 2026", last:"June 30, 2026", desc:"Scholarship for meritorious students joining professional courses in Tamil Nadu.", link:"https://tnevets.tn.gov.in", daysLeft:77, isNew:true },
  { name:"PM Scholarship for Ex-Servicemen", by:"Kendriya Sainik Board", category:"Defence Families", eligibility:"Wards of Ex-Servicemen pursuing professional courses", start:"April 1, 2026", last:"May 31, 2026", desc:"₹3,000–₹3,500/month for 4-year professional degree programmes.", link:"https://ksb.gov.in", daysLeft:47, isNew:false },
  { name:"AICTE Pragati Scholarship (Girls)", by:"AICTE", category:"Women in Engineering", eligibility:"Women students in AICTE approved colleges, income < ₹8L", start:"August 1, 2026", last:"September 30, 2026", desc:"₹50,000/year for girl students in engineering & technology programs.", link:"https://www.aicte-india.org", daysLeft:169, isNew:true },
  { name:"Inspire Scholarship (DST)", by:"Dept. of Science & Technology", category:"Science Stream", eligibility:"Top 1% in Class 12 Board Exams, pursuing BSc/Int MSc", start:"July 1, 2026", last:"August 15, 2026", desc:"₹80,000/year for science students attending natural and basic sciences.", link:"https://online-inspire.gov.in", daysLeft:123, isNew:false },
  { name:"Pre-Matric Scholarship for Minorities", by:"Ministry of Minority Affairs", category:"Minority Students", eligibility:"Class 1–10, income < ₹1L, minority community", start:"June 15, 2026", last:"July 15, 2026", desc:"₹1,000/month maintenance allowance plus tuition fee for minority students.", link:"https://scholarships.gov.in", daysLeft:92, isNew:true }
];

// 8. GOVT SCHEMES
const schemesData = [
  { name:"PM Awas Yojana – Gramin", emoji:"🏡", cat:"housing", category:"Housing", by:"Govt. of India", launched:"2016", desc:"Free housing for rural poor. Tamil Nadu received 8.5 lakh homes target under Phase 2.", beneficiary:"BPL families in rural areas", link:"https://pmayg.nic.in" },
  { name:"PM Kisan Samman Nidhi", emoji:"🌾", cat:"agriculture", category:"Agriculture", by:"Govt. of India", launched:"2019", desc:"₹6,000/year in 3 installments to all small/marginal farmers directly to bank account.", beneficiary:"Small & Marginal Farmers", link:"https://pmkisan.gov.in" },
  { name:"Ayushman Bharat - PM-JAY", emoji:"🏥", cat:"health", category:"Health", by:"Govt. of India", launched:"2018", desc:"₹5 lakh health insurance per family per year for secondary and tertiary care hospitalization.", beneficiary:"10 crore+ poor families", link:"https://pmjay.gov.in" },
  { name:"National Scholarship Portal", emoji:"🎓", cat:"education", category:"Education", by:"Govt. of India", launched:"2015", desc:"Centralized portal offering 50+ central and state scholarships for students at all levels.", beneficiary:"Students — All categories", link:"https://scholarships.gov.in" },
  { name:"TN Amma Unavagam", emoji:"🍱", cat:"health", category:"Health & Food", by:"Govt. of Tamil Nadu", launched:"2013", desc:"Subsidized meals for ₹5 (idli), ₹10 (meals) at 500+ canteens across Tamil Nadu.", beneficiary:"General Public", link:"https://tn.gov.in" },
  { name:"Kisan Credit Card (KCC)", emoji:"💳", cat:"agriculture", category:"Agriculture & Credit", by:"NABARD + Govt", launched:"1998", desc:"Short-term credit to farmers at 4% interest for crop cultivation and agricultural needs.", beneficiary:"Farmers with agricultural land", link:"https://www.nabard.org" },
  { name:"E-Shram – Unorganised Worker Card", emoji:"👷", cat:"housing", category:"Labour Welfare", by:"Ministry of Labour", launched:"2021", desc:"National database for unorganised workers — insurance coverage of ₹2 lakh via PMSBY.", beneficiary:"Construction workers, daily laborers", link:"https://eshram.gov.in" },
  { name:"PM Scholarship for Higher Education", emoji:"🏆", cat:"education", category:"Education", by:"Govt. of India", launched:"2014", desc:"Special scholarship for students from NER, J&K and Left Wing Extremism affected areas.", beneficiary:"Students from special regions", link:"https://scholarships.gov.in" }
];

// 9. PORTALS
const portalsData = [
  { icon:"fas fa-award", color:"#6366f1", name:"NSP Scholarships", desc:"National Scholarship Portal", link:"https://scholarships.gov.in" },
  { icon:"fas fa-briefcase", color:"#10b981", name:"NCS Jobs", desc:"National Career Service", link:"https://www.ncs.gov.in" },
  { icon:"fas fa-pen-alt", color:"#f97316", name:"SSC Portal", desc:"Staff Selection Commission", link:"https://ssc.nic.in" },
  { icon:"fas fa-university", color:"#0ea5e9", name:"NTA Exams", desc:"JEE, NEET, CUET & more", link:"https://nta.ac.in" },
  { icon:"fas fa-home", color:"#dc2626", name:"PM Awas Yojana", desc:"Housing Scheme Portal", link:"https://pmayg.nic.in" },
  { icon:"fas fa-leaf", color:"#16a34a", name:"PM Kisan", desc:"Farmer's Direct Benefit", link:"https://pmkisan.gov.in" },
  { icon:"fas fa-graduation-cap", color:"#8b5cf6", name:"TNPSC Online", desc:"TN Public Service Exam", link:"https://www.tnpscexams.net" },
  { icon:"fas fa-hospital", color:"#ef4444", name:"Ayushman Bharat", desc:"Health Insurance Portal", link:"https://pmjay.gov.in" },
  { icon:"fas fa-laptop", color:"#0284c7", name:"SWAYAM", desc:"Free Online Courses", link:"https://swayam.gov.in" },
  { icon:"fas fa-tools", color:"#d97706", name:"eShram", desc:"Unorganised Worker Portal", link:"https://eshram.gov.in" },
  { icon:"fas fa-flask", color:"#7c3aed", name:"INSPIRE DST", desc:"Science Scholarships", link:"https://online-inspire.gov.in" },
  { icon:"fas fa-book", color:"#0f172a", name:"NPTEL", desc:"Free Engineering Courses", link:"https://nptel.ac.in" }
];

// 10. NEWS CHANNELS
const channelsData = [
  { name:"Sun News", emoji:"🌞", type:"Tamil", desc:"24x7 Tamil News", link:"https://www.sunnews.in" },
  { name:"Puthiya Thalaimurai", emoji:"📡", type:"Tamil", desc:"Tamil Political & General News", link:"https://www.puthiyathalaimurai.com" },
  { name:"Polimer News", emoji:"🔴", type:"Tamil", desc:"Tamil News & Current Affairs", link:"https://www.polimernews.com" },
  { name:"Kalaignar TV News", emoji:"📺", type:"Tamil", desc:"DMK leaning Tamil News", link:"https://kalaignartv.com" },
  { name:"News18 Tamil Nadu", emoji:"🇮🇳", type:"Tamil/English", desc:"Regional News in Tamil", link:"https://tamil.news18.com" },
  { name:"NDTV India", emoji:"📰", type:"Hindi", desc:"National English & Hindi News", link:"https://www.ndtv.com" },
  { name:"Republic TV", emoji:"🔵", type:"English", desc:"English National News", link:"https://www.republicworld.com" },
  { name:"Times Now", emoji:"⏰", type:"English", desc:"Breaking News & Analysis", link:"https://www.timesnownews.com" },
  { name:"DD News", emoji:"🏛️", type:"Hindi/English", desc:"Government National News", link:"https://ddnews.gov.in" },
  { name:"ABP News", emoji:"📡", type:"Hindi", desc:"Hindi National News", link:"https://news.abplive.com" }
];

// ===== RENDER FUNCTIONS =====
let currentLang = 'tamil';
let currentDistrict = 'Chennai';
let activeNewsFilter = 'all';
let activeExamFilter = 'all';
let activeSchemesFilter = 'all';

function renderConstructionNews() {
  const grid = document.getElementById('construction-news-grid');
  if (!grid) return;
  const filtered = activeNewsFilter === 'all' ? constructionNews : constructionNews.filter(n => n.category === activeNewsFilter);
  grid.innerHTML = filtered.map(n => {
    const badgeClass = n.badge === 'breaking' ? 'badge-breaking' : n.badge === 'trending' ? 'badge-trending' : n.badge === 'govt' ? 'badge-govt' : n.badge === 'tech' ? 'badge-tech' : 'badge-new';
    return `<div class="cn-card">
      <div class="cn-card-img" style="background:linear-gradient(135deg,#1e293b,#0f172a);display:flex;align-items:center;justify-content:center;font-size:64px;">
        <span style="position:absolute;top:10px;left:10px;" class="cn-badge ${badgeClass}">${n.badge.toUpperCase()}</span>
        ${n.icon}
      </div>
      <div class="cn-card-body">
        <div class="cn-meta">
          <span><i class="fas fa-clock"></i> ${n.time}</span>
          <span><i class="fas fa-tag"></i> ${n.category}</span>
        </div>
        <h3>${n.title}</h3>
        <p>${n.summary}</p>
      </div>
      <div class="cn-card-footer">
        <span class="cn-source"><i class="fas fa-newspaper"></i> ${n.source}</span>
        <a href="${n.link}" target="_blank" class="read-btn"><i class="fas fa-external-link-alt"></i> Read Full Article</a>
      </div>
    </div>`;
  }).join('');
}

function filterNews(btn, cat) {
  document.querySelectorAll('#construction-news .filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeNewsFilter = cat;
  renderConstructionNews();
}

function renderNewspapers() {
  const papers = newspapers[currentLang] || [];
  const selectorGrid = document.getElementById('paper-selector-grid');
  if (!selectorGrid) return;
  selectorGrid.innerHTML = papers.map((p, i) => `
    <div class="paper-card ${i === 0 ? 'active' : ''}" onclick="selectPaper(this, '${currentLang}', ${i})">
      <div class="paper-emoji">${p.emoji}</div>
      <h4>${p.name}</h4>
      <p>${p.lang}</p>
    </div>`).join('');
  if (papers.length > 0) renderHeadlines(papers[0].headlines);
}

function selectPaper(el, lang, idx) {
  document.querySelectorAll('.paper-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  const hl = (newspapers[lang] || [])[idx]?.headlines || [];
  renderHeadlines(hl);
}

function renderHeadlines(headlines) {
  const list = document.getElementById('headline-list');
  if (!list) return;
  list.innerHTML = headlines.map(h => `
    <div class="headline-item">
      <div class="hl-info">
        <h4>${h.title}</h4>
        <div class="hl-meta"><span class="hl-cat">${h.cat}</span><span><i class="fas fa-clock"></i> ${h.time}</span></div>
      </div>
      <a href="${h.link}" target="_blank"><i class="fas fa-external-link-alt"></i> Read</a>
    </div>`).join('') || '<p style="color:#94a3b8;padding:20px">No headlines available.</p>';
}

function filterLang(btn, lang) {
  document.querySelectorAll('.lang-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentLang = lang;
  renderNewspapers();
}

function renderStudyMaterials() {
  const grid = document.getElementById('study-materials-grid');
  if (!grid) return;
  grid.innerHTML = studyMaterials.map(s => `
    <div class="edu-card">
      <div class="edu-card-icon" style="background:${s.bg};color:${s.color};">${s.icon}</div>
      <h3>${s.subject}</h3>
      <span class="edu-type-badge" style="background:${s.bg};color:${s.color};"><i class="fas fa-file-alt"></i>${s.type}</span>
      <p>${s.desc}</p>
      <div class="edu-links">${s.links.map(l => `<a href="${l.url}" target="_blank" class="edu-link">${l.name}<span>Open →</span></a>`).join('')}</div>
    </div>`).join('');
}

function renderExams() {
  const grid = document.getElementById('exams-grid');
  if (!grid) return;
  const data = activeExamFilter === 'all' ? examData : examData.filter(e => e.type === activeExamFilter);
  grid.innerHTML = data.map(e => {
    const sc = e.status === 'upcoming' ? 'status-upcoming' : e.status === 'ongoing' ? 'status-ongoing' : 'status-closed';
    const bc = e.type === 'entrance' ? 'green' : e.type === 'private' ? 'orange' : '';
    return `<div class="exam-card ${e.type}">
      <div class="exam-card-top">
        <div><h3>${e.name}</h3><div class="exam-date"><i class="fas fa-calendar"></i>${e.date}</div></div>
        <span class="exam-status ${sc}">${e.status.toUpperCase()}</span>
      </div>
      <p>${e.desc}</p>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
        <small style="color:#94a3b8;font-size:12px;"><i class="fas fa-hourglass-end"></i> Last Date: ${e.lastDate}</small>
        <a href="${e.link}" target="_blank" class="apply-btn ${bc}"><i class="fas fa-external-link-alt"></i> Apply Now</a>
      </div>
    </div>`;
  }).join('') || '<p style="color:#94a3b8">No exams in this category.</p>';
}

function filterExams(btn, type) {
  document.querySelectorAll('#exams .filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeExamFilter = type;
  renderExams();
}

function renderDistricts() {
  const pills = document.getElementById('district-pills');
  if (!pills) return;
  const districts = Object.keys(jobsData);
  pills.innerHTML = districts.map(d => `<div class="district-pill ${d === currentDistrict ? 'active' : ''}" onclick="selectDistrict(this,'${d}')">${d}</div>`).join('');
}

function selectDistrict(el, dist) {
  document.querySelectorAll('.district-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  currentDistrict = dist;
  renderJobs();
}

function renderJobs() {
  const grid = document.getElementById('jobs-grid');
  if (!grid) return;
  const jobs = jobsData[currentDistrict] || [];
  grid.innerHTML = jobs.map(j => `
    <div class="job-card">
      <div class="job-card-top">
        <div class="company-logo" style="background:${j.color};">${j.logo}</div>
        <div><h3>${j.role} ${j.internship ? '<span style="font-size:11px;background:#fef3c7;color:#92400e;padding:2px 6px;border-radius:4px;font-weight:700;">INTERN</span>' : ''}</h3><p class="job-company">${j.company}</p></div>
      </div>
      <div class="job-tags">
        ${j.skills.map(s => `<span class="job-tag">${s}</span>`).join('')}
        ${j.salary ? `<span class="job-tag salary">💰 ${j.salary}</span>` : ''}
        <span class="job-tag location">📍 ${currentDistrict}</span>
      </div>
      <div class="job-footer">
        <span class="job-district"><i class="fas fa-tag"></i> ${j.type}</span>
        <a href="${j.link}" target="_blank" class="apply-btn green"><i class="fas fa-paper-plane"></i> Apply</a>
      </div>
    </div>`).join('');
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;
  grid.innerHTML = skillsData.map((s, i) => `
    <div class="skill-card">
      <div class="skill-number">${s.emoji}</div>
      <div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <div class="skill-tags">${s.platforms.map(p => `<a href="${p.url}" target="_blank" class="skill-platform">${p.name}</a>`).join('')}</div>
      </div>
    </div>`).join('');
}

function renderScholarships() {
  const grid = document.getElementById('scholarships-grid');
  if (!grid) return;
  grid.innerHTML = scholarshipsData.map(s => `
    <div class="sc-card">
      <div class="sc-card-top">
        <h3>${s.name}</h3>
        ${s.isNew ? '<span class="sc-new-badge">🆕 NEW</span>' : ''}
      </div>
      <div class="sc-issuer"><i class="fas fa-landmark"></i>${s.by}</div>
      <div class="${s.daysLeft < 60 ? 'countdown-chip' : 'countdown-chip safe'}"><i class="fas fa-clock"></i>${s.daysLeft < 60 ? '⚠️ Closing in ' + s.daysLeft + ' days' : '✅ ' + s.daysLeft + ' days left'}</div>
      <div class="sc-details">
        <div class="sc-detail-item"><strong>Category</strong>${s.category}</div>
        <div class="sc-detail-item"><strong>Eligibility</strong>${s.eligibility}</div>
        <div class="sc-detail-item"><strong>Start Date</strong>${s.start}</div>
        <div class="sc-detail-item"><strong>Last Date</strong>${s.last}</div>
      </div>
      <p style="font-size:13px;color:#475569;margin-bottom:14px;">${s.desc}</p>
      <a href="${s.link}" target="_blank" class="apply-btn"><i class="fas fa-external-link-alt"></i> Apply Now</a>
    </div>`).join('');
}

function renderSchemes() {
  const grid = document.getElementById('schemes-grid');
  if (!grid) return;
  const data = activeSchemesFilter === 'all' ? schemesData : schemesData.filter(s => s.cat === activeSchemesFilter);
  grid.innerHTML = data.map(s => `
    <div class="scheme-card">
      <div class="scheme-icon-row">
        <div class="scheme-icon" style="background:#f1f5f9;">${s.emoji}</div>
        <div><h3>${s.name}</h3><div class="scheme-cat">${s.category}</div></div>
      </div>
      <p>${s.desc}</p>
      <div class="scheme-meta">
        <span>👥 ${s.beneficiary}</span>
        <span>📅 Since ${s.launched}</span>
        <span>🏛️ ${s.by}</span>
      </div>
      <a href="${s.link}" target="_blank" class="apply-btn"><i class="fas fa-external-link-alt"></i> Official Site</a>
    </div>`).join('');
}

function filterSchemes(btn, cat) {
  document.querySelectorAll('#govt-schemes .filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeSchemesFilter = cat;
  renderSchemes();
}

function renderPortals() {
  const grid = document.getElementById('portals-grid');
  if (!grid) return;
  grid.innerHTML = portalsData.map(p => `
    <a href="${p.link}" target="_blank" class="portal-card">
      <i class="${p.icon}" style="color:${p.color};"></i>
      <h4>${p.name}</h4>
      <p>${p.desc}</p>
    </a>`).join('');
}

function renderChannels() {
  const grid = document.getElementById('channels-grid');
  if (!grid) return;
  grid.innerHTML = channelsData.map(c => `
    <a href="${c.link}" target="_blank" class="channel-card">
      <span class="channel-emoji">${c.emoji}</span>
      <h4>${c.name}</h4>
      <p>${c.type}</p>
      <span class="live-chip">▶ WATCH LIVE</span>
    </a>`).join('');
}

function setActiveTab(el) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

function globalSearch(term) {
  if (!term || term.length < 3) return;
  const t = term.toLowerCase();
  const matches = [
    ...constructionNews.filter(n => n.title.toLowerCase().includes(t) || n.summary.toLowerCase().includes(t)),
  ];
  if (matches.length) {
    document.getElementById('construction-news').scrollIntoView({ behavior:'smooth' });
    const grid = document.getElementById('construction-news-grid');
    if (grid && matches.length < constructionNews.length) {
      grid.innerHTML = matches.map(n => `<div class="cn-card"><div class="cn-card-img" style="background:#1e293b;display:flex;align-items:center;justify-content:center;font-size:64px;">${n.icon}</div><div class="cn-card-body"><h3>${n.title}</h3><p>${n.summary}</p></div><div class="cn-card-footer"><span class="cn-source">${n.source}</span><a href="${n.link}" target="_blank" class="read-btn">Read</a></div></div>`).join('');
    }
  }
}

// INIT ALL
document.addEventListener('DOMContentLoaded', () => {
  renderConstructionNews();
  renderNewspapers();
  renderStudyMaterials();
  renderExams();
  renderDistricts();
  renderJobs();
  renderSkills();
  renderScholarships();
  renderSchemes();
  renderPortals();
  renderChannels();
});
