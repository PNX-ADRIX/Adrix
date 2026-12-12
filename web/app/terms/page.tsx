import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/LegalPage';
import { EMAIL } from '@/lib/brand';

export const metadata: Metadata = {
  title: 'Terms of Use — Adrix',
  description: 'The terms that apply when you use the Adrix website, and how client work is agreed.',
};

// Plain-language starting version. Have a lawyer review before relying on it.
const UPDATED = '12 December 2026';
const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const sections: LegalSection[] = [
  { id: 'acceptance', title: 'About these terms', body: <>
    <p>These terms apply to your use of this website, run by Adrix, a digital marketing agency based in Nagpur, Maharashtra, India. By using the site you agree to them. If you do not agree, please do not use the site. Our <a href="/privacy/">Privacy Policy</a> explains how we handle personal data.</p>
  </> },
  { id: 'client-work', title: 'Client work is agreed separately', body: <>
    <p>This website describes our services, prices and past work for information only. It is not an offer or a contract. Any project or retainer is governed by a written proposal, quotation or agreement between you and Adrix, which sets out the scope, fees, timelines, payment terms and ownership of the work. If that agreement conflicts with these terms, the agreement wins.</p>
    <p>Prices on the Pricing page are starting prices in Indian rupees, exclude GST, and may change. Ad spend, domains, hosting, deployment and other third-party costs are billed separately at cost.</p>
  </> },
  { id: 'using-the-site', title: 'Using the site', body: <>
    <p>You may browse the site and share links to it. Please do not:</p>
    <ul>
      <li>use the site for anything unlawful, misleading or harmful;</li>
      <li>send spam, malware or false information through our forms;</li>
      <li>try to break, overload or gain unauthorised access to the site or its systems;</li>
      <li>scrape or copy the site’s content in bulk.</li>
    </ul>
  </> },
  { id: 'intellectual-property', title: 'Our content', body: <>
    <p>The Adrix name, logo, website design, text, graphics and code belong to Adrix or are used with permission. You may not copy, modify or reuse them without our written consent. Client names, logos and work are shown with permission and remain the property of their owners.</p>
  </> },
  { id: 'your-submissions', title: 'What you send us', body: <>
    <p>When you contact us, you confirm that the information is accurate and that you are allowed to share it. Ideas or briefs you send before an agreement are treated as confidential and used only to discuss working together.</p>
  </> },
  { id: 'results', title: 'Results and case studies', body: <>
    <p>Case studies and figures on this site describe results achieved for specific clients. Marketing results depend on many factors outside our control, such as the market, budget, product and platform changes, so past results do not guarantee future ones.</p>
  </> },
  { id: 'third-party', title: 'Third-party links and services', body: <>
    <p>The site links to and uses third-party services, including WhatsApp, Instagram, LinkedIn, Behance, Web3Forms and Mailchimp. We are not responsible for their content, availability or terms.</p>
  </> },
  { id: 'disclaimer', title: 'Disclaimer', body: <>
    <p>We work to keep this site accurate and available, but it is provided “as is”. We do not promise it will always be error-free or uninterrupted, and content may change without notice.</p>
  </> },
  { id: 'liability', title: 'Limitation of liability', body: <>
    <p>To the extent the law allows, Adrix is not liable for any indirect or consequential loss, or loss of profit, data or business, arising from your use of this website. Nothing in these terms limits liability that cannot be limited under Indian law.</p>
  </> },
  { id: 'changes', title: 'Changes to these terms', body: <>
    <p>We may update these terms from time to time. The “Last updated” date at the top shows the current version. Continuing to use the site after a change means you accept the updated terms.</p>
  </> },
  { id: 'law', title: 'Governing law', body: <>
    <p>These terms are governed by the laws of India. Any dispute will be subject to the exclusive jurisdiction of the courts in Nagpur, Maharashtra.</p>
  </> },
  { id: 'contact', title: 'Contact', body: <>
    <p>Questions about these terms? Email {mail}.</p>
  </> },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      updated={UPDATED}
      summary={<p><strong>In short:</strong> use this site fairly, don’t copy our work, and remember that any project with us is agreed in a separate written proposal. Prices are in rupees and exclude GST. Indian law applies, with courts in Nagpur.</p>}
      sections={sections}
    />
  );
}
