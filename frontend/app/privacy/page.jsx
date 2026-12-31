import Link from "next/link";

export const metadata = {
  title: "Privacy Policy - PromptToInvoice",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-indigo-600 hover:text-indigo-700">
          ← Back to home
        </Link>
        <h1 className="mt-6 text-4xl font-bold text-gray-900">Privacy Policy</h1>
        <p className="mt-3 text-gray-600">
          This policy explains what data PromptToInvoice stores and why.
        </p>

        <div className="mt-10 space-y-8 text-gray-700 leading-7">
          <section>
            <h2 className="text-xl font-semibold text-gray-900">Information you provide</h2>
            <p className="mt-2">
              When you use the app, you may provide account details (name, email), business
              profile details, client details, invoice content, and uploaded images such as logos,
              stamps, or signatures.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">How data is used</h2>
            <p className="mt-2">
              Your data is used to authenticate your account, generate and store invoices, show
              your business profile, and render invoice previews. AI prompts you submit are sent to
              the configured AI provider to generate invoice drafts.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Storage</h2>
            <p className="mt-2">
              Account and invoice data is stored in the application database. Uploaded images are
              stored on the server and served only to authenticated requests.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Your responsibility</h2>
            <p className="mt-2">
              Do not upload sensitive information you do not have permission to store. Review
              invoices before sharing them with clients.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900">Contact</h2>
            <p className="mt-2">
              For privacy-related requests, contact the site administrator.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
