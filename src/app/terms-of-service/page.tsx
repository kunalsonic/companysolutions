import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Company Solutions India",
  description:
    "Terms of Service governing corporate registration, ROC compliance, GST, and trademark advisory engagements with Company Solutions (companysolutions.in).",
  alternates: {
    canonical: "/terms-of-service",
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-8">
        <div className="space-y-3 border-b border-slate-100 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
          <div className="flex items-center gap-2 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <FileText className="w-4 h-4" />
            <span>Client Engagement Terms</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: December 2026 &bull; Company Solutions (www.companysolutions.in)
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-slate-700">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Nature of Services & Non-Government Disclaimer</h2>
            <p>
              Company Solutions is a private corporate advisory and secretarial consultancy practice located at 401, Ground Floor, Savitry Tower, VIP Road, Zirakpur, Mohali, Punjab 140603. We assist clients with documentation, drafting, and online filings before statutory authorities through qualified Company Secretaries, Chartered Accountants, and professionals. We are not a government department or an official portal of the Ministry of Corporate Affairs (MCA).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Scope of Work & Quotations</h2>
            <p>
              Every engagement begins with an initial consultation and a written custom quotation outlining professional advisory fees, estimated government/stamp duty charges (which vary by state and authorized capital), and Class-3 DSC token costs where applicable. Work commences upon written confirmation and advance fee settlement.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Client Responsibilities</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Clients must provide accurate, genuine, and complete KYC documents, address proofs, and declarations.</li>
              <li>Prompt OTP verification and video KYC completion are required from directors/partners to avoid delays in DSC generation and MCA submissions.</li>
              <li>Company name approval and trademark registration remain subject to examination and approval by the Registrar of Companies (ROC) / Trademark Registry under applicable Indian statutes.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Timelines & Portal Dependencies</h2>
            <p>
              Indicative incorporation timelines (such as 7–10 working days) assume timely document submission and normal functioning of government portals (MCA V3, Income Tax, GSTN, IP India). Delays arising from portal downtime, ROC resubmissions, or incomplete client documentation are beyond our control, though our team actively resolves queries at the earliest.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">5. Governing Law & Jurisdiction</h2>
            <p>
              These terms are governed by the laws of India, with exclusive jurisdiction vested in the competent courts at Mohali / Chandigarh. For queries, email{" "}
              <a href="mailto:info@companysolutions.in" className="text-blue-600 font-semibold hover:underline">
                info@companysolutions.in
              </a>{" "}
              or call{" "}
              <a href="tel:+917340743407" className="text-blue-600 font-semibold hover:underline">
                +91 73407 43407
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
