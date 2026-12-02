import type { Metadata } from "next";
import Link from "next/link";
import { RotateCcw, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Company Solutions India",
  description:
    "Transparent Refund and Cancellation Policy for corporate registration, DSC, MCA filing, and advisory services provided by Company Solutions.",
  alternates: {
    canonical: "/refund-policy",
  },
};

export default function RefundPolicyPage() {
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
          <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-wider">
            <RotateCcw className="w-4 h-4" />
            <span>Transparent Billing</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Refund & Cancellation Policy
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: December 2026 &bull; Company Solutions (www.companysolutions.in)
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-slate-700">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Eligibility for Cancellation & Refund</h2>
            <p>
              At Company Solutions, we strive for complete client satisfaction. If you decide to cancel an engagement <strong>before</strong> any professional drafting, Digital Signature Certificate (DSC) application, or government filing has been initiated, you may request a refund or credit adjustment toward another service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Non-Refundable Statutory & Third-Party Fees</h2>
            <p>Once initiated or remitted, the following charges cannot be refunded as they are paid directly to government authorities or certifying agencies:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Government filing fees paid to the MCA, ROC, Trademark Registry, or GST portal.</li>
              <li>State Stamp Duty charges paid during MOA/AOA or LLP Agreement execution.</li>
              <li>Class-3 Digital Signature Certificate (DSC) issuance and e-token charges once processed.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Partial Work Performed</h2>
            <p>
              Where professional drafting (such as MOA, AOA, LLP deed, or RUN name application) has already been completed or submitted, an administrative and professional fee deduction proportional to the milestone completed will apply before processing any balance refund.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Requesting a Refund</h2>
            <p>
              Please email your invoice reference and reason for cancellation to{" "}
              <a href="mailto:info@companysolutions.in" className="text-blue-600 font-semibold hover:underline">
                info@companysolutions.in
              </a>{" "}
              or speak with our support desk at{" "}
              <a href="tel:+917340743407" className="text-blue-600 font-semibold hover:underline">
                +91 73407 43407
              </a>
              . Approved refunds are processed within 7–10 business days via the original payment method.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
