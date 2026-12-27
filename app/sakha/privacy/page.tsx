import type { Metadata } from 'next';
import LegalLayout from '../../components/LegalLayout';
import SakhaLegalNav from '../../components/SakhaLegalNav';
import { company } from '../../lib/company';
import { pageMetadata } from '../../lib/metadata';
import { ROUTES } from '../../lib/routes';

export const metadata: Metadata = pageMetadata(
  'Sakha Privacy Policy',
  "Privacy policy for Sakha, the AI wellness companion app by Margadeshaka: what we collect, how it's used, and your choices.",
  ROUTES.sakhaPrivacy,
);

const officer = company.grievanceOfficer;

// The officer's name is a placeholder until the founder gives it. Staging may show
// the placeholder; a production build must not.
if (officer.name.startsWith('[') && (process.env.NEXT_PUBLIC_BASE_URL || '').includes('margadeshaka.com')) {
  throw new Error('Set company.grievanceOfficer.name before publishing the Sakha privacy page.');
}

/**
 * Sakha's own privacy policy, distinct from the corporate /privacy page.
 *
 * Rewritten 2026-12-23 from founder-approved text. It has to be true for people
 * on the 1.2.x apps as well as 2.0, and matches what the backend stores today.
 * Counsel review is still pending (MAR-672).
 */
export default function SakhaPrivacyPage() {
  return (
    <LegalLayout title="Sakha Privacy Policy" path={ROUTES.sakhaPrivacy} lastUpdated="January 2027">
      <p>
        Sakha is a wellness companion app by Margadeshaka. It is not a medical or mental health service, and it
        does not replace professional care. You need an account to chat with Sakha.
      </p>
      <p className="text-white/55 text-sm">First published: June 2026. Last updated: January 2027.</p>

      <h2 data-reveal="up">Who can use Sakha</h2>
      <p>Sakha 2.0 is for people aged 18 and over.</p>

      <h2 data-reveal="up">What we collect</h2>
      <ul>
        <li>Your name and email address. If you sign in with Google or Apple, we receive these from them.</li>
        <li>Your birth date, time and place, and anything else you add to your profile.</li>
        <li>What you type to Sakha, and mood check-ins if you use them.</li>
        <li>Device information, such as the app version, device model and operating system.</li>
        <li>Reports, ratings and feedback you send us.</li>
      </ul>

      <h2 data-reveal="up">What our server keeps</h2>
      <p>Our server does not save the full text of your chats. It keeps:</p>
      <ul>
        <li>your account, profile and birth details</li>
        <li>mood check-ins and your ratings or answers to feedback questions</li>
        <li>when each chat took place, and a short title for it</li>
        <li>memories Sakha saves from what you say, which can include a short quote</li>
        <li>themes, goals and emotional patterns Sakha picks up from your chats</li>
        <li>usage records that contain no message text</li>
      </ul>

      <h2 data-reveal="up">Who receives your data</h2>
      <ul>
        <li>
          <strong>Google Cloud (Vertex AI).</strong> To reply, Sakha sends your messages, recent chats, name,
          birth details, mood check-ins and saved memories to this AI service. They may be processed outside your
          country. Google may keep them for a short time to run the service and to check for misuse. Google says
          it does not use them to train its AI models without our permission.
        </li>
        <li>
          <strong>Google Cloud (hosting).</strong> Our server, its logs and its backups run there.
        </li>
        <li>
          <strong>Linear.</strong> We use it to track reports and feedback. It receives what you write, your user
          ID, your device details and your email if you give it.
        </li>
        <li>
          <strong>Resend.</strong> If you ask for a password reset code, it receives your email address and the
          email with the code.
        </li>
        <li>
          <strong>Komoot (Photon).</strong> When you search for your birth city, your search text and your
          device&apos;s IP address reach this service.
        </li>
      </ul>
      <p>We do not sell personal information and do not share data for marketing or advertising.</p>

      <h2 data-reveal="up">Safety</h2>
      <p>
        Our server checks messages for signs of crisis so that the app can show help. If a message suggests you
        may be in crisis, we keep a safety record with the words that triggered it, but not the full message. Our team also gets an automatic alert. The alert does not contain your message, but it can be linked to your account. Nobody watches chats live, and Sakha is not an emergency service.
      </p>

      <h2 data-reveal="up">Memories</h2>
      <p>
        You can turn memory off, or tell Sakha to forget a memory. Forgetting a memory, or replacing it with a
        newer one, erases its old text from our server, though backup copies can remain for a time. Memories
        forgotten before 23 December 2026 are hidden, but their text remains until you delete your account.
        Turning memory off stops new themes, goals and patterns. Forgetting every memory does not clear the ones
        Sakha has already picked up from your chats; deleting your account does.
      </p>

      <h2 data-reveal="up">Deleting your data</h2>
      <p>
        You can delete your account in the app. This removes your profile, chat records, memories,
        themes, goals and patterns from our server. Backup copies, and reports you sent us, can remain after that. We keep a record that the account
        was deleted, and usage records that contain no message text. In app versions before 2.0, deleting a single
        chat may not remove its record from our server.
      </p>

      <h2 data-reveal="up">Your choices and contact</h2>
      <p>
        To ask for a copy of your data, or with any privacy question, email{' '}
        <a href="mailto:contact@margadeshaka.com">contact@margadeshaka.com</a>.
      </p>

      <h2 data-reveal="up">Who we are and how to complain</h2>
      <p>
        Sakha is provided by {company.legalNameTitleCase}, a company registered in India.
        <br />
        Registered office: {company.registeredOffice.full}
      </p>
      <p>
        To make a complaint about your data or about Sakha, write to our Grievance Officer:
        <br />
        {officer.name}, {officer.designation}
        <br />
        Email: <a href={`mailto:${officer.email}`}>{officer.email}</a>
        <br />
        Post: {company.legalNameTitleCase}, at the registered office above
      </p>
      <p>We acknowledge a complaint within 48 hours and aim to resolve it within one month.</p>

      <SakhaLegalNav current="privacy" />
    </LegalLayout>
  );
}
