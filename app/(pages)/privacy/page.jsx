import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/siteData";

export const metadata = {
  title: "Privacy Policy | ZeroOn Tech",
  description:
    "How ZeroOn Tech collects, uses, and protects the personal information you share with us through our website and contact form.",
};

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="June 18, 2026"
      intro="Your privacy matters to us. This policy explains what information ZeroOn Tech collects and how we use and protect it."
    >
      <h2>Introduction</h2>
      <p>
        ZeroOn Tech (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates this website{" "}
        (the <strong>ZeroOn Tech</strong> website). This Privacy Policy describes how we collect, use, and
        safeguard your information when you visit our website or get in touch with us about our
        services, including cloud-based POS systems, e-commerce development, custom software, event
        management platforms, and AI &amp; ML solutions.
      </p>

      <h2>Information We Collect</h2>
      <p>
        We only collect information you choose to provide. When you submit our contact form, we
        collect:
      </p>
      <ul>
        <li>Your first and last name</li>
        <li>Your email address</li>
        <li>Your phone number</li>
        <li>The service you are interested in</li>
        <li>Any details you include in your message</li>
      </ul>
      <p>
        We may also collect limited, non-identifying technical information automatically (such as
        browser type and general usage data) through our hosting provider to keep the site secure
        and running smoothly.
      </p>

      <h2>How We Use Your Information</h2>
      <p>We use the information you provide to:</p>
      <ul>
        <li>Respond to your enquiries and provide free consultations</li>
        <li>Understand your project requirements and prepare proposals</li>
        <li>Communicate with you about our services</li>
        <li>Improve our website and offerings</li>
      </ul>
      <p>
        We do <strong>not</strong> sell, rent, or trade your personal information to third parties.
      </p>

      <h2>Third-Party Services</h2>
      <p>
        To operate our website and process enquiries, we rely on trusted third-party services that
        may handle your data on our behalf:
      </p>
      <ul>
        <li>
          <strong>Formspree</strong> — processes and delivers contact-form submissions to us.
        </li>
        <li>
          <strong>Our hosting provider</strong> — serves and secures the website.
        </li>
      </ul>
      <p>
        These providers process your information solely to deliver their service and are bound by
        their own privacy commitments.
      </p>

      <h2>Cookies</h2>
      <p>
        Our website uses minimal cookies and similar technologies that may be required for basic
        functionality and security. We do not use cookies to build advertising profiles.
      </p>

      <h2>Data Retention &amp; Security</h2>
      <p>
        We retain enquiry information only for as long as necessary to respond to and serve you, and
        we take reasonable technical and organizational measures to protect it against unauthorized
        access, loss, or misuse.
      </p>

      <h2>Your Rights</h2>
      <p>
        You may request access to, correction of, or deletion of the personal information you have
        shared with us at any time by contacting us at{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Any changes will be posted on this page
        with an updated revision date.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please email{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a> or call {contact.phone}.
      </p>
    </LegalPage>
  );
}
