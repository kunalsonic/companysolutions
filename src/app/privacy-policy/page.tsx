import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Company Solutions India",
  description:
    "Privacy Policy for Company Solutions (companysolutions.in). Learn how we collect, protect, and use consultation and KYC details for MCA, ROC, GST, and trademark filings.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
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
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Data Protection & Privacy</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: December 2026 &bull; Applicable to www.companysolutions.in
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-slate-700">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Who We Are</h2>
            <p>
              <strong>Company Solutions</strong> (operated at{" "}
              <span className="text-blue-700 font-medium">https://www.companysolutions.in</span>) is a private corporate registration, secretarial, and compliance advisory firm headquartered at 401, Ground Floor, Savitry Tower, VIP Road, Zirakpur, Mohali, Punjab 140603, India. We are not affiliated with the Ministry of Corporate Affairs (MCA) or any government authority.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Information We Collect</h2>
            <p>When you request a custom quote, consultation, or submit an inquiry on our website, we may collect:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Contact details such as your full name, phone / WhatsApp number, email address, and city/state.</li>
              <li>Business inquiry details such as your proposed company or brand name and requested service.</li>
              <li>Technical analytics data (cookies, browser type, device type, and page visits) via Google Analytics to improve website performance and ad relevance.</li>
              <li>If you formally engage our services, statutory KYC documents (PAN, Aadhaar, address proofs, utility bills, photographs) strictly necessary for filing applications with government portals such as MCA V3, GSTN, IP India, or Income Tax.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To respond to your consultation inquiry and provide a customized fee quotation.</li>
              <li>To check proposed company name or trademark availability.</li>
              <li>To prepare, verify, and submit statutory filings on authorized portals on your behalf upon engagement.</li>
              <li>To communicate filing milestones via phone, email, or WhatsApp.</li>
            </ul>
            <p className="pt-1">
              <strong>We never sell, rent, or trade your personal phone number, email address, or KYC documents to third-party marketers or spam agencies.</strong>
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Cookies & Advertising Analytics</h2>
            <p>
              Our website uses cookies and Google Analytics / Google Ads measurement tags to understand visitor interactions, measure consultation form submissions, and deliver relevant local service information. You may disable cookies in your browser settings at any time.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">5. Data Security & Retention</h2>
            <p>
              All website communications are encrypted via HTTPS/SSL. Client KYC documents shared during incorporation or compliance engagements are handled strictly by authorized professionals on a need-to-know basis and retained only as required for statutory records or client support.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">6. Contact for Privacy Requests</h2>
            <p>
              To request correction or deletion of your inquiry data, please contact us at{" "}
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
