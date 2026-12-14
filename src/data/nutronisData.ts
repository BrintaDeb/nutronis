import {
  AdminSiteSettings,
  AuditLogEntry,
  BatchRecord,
  ClinicalResource,
  DosageForm,
  FaqItem,
  OperationalRecord,
  PipelineCandidate,
  Product,
  TherapeuticArea,
} from '../types/pharma';

export const THERAPEUTIC_AREAS: TherapeuticArea[] = [
  'Cardiology',
  'Neuro-Wellness',
  'Immunity',
  'Dermatology',
  'Orthopedics',
  'Metabolic Health',
];

export const DOSAGE_FORMS: DosageForm[] = [
  'Tablets',
  'Softgels',
  'Syrups',
  'Topicals',
  'Injectables',
];

export const DEFAULT_SITE_SETTINGS: AdminSiteSettings = {
  companyLegalName: 'Nutronis Lifesciences Private Limited',
  showAnnouncement: false,
  announcementText:
    'WHO-GMP Q4 2026 Audit Verified · Complimentary Ambient Shipping Across India Above ₹1,500',
  heroHeadline: 'Precision Formulations. Clinical Transparency.',
  hotlinePhone: '+91 84140 35493',
  secondaryPhone: '+91 97743 46429',
  hotlineEmail: 'info@nutronis.com',
  registeredEmail: 'nutronis19@gmail.com',
  officeAddress:
    'Joynagar, Middle Road (Road No. 5), Agartala, West Tripura, Tripura – 799001, India',
  openingHours: 'Mon – Sat: 9:00 AM – 6:30 PM IST · Sun: Closed',
  cinNumber: 'U24110TR2019PTC013681',
  googleMapsUrl:
    'https://www.google.com/maps/place/NUTRONIS+LIFESCIENCES+PRIVATE+LIMITED/@23.831076,91.2658459,87m/data=!3m1!1e3!4m15!1m8!3m7!1s0x3753f4595aee1669:0x3473289cba5aa096!2sNUTRONIS+LIFESCIENCES+PRIVATE+LIMITED!8m2!3d23.8310872!4d91.2657871!10e5!16s%2Fg%2F11jq7nfvdm!3m5!1s0x3753f4595aee1669:0x3473289cba5aa096!8m2!3d23.8310872!4d91.2657871!16s%2Fg%2F11jq7nfvdm',
  freeShippingThreshold: 1500,
  standardShippingFee: 120,
  coldChainSurcharge: 350,
};

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'AUD-901',
    timestamp: '2026-12-09 14:20 IST',
    action: 'Lot COA verified & released (99.9% Assay)',
    target: 'NutroStat-10 · NUT-26R4',
    category: 'Batch',
  },
  {
    id: 'AUD-902',
    timestamp: '2026-12-08 11:05 IST',
    action: 'Cold-chain 2–8°C validation passed',
    target: 'FerroVance IV-100 · NUT-26V8',
    category: 'Product',
  },
  {
    id: 'AUD-903',
    timestamp: '2026-12-07 16:45 IST',
    action: 'Updated INR wholesale MOQ rate card',
    target: 'Catalog Pricing (INR)',
    category: 'Settings',
  },
];

