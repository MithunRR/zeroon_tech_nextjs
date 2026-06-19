import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/siteData";

export const metadata = {
  title: "Disclaimer | ZeroOn Tech",
  description:
    "Important disclaimers regarding the information, performance figures, testimonials, and external links presented on the ZeroOn Tech website.",
};

export default function Disclaimer() {
  return (
    <LegalPage
      title="Disclaimer"
      updated="June 18, 2026"
      intro="The information on this website is provided for general informational purposes only."
    >
      <h2>General Information</h2>
      <p>
        The content on the <strong>ZeroOn Tech</strong> website is published in good faith and for general
        information only. While we strive to keep it accurate and up to date, ZeroOn Tech makes no
        representations or warranties of any kind, express or implied, about the completeness,
        accuracy, reliability, or availability of the website or the information it contains.
      </p>

      <h2>Performance &amp; Results</h2>
      <p>
        Figures and outcomes mentioned on the Site — such as a 95% cost reduction, 10x performance
        improvement, or other metrics — relate to specific projects under particular conditions.
        They are illustrative and should <strong>not</strong> be taken as a guarantee that similar
        results will be achieved for every client or project.
      </p>

      <h2>Testimonials</h2>
      <p>
        Testimonials and reviews shown on the Site reflect the personal experiences and opinions of
        individual clients. Results vary from one business to another, and these testimonials are
        not a guarantee that you will achieve the same outcomes.
      </p>

      <h2>Professional Advice</h2>
      <p>
        Nothing on this Site constitutes professional, legal, financial, or technical advice. You
        should obtain advice specific to your circumstances before making decisions based on the
        information provided here.
      </p>

      <h2>External Links</h2>
      <p>
        This website may contain links to external sites, including portfolio projects such as
        Yourphotos.in and the Trikayafit event platform. These links are provided for convenience
        and reference. ZeroOn Tech has no control over the content or availability of those sites and
        accepts no responsibility for them.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        Any reliance you place on the information on this Site is strictly at your own risk.
        ZeroOn Tech will not be liable for any loss or damage arising from the use of this website or
        its content.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions about this disclaimer, please email{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a> or call {contact.phone}.
      </p>
    </LegalPage>
  );
}
