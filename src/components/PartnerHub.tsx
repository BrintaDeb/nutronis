import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Download,
  FileText,
  PackageCheck,
  Stethoscope,
  Truck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINICAL_RESOURCES } from '../data/nutronisData';
import { Product } from '../types/pharma';
import { downloadTextDocument } from '../utils/download';
import { GlassHoverCard, ScrollReveal, SWISS_EASE } from './ScrollReveal';

export type PartnerHubTab = 'hcp' | 'distributor';

interface PartnerHubProps {
  products: Product[];
  activeTab: PartnerHubTab;
  onTabChange: (tab: PartnerHubTab) => void;
  onOpenB2bDrawer: () => void;
  onHcpSubmitted: (record: { id: string; party: string; summary: string }) => void;
  onDistributorSubmitted: (record: {
    id: string;
    party: string;
    summary: string;
  }) => void;
}

const INVESTMENT_TIERS = [
  { id: 'regional', label: 'Regional Stockist', range: '₹2.5L – ₹6L' },
  { id: 'metro', label: 'Metro Distributor', range: '₹6L – ₹18L' },
  { id: 'hospital', label: 'Hospital Partner', range: '₹18L+' },
];

export const PartnerHub: React.FC<PartnerHubProps> = ({
  products,
  activeTab,
  onTabChange,
  onOpenB2bDrawer,
  onHcpSubmitted,
  onDistributorSubmitted,
}) => {
  const [doctorName, setDoctorName] = useState('');
  const [medicalReg, setMedicalReg] = useState('');
  const [specialty, setSpecialty] = useState('Cardiology');
  const [clinicAddress, setClinicAddress] = useState('');
  const [selectedSampleIds, setSelectedSampleIds] = useState<string[]>([
    'nutrocardia-q10',
    'nutrostat-10',
  ]);
  const [hcpError, setHcpError] = useState('');
  const [hcpSubmittedId, setHcpSubmittedId] = useState<string | null>(null);

  const [companyName, setCompanyName] = useState('');
  const [territory, setTerritory] = useState('');
  const [licenseId, setLicenseId] = useState('');
  const [partnerEmail, setPartnerEmail] = useState('');
  const [investmentTier, setInvestmentTier] = useState(INVESTMENT_TIERS[1].id);
  const [distError, setDistError] = useState('');
  const [distSubmittedId, setDistSubmittedId] = useState<string | null>(null);

  const toggleSampleProduct = (id: string) => {
    setSelectedSampleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleHcpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorName.trim() || !medicalReg.trim() || !clinicAddress.trim()) {
      setHcpError('Complete Physician Name, Registration Number, and Clinic Address.');
      return;
    }
    if (selectedSampleIds.length === 0) {
      setHcpError('Select at least one formulation for your evaluation kit.');
      return;
    }
    setHcpError('');
    const id = `HCP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const chosenNames = products
      .filter((p) => selectedSampleIds.includes(p.id))
      .map((p) => p.name)
      .join(', ');
    onHcpSubmitted({
      id,
      party: `${doctorName.trim()} (${specialty}) · ${medicalReg.trim()}`,
      summary: `Clinical evaluation kit: ${chosenNames}`,
    });
    setHcpSubmittedId(id);
  };

  const handleDistributorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !companyName.trim() ||
      !territory.trim() ||
      !licenseId.trim() ||
      !partnerEmail.trim()
    ) {
      setDistError('Complete Company Name, Territory, Drug License ID, and Email.');
      return;
    }
    setDistError('');
    const id = `DIST-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const tierObj = INVESTMENT_TIERS.find((t) => t.id === investmentTier);
    onDistributorSubmitted({
      id,
      party: `${companyName.trim()} (${territory.trim()})`,
      summary: `${tierObj?.label ?? investmentTier} (${tierObj?.range ?? ''}) · License ${licenseId.trim()}`,
    });
    setDistSubmittedId(id);
  };

  return (
    <section
      id="partner-hub"
      className="scroll-mt-20 border-t border-[#DCE5E2] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#DCE5E2] pb-7 lg:flex-row lg:items-end">
            <div>
              <p className="editorial-kicker">
                <span className="editorial-kicker-index">05</span>
                <span aria-hidden="true">·</span>
                <span>Partnerships</span>
              </p>
              <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.02em] text-[#0B1716] sm:text-4xl">
                Clinicians &amp; Distributors
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Partner portal tabs"
              className="inline-flex w-fit items-center rounded-lg border border-[#DCE5E2] bg-[#EEF3F1] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'hcp'}
                onClick={() => onTabChange('hcp')}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-xs font-medium transition-all ${
                  activeTab === 'hcp'
                    ? 'bg-[#0B6B63] text-white shadow-xs'
                    : 'text-[#455755] hover:text-[#0B1716]'
                }`}
              >
                <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Doctors &amp; Clinics</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'distributor'}
                onClick={() => onTabChange('distributor')}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-xs font-medium transition-all ${
                  activeTab === 'distributor'
                    ? 'bg-[#0B6B63] text-white shadow-xs'
                    : 'text-[#455755] hover:text-[#0B1716]'
                }`}
              >
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Distributors &amp; B2B</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          {activeTab === 'hcp' && (
            <motion.div
              key="tab-hcp"
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.26, ease: SWISS_EASE }}
              className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Left: Clean Sample Kit Request */}
              <div className="rounded-xl border border-[#DCE5E2] bg-[#F6F8F7] p-6 sm:p-8 lg:col-span-7">
                <h3 className="font-display text-xl font-medium tracking-[-0.015em] text-[#0B1716]">
                  Clinical Evaluation Kit
                </h3>
                <p className="mt-1 text-xs text-[#617370]">
                  Complimentary physician starter packs with lot COAs.
                </p>

                {hcpSubmittedId ? (
                  <div className="mt-6 rounded-lg border border-[#0B6B63]/25 bg-white p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0B6B63]" />
                      <div>
                        <div className="text-sm font-semibold text-[#0B1716]">
                          Sample Request Registered ·{' '}
                          <span className="font-mono text-[#0B6B63]">
                            {hcpSubmittedId}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#455755]">
                          Dispatches within 48 hours after verifying registration{' '}
                          <span className="font-mono">{medicalReg}</span>.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setHcpSubmittedId(null);
                            setDoctorName('');
                            setMedicalReg('');
                            setClinicAddress('');
                          }}
                          className="mt-3 text-xs font-medium text-[#0B6B63] hover:underline"
                        >
                          Submit another request
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleHcpSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="hcp-name"
                          className="block text-xs font-medium text-[#0B1716]"
                        >
                          Physician Name
                        </label>
                        <input
                          id="hcp-name"
                          type="text"
                          value={doctorName}
                          onChange={(e) => setDoctorName(e.target.value)}
                          placeholder="Dr. Aarav Mehta, MD"
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD7D3] bg-white px-3.5 text-sm text-[#0B1716] focus:border-[#0B6B63]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="hcp-reg"
                          className="block text-xs font-medium text-[#0B1716]"
                        >
                          Medical Registration No.
                        </label>
                        <input
                          id="hcp-reg"
                          type="text"
                          value={medicalReg}
                          onChange={(e) => setMedicalReg(e.target.value)}
                          placeholder="NMC-194820"
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD7D3] bg-white px-3.5 font-mono text-sm text-[#0B1716] focus:border-[#0B6B63]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="hcp-specialty"
                          className="block text-xs font-medium text-[#0B1716]"
                        >
                          Specialty
                        </label>
                        <select
                          id="hcp-specialty"
                          value={specialty}
                          onChange={(e) => setSpecialty(e.target.value)}
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD7D3] bg-white px-3.5 text-sm text-[#0B1716] focus:border-[#0B6B63]"
                        >
                          <option value="Cardiology">Cardiology</option>
                          <option value="Internal Medicine">Internal Medicine</option>
                          <option value="Neurology">Neurology</option>
                          <option value="Endocrinology">Endocrinology</option>
                          <option value="Dermatology">Dermatology</option>
                          <option value="Orthopedics">Orthopedics</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="hcp-address"
                          className="block text-xs font-medium text-[#0B1716]"
                        >
                          Clinic Address
                        </label>
                        <input
                          id="hcp-address"
                          type="text"
                          value={clinicAddress}
                          onChange={(e) => setClinicAddress(e.target.value)}
                          placeholder="420 Medical Plaza, Suite 310"
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD7D3] bg-white px-3.5 text-sm text-[#0B1716] focus:border-[#0B6B63]"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-medium text-[#0B1716]">
                        Sample Formulations
                      </div>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {products.slice(0, 4).map((item) => {
                          const checked = selectedSampleIds.includes(item.id);
                          return (
                            <label
                              key={item.id}
                              className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition-colors ${
                                checked
                                  ? 'border-[#0B6B63] bg-[#ECF7F5] text-[#0B1716]'
                                  : 'border-[#DCE5E2] bg-white text-[#455755]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleSampleProduct(item.id)}
                                className="h-3.5 w-3.5 accent-[#0B6B63]"
                              />
                              <span className="truncate font-medium">{item.name}</span>
                              <span className="ml-auto font-mono text-[10px] text-[#617370]">
                                {item.type}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {hcpError && (
                      <p role="alert" className="text-xs font-medium text-amber-800">
                        {hcpError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn-glass-sheen inline-flex h-11 items-center justify-center rounded-lg bg-[#0B6B63] px-6 text-sm font-medium text-white hover:bg-[#08544E]"
                    >
                      Request Evaluation Kit
                    </button>
                  </form>
                )}
              </div>

              {/* Right: Clean Monograph Library */}
              <div className="lg:col-span-5">
                <h3 className="font-display text-xl font-medium tracking-[-0.015em] text-[#0B1716]">
                  Clinical Monographs
                </h3>
                <p className="mt-1 text-xs text-[#617370]">
                  Offline dosage guides and hospital visual aids.
                </p>

                <div className="mt-5 space-y-3">
                  {CLINICAL_RESOURCES.map((resource) => (
                    <GlassHoverCard
                      key={resource.id}
                      className="rounded-xl border border-[#DCE5E2] bg-white p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[11px] text-[#617370]">
                            {resource.category} · {resource.pages}
                          </div>
                          <h4 className="mt-0.5 truncate text-sm font-semibold text-[#0B1716]">
                            {resource.title}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            downloadTextDocument(
                              `${resource.id}.txt`,
                              resource.content
                            )
                          }
                          aria-label={`Download ${resource.title}`}
                          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#DCE5E2] bg-[#F6F8F7] px-3.5 text-xs font-medium text-[#0B6B63] transition-colors hover:border-[#0B6B63] hover:bg-[#0B6B63] hover:text-white"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download</span>
                        </button>
                      </div>
                    </GlassHoverCard>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'distributor' && (
            <motion.div
              key="tab-distributor"
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.26, ease: SWISS_EASE }}
              className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Left: Concise Partner Perks + Direct Quote CTA */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div className="space-y-4">
                  {[
                    {
                      icon: PackageCheck,
                      title: 'Protected Territory Rights',
                      desc: 'Contractual city and district exclusivity.',
                    },
                    {
                      icon: FileText,
                      title: 'Complete Regulatory Dossiers',
                      desc: 'WHO-GMP certificates, COAs, and clinic collateral.',
                    },
                    {
                      icon: Truck,
                      title: '48-Hour Cold-Chain Dispatch',
                      desc: 'Direct palletized fulfillment nationwide.',
                    },
                  ].map((perk) => {
                    const Icon = perk.icon;
                    return (
                      <div
                        key={perk.title}
                        className="flex items-start gap-3.5 border-b border-[#DCE5E2]/80 pb-4 last:border-b-0"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#0B6B63]" />
                        <div>
                          <div className="text-sm font-semibold text-[#0B1716]">
                            {perk.title}
                          </div>
                          <p className="mt-0.5 text-xs text-[#617370]">
                            {perk.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <GlassHoverCard className="mt-6 rounded-xl border border-[#DCE5E2] bg-[#ECF7F5]/80 p-5">
                  <div className="text-sm font-semibold text-[#0B1716]">
                    Need an immediate wholesale quote?
                  </div>
                  <p className="mt-1 text-xs text-[#455755]">
                    Build a line-item RFQ or dispatch straight via WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenB2bDrawer}
                    className="btn-glass-sheen mt-3.5 inline-flex items-center rounded-lg bg-[#0B6B63] px-4 py-2 text-xs font-medium text-white hover:bg-[#08544E]"
                  >
                    Open Wholesale Quote Drawer
                  </button>
                </GlassHoverCard>
              </div>

              {/* Right: Clean Territory Application */}
              <div className="rounded-xl border border-[#DCE5E2] bg-[#F6F8F7] p-6 sm:p-8 lg:col-span-7">
                <h3 className="font-display text-xl font-medium tracking-[-0.015em] text-[#0B1716]">
                  Distributor Onboarding
                </h3>
                <p className="mt-1 text-xs text-[#617370]">
                  Apply for regional stockist terms and wholesale rate cards.
                </p>

                {distSubmittedId ? (
                  <div className="mt-6 rounded-lg border border-[#0B6B63]/25 bg-white p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0B6B63]" />
                      <div>
                        <div className="text-sm font-semibold text-[#0B1716]">
                          Application Received ·{' '}
                          <span className="font-mono text-[#0B6B63]">
                            {distSubmittedId}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#455755]">
                          Wholesale rate card will be sent to {partnerEmail} within 1 business day.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setDistSubmittedId(null);
                            setCompanyName('');
                            setTerritory('');
                            setLicenseId('');
                            setPartnerEmail('');
                          }}
                          className="mt-3 text-xs font-medium text-[#0B6B63] hover:underline"
                        >
                          Submit another inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleDistributorSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="dist-company"
                          className="block text-xs font-medium text-[#0B1716]"
                        >
                          Company / Pharmacy Name
                        </label>
                        <input
                          id="dist-company"
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Helvetia MedSupply Pvt. Ltd."
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD7D3] bg-white px-3.5 text-sm text-[#0B1716] focus:border-[#0B6B63]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="dist-territory"
                          className="block text-xs font-medium text-[#0B1716]"
                        >
                          Target City / Territory
                        </label>
                        <input
                          id="dist-territory"
                          type="text"
                          value={territory}
                          onChange={(e) => setTerritory(e.target.value)}
                          placeholder="Bengaluru Metro"
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD7D3] bg-white px-3.5 text-sm text-[#0B1716] focus:border-[#0B6B63]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="dist-license"
                          className="block text-xs font-medium text-[#0B1716]"
                        >
                          Drug License / GSTIN
                        </label>
                        <input
                          id="dist-license"
                          type="text"
                          value={licenseId}
                          onChange={(e) => setLicenseId(e.target.value)}
                          placeholder="DL-KA-88412"
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD7D3] bg-white px-3.5 font-mono text-sm text-[#0B1716] focus:border-[#0B6B63]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="dist-email"
                          className="block text-xs font-medium text-[#0B1716]"
                        >
                          Business Email
                        </label>
                        <input
                          id="dist-email"
                          type="email"
                          value={partnerEmail}
                          onChange={(e) => setPartnerEmail(e.target.value)}
                          placeholder="trade@medsupply.in"
                          className="mt-1.5 h-10 w-full rounded-lg border border-[#CBD7D3] bg-white px-3.5 text-sm text-[#0B1716] focus:border-[#0B6B63]"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-medium text-[#0B1716]">
                        Stocking Tier
                      </div>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {INVESTMENT_TIERS.map((tier) => {
                          const selected = investmentTier === tier.id;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => setInvestmentTier(tier.id)}
                              aria-pressed={selected}
                              className={`glass-hover-subtle rounded-lg border px-3.5 py-2.5 text-left ${
                                selected
                                  ? 'border-[#0B6B63] bg-[#ECF7F5]'
                                  : 'border-[#DCE5E2] bg-white'
                              }`}
                            >
                              <div className="text-xs font-semibold text-[#0B1716]">
                                {tier.label}
                              </div>
                              <div className="mt-0.5 font-mono text-[11px] text-[#0B6B63]">
                                {tier.range}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {distError && (
                      <p role="alert" className="text-xs font-medium text-amber-800">
                        {distError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn-glass-sheen inline-flex h-11 items-center justify-center rounded-lg bg-[#0B6B63] px-6 text-sm font-medium text-white hover:bg-[#08544E]"
                    >
                      Submit Partnership Inquiry
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
