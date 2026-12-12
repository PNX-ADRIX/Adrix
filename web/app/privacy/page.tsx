import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/LegalPage';
import { EMAIL } from '@/lib/brand';

export const metadata: Metadata = {
  title: 'Privacy Policy — Adrix',
  description: 'How Adrix collects, uses and protects your personal data, and how to exercise your rights under India’s Digital Personal Data Protection Act, 2023.',
};

// Plain-language starting version. Have a lawyer review before relying on it.
const UPDATED = '12 December 2026';
const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const sections: LegalSection[] = [
  { id: 'who-we-are', title: 'Who we are', body: <>
    <p>Adrix (“Adrix”, “we”, “us”) is a digital marketing agency based in Nagpur, Maharashtra, India. This policy explains how we handle personal data collected through this website and when you contact us. It should be read with our <a href="/terms/">Terms of Use</a>.</p>
    <p>For the purposes of India’s Digital Personal Data Protection Act, 2023 (“DPDP Act”), Adrix is the Data Fiduciary for the personal data described here.</p>
  </> },
  { id: 'data-we-collect', title: 'Personal data we collect', body: <>
    <p>We only collect what we need. Depending on how you use the site, this may include:</p>
    <table><thead><tr><th>Where</th><th>What we collect</th></tr></thead><tbody>
      <tr><td>Contact form</td><td>Name, email address, phone number (if given), company, the services you are interested in, budget range and your message.</td></tr>
      <tr><td>Newsletter</td><td>Email address.</td></tr>
      <tr><td>WhatsApp, email or phone</td><td>Your name, number or email and anything you choose to share in the conversation.</td></tr>
      <tr><td>Automatically</td><td>Technical and usage data such as IP address, browser, device type and pages visited, collected through cookies and by our hosting, form and analytics providers.</td></tr>
    </tbody></table>
    <p>We do not ask for sensitive personal data such as passwords, bank or card details, health or biometric information. Please do not send it to us.</p>
  </> },
  { id: 'how-we-use-it', title: 'Why we use it', body: <>
    <ul>
      <li><strong>To reply to your enquiry</strong> and discuss a project or quote.</li>
      <li><strong>To deliver services</strong> if you become a client, under a separate proposal or agreement.</li>
      <li><strong>To send our newsletter</strong>, only if you subscribed. Every email has an unsubscribe link.</li>
      <li><strong>To keep the website secure</strong> and prevent spam and misuse.</li>
      <li><strong>To understand site usage</strong> through analytics, so we can improve the site and our marketing.</li>
      <li><strong>To meet legal obligations</strong>, such as tax and accounting records for clients.</li>
    </ul>
    <p>We do not sell your personal data, and we do not use it for purposes unrelated to the reason you gave it to us.</p>
  </> },
  { id: 'consent', title: 'Consent and withdrawing it', body: <>
    <p>By submitting a form or subscribing, you consent to us using your data for the purpose shown. You can withdraw consent at any time, as easily as you gave it: click “unsubscribe” in any newsletter, or email {mail}. Withdrawing consent does not affect anything we did lawfully before, but we may no longer be able to respond to your enquiry or provide a service.</p>
  </> },
  { id: 'sharing', title: 'Who we share it with', body: <>
    <p>We share personal data only with service providers who process it for us (“Data Processors”) under their own security and privacy terms:</p>
    <ul>
      <li><strong>Web3Forms</strong>: delivers contact form messages to our inbox.</li>
      <li><strong>Mailchimp (Intuit)</strong>: stores newsletter subscribers and sends our emails.</li>
      <li><strong>Google (Gmail)</strong>: our business email.</li>
      <li><strong>Meta (WhatsApp)</strong>: if you message us on WhatsApp.</li>
      <li><strong>Google (Tag Manager &amp; Analytics)</strong>: measures site visits, as explained under Cookies.</li>
      <li><strong>Our website host</strong>: serves this site and keeps basic access logs.</li>
    </ul>
    <p>We may also disclose data if required by law, a court order or a government authority, or to protect our rights. Some of these providers store data outside India, for example in the United States. Such transfers are made as permitted under the DPDP Act.</p>
  </> },
  { id: 'cookies', title: 'Cookies', body: <>
    <p>We use <strong>Google Tag Manager</strong> and <strong>Google Analytics</strong> to understand how visitors use this site: for example which pages are read, how people arrive (search, social media, WhatsApp) and the type of device used. These tools set cookies and collect data such as your IP address, browser and pages visited. Google processes this data for us, and it may be stored outside India. We use it only in aggregate to improve the site and our marketing, and we do not use it to identify you.</p>
    <p>You can block or delete cookies in your browser settings, or install Google’s <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Analytics opt-out add-on</a>.</p>
  </> },
  { id: 'retention', title: 'How long we keep it', body: <>
    <ul>
      <li>Enquiries that do not lead to work: up to 12 months, then deleted.</li>
      <li>Newsletter subscribers: until you unsubscribe.</li>
      <li>Client records: for as long as the work lasts, plus any period required by Indian tax and accounting law.</li>
    </ul>
    <p>When data is no longer needed, we delete it or make it anonymous.</p>
  </> },
  { id: 'security', title: 'How we protect it', body: <>
    <p>We use reasonable security safeguards, including secure (HTTPS) connections, trusted providers and limited access within our team. No method of transmission or storage is completely secure, so we cannot guarantee absolute security. If a personal data breach affects you, we will inform you and the Data Protection Board of India as the law requires.</p>
  </> },
  { id: 'your-rights', title: 'Your rights', body: <>
    <p>Under the DPDP Act you have the right to:</p>
    <ul>
      <li><strong>Access</strong> a summary of the personal data we hold about you and how we use it.</li>
      <li><strong>Correct or update</strong> data that is inaccurate or incomplete.</li>
      <li><strong>Erase</strong> data we no longer need to keep.</li>
      <li><strong>Withdraw consent</strong> at any time.</li>
      <li><strong>Nominate</strong> another person to exercise these rights if you die or become unable to.</li>
      <li><strong>Raise a grievance</strong> with us, and if unresolved, complain to the Data Protection Board of India.</li>
    </ul>
    <p>To use any of these rights, email {mail} with the subject “Privacy request”. We may ask you to confirm your identity.</p>
  </> },
  { id: 'children', title: 'Children', body: <>
    <p>This website and our services are meant for businesses and adults. We do not knowingly collect personal data from anyone under 18. If you believe a child has sent us their data, email us and we will delete it.</p>
  </> },
  { id: 'third-party-links', title: 'Links to other websites', body: <>
    <p>Our site links to other websites and platforms, such as Instagram, LinkedIn, Behance and WhatsApp. Their privacy practices are their own, so please read their policies.</p>
  </> },
  { id: 'grievance', title: 'Grievance Officer and contact', body: <>
    <p>If you have a question or complaint about your personal data, contact our Grievance Officer:</p>
    <p><strong>Animesh Tajne</strong>, Founder &amp; CEO, Adrix<br />Nagpur, Maharashtra, India<br />Email: {mail}</p>
    <p>We will acknowledge your message promptly and aim to resolve it within 30 days.</p>
  </> },
  { id: 'changes', title: 'Changes to this policy', body: <>
    <p>We may update this policy as our services or the law change. The “Last updated” date at the top shows the latest version. If a change is significant, we will highlight it on this page.</p>
  </> },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated={UPDATED}
      summary={<p><strong>In short:</strong> we collect only what you send us through our forms, newsletter or messages; we use it to reply, work with you and send emails you asked for; we never sell it; and you can ask us to see, correct or delete it at any time by emailing {mail}.</p>}
      sections={sections}
    />
  );
}
