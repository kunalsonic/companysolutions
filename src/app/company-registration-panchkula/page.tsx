import type { Metadata } from "next";
import Link from "next/link";
import ServiceConsultForm from "@/components/ServiceConsultForm";
import {
  Building2,
  CheckCircle2,
  HelpCircle,
  MapPin,
  Phone,
  MessageCircle,
  Briefcase,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Company Registration in Panchkula | Pvt Ltd & LLP Advisory | Company Solutions",
  description:
    "Fast, paperless company registration (Pvt Ltd, LLP, OPC) in Panchkula with certified CS & CA advisors. Complete MCA SPICe+ filing, Haryana stamp duty guidance, DSC, DIN & PAN in 7–10 days. Call +91 73407 43407.",
  keywords: [
    "company registration in panchkula",
    "private limited company registration panchkula",
    "llp registration panchkula",
    "company secretary in panchkula",
    "ca in panchkula for company registration",
    "gst registration panchkula sector 5",
    "startup registration panchkula haryana",
  ],
  alternates: {
    canonical: "/company-registration-panchkula",
  },
  openGraph: {
    title: "Company Registration in Panchkula | Company Solutions",
    description:
      "Start your company in Panchkula (Haryana). 100% online MCA SPICe+ filing with local Tricity advisory support on VIP Road, Zirakpur.",
    url: "https://www.companysolutions.in/company-registration-panchkula",
  },
};

