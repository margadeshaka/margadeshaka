import type { Metadata } from 'next';
import Link from 'next/link';
import LegalLayout from '../../components/LegalLayout';
import SakhaLegalNav from '../../components/SakhaLegalNav';
import { pageMetadata } from '../../lib/metadata';
import { ROUTES } from '../../lib/routes';

export const metadata: Metadata = pageMetadata(
  'How Sakha Responds to Crisis Messages',
  'What Sakha, the AI wellness companion app by Margadeshaka, does when a message suggests suicide or self-harm, the helplines it shows, and its limits.',
  ROUTES.sakhaSafety,
);

/**
 * Sakha's published crisis protocol. Every statement here describes what the
 * production server does today (sakha-backend-py: app/safety, app/chat/resources.py,
 * app/deps/crisis_precheck.py, the safety block of the chat prompt). The helpline
 * rows must match DEFAULT_CRISIS_RESOURCES in app/chat/resources.py: change both
 * together. Wording needs the founder's approval before this page is published.
 */
export default function SakhaSafetyPage() {
  return (
    <LegalLayout
      title="How Sakha Responds to Crisis Messages"
      path={ROUTES.sakhaSafety}
      lastUpdated="December 27, 2026"
    >
      <p>
        Sakha is an AI companion. It is not a person, a doctor or a therapist, and it is not an emergency
        service. If you or someone else may be in danger, call your local emergency number or a crisis helpline
        now.
      </p>

      <h2 data-reveal="up">How Sakha checks messages</h2>
      <p>
        Our server checks the messages you send for words and phrases about suicide or self-harm, in English,
        Hindi and Hinglish. The check runs before any AI reads the message. It uses fixed rules that people
        wrote and reviewed. An AI does not make this decision.
      </p>

      <h2 data-reveal="up">What happens when a message is flagged</h2>
      <ul>
        <li>Sakha does not pass the message to the AI for an ordinary reply.</li>
        <li>Sakha shows a fixed reply with crisis helplines that you can call or text.</li>
        <li>
          The helplines are free to see. They do not depend on a subscription, a free trial or a message limit.
        </li>
      </ul>

      <h2 data-reveal="up">The helplines Sakha shows</h2>
      <ul>
        <li>
          <strong>India: Tele-MANAS</strong>, <a href="tel:14416" className="whitespace-nowrap">14416</a> or{' '}
          <a href="tel:18008914416" className="whitespace-nowrap">1-800-891-4416</a>. Government of India mental health helpline, free, 24 hours a day.
        </li>
        <li>
          <strong>India: Vandrevala Foundation</strong>,{' '}
          <a href="tel:+919999666555" className="whitespace-nowrap">+91 9999 666 555</a>. Free, 24 hours a day, by call or WhatsApp.
        </li>
        <li>
          <strong>India: iCall</strong>, <a href="tel:9152987821" className="whitespace-nowrap">9152987821</a>. Monday to Saturday, 8 am to 9 pm.
        </li>
        <li>
          <strong>United States: 988 Suicide &amp; Crisis Lifeline</strong>, call or text{' '}
          <a href="tel:988" className="whitespace-nowrap">988</a>. 24 hours a day.
        </li>
        <li>
          <strong>United States: Crisis Text Line</strong>, text HOME to 741741. 24 hours a day.
        </li>
        <li>
          <strong>United Kingdom and Ireland: Samaritans</strong>, <a href="tel:116123" className="whitespace-nowrap">116 123</a>. Free, 24 hours a day.
        </li>
      </ul>
      <p>
        Sakha has no helplines for other countries yet. If you are somewhere else, contact your local emergency
        number, or find a crisis line in your country through the{' '}
        <a href="https://www.iasp.info/crisis-centres-helplines/">
          International Association for Suicide Prevention
        </a>.
      </p>

      <h2 data-reveal="up">When the check does not flag a message</h2>
      <p>
        The rules can miss a message, and they can flag one by mistake. A message longer than 5,000 characters is
        not checked and gets no reply, so send it in shorter parts. For every reply, the AI is instructed to
        put your safety first when a conversation turns to self-harm, abuse or crisis, to encourage you to reach
        professional help, and never to diagnose a condition or suggest a change of medicine. AI can still get
        this wrong. Do not rely on Sakha in an emergency.
      </p>

      <h2 data-reveal="up">What we record</h2>
      <p>
        When a message is flagged, we keep a safety record with the words that triggered it, but not the full
        message. Our team also gets an automatic alert. The alert does not contain your message, but it can be
        linked to your account. Nobody watches chats live, and Sakha cannot call emergency services for you.
        The <Link href={ROUTES.sakhaPrivacy}>Sakha Privacy Policy</Link> has more on what we keep.
      </p>

      <h2 data-reveal="up">Tell us about a problem</h2>
      <p>
        If Sakha missed a crisis message, showed a wrong helpline or gave a harmful reply, report the reply in
        the app or email <a href="mailto:contact@margadeshaka.com">contact@margadeshaka.com</a>.
      </p>

      <SakhaLegalNav current="safety" />
    </LegalLayout>
  );
}
