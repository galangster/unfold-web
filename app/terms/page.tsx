import type { Metadata } from "next";
import { SitePage } from "@/components/site-page";

export const metadata: Metadata = {
  title: "Terms of Service - Unfold",
  description: "Terms and conditions for using the Unfold app.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service - Unfold",
    description: "Terms and conditions for using the Unfold app.",
    url: "/terms",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <SitePage opening={<>
      <h1>Terms of Service</h1>
      <p className="opening-note">Last updated: February 13, 2026</p>
    </>}>

        
        <div className="legal">
          <p className="sheet-lead">
            Please read these Terms of Service (&quot;Terms&quot;) carefully before using the Unfold 
            mobile application and website (collectively, the &quot;Service&quot;). By accessing or using 
            the Service, you agree to be bound by these Terms.
          </p>

          <h2>
            1. Acceptance of Terms
          </h2>
          <p>
            By creating an account or using Unfold, you agree to these Terms and our Privacy Policy. 
            If you do not agree to these Terms, you may not use the Service.
          </p>

          <h2>
            2. Description of Service
          </h2>
          <p>
            Unfold is a devotional and spiritual journaling application that uses artificial 
            intelligence to generate personalized daily devotionals based on user preferences. 
            The Service includes features for reading devotionals, journaling reflections, 
            tracking spiritual progress, and accessing biblical content.
          </p>

          <h2>
            3. Account Registration
          </h2>
          <p>
            To use certain features of the Service, you must create an account. You agree to:
          </p>
          <ul className="points">
            <li>Provide accurate and complete information</li>
            <li>Maintain the security of your account credentials</li>
            <li>Accept responsibility for all activities under your account</li>
            <li>Notify us immediately of any unauthorized access</li>
          </ul>

          <h2>
            4. Subscription and Payments
          </h2>
          <p>
            Unfold offers both free and premium subscription plans. By purchasing a subscription:
          </p>
          <ul className="points">
            <li>You agree to pay all applicable fees</li>
            <li>Subscriptions automatically renew unless cancelled</li>
            <li>Cancellations must be made through the App Store</li>
            <li>Refunds are handled according to Apple&apos;s App Store policies</li>
          </ul>

          <h2>
            5. User Content
          </h2>
          <p>
            You retain ownership of any content you create in Unfold, including journal entries 
            and reflections. By using the Service, you grant us a limited license to store and 
            process your content solely for the purpose of providing the Service to you.
          </p>

          <h2>
            6. Acceptable Use
          </h2>
          <p>
            You agree not to:
          </p>
          <ul className="points">
            <li>Use the Service for any illegal purpose</li>
            <li>Attempt to gain unauthorized access to any part of the Service</li>
            <li>Interfere with or disrupt the Service or its infrastructure</li>
            <li>Reverse engineer or attempt to extract the source code</li>
            <li>Use the Service to generate content that is harmful, offensive, or inappropriate</li>
          </ul>

          <h2>
            7. Intellectual Property
          </h2>
          <p>
            Unfold and its original content, features, and functionality are owned by us and 
            are protected by copyright, trademark, and other intellectual property laws. 
            Biblical content is used in accordance with respective translation licenses.
          </p>

          <h2>
            8. AI-Generated Content
          </h2>
          <p>
            Unfold uses artificial intelligence to generate devotional content. While we strive 
            for accuracy and theological soundness:
          </p>
          <ul className="points">
            <li>AI-generated content should not replace personal Bible study</li>
            <li>We recommend verifying spiritual guidance with Scripture</li>
            <li>Content is generated for personal edification and not as professional pastoral advice</li>
          </ul>

          <h2>
            9. Disclaimer of Warranties
          </h2>
          <p>
            The Service is provided &quot;as is&quot; without warranties of any kind, either express or 
            implied. We do not warrant that the Service will be uninterrupted, secure, or error-free.
          </p>

          <h2>
            10. Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by law, we shall not be liable for any indirect, 
            incidental, special, consequential, or punitive damages resulting from your use 
            of or inability to use the Service.
          </p>

          <h2>
            11. Termination
          </h2>
          <p>
            We may terminate or suspend your account and access to the Service immediately, 
            without prior notice, for conduct that we believe violates these Terms or is 
            harmful to other users, us, or third parties. You may also delete your account 
            at any time.
          </p>

          <h2>
            12. Changes to Terms
          </h2>
          <p>
            We reserve the right to modify these Terms at any time. We will notify users of 
            significant changes through the app or via email. Continued use of the Service 
            after changes constitutes acceptance of the updated Terms.
          </p>

          <h2>
            13. Governing Law
          </h2>
          <p>
            These Terms shall be governed by the laws of the State of Hawaii, United States, 
            without regard to its conflict of law provisions.
          </p>

          <h2>
            14. Contact Information
          </h2>
          <p>
            If you have any questions about these Terms, please contact us at:
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a 
              href="mailto:support@unfoldapp.co" 
             
            >
              support@unfoldapp.co
            </a>
          </p>
        </div>

    </SitePage>
  );
}