export const INITIAL_OPERATIONAL_RECORDS: OperationalRecord[] = [
  {
    id: 'RFQ-2026-4108',
    type: 'B2B RFQ',
    party: 'MedVantage Institutional Hospitals · DL-MH-44210',
    summary: 'NutroStat-10 (400 boxes) + FerroVance IV-100 (60 vials)',
    valueInr: 175440,
    status: 'Approved',
    createdAt: '2026-12-09',
  },
  {
    id: 'HCP-2026-2841',
    type: 'HCP Sample',
    party: 'Dr. Vikram Deshmukh, MD (Cardiology)',
    summary: 'Starter clinical kit: NutroCardia Q10, NutroStat-10',
    status: 'Dispatched',
    createdAt: '2026-12-08',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'nutrocardia-q10',
    sku: 'NTR-CRD-101',
    name: 'NutroCardia Q10',
    subtitle: 'Bio-Identical Ubiquinol & Mitochondrial Support',
    molecule: 'Ubiquinol (Kaneka) 100 mg + L-Carnitine Fumarate 250 mg',
    chemicalFormula: 'C59H92O4 · C7H15NO3',
    therapeuticArea: 'Cardiology',
    form: 'Softgels',
    type: 'OTC',
    dosage: '100 mg / 250 mg',
    packSize: '60 Enteric Softgels',
    price: 1850,
    mrp: 2200,
    deliveryEta: 'Express 2 hrs',
    bestseller: true,
    b2bUnitPrice: 1090,
    b2bMoq: 50,
    b2bTierNote: '50+ units ₹1,090 · 250+ units ₹940',
    inStock: true,
    audited: true,
    lastAuditedAt: '2026-12-04',
    coldChain: false,
    accentHue: 'teal',
    summary:
      'Reduced-form bio-identical Coenzyme Q10 suspended in cold-pressed lipid micro-emulsion for superior myocardial ATP synthesis and statin-induced depletion recovery.',
    composition: [
      'Ubiquinol (Active Reduced CoQ10) — 100 mg',
      'L-Carnitine Fumarate — 250 mg',
      'Tocotrienol Complex (Mixed Vitamin E) — 15 mg',
      'Medium-Chain Triglyceride Carrier — q.s.',
    ],
    mechanismOfAction:
      'Ubiquinol participates directly in the inner mitochondrial electron transport chain (Complex I/II to Complex III), optimizing oxidative phosphorylation while scavenging lipid peroxyl radicals in vascular endothelium.',
    indications: [
      'Adjunctive cardiovascular endurance and myocardial energetics',
      'CoQ10 replenishment during HMG-CoA reductase inhibitor (statin) therapy',
      'Cellular antioxidant protection against endothelial oxidative stress',
    ],
    dosageProtocol:
      'Take 1 softgel once or twice daily with a lipid-containing meal, or as directed by a healthcare practitioner.',
    storageConditions: 'Store below 25°C in a dry place protected from direct light. Keep bottle tightly sealed.',
    contraindications:
      'Consult a physician if taking warfarin or antiplatelet agents; CoQ10 shares structural homology with Vitamin K2.',
    coa: {
      batchCode: 'NUT-26A1',
      assayPurity: '99.8% HPLC Assay',
      heavyMetals: 'Pass (< 0.5 ppm USP <232>)',
      microbialLimit: 'Pass (< 10 CFU/g USP <61>)',
      dissolutionProfile: '96.4% release at 30 min (Simulated Intestinal Fluid)',
      gmpFacility: 'WHO-GMP-IN-04 (Hyderabad Formulations)',
      shelfLife: '36 Months from Mfg.',
      releaseDate: '2026-03-14',
    },
  },
  {
    id: 'neurovibe-mag-t',
    sku: 'NTR-NRW-204',
    name: 'NeuroVibe Mag-T',
    subtitle: 'Blood-Brain Barrier Penetrating Magnesium Complex',
    molecule: 'Magnesium L-Threonate 144 mg (Elemental) + L-Theanine 100 mg',
    chemicalFormula: 'C8H14MgO10 · C7H14N2O3',
    therapeuticArea: 'Neuro-Wellness',
    form: 'Tablets',
    type: 'OTC',
    dosage: '2000 mg Complex',
    packSize: '90 Film-Coated Tablets',
    price: 2150,
    mrp: 2550,
    deliveryEta: 'Express 2 hrs',
    bestseller: true,
    b2bUnitPrice: 1240,
    b2bMoq: 40,
    b2bTierNote: '40+ units ₹1,240 · 200+ units ₹1,080',
    inStock: true,
    audited: true,
    lastAuditedAt: '2026-12-02',
    coldChain: false,
    accentHue: 'slate',
    summary:
      'Clinically studied chelated Magnesium L-Threonate paired with pure L-Theanine to elevate cerebrospinal magnesium levels, supporting synaptic plasticity and restorative sleep architecture.',
    composition: [
      'Magnesium L-Threonate (yielding 144 mg elemental Mg) — 2000 mg',
      'Suntheanine L-Theanine (99% L-isomer) — 100 mg',
      'Pyridoxal-5-Phosphate (Active B6) — 5 mg',
    ],
    mechanismOfAction:
      'Threonate chelation facilitates active transport across the blood-brain barrier, upregulating NR2B-containing NMDA receptors in the hippocampus to support synaptic density and calm alpha-wave neural activity.',
    indications: [
      'Cognitive clarity, executive recall, and working memory support',
      'Non-sedating evening stress modulation and sleep quality',
      'Age-related synaptic density preservation',
    ],
    dosageProtocol:
      'Adults: 1 tablet mid-afternoon and 2 tablets 60 minutes prior to sleep with water.',
    storageConditions: 'Store at controlled room temperature (15°C–25°C). Protect from moisture.',
    contraindications:
      'Avoid in severe renal insufficiency (CrCl < 30 mL/min) without medical supervision.',
    coa: {
      batchCode: 'NUT-26B7',
      assayPurity: '99.5% ICP-MS Assay',
      heavyMetals: 'Pass (< 0.2 ppm Pb/As/Hg)',
      microbialLimit: 'Pass (Conforms Ph. Eur. 5.1.4)',
      dissolutionProfile: '98.1% disintegration in 18 min',
      gmpFacility: 'WHO-GMP-IN-02 (Baddi Solid-Dose)',
      shelfLife: '30 Months from Mfg.',
      releaseDate: '2026-04-08',
    },
  },
  {
    id: 'dermaclear-n10',
    sku: 'NTR-DRM-309',
    name: 'DermaClear N-10',
    subtitle: 'Liposomal Niacinamide & Ceramide Barrier Complex',
    molecule: 'Niacinamide (Flush-Free) 500 mg + Zinc Picolinate 15 mg + Phytoceramides',
    chemicalFormula: 'C6H6N2O · C12H8N2O4Zn',
    therapeuticArea: 'Dermatology',
    form: 'Softgels',
    type: 'OTC',
    dosage: '500 mg / 15 mg',
    packSize: '60 Vegan Softgels',
    price: 1490,
    mrp: 1780,
    deliveryEta: 'Express 2 hrs',
    b2bUnitPrice: 860,
    b2bMoq: 60,
    b2bTierNote: '60+ units ₹860 · 300+ units ₹740',
    inStock: true,
    audited: true,
    lastAuditedAt: '2026-11-28',
    coldChain: false,
    accentHue: 'teal',
    summary:
      'Systemic dermatological formulation engineered to regulate sebum oxidation, fortify stratum corneum lipid lamellae, and calm photo-induced inflammatory cascades.',
    composition: [
      'Niacinamide (IP/USP Pharmaceutical Grade) — 500 mg',
      'Zinc Picolinate (Elemental Zinc) — 15 mg',
      'Triticum Aestivum Phytoceramides — 40 mg',
      'Astaxanthin (Haematococcus pluvialis) — 4 mg',
    ],
    mechanismOfAction:
      'Niacinamide serves as a NAD+ precursor that enhances keratinocyte DNA repair and ceramide biosynthesis while inhibiting melanosome transfer and NF-kB-mediated sebaceous inflammation.',
    indications: [
      'Epidermal barrier recovery and transepidermal water loss (TEWL) reduction',
      'Adjunctive nutritional support for blemish-prone and reactive skin',
      'Systemic photoprotection against UV-induced cellular stress',
    ],
    dosageProtocol: 'Take 1 softgel twice daily with meals for a minimum cycle of 8 weeks.',
    storageConditions: 'Store below 25°C away from heat and humidity.',
    contraindications:
      'Not recommended during pregnancy at high niacinamide doses without obstetric consultation.',
    coa: {
      batchCode: 'NUT-26D2',
      assayPurity: '99.7% HPLC Assay',
      heavyMetals: 'Pass (< 0.3 ppm USP <232>)',
      microbialLimit: 'Pass (Absent E. coli / Salmonella)',
      dissolutionProfile: '95.8% lipid release at 45 min',
      gmpFacility: 'WHO-GMP-IN-04 (Hyderabad Formulations)',
      shelfLife: '24 Months from Mfg.',
      releaseDate: '2026-05-19',
    },
  },
  {
    id: 'immunoshield-d3k2',
    sku: 'NTR-IMM-412',
    name: 'ImmunoShield D3+K2',
    subtitle: 'Micellized Cholecalciferol & All-Trans MK-7 Oral Solution',
    molecule: 'Cholecalciferol (Vit D3) 2000 IU + Menaquinone-7 (Vit K2) 90 mcg / 5 mL',
    chemicalFormula: 'C27H44O · C46H64O2',
    therapeuticArea: 'Immunity',
    form: 'Syrups',
    type: 'OTC',
    dosage: '2000 IU / 90 mcg per 5 mL',
    packSize: '150 mL Amber Glass Bottle',
    price: 895,
    mrp: 1050,
    deliveryEta: 'Express 2 hrs',
    bestseller: true,
    b2bUnitPrice: 495,
    b2bMoq: 80,
    b2bTierNote: '80+ units ₹495 · 400+ units ₹410',
    inStock: true,
    audited: true,
    lastAuditedAt: '2026-12-01',
    coldChain: false,
    accentHue: 'emerald',
    summary:
      'Water-dispersible micellar oral syrup formulated for rapid chylomicron-independent absorption, pairing immune-modulating Vitamin D3 with arterial-protective all-trans MK-7.',
    composition: [
      'Cholecalciferol (Lichen-Derived Vitamin D3) — 2000 IU (50 mcg)',
      'Menaquinone-7 (All-Trans Bioactive Vitamin K2) — 90 mcg',
      'Zinc Gluconate — 10 mg',
      'Natural Citrus Peel Emulsion Base (Sugar-Free) — 5 mL',
    ],
    mechanismOfAction:
      'Calcitriol binds nuclear Vitamin D receptors (VDR) on T-lymphocytes and macrophages to regulate antimicrobial peptide (cathelicidin) expression, while MK-7 carboxylates osteocalcin and matrix Gla-protein.',
    indications: [
      'Year-round innate and adaptive immune competence',
      'Maintenance of serum 25(OH)D concentrations in low-sunlight regions',
      'Targeted calcium partitioning toward skeletal mineralization',
    ],
    dosageProtocol:
      'Shake gently before use. Administer 5 mL once daily using the graduated clinical dosing cup.',
    storageConditions: 'Store at 15°C–25°C. Refrigerate after opening and consume within 60 days.',
    contraindications:
      'Monitor serum calcium in patients with hyperparathyroidism or sarcoidosis. Vitamin K2 may antagonize coumarin anticoagulants.',
    coa: {
      batchCode: 'NUT-26M5',
      assayPurity: '99.4% LC-MS/MS Assay',
      heavyMetals: 'Pass (< 0.1 ppm ICH Q3D)',
      microbialLimit: 'Pass (USP <61>/<62> Oral Liquid)',
      dissolutionProfile: 'Homogeneous nano-micelle (< 120 nm droplet)',
      gmpFacility: 'WHO-GMP-IN-01 (Pune Sterile & Liquid)',
      shelfLife: '24 Months Unopened',
      releaseDate: '2026-06-02',
    },
  },
  {
    id: 'osteoflex-uc2',
    sku: 'NTR-ORT-508',
    name: 'OsteoFlex UC-II',
    subtitle: 'Undenatured Type II Collagen & Joint Matrix Modulator',
    molecule: 'Undenatured Type II Collagen 40 mg + Calcium Fructoborate 216 mg',
    chemicalFormula: 'Tri-Helical Polypeptide · C12H20B2CaO16',
    therapeuticArea: 'Orthopedics',
    form: 'Tablets',
    type: 'OTC',
    dosage: '40 mg / 216 mg',
    packSize: '30 Coated Tablets',
    price: 1650,
    mrp: 1950,
    deliveryEta: 'Today by 8 PM',
    b2bUnitPrice: 920,
    b2bMoq: 50,
    b2bTierNote: '50+ units ₹920 · 250+ units ₹795',
    inStock: true,
    audited: false,
    lastAuditedAt: '2026-10-18',
    coldChain: false,
    accentHue: 'slate',
    summary:
      'Low-dose oral tolerance matrix using intact triple-helix Type II collagen paired with clinically standardized boron complex to preserve articular cartilage resilience.',
    composition: [
      'Standardized Undenatured Type II Collagen — 40 mg (10 mg total collagen)',
      'Calcium Fructoborate (yielding 6 mg Boron) — 216 mg',
      'Boswellia Serrata Extract (30% AKBA) — 100 mg',
      'Ascorbic Acid (Collagen Co-Factor) — 80 mg',
    ],
    mechanismOfAction:
      'Intact collagen epitopes interact with Peyer patches in the gut-associated lymphoid tissue (GALT), inducing regulatory T-cells that secrete IL-10 and TGF-beta to downregulate intra-articular collagenase activity.',
    indications: [
      'Joint comfort, morning flexibility, and mechanical load recovery',
      'Cartilage proteoglycan preservation in active and aging adults',
      'Support for healthy bone-mineral turnover',
    ],
    dosageProtocol: 'Take 1 tablet daily on an empty stomach at bedtime.',
    storageConditions: 'Store in a cool, dry place below 25°C. Keep blister pack intact until use.',
    contraindications: 'Avoid in individuals with known avian protein hypersensitivity.',
    coa: {
      batchCode: 'NUT-26O3',
      assayPurity: '99.2% ELISA Native Epitope',
      heavyMetals: 'Pass (< 0.4 ppm USP <232>)',
      microbialLimit: 'Pass (Conforms USP <61>)',
      dissolutionProfile: '97.0% release at 25 min',
      gmpFacility: 'WHO-GMP-IN-02 (Baddi Solid-Dose)',
      shelfLife: '36 Months from Mfg.',
      releaseDate: '2026-02-27',
    },
  },
  {
    id: 'nutrostat-10',
    sku: 'NTR-RX-601',
    name: 'NutroStat-10',
    subtitle: 'High-Potency Hydrophilic Statin Formulation',
    molecule: 'Rosuvastatin Calcium IP/USP 10 mg',
    chemicalFormula: '(C22H27FN3O6S)2Ca',
    therapeuticArea: 'Cardiology',
    form: 'Tablets',
    type: 'Rx',
    dosage: '10 mg',
    packSize: '30 Alu-Alu Blister Tablets',
    price: 385,
    mrp: 465,
    deliveryEta: 'Express 2 hrs',
    bestseller: true,
    b2bUnitPrice: 165,
    b2bMoq: 200,
    b2bTierNote: '200+ boxes ₹165 · 1,000+ boxes ₹138',
    inStock: true,
    audited: true,
    lastAuditedAt: '2026-12-09',
    coldChain: false,
    accentHue: 'amber',
    summary:
      'Schedule H prescription HMG-CoA reductase inhibitor formulated with moisture-barrier Alu-Alu packaging for consistent LDL-C reduction and primary cardiovascular risk prophylaxis.',
    composition: [
      'Rosuvastatin Calcium IP equivalent to Rosuvastatin — 10 mg',
      'Excipients: Microcrystalline Cellulose, Calcium Phosphate Tribasic, Crospovidone — q.s.',
    ],
    mechanismOfAction:
      'Selective, competitive inhibition of hepatic HMG-CoA reductase, the rate-limiting enzyme converting 3-hydroxy-3-methylglutaryl coenzyme A to mevalonate, increasing hepatic LDL-receptor density and clearance.',
    indications: [
      'Primary hyperlipidemia and mixed dyslipidemia (Fredrickson Type IIa/IIb)',
      'Slowing progression of atherosclerosis in adult patients',
      'Primary prevention of major adverse cardiovascular events in elevated-risk profiles',
    ],
    dosageProtocol:
      'Schedule H Prescription only. Usual starting dose 10 mg orally once daily, at any time of day, with or without food. Adjust only per lipid panel review.',
    storageConditions: 'Store between 20°C–25°C. Protect from moisture in original Alu-Alu blister.',
    contraindications:
      'Contraindicated in active liver disease, unexplained persistent elevations of hepatic transaminases, pregnancy, and lactation.',
    coa: {
      batchCode: 'NUT-26R4',
      assayPurity: '99.9% IP/USP Monograph HPLC',
      heavyMetals: 'Pass (< 0.1 ppm ICH Q3D)',
      microbialLimit: 'Pass (Conforms IP/USP <61>)',
      dissolutionProfile: '98.7% in 30 min (0.05M Citrate Buffer pH 6.6)',
      gmpFacility: 'WHO-GMP-IN-04 (Hyderabad Rx Line B)',
      shelfLife: '36 Months from Mfg.',
      releaseDate: '2026-07-11',
    },
  },
  {
    id: 'glucopulse-xr500',
    sku: 'NTR-RX-702',
    name: 'GlucoPulse XR-500',
    subtitle: 'Dual-Polymer Extended-Release Glycemic Control',
    molecule: 'Metformin Hydrochloride Extended-Release IP 500 mg',
    chemicalFormula: 'C4H11N5 · HCl',
    therapeuticArea: 'Metabolic Health',
    form: 'Tablets',
    type: 'Rx',
    dosage: '500 mg XR',
    packSize: '60 Matrix Tablets',
    price: 290,
    mrp: 350,
    deliveryEta: 'Express 2 hrs',
    bestseller: true,
    b2bUnitPrice: 125,
    b2bMoq: 250,
    b2bTierNote: '250+ packs ₹125 · 1,000+ packs ₹102',
    inStock: true,
    audited: true,
    lastAuditedAt: '2026-12-06',
    coldChain: false,
    accentHue: 'amber',
    summary:
      'Hydrophilic gel-matrix extended-release metformin designed for smooth 24-hour plasma exposure with markedly reduced gastrointestinal intolerance compared to immediate-release tablets.',
    composition: [
      'Metformin Hydrochloride IP/USP — 500 mg',
      'Hypromellose 2208 Sustained-Release Gel Matrix — q.s.',
    ],
    mechanismOfAction:
      'Activates hepatic AMP-activated protein kinase (AMPK), suppressing hepatic gluconeogenesis, reducing intestinal glucose absorption, and improving peripheral insulin-mediated glucose uptake.',
    indications: [
      'First-line glycemic management in adults with Type 2 Diabetes Mellitus alongside diet and exercise',
      'Improvement of fasting and postprandial insulin sensitivity',
    ],
    dosageProtocol:
      'Schedule H Prescription only. Initiate at 500 mg once daily with the evening meal. Swallow whole; do not crush, cut, or chew.',
    storageConditions: 'Store at 20°C–25°C in a tight, light-resistant container.',
    contraindications:
      'Contraindicated in severe renal impairment (eGFR < 30 mL/min/1.73m²) and acute or chronic metabolic acidosis.',
    coa: {
      batchCode: 'NUT-26G9',
      assayPurity: '99.6% Titrimetric / HPLC',
      heavyMetals: 'Pass (< 0.2 ppm ICH Q3D)',
      microbialLimit: 'Pass (Conforms IP/Ph. Eur.)',
      dissolutionProfile: '28% (1h) · 57% (3h) · 94% (10h) — Zero-Order Profile',
      gmpFacility: 'WHO-GMP-IN-02 (Baddi Solid-Dose)',
      shelfLife: '36 Months from Mfg.',
      releaseDate: '2026-08-03',
    },
  },
  {
    id: 'neurocalm-pregab75',
    sku: 'NTR-RX-805',
    name: 'NeuroCalm Pregab-75',
    subtitle: 'Neuropathic Signal Modulator & Myelin Cofactor',
    molecule: 'Pregabalin IP 75 mg + Methylcobalamin 750 mcg',
    chemicalFormula: 'C8H17NO2 · C63H91CoN13O14P',
    therapeuticArea: 'Neuro-Wellness',
    form: 'Softgels',
    type: 'Rx',
    dosage: '75 mg / 750 mcg',
    packSize: '30 Blister Softgels',
    price: 540,
    mrp: 650,
    deliveryEta: 'Today by 8 PM',
    b2bUnitPrice: 245,
    b2bMoq: 150,
    b2bTierNote: '150+ boxes ₹245 · 500+ boxes ₹205',
    inStock: true,
    audited: true,
    lastAuditedAt: '2026-12-03',
    coldChain: false,
    accentHue: 'amber',
    summary:
      'Prescription dual-action formulation combining alpha-2-delta calcium channel modulation with active coenzyme B12 for diabetic peripheral and post-herpetic neuropathic pain.',
    composition: [
      'Pregabalin IP/USP — 75 mg',
      'Methylcobalamin (Active Coenzyme B12) — 750 mcg',
    ],
    mechanismOfAction:
      'Binds with high affinity to the alpha-2-delta auxiliary subunit of voltage-gated calcium channels in central nervous system tissues, attenuating excitatory neurotransmitter release while Methylcobalamin supports axonal myelin regeneration.',
    indications: [
      'Management of neuropathic pain associated with diabetic peripheral neuropathy',
      'Post-herpetic neuralgia and fibromyalgia symptom control',
    ],
    dosageProtocol:
      'Schedule H Prescription only. Typically 1 capsule once or twice daily as titrated by a neurologist or attending physician. Do not discontinue abruptly.',
    storageConditions: 'Store below 25°C, protected from light and moisture.',
    contraindications:
      'Known hypersensitivity to pregabalin. Caution when co-administered with CNS depressants or in patients with renal impairment.',
    coa: {
      batchCode: 'NUT-26P2',
      assayPurity: '99.7% HPLC Assay',
      heavyMetals: 'Pass (< 0.15 ppm USP <232>)',
      microbialLimit: 'Pass (Conforms USP <61>)',
      dissolutionProfile: '95.2% release at 30 min',
      gmpFacility: 'WHO-GMP-IN-04 (Hyderabad Rx Line A)',
      shelfLife: '24 Months from Mfg.',
      releaseDate: '2026-06-24',
    },
  },
  {
    id: 'ferrovance-iv100',
    sku: 'NTR-RX-910',
    name: 'FerroVance IV-100',
    subtitle: 'Sterile Colloidal Ferric Carboxymaltose Infusion',
    molecule: 'Ferric Carboxymaltose equivalent to Elemental Iron 500 mg / 10 mL',
    chemicalFormula: '[FeO(OH)]m · (C6H10O5)n',
    therapeuticArea: 'Metabolic Health',
    form: 'Injectables',
    type: 'Rx',
    dosage: '50 mg Iron / mL',
    packSize: '10 mL Type-I Glass Vial (Single-Dose)',
    price: 3450,
    mrp: 3980,
    deliveryEta: 'Cold-Chain 24 hrs',
    b2bUnitPrice: 1890,
    b2bMoq: 50,
    b2bTierNote: '50+ vials ₹1,890 · 250+ vials ₹1,620 (Cold-Chain Included)',
    inStock: true,
    audited: true,
    lastAuditedAt: '2026-12-08',
    coldChain: true,
    accentHue: 'indigo',
    summary:
      'Hospital-grade sterile parenteral iron replacement complex engineered for controlled reticuloendothelial uptake with minimal free-iron toxicity and 15-minute IV infusion capability.',
    composition: [
      'Ferric Carboxymaltose (Elemental Iron) — 500 mg per 10 mL vial',
      'Water for Injection (IP/USP Sterile, Pyrogen-Free) — q.s. to 10 mL',
      'pH adjusted to 5.0–7.0 with Sodium Hydroxide / Hydrochloric Acid',
    ],
    mechanismOfAction:
      'Polynuclear iron(III)-hydroxide core stabilized by a carbohydrate shell is phagocytosed by macrophages in the liver, spleen, and bone marrow, enabling physiologic transferrin-mediated iron delivery for erythropoiesis.',
    indications: [
      'Iron deficiency anemia in adults with intolerance or unsatisfactory response to oral iron',
      'Iron repletion in non-dialysis-dependent chronic kidney disease (CKD)',
      'Pre-operative and postpartum rapid hemoglobin restoration',
    ],
    dosageProtocol:
      'Hospital / Clinical Administration Only. Administer via slow IV injection or diluted in 100 mL sterile 0.9% NaCl over 15 minutes under resuscitation-equipped clinical observation.',
    storageConditions:
      'Validated Cold-Chain 2°C–8°C during transit; store below 25°C in clinic. Do not freeze.',
    contraindications:
      'Contraindicated in iron overload syndromes (hemochromatosis), non-iron-deficiency anemia, or hypersensitivity to parenteral iron complexes.',
    coa: {
      batchCode: 'NUT-26V8',
      assayPurity: '99.9% Sterile ICP-OES Assay',
      heavyMetals: 'Pass (< 0.05 ppm ICH Q3D Parenteral)',
      microbialLimit: 'Sterile & Endotoxin Free (< 0.25 EU/mg USP <85>)',
      dissolutionProfile: 'Colloidal Dispersion · Particle Size 23.4 nm',
      gmpFacility: 'WHO-GMP-IN-01 (ISO Class 5 Aseptic Fill)',
      shelfLife: '36 Months Unopened',
      releaseDate: '2026-09-04',
    },
  },
  {
    id: 'electrahydrate-ors',
    sku: 'NTR-IMM-425',
    name: 'ElectraHydrate ORS+',
    subtitle: 'WHO Low-Osmolarity Oral Rehydration & Zinc Complex',
    molecule: 'Sodium Citrate + Potassium Chloride + Elemental Zinc 10 mg (245 mOsm/L)',
    chemicalFormula: 'Na3C6H5O7 · KCl · ZnSO4',
    therapeuticArea: 'Immunity',
    form: 'Syrups',
    type: 'OTC',
    dosage: '21.8 g / 200 mL Ready-Mix',
    packSize: '10 Clinical Sachets (Citrus)',
    price: 185,
    mrp: 225,
    deliveryEta: 'Express 2 hrs',
    bestseller: true,
    b2bUnitPrice: 98,
    b2bMoq: 100,
    b2bTierNote: '100+ boxes ₹98 · 500+ boxes ₹82',
    inStock: true,
    audited: true,
    lastAuditedAt: '2026-12-07',
    coldChain: false,
    accentHue: 'emerald',
    summary:
      'Precision WHO-recommended 245 mOsm/L electrolyte formula enhanced with bioavailable zinc for rapid fluid restoration during heat stress, travel, and acute dehydration.',
    composition: [
      'Sodium Chloride IP — 2.6 g',
      'Potassium Chloride IP — 1.5 g',
      'Sodium Citrate IP — 2.9 g',
      'Dextrose Anhydrous — 13.5 g + Zinc Gluconate (10 mg Zn)',
    ],
    mechanismOfAction:
      'Facilitates sodium-glucose cotransport (SGLT1) across intestinal enterocytes for accelerated osmotic water absorption while zinc supports mucosal barrier repair.',
    indications: [
      'Rapid oral rehydration in mild-to-moderate fluid and electrolyte loss',
      'Summer heat-fatigue recovery and athletic electrolyte replenishment',
    ],
    dosageProtocol:
      'Dissolve 1 sachet in 200 mL of clean drinking water. Sip slowly over 30–60 minutes.',
    storageConditions: 'Store in a cool, dry place below 25°C.',
    contraindications: 'Use under clinical supervision in severe renal failure or uncontrolled hyperglycemia.',
    coa: {
      batchCode: 'NUT-26E4',
      assayPurity: '99.7% Ion Chromatography',
      heavyMetals: 'Pass (< 0.1 ppm USP <232>)',
      microbialLimit: 'Pass (USP <61>/<62>)',
      dissolutionProfile: 'Instantaneous 100% solubility (< 15 sec)',
      gmpFacility: 'WHO-GMP-IN-01 (Pune Sterile & Liquid)',
      shelfLife: '24 Months from Mfg.',
      releaseDate: '2026-08-22',
    },
  },
  {
    id: 'dermashield-spf50',
    sku: 'NTR-DRM-318',
    name: 'DermaShield SPF-50 Gel',
    subtitle: 'Broad-Spectrum PA++++ Matte Clinical Photoprotector',
    molecule: 'Tinosorb S 4% + Uvinul A Plus 3% + Niacinamide 2% Silicone Gel',
    chemicalFormula: 'C38H49N3O5 · C24H31NO4',
    therapeuticArea: 'Dermatology',
    form: 'Topicals',
    type: 'OTC',
    dosage: 'SPF 50 · PA++++',
    packSize: '50 g Airless Clinical Tube',
    price: 695,
    mrp: 825,
    deliveryEta: 'Express 2 hrs',
    bestseller: true,
    b2bUnitPrice: 390,
    b2bMoq: 60,
    b2bTierNote: '60+ tubes ₹390 · 300+ tubes ₹335',
    inStock: true,
    audited: true,
    lastAuditedAt: '2026-12-05',
    coldChain: false,
    accentHue: 'teal',
    summary:
      'Dermatologist-formulated zero-white-cast anhydrous silicone gel delivering photostable UVA/UVB protection for sensitive, acne-prone, and post-procedure Indian skin.',
    composition: [
      'Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine (Tinosorb S) — 4.0%',
      'Diethylamino Hydroxybenzoyl Hexyl Benzoate (Uvinul A Plus) — 3.0%',
      'Niacinamide IP — 2.0%',
      'Non-Comedogenic Elastomer Matte Base — q.s.',
    ],
    mechanismOfAction:
      'Dual photostable organic UV filters absorb and dissipate UVA1/UVA2/UVB radiation without degrading under tropical UV indices, while niacinamide calms erythema.',
    indications: [
      'Daily broad-spectrum UVA/UVB protection for melasma and photoaging prevention',
      'Post-laser, retinoid, or chemical peel skin photoprotection',
    ],
    dosageProtocol:
      'Apply two finger-lengths evenly across face and neck 15 minutes prior to sun exposure. Reapply every 3–4 hours outdoors.',
    storageConditions: 'Store below 30°C away from direct sunlight.',
    contraindications: 'For external use only. Discontinue if persistent irritation occurs.',
    coa: {
      batchCode: 'NUT-26S8',
      assayPurity: '99.6% UV-Vis / HPLC Filter Assay',
      heavyMetals: 'Pass (Dermatologically Tested · Zero Parabens)',
      microbialLimit: 'Pass (ISO 11930 Preservative Efficacy)',
      dissolutionProfile: 'In-vivo SPF 53.2 · Critical Wavelength 378 nm',
      gmpFacility: 'WHO-GMP-IN-04 (Hyderabad Derma Cleanroom)',
      shelfLife: '30 Months from Mfg.',
      releaseDate: '2026-09-12',
    },
  },
  {
    id: 'telmipulse-40',
    sku: 'NTR-RX-614',
    name: 'TelmiPulse-40',
    subtitle: '24-Hour Angiotensin II Receptor Blocker (ARB)',
    molecule: 'Telmisartan IP 40 mg',
    chemicalFormula: 'C33H30N4O2',
    therapeuticArea: 'Cardiology',
    form: 'Tablets',
    type: 'Rx',
    dosage: '40 mg',
    packSize: '30 Alu-Alu Blister Tablets',
    price: 215,
    mrp: 265,
    deliveryEta: 'Express 2 hrs',
    bestseller: true,
    b2bUnitPrice: 92,
    b2bMoq: 250,
    b2bTierNote: '250+ boxes ₹92 · 1,000+ boxes ₹76',
    inStock: true,
    audited: true,
    lastAuditedAt: '2026-12-09',
    coldChain: false,
    accentHue: 'amber',
    summary:
      'Schedule H prescription long-acting ARB providing smooth 24-hour blood pressure control, including early-morning surge protection, in moisture-shielded Alu-Alu blisters.',
    composition: [
      'Telmisartan IP — 40 mg',
      'Meglumine-Stabilized Rapid-Dissolution Excipients — q.s.',
    ],
    mechanismOfAction:
      'Selectively blocks angiotensin II binding to AT1 receptors in vascular smooth muscle and adrenal gland, producing sustained vasodilation with a 24-hour elimination half-life.',
    indications: [
      'Management of essential hypertension in adult patients',
      'Cardiovascular risk reduction in patients aged 55+ at elevated atherothrombotic risk',
    ],
    dosageProtocol:
      'Schedule H Prescription only. Typical adult dose 40 mg orally once daily with or without food, as directed by a cardiologist.',
    storageConditions: 'Store below 25°C in original Alu-Alu blister to protect from humidity.',
    contraindications:
      'Contraindicated in pregnancy (fetal toxicity), biliary obstructive disorders, and severe hepatic impairment.',
    coa: {
      batchCode: 'NUT-26T1',
      assayPurity: '99.8% IP Monograph HPLC',
      heavyMetals: 'Pass (< 0.1 ppm ICH Q3D)',
      microbialLimit: 'Pass (Conforms IP <61>)',
      dissolutionProfile: '97.4% release in 30 min (pH 7.5 Phosphate Buffer)',
      gmpFacility: 'WHO-GMP-IN-04 (Hyderabad Rx Line B)',
      shelfLife: '36 Months from Mfg.',
      releaseDate: '2026-09-18',
    },
  },
];

