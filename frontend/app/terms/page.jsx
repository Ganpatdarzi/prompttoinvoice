import Link from "next/link";

export const metadata = {
  title: "Terms of Service - PromptToInvoice",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-indigo-600 hover:text-indigo-700">
          ← Back to home
        </Link>
        <h1 className="mt-6 text-4xl font-bold text-gray-900">Terms of Service</h1>
        <p className="mt-3 text-gray-600">
          These terms govern your use of PromptToInvoice.
        </p>

        <div className="mt-10 space-y-8 text-gray-700 leading-7">
          <section>
            <h2 className="text-xl font-semibold text-gray-900">Use of the service</h2>
            <p className="mt-2">
              PromptToInvoice helps you create and manage invoices. You are responsible for the
              accuracy of invoice details, tax calculations, customer information, and compliance
              with applicable laws in Pakistan or any other jurisdiction where you operate.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Accounts</h2>
            <p className="mt-2">
              Keep your login credentials secure. You are responsible for activity under your
              account.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">AI-generated content</h2>
            <p className="mt-2">
              AI-generated invoice drafts are provided as assistance only. Always review amounts,
              tax rates, client details, and invoice numbers before sending or saving an invoice.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Availability</h2>
            <p className="mt-2">
              The service is provided on an &quot;as is&quot; basis. Features may change or be
              unavailable from time to time.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Contact</h2>
            <p className="mt-2">
              For questions about these terms, contact the site administrator.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
