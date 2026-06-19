import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/siteData";

export const metadata = {
  title: "Terms of Service | ZeroOn Tech",
  description:
    "The terms and conditions that govern your use of the ZeroOn Tech website and the engagement of our software services.",
};

export default function TermsOfService() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="June 18, 2026"
      intro="Please read these terms carefully before using our website or engaging our services."
    >
      <h2>Acceptance of Terms</h2>
      <p>
        By accessing or using the <strong>ZeroOn Tech</strong> website (the &quot;Site&quot;) and
        the services offered by ZeroOn Tech (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), you
        agree to be bound by these Terms of Service. If you do not agree, please do not use the Site
        or our services.
      </p>

      <h2>Our Services</h2>
      <p>
        ZeroOn Tech provides software products and services, including but not limited to
        cloud-based POS systems for restaurants and retail, e-commerce website development, custom
        software and ERP solutions, event management platforms, and AI &amp; ML solutions. Specific
        deliverables, timelines, pricing, and support terms for any engagement are defined in a
        separate written proposal or agreement between you and us.
      </p>

      <h2>Use of the Website</h2>
      <p>You agree to use the Site lawfully and not to:</p>
      <ul>
        <li>Attempt to gain unauthorized access to the Site or its systems</li>
        <li>Use the Site in any way that could damage, disable, or impair it</li>
        <li>Copy, reproduce, or republish our content without permission</li>
        <li>Submit false, misleading, or unlawful information through our forms</li>
      </ul>

      <h2>Quotes, Pricing &amp; Consultations</h2>
      <p>
        Indicative pricing shown on the Site (for example, POS plans starting at ₹500/month per
        store) is provided for general guidance and may change. Final pricing is confirmed in your
        individual proposal. Free consultations carry no obligation to purchase.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        All content on this Site — including text, graphics, logos, the ZeroOn Tech name, and design
        — is the property of ZeroOn Tech or its licensors and is protected by applicable laws.
        Ownership of custom work delivered to clients is governed by the terms of the relevant
        project agreement.
      </p>

      <h2>Portfolio, Case Studies &amp; Client References</h2>
      <p>
        Projects referenced on this Site (such as Yourphotos.in and the Trikayafit event platform)
        are presented to illustrate our capabilities. Trademarks, brand names, and content
        belonging to those businesses remain the property of their respective owners.
      </p>

      <h2>Third-Party Links</h2>
      <p>
        The Site contains links to external websites operated by third parties. We are not
        responsible for the content, policies, or practices of those websites, and following them is
        at your own discretion.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        The Site and its content are provided on an &quot;as is&quot; basis. To the fullest extent
        permitted by law, ZeroOn Tech shall not be liable for any indirect, incidental, or
        consequential damages arising from your use of the Site. Any performance figures or results
        mentioned reflect specific past projects and are not a guarantee of future outcomes.
      </p>

      <h2>Governing Law</h2>
      <p>
        These Terms are governed by and construed in accordance with the laws of India, and any
        disputes shall be subject to the jurisdiction of the courts in India.
      </p>

      <h2>Changes to These Terms</h2>
      <p>
        We may revise these Terms from time to time. Continued use of the Site after changes are
        posted constitutes acceptance of the updated Terms.
      </p>

      <h2>Contact Us</h2>
      <p>
        Questions about these Terms? Email{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a> or call {contact.phone}.
      </p>
    </LegalPage>
  );
}