export const BATCH_DATABASE: Record<string, BatchRecord> = {
  'NUT-26A1': {
    batchNumber: 'NUT-26A1',
    productId: 'nutrocardia-q10',
    productName: 'NutroCardia Q10 (60 Enteric Softgels)',
    molecule: 'Ubiquinol 100 mg + L-Carnitine Fumarate 250 mg',
    mfgDate: '2026-03-14',
    expDate: '2029-03-13',
    purityScore: '99.8% Assay',
    gmpFacilityCode: 'WHO-GMP-IN-04',
    testingLab: 'Nutronis Central Analytical Lab · NABL / ISO 17025',
    coldChainVerified: false,
    status: 'Verified',
  },
  'NUT-26R4': {
    batchNumber: 'NUT-26R4',
    productId: 'nutrostat-10',
    productName: 'NutroStat-10 (30 Alu-Alu Tablets · Rx)',
    molecule: 'Rosuvastatin Calcium 10 mg',
    mfgDate: '2026-07-11',
    expDate: '2029-07-10',
    purityScore: '99.9% Assay',
    gmpFacilityCode: 'WHO-GMP-IN-04',
    testingLab: 'Hyderabad Rx Reference QC · NABL ISO 17025',
    coldChainVerified: false,
    status: 'Verified',
  },
  'NUT-26V8': {
    batchNumber: 'NUT-26V8',
    productId: 'ferrovance-iv100',
    productName: 'FerroVance IV-100 (10 mL Sterile Vial · Rx)',
    molecule: 'Ferric Carboxymaltose 500 mg / 10 mL',
    mfgDate: '2026-09-04',
    expDate: '2029-09-03',
    purityScore: '99.9% Sterile Assay',
    gmpFacilityCode: 'WHO-GMP-IN-01',
    testingLab: 'Pune Aseptic Release Unit · ISO 17025',
    coldChainVerified: true,
    status: 'Verified',
  },
  'NUT-26B7': {
    batchNumber: 'NUT-26B7',
    productId: 'neurovibe-mag-t',
    productName: 'NeuroVibe Mag-T (90 Film-Coated Tablets)',
    molecule: 'Magnesium L-Threonate + L-Theanine',
    mfgDate: '2026-04-08',
    expDate: '2028-10-08',
    purityScore: '99.5% Assay',
    gmpFacilityCode: 'WHO-GMP-IN-02',
    testingLab: 'Baddi Solid-Dose QC Lab · NABL Accredited',
    coldChainVerified: false,
    status: 'Verified',
  },
  'NUT-26E4': {
    batchNumber: 'NUT-26E4',
    productId: 'electrahydrate-ors',
    productName: 'ElectraHydrate ORS+ (10 Clinical Sachets)',
    molecule: 'WHO 245 mOsm/L Electrolytes + Zinc 10 mg',
    mfgDate: '2026-08-22',
    expDate: '2028-08-21',
    purityScore: '99.7% Assay',
    gmpFacilityCode: 'WHO-GMP-IN-01',
    testingLab: 'Pune Analytical Release Unit · NABL ISO 17025',
    coldChainVerified: false,
    status: 'Verified',
  },
  'NUT-26S8': {
    batchNumber: 'NUT-26S8',
    productId: 'dermashield-spf50',
    productName: 'DermaShield SPF-50 Gel (50 g Tube)',
    molecule: 'Tinosorb S 4% + Uvinul A Plus 3% + Niacinamide 2%',
    mfgDate: '2026-09-12',
    expDate: '2029-03-11',
    purityScore: '99.6% Assay',
    gmpFacilityCode: 'WHO-GMP-IN-04',
    testingLab: 'Hyderabad Derma QC Lab · NABL ISO 17025',
    coldChainVerified: false,
    status: 'Verified',
  },
  'NUT-26T1': {
    batchNumber: 'NUT-26T1',
    productId: 'telmipulse-40',
    productName: 'TelmiPulse-40 (30 Alu-Alu Tablets · Rx)',
    molecule: 'Telmisartan IP 40 mg',
    mfgDate: '2026-09-18',
    expDate: '2029-09-17',
    purityScore: '99.8% Assay',
    gmpFacilityCode: 'WHO-GMP-IN-04',
    testingLab: 'Hyderabad Rx Reference QC · NABL ISO 17025',
    coldChainVerified: false,
    status: 'Verified',
  },
};