export default function CompanyRegistrationPanchkulaPage() {
  const localFaqs = [
    {
      q: "Which ROC office handles companies registered in Panchkula?",
      a: "Since Panchkula is part of Haryana, companies incorporated with a Panchkula registered office fall under the jurisdiction of the Registrar of Companies (ROC), Delhi & Haryana, and Haryana State Stamp Duty applies for MOA & AOA.",
    },
    {
      q: "Can I register a company using my home or SCO office in Panchkula?",
      a: "Yes. Any residential house, flat, or commercial SCO across Sector 5, Sector 8, Sector 11, Sector 20, Mansa Devi Complex (MDC), or Industrial Area Phase 1 & 2 in Panchkula can be used as a registered office with a recent utility bill and owner NOC.",
    },
    {
      q: "How close is Company Solutions to Panchkula for in-person consultation?",
      a: "Our Tricity corporate advisory office at Savitry Tower, VIP Road, Zirakpur is just a 10–15 minute drive from Sector 20 / Peer Muchalla and Panchkula city sectors. You can also complete the entire process 100% online via phone or WhatsApp.",
    },
    {
      q: "How long does Private Limited Company registration take in Panchkula?",
      a: "DSC & Name Reservation typically take 1–2 business days, MOA/AOA drafting 1 day, SPICe+ Part B filing 1 day, and final Certificate of Incorporation issuance from the MCA takes 5–7 working days.",
    },
    {
      q: "Do you handle Haryana GST, MSME Udyam, and Annual ROC filings for Panchkula businesses?",
      a: "Yes. Beyond incorporation, our team handles Haryana GST registration, monthly tax filings, Trademark (TM-A) applications, Udyam MSME certificates, and annual ROC compliance (AOC-4, MGT-7, DIR-3 KYC).",
    },
  ];

  const localHubs = [
    { name: "Sector 5, 8, 9 & 11", area: "Prime commercial SCOs, consulting firms & regional headquarters" },
    { name: "Sector 20 & Peer Muchalla", area: "High-growth residential startups, agencies & retail businesses" },
    { name: "Mansa Devi Complex (MDC)", area: "Sector 4 & 5 corporate offices, IT & design studios" },
    { name: "Industrial Area Phase 1 & 2", area: "Manufacturing, warehousing, pharma & packaging enterprises" },
    { name: "Pinjore & Kalka Belt", area: "Supply chain, tourism, trading & industrial establishments" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Schema Markup for Local Business */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "Company Solutions - Company Registration Panchkula",
            url: "https://www.companysolutions.in/company-registration-panchkula",
            logo: "https://www.companysolutions.in/logo.png",
            telephone: "+917340743407",
            email: "info@companysolutions.in",
            areaServed: [
              { "@type": "City", name: "Panchkula" },
              { "@type": "AdministrativeArea", name: "Haryana" },
            ],
            address: {
              "@type": "PostalAddress",
              streetAddress: "401, Ground Floor, Savitry Tower, VIP Road",
              addressLocality: "Zirakpur, Mohali",
              addressRegion: "Punjab",
              postalCode: "140603",
              addressCountry: "IN",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 30.6425,
              longitude: 76.8173,
            },
          }),
        }}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950 text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
                <Briefcase className="w-3.5 h-3.5 text-blue-400" />
                Panchkula (Haryana) Tricity Incorporation Desk
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Company Registration in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Panchkula
                </span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Launch your Private Limited Company, LLP, or OPC in Panchkula with experienced Company Secretaries &amp; Chartered Accountants. Complete MCA SPICe+ registration, Haryana stamp duty handling, DSC, DIN, PAN, TAN &amp; bank account setup in{" "}
                <strong>7–10 days</strong>.
              </p>

              {/* Local Trust Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3">
                  <div className="text-lg font-bold text-blue-400">Haryana ROC</div>
                  <div className="text-xs text-slate-400">MCA SPICe+ Specialists</div>
                </div>
                <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3">
                  <div className="text-lg font-bold text-emerald-400">100% Online</div>
                  <div className="text-xs text-slate-400">Or Visit 10 Min Away</div>
                </div>
                <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3 col-span-2 sm:col-span-1">
                  <div className="text-lg font-bold text-amber-400">Custom Quote</div>
                  <div className="text-xs text-slate-400">Zero Hidden Fees</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="https://wa.me/917340743407?text=Hi%20Company%20Solutions,%20I%20want%20to%20register%20a%20company%20in%20Panchkula"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-emerald-500 hover:bg-emerald-600 text-white transition-all shadow-lg shadow-emerald-500/20"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
                <a
                  href="tel:+917340743407"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all"
                >
                  <Phone className="w-5 h-5 text-blue-400" />
                  Call Advisor: +91 73407 43407
                </a>
              </div>
            </div>

            {/* Right Consultation Form */}
            <div className="lg:col-span-5">
              <ServiceConsultForm
                serviceName="Private Limited Company (Panchkula)"
                badgeText="Panchkula Business Fast-Track"
                buttonText="Request Panchkula Quote & Consult"
                accentColor="blue"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Panchkula Commercial Ecosystem */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
                <Building2 className="w-3.5 h-3.5" />
                Haryana Tricity Business Corridor
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Dedicated Incorporation Advisory for Panchkula Founders
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Whether you run a software consultancy in Sector 5, a manufacturing unit in Industrial Area Phase 1/2, or a growing startup in Sector 20 or MDC, incorporating as a <strong>Private Limited Company or LLP</strong> protects your personal assets and unlocks institutional banking and government tenders.
              </p>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="text-xs font-bold uppercase text-slate-500 tracking-wider">
                  Local Jurisdiction &amp; Compliance:
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  Registrar of Companies (ROC), Delhi &amp; Haryana
                </div>
                <div className="text-xs text-slate-600">
                  Filings structured strictly according to MCA V3 guidelines and Haryana State Stamp Duty schedules, with in-person consultation available right nearby on VIP Road, Zirakpur.
                </div>
              </div>
            </div>

            {/* Key Panchkula Commercial Belts */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h3 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-400" />
                Panchkula Sectors &amp; Hubs We Serve
              </h3>
              <p className="text-xs text-slate-400">
                Complete digital KYC and MCA documentation across Panchkula district:
              </p>

              <div className="space-y-3 pt-2">
                {localHubs.map((hub, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 bg-slate-800/80 rounded-xl border border-slate-700/80"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-white">{hub.name}</div>
                      <div className="text-xs text-slate-400">{hub.area}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Entity Comparison Cards */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Choose the Right Corporate Structure
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Our certified Company Secretaries guide you to the right entity based on capital, partners, and compliance goals:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border-2 border-blue-600 shadow-md space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase">
                Most Popular
              </span>
              <h3 className="text-xl font-bold text-slate-900">Private Limited (Pvt Ltd)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Ideal for scalable startups, B2B vendors, and growth companies seeking maximum market trust.
              </p>
              <ul className="text-xs text-slate-700 space-y-2 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2">✓ Min. 2 Directors &amp; Shareholders</li>
                <li className="flex items-center gap-2">✓ Limited liability protection</li>
                <li className="flex items-center gap-2">✓ Eligible for Startup India &amp; VC equity</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase">
                Low Compliance
              </span>
              <h3 className="text-xl font-bold text-slate-900">Limited Liability Partnership (LLP)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Best for agencies, family businesses, traders, and professional partnerships wanting lower annual filing overhead.
              </p>
              <ul className="text-xs text-slate-700 space-y-2 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2">✓ Min. 2 Designated Partners</li>
                <li className="flex items-center gap-2">✓ No statutory audit up to ₹40L turnover</li>
                <li className="flex items-center gap-2">✓ Tax-efficient profit distribution</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase">
                Solo Founders
              </span>
              <h3 className="text-xl font-bold text-slate-900">One Person Company (OPC)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tailored for solo founders who want full limited liability and corporate recognition with 100% ownership.
              </p>
              <ul className="text-xs text-slate-700 space-y-2 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2">✓ 1 Director &amp; 1 Nominee</li>
                <li className="flex items-center gap-2">✓ Separate corporate identity</li>
                <li className="flex items-center gap-2">✓ Seamless conversion to Pvt Ltd anytime</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Local FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold">
              <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
              Frequently Asked Questions
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              Panchkula Company Registration FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {localFaqs.map((faq, index) => (
              <div key={index} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-start gap-2">
                  <span className="text-blue-600 font-extrabold">Q.</span>
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 pl-5 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 p-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl text-white text-center space-y-4 shadow-xl">
            <h3 className="text-2xl font-bold">Start Your Panchkula Business With Confidence</h3>
            <p className="text-sm text-blue-100 max-w-xl mx-auto">
              Request an exact custom quotation covering Haryana stamp duty, DSC tokens, and MCA filing fees.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/917340743407?text=Hi%20Company%20Solutions,%20I%20need%20a%20quotation%20for%20company%20registration%20in%20Panchkula"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-white text-blue-600 font-bold text-sm hover:bg-blue-50 transition-colors"
              >
                Get Custom Quote via WhatsApp
              </a>
              <Link
                href="/services"
                className="px-6 py-3 rounded-xl bg-blue-800 text-white font-semibold text-sm hover:bg-blue-900 transition-colors"
              >
                Explore All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
