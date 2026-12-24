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
    <SitePage opening={<>
      <h1>Support</h1>
      <p className="opening-lead">We&apos;re here to help you on your spiritual journey.</p>
    </>}>

        <section>
          <h2>Email Support</h2>
          <a href="mailto:support@unfoldapp.co" className="big-link">support@unfoldapp.co</a>
          <p>Get a response within 24-48 hours</p>
        </section>

        <section>
        <h2 id="faq">
          Frequently Asked Questions
        </h2>

        <div className="answers">
          <div>
            <h3>
              How do I restore my subscription?
            </h3>
            <p>
              Open the Unfold app, go to Settings, and tap &quot;Restore Purchases.&quot; 
              Make sure you&apos;re signed in with the same Apple ID used for the original purchase.
            </p>
          </div>

          <div>
            <h3>
              Can I use Unfold on multiple devices?
            </h3>
            <p>
              Gift ownership and gift access can be recovered on another device with Sign in
              with Apple. Your devotional content is separate: it belongs to the install on
              one device and does not follow gift sign-in. Our server copy can restore your
              devotionals and journal entries after a reinstall on that same device. An Apple
              device transfer or encrypted backup restore can also carry your content to a new phone.
            </p>
          </div>

          <div>
            <h3>
              Is my journal data private?
            </h3>
            <p>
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
            <h3>
              How do I cancel my subscription?
            </h3>
            <p>
              Subscriptions are managed through the App Store. Open Settings on your iPhone, 
              tap your name, then Subscriptions, and select Unfold to manage or cancel.
            </p>
          </div>

          <div>
            <h3>
              What Bible translations are available?
            </h3>
            <p>
              Unfold currently supports the Berean Standard Bible (BSB) and the King
              James Version (KJV). We&apos;re working to add more translations in future updates.
            </p>
          </div>

          <div>
            <h3>
              The app crashed / I found a bug
            </h3>
            <p>
              We&apos;re sorry for the trouble! Please email us at{" "}
              <a href="mailto:support@unfoldapp.co">
                support@unfoldapp.co
              </a>{" "}
              with details about what happened, and we&apos;ll get it fixed as soon as possible.
            </p>
          </div>
        </div>

        </section>

        <section>
          <h2>
            Still need help?
          </h2>
          <p>
            Our team is ready to assist you with any questions or issues.
          </p>
          <a href="mailto:support@unfoldapp.co" className="site-get">Contact Support</a>
        </section>

    </SitePage>
  );
}