export const PIPELINE_CANDIDATES: PipelineCandidate[] = [
  {
    code: 'NTR-401',
    name: 'Liposomal Berberine-AMPK Complex',
    therapeuticArea: 'Metabolic Health',
    targetIndication: 'Insulin resistance & postprandial glycemic stabilization',
    stage: 'Regulatory Review',
    stageIndex: 4,
    estimatedFiling: 'Q2 2027',
    mechanism: 'Phospholipid-encapsulated dihydroberberine yielding 4.8x plasma bioavailability over standard alkaloid salts.',
  },
  {
    code: 'NTR-218',
    name: 'CardioLume Omega-7 + EPA-Ethyl',
    therapeuticArea: 'Cardiology',
    targetIndication: 'Hypertriglyceridemia & hs-CRP vascular inflammation',
    stage: 'Phase III',
    stageIndex: 3,
    estimatedFiling: 'Q4 2027',
    mechanism: '97% pharmaceutical-grade icosapent ethyl combined with purified palmitoleic acid in oxygen-free nitrogen softgels.',
  },
  {
    code: 'NTR-509',
    name: 'NeuroShield Uridine-DHA Peptide',
    therapeuticArea: 'Neuro-Wellness',
    targetIndication: 'Age-associated cognitive decline & myelin phospholipid repair',
    stage: 'Phase II',
    stageIndex: 2,
    estimatedFiling: '2028',
    mechanism: 'Synergistic Kennedy-pathway substrates designed to support neuronal membrane phosphatidylcholine synthesis.',
  },
  {
    code: 'NTR-112',
    name: 'Aseptic Lyophilized Glutathione-IV',
    therapeuticArea: 'Immunity',
    targetIndication: 'Adjunctive hepatoprotection in oncology & acute oxidative stress',
    stage: 'Phase I',
    stageIndex: 1,
    estimatedFiling: '2029',
    mechanism: 'Stabilized reduced tripeptide sterile cake engineered for zero-degradation room-temperature transport prior to reconstitution.',
  },
];

