export type AudienceMode = 'consumer' | 'b2b';

export type ProductType = 'OTC' | 'Rx';

export type TherapeuticArea =
  | 'Cardiology'
  | 'Neuro-Wellness'
  | 'Immunity'
  | 'Dermatology'
  | 'Orthopedics'
  | 'Metabolic Health';

export type DosageForm =
  | 'Tablets'
  | 'Softgels'
  | 'Syrups'
  | 'Topicals'
  | 'Injectables';

export interface PincodeInfo {
  pincode: string;
  city: string;
  etaLabel: string;
  expressAvailable: boolean;
  valid: boolean;
}

export interface ProductSpecSheet {
  batchCode: string;
  assayPurity: string;
  heavyMetals: string;
  microbialLimit: string;
  dissolutionProfile: string;
  gmpFacility: string;
  shelfLife: string;
  releaseDate: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  molecule: string;
  chemicalFormula: string;
  therapeuticArea: TherapeuticArea;
  form: DosageForm;
  type: ProductType;
  dosage: string;
  packSize: string;
  price: number;
  mrp?: number;
  deliveryEta?: string;
  bestseller?: boolean;
  image?: string;
  b2bUnitPrice: number;
  b2bMoq: number;
  b2bTierNote: string;
  inStock: boolean;
  audited?: boolean;
  lastAuditedAt?: string;
  coldChain: boolean;
  accentHue: 'teal' | 'slate' | 'amber' | 'emerald' | 'indigo';
  summary: string;
  composition: string[];
  mechanismOfAction: string;
  indications: string[];
  dosageProtocol: string;
  storageConditions: string;
  contraindications: string;
  coa: ProductSpecSheet;
}

export interface CartItem {
  product: Product;
  quantity: number;
  prescriptionFileName?: string;
}

export interface QuoteItem {
  product: Product;
  quantity: number;
}

export interface BatchRecord {
  batchNumber: string;
  productId: string;
  productName: string;
  molecule: string;
  mfgDate: string;
  expDate: string;
  purityScore: string;
  gmpFacilityCode: string;
  testingLab: string;
  coldChainVerified: boolean;
  status: 'Verified' | 'Recall' | 'Expired';
}

export type PipelineStage = 'Phase I' | 'Phase II' | 'Phase III' | 'Regulatory Review';

export interface PipelineCandidate {
  code: string;
  name: string;
  therapeuticArea: TherapeuticArea;
  targetIndication: string;
  stage: PipelineStage;
  stageIndex: number; // 1 to 4
  estimatedFiling: string;
  mechanism: string;
}

export interface ClinicalResource {
  id: string;
  title: string;
  category: string;
  format: string;
  pages: string;
  updated: string;
  summary: string;
  content: string;
}

export interface CatalogFilterState {
  search: string;
  therapeuticArea: TherapeuticArea | 'All';
  form: DosageForm | 'All';
  type: ProductType | 'All';
}

export interface RfqPayload {
  organizationName: string;
  licenseNumber: string;
  contactEmail: string;
  contactPhone: string;
  estimatedUnits: number;
  notes: string;
  items: QuoteItem[];
}

export type FaqCategory =
  | 'WHO-GMP & Quality'
  | 'Rx & Prescriptions'
  | 'B2B & Cold-Chain';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  referenceCode: string;
}

export interface AdminSiteSettings {
  companyLegalName: string;
  showAnnouncement: boolean;
  announcementText: string;
  heroHeadline: string;
  hotlinePhone: string;
  secondaryPhone: string;
  hotlineEmail: string;
  registeredEmail: string;
  officeAddress: string;
  openingHours: string;
  cinNumber: string;
  googleMapsUrl: string;
  freeShippingThreshold: number;
  standardShippingFee: number;
  coldChainSurcharge: number;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  target: string;
  category: 'Product' | 'Batch' | 'Settings' | 'Operations';
}

export interface OperationalRecord {
  id: string;
  type: 'Direct Order' | 'B2B RFQ' | 'HCP Sample' | 'Distributor' | 'Pharmacovigilance';
  party: string;
  summary: string;
  valueInr?: number;
  status: 'Pending' | 'Approved' | 'Dispatched' | 'Resolved';
  createdAt: string;
}

