import type { Metadata } from 'next';
import Link from 'next/link';
import LegalLayout from '../components/LegalLayout';
import { company } from '../lib/company';
import { pageMetadata } from '../lib/metadata';
import { ROUTES } from '../lib/routes';

export const metadata: Metadata = pageMetadata(
  'Privacy Policy',
  'Margadeshaka privacy policy: what data we collect, how we use it, and your rights.',
  ROUTES.privacy,
);

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" path={ROUTES.privacy} lastUpdated="December 27, 2026">
      <p>
        Margadeshaka (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) respects your privacy. This policy describes
        what information we collect when you visit <a href="https://margadeshaka.com">margadeshaka.com</a> or
        use our products, how we use it, and the choices you have.
      </p>
      <p>
        The Sakha app has its own privacy policy. For Sakha, the{' '}
        <Link href={ROUTES.sakhaPrivacy}>Sakha Privacy Policy</Link> applies instead of this page.
      </p>

      <h2 data-reveal="up">1. Information We Collect</h2>

      <h3>Information you provide directly</h3>
      <ul>
        <li><strong>Account information:</strong> name, email, and password when you sign up for our products.</li>
        <li><strong>Conversations and feedback</strong> with our AI companions, used to provide the service and improve responses.</li>
      </ul>

      <h3>Information collected automatically</h3>
      <ul>
        <li><strong>Usage data:</strong> pages visited, features used, approximate location (city-level).</li>
        <li><strong>Device data:</strong> browser, operating system, IP address.</li>
        <li><strong>Cookies and analytics:</strong> we use Google Analytics to understand aggregate site usage. We do not use advertising or cross-site tracking cookies.</li>
      </ul>

      <h2 data-reveal="up">2. How We Use Information</h2>
      <ul>
        <li>Provide, maintain, and improve our products.</li>
        <li>Personalize AI responses based on your emotional context, preferences, and feedback.</li>
        <li>Send important service notices (security, account, policy changes).</li>
        <li>Detect and prevent fraud and abuse.</li>
      </ul>

      <h2 data-reveal="up">3. How We Share Information</h2>
      <p>We do not sell or rent your personal information. We share data only with:</p>
      <ul>
        <li><strong>Service providers</strong> who run our infrastructure: Google Cloud / Firebase (website and application hosting, AI processing), Google Analytics (aggregate site usage), Resend (transactional email).</li>
        <li><strong>Legal authorities</strong> when required by law or to protect rights and safety.</li>
      </ul>

      <h2 data-reveal="up">4. AI Processing</h2>
      <p>
        Conversations with our AI companions are sent to a third-party cloud AI provider for response generation.
        Today that provider is Google Cloud&apos;s Vertex AI, which processes this data under its commitment that
        customer prompts and responses are not used to train its models. We may change AI provider as our products
        evolve; this section names the provider we use today.
      </p>

      <h2 data-reveal="up">5. Your Rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Access the personal data we hold about you.</li>
        <li>Correct or update inaccurate information.</li>
        <li>Delete your account and associated data.</li>
        <li>Ask for a copy of your data.</li>
        <li>Opt out of non-essential communications.</li>
      </ul>
      <p>
        To exercise any of these rights, email <a href="mailto:contact@margadeshaka.com">contact@margadeshaka.com</a>.
      </p>

      <h2 data-reveal="up">6. Data Retention</h2>
      <p>
        We retain your account and profile data for as long as your account is active. When you delete your
        account, we delete your personal data from our live systems. Backup copies can remain for a time, and we
        keep what the law requires us to keep.
      </p>

      <h2 data-reveal="up">7. Security</h2>
      <p>
        We use HTTPS everywhere, encrypted databases, JWT-based authentication, and rate limiting on sensitive
        endpoints. No method is 100% secure, but we work to protect your data. If a breach puts your data at
        risk, we will tell the people affected without undue delay, as the law requires.
      </p>

      <h2 data-reveal="up">8. Children&apos;s Privacy</h2>
      <p>
        Our website and products are not directed to children under 13 (or 16 in some jurisdictions). Some
        products set a higher minimum age in their own terms. We do not knowingly collect data from children. If you believe a child has provided us data, contact us and we will delete it.
      </p>

      <h2 data-reveal="up">9. Changes to This Policy</h2>
      <p>
        We may update this policy. Material changes will be communicated by email or in-product notice. The
        &quot;Last updated&quot; date at the top reflects the most recent version.
      </p>

      <h2 data-reveal="up">10. Contact</h2>
      <p>
        Questions or requests: <a href="mailto:contact@margadeshaka.com">contact@margadeshaka.com</a>
      </p>
      <p>
        {company.legalNameTitleCase}
        <br />
        Registered office: {company.registeredOffice.full}
      </p>
    </LegalLayout>
  );
}