export const CLINICAL_RESOURCES: ClinicalResource[] = [
  {
    id: 'cardio-lipid-guide',
    title: 'Cardiology & Statin Adjunct Dosing Protocol',
    category: 'Cardiology · Clinical Reference',
    format: 'Clinical Brief (TXT/PDF Spec)',
    pages: '14 pages',
    updated: 'Nov 2026',
    summary: 'Co-prescribing guidelines for NutroStat-10 (Rosuvastatin 10 mg) paired with Ubiquinol CoQ10 to mitigate statin-associated myopathy.',
    content: `NUTRONIS CLINICAL MONOGRAPH — CARDIOLOGY
Document ID: NTR-MONO-2026-01
Title: Cardiology & Statin Adjunct Dosing Protocol

1. PRIMARY FORMULATIONS
- NutroStat-10 (Rosuvastatin Calcium 10 mg, Schedule H Rx)
- NutroCardia Q10 (Ubiquinol 100 mg + L-Carnitine Fumarate 250 mg, OTC)

2. CLINICAL RATIONALE
HMG-CoA reductase inhibition lowers LDL-C by 42-50% at 10 mg/day while concurrently downregulating endogenous mevalonate-derived Coenzyme Q10 synthesis. Co-administration of bio-identical Ubiquinol 100 mg/day restores serum ubiquinol ratios within 4 weeks without altering statin lipid-lowering efficacy.

3. MONITORING PARAMETERS
- Baseline lipid panel, ALT/AST, and CK if symptomatic.
- Repeat fasting lipid profile at 6-8 weeks post-initiation.
- Cold-chain not required; store Alu-Alu blisters below 25°C.

For Medical & Trade Inquiries: info@nutronis.com | +91 84140 35493`,
  },
  {
    id: 'parenteral-iron-guide',
    title: 'FerroVance IV-100 Infusion & Dilution Guide',
    category: 'Metabolic Health · Hospital Protocol',
    format: 'Hospital Administration Sheet',
    pages: '8 pages',
    updated: 'Oct 2026',
    summary: 'Step-by-step preparation, Ganzoni dose calculation, dilution volume, and 30-minute post-infusion monitoring checklist.',
    content: `NUTRONIS HOSPITAL ADMINISTRATION PROTOCOL
Document ID: NTR-HOSP-2026-09
Product: FerroVance IV-100 (Ferric Carboxymaltose 500 mg / 10 mL Sterile Vial · Rx Only)

1. DOSING MATRIX (ADULTS >= 50 KG)
- Hb < 10 g/dL: Total cumulative iron need 1500-2000 mg (split into >= 2 infusions separated by 7 days).
- Hb >= 10 g/dL: Total cumulative iron need 1000 mg.
- Maximum single infusion dose: 1000 mg iron (2 vials) or 15 mg/kg, whichever is lower.

2. DILUTION & INFUSION RATE
- Dilute 1 vial (500 mg / 10 mL) in 100 mL sterile 0.9% Sodium Chloride.
- Minimum infusion duration: 15 minutes.
- Observe patient for hypersensitivity signs for at least 30 minutes post-infusion.

3. STORAGE & COLD CHAIN
- Transported via validated 2-8°C logistics; do not freeze. Inspect vial for particulate matter prior to administration.`,
  },
  {
    id: 'neuro-wellness-visual',
    title: 'Neuro-Wellness Visual Aid & Synaptic Dosing Chart',
    category: 'Neuro-Wellness · Patient & Clinic Aid',
    format: 'Physician Visual Aid',
    pages: '10 pages',
    updated: 'Sep 2026',
    summary: 'Comparative blood-brain barrier permeability chart for Magnesium L-Threonate and titration schedule for NeuroCalm Pregab-75.',
    content: `NUTRONIS PHYSICIAN VISUAL AID — NEURO-WELLNESS
Document ID: NTR-NEURO-2026-04

1. NEUROVIBE MAG-T (OTC)
- Active: Magnesium L-Threonate 2000 mg complex (144 mg elemental Mg) + L-Theanine 100 mg.
- Clinical differentiation: Demonstrates statistically significant elevation in cerebrospinal fluid magnesium compared to oxide or citrate salts.
- Dosing: 1 tablet afternoon, 2 tablets 60 minutes prior to sleep.

2. NEUROCALM PREGAB-75 (Schedule H Rx)
- Active: Pregabalin 75 mg + Methylcobalamin 750 mcg.
- Indication: Diabetic peripheral neuropathy and post-herpetic neuralgia.
- Titration: Start 1 capsule QHS for 7 days, advance to BID as clinically indicated. Taper over minimum 1 week upon discontinuation.`,
  },
];

