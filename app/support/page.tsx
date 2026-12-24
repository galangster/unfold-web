import type { Metadata } from "next";
import { SitePage } from "@/components/site-page";

export const metadata: Metadata = {
  title: "Support - Unfold",
  description: "Get help with Unfold. Contact our support team for assistance.",
  alternates: { canonical: "/support" },
  openGraph: {
    title: "Support - Unfold",
    description: "Get help with Unfold. Contact our support team for assistance.",
    url: "/support",
    type: "website",
  },
};

export default function SupportPage() {
  return (
    <SitePage>

        <h1 className="mb-6">
          Support
        </h1>
        <p className="text-lg text-muted-foreground mb-12">
          We&apos;re here to help you on your spiritual journey.
        </p>

        <div className="mb-16 border-y border-border py-8">
          <h2 className="mb-2">Email Support</h2>
          <a href="mailto:support@unfoldapp.co" className="inline-flex min-h-11 items-center text-xl text-gold-accent underline underline-offset-4">support@unfoldapp.co</a>
          <p className="text-muted-foreground">Get a response within 24-48 hours</p>
        </div>

        {/* FAQ Section */}
        <h2 id="faq" className="mb-8">
          Frequently Asked Questions
        </h2>

        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              How do I restore my subscription?
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              Open the Unfold app, go to Settings, and tap &quot;Restore Purchases.&quot; 
              Make sure you&apos;re signed in with the same Apple ID used for the original purchase.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Can I use Unfold on multiple devices?
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              Gift ownership and gift access can be recovered on another device with Sign in
              with Apple. Your devotional content is separate: it belongs to the install on
              one device and does not follow gift sign-in. Our server copy can restore your
              devotionals and journal entries after a reinstall on that same device. An Apple
              device transfer or encrypted backup restore can also carry your content to a new phone.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Is my journal data private?
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              Your journal stays on your device and is also backed up to our own server so it is
              not lost. That backup is encrypted in transit but it is not end-to-end encrypted,
              so we are technically able to read it. We access it only to run, debug and support
              the service, and we never sell it or share it with advertisers. What you
              write is sent to an AI model when we write your next devotional, when you message
              your companion, and when you tap &quot;Go Deeper&quot; on a journal entry. The
              privacy policy lists what each one sends.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              How do I cancel my subscription?
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              Subscriptions are managed through the App Store. Open Settings on your iPhone, 
              tap your name, then Subscriptions, and select Unfold to manage or cancel.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              What Bible translations are available?
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              Unfold currently supports the Berean Standard Bible (BSB) and the King
              James Version (KJV). We&apos;re working to add more translations in future updates.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              The app crashed / I found a bug
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              We&apos;re sorry for the trouble! Please email us at{" "}
              <a href="mailto:support@unfoldapp.co" className="text-gold-accent underline underline-offset-4">
                support@unfoldapp.co
              </a>{" "}
              with details about what happened, and we&apos;ll get it fixed as soon as possible.
            </p>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-muted text-center">
          <h2 className="text-xl mb-3">
            Still need help?
          </h2>
          <p className="text-muted-foreground mb-6">
            Our team is ready to assist you with any questions or issues.
          </p>
          <a 
            href="mailto:support@unfoldapp.co"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            Contact Support
          </a>
        </div>

    </SitePage>
  );
}