export const CLINICAL_FAQS: FaqItem[] = [
  {
    id: 'faq-who-gmp',
    category: 'WHO-GMP & Quality',
    referenceCode: 'QMS-01',
    question: 'Are both Nutronis OTC nutraceuticals and Rx medicines manufactured in WHO-GMP certified facilities?',
    answer:
      'Yes. Unlike contract-blended supplement brands, every Nutronis nutraceutical and prescription SKU is produced inside our audited WHO-GMP, ISO 9001:2015, and CDSCO-compliant cleanroom facilities (ISO Class 7 solid-dose and ISO Class 5 aseptic fill). Every released batch undergoes NABL/ISO 17025 HPLC assay, ICH Q1A stability tracking, and USP <232> elemental impurity testing.',
  },
  {
    id: 'faq-coa-access',
    category: 'WHO-GMP & Quality',
    referenceCode: 'QMS-02',
    question: 'How can patients, doctors, or hospital buyers verify a lot Certificate of Analysis (COA)?',
    answer:
      'Every outer carton and sterile vial carries an etched lot code (such as NUT-26A1 or NUT-26R4). Enter the code in the Verify Your Batch tool above—or inspect the Spec Sheet / COA tab inside any product modal—to confirm live manufacturing/expiry dates, assay purity percentage, and GMP plant origin before dispensing.',
  },
  {
    id: 'faq-rx-verification',
    category: 'Rx & Prescriptions',
    referenceCode: 'REG-01',
    question: 'How does prescription verification work for Schedule H / Rx formulations?',
    answer:
      'For direct patient orders of Rx products (such as NutroStat-10 or GlucoPulse XR-500), you must upload a clear PDF, JPG, or PNG of a valid prescription signed by a registered medical practitioner (NMC/State Medical Council registration visible). A registered Nutronis clinical pharmacist reviews the prescription, dosage alignment, and patient details prior to dispatch.',
  },
  {
    id: 'faq-rx-hospital',
    category: 'Rx & Prescriptions',
    referenceCode: 'REG-02',
    question: 'Do pharmacies and hospitals need individual patient prescriptions for B2B bulk procurement?',
    answer:
      'No. Licensed pharmacies, nursing homes, and hospital groups procure Rx and parenteral lines through Healthcare / B2B mode using their valid Wholesale or Retail Drug License (Form 20B / 21B) and GSTIN. Our institutional desk verifies the license once and attaches GST-compliant invoices plus batch COAs to every shipment.',
  },
  {
    id: 'faq-cold-chain',
    category: 'B2B & Cold-Chain',
    referenceCode: 'LOG-01',
    question: 'How does Nutronis protect temperature-sensitive biologics and injectables during transit?',
    answer:
      'Cold-chain SKUs such as FerroVance IV-100 ship in validated 2°C–8°C phase-change thermal shippers rated for 72–96 hours of ambient Indian summer transit. Every institutional consignment includes a passive electronic temperature data logger; if any thermal excursion occurs in transit, Nutronis replaces the affected lot at zero cost within 24 hours.',
  },
  {
    id: 'faq-b2b-moq-sla',
    category: 'B2B & Cold-Chain',
    referenceCode: 'LOG-02',
    question: 'What are the MOQ tiers, GST billing terms, and pan-India B2B dispatch timelines?',
    answer:
      'MOQs start from 40–80 units for OTC nutraceuticals and 50–250 packs for Rx/hospital lines, with automatic volume discounts of 6% at 2x MOQ and 12% at 4x MOQ. Confirmed institutional orders with verified drug licenses dispatch within 48 hours via air cold-chain or insured surface freight with full e-Way bill and GST input credit documentation.',
  },
];
