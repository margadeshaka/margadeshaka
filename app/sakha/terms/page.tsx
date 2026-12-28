import type { Metadata } from 'next';
import LegalLayout from '../../components/LegalLayout';
import SakhaLegalNav from '../../components/SakhaLegalNav';
import { pageMetadata } from '../../lib/metadata';
import { ROUTES } from '../../lib/routes';

export const metadata: Metadata = pageMetadata(
  'Sakha Terms of Service',
  'Terms of Service for using Sakha, the AI wellness companion app by Margadeshaka.',
  ROUTES.sakhaTerms,
);

/**
 * Sakha's own terms of service, distinct from the corporate /terms page.
 * One text shared with the iOS and Android apps. Publish only once 2.0 is in
 * both stores: the age limit is not true for the 1.2.x apps.
 */
export default function SakhaTermsPage() {
  return (
    <LegalLayout title="Sakha Terms of Service" path={ROUTES.sakhaTerms} lastUpdated="January 2027">
      <h2 data-reveal="up">1. Who we are</h2>
      <p>Sakha is provided by Margadeshaka AI Private Limited, a company in India (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using Sakha you agree to these Terms. If you don&apos;t agree, please don&apos;t use it. For Sakha, these Terms apply over our general website terms where the two differ.</p>

      <h2 data-reveal="up">2. Age</h2>
      <p>You must be 18 or older to use Sakha.</p>

      <h2 data-reveal="up">3. What Sakha is</h2>
      <p>Sakha is an AI companion for reflection and emotional support, including guidance based on Vedic astrology. Astrology guidance is for reflection only. It is not a prediction or a promise about what will happen.</p>

      <h2 data-reveal="up">4. What Sakha is not</h2>
      <p>Sakha is not a doctor, therapist, lawyer or financial adviser, and it does not diagnose or treat any condition. Don&apos;t rely on it for medical, mental health, legal or money decisions. Sakha is not an emergency service. If you or someone else may be in danger, contact local emergency services or a crisis helpline.</p>

      <h2 data-reveal="up">5. AI replies</h2>
      <p>Replies are written by AI. Google&apos;s Vertex AI service helps write them. They can be wrong, incomplete or unsuitable, and they are not reviewed by a person before you see them. Use your own judgment. You can report a reply from inside the app.</p>

      <h2 data-reveal="up">6. Your account</h2>
      <p>Give accurate information and keep your sign-in details safe. You are responsible for what happens on your account. Tell us if you think someone else is using it.</p>

      <h2 data-reveal="up">7. Acceptable use</h2>
      <p>Don&apos;t use Sakha to break the law, to harm or harass anyone, or to produce harmful or misleading content. Don&apos;t try to break, copy, scrape or reverse engineer the service, or resell it.</p>

      <h2 data-reveal="up">8. Your content</h2>
      <p>What you write stays yours. You allow us to store and process it only as needed to run Sakha, as described in the Privacy Policy.</p>

      <h2 data-reveal="up">9. Our content</h2>
      <p>The Sakha app, name, logo and software belong to us. You may use the app for your own personal use.</p>

      <h2 data-reveal="up">10. Subscriptions</h2>
      <p>
        Sakha is free for your first 30 days. If you joined before subscriptions began, your 30 days start on the
        day they began. After the 30 days, you need a Sakha Premium subscription to send new messages. You can still read and erase your past chapters and memories, and crisis helplines never need a
        subscription.
      </p>
      <p>
        Sakha Premium is a monthly subscription: ₹499 in India. In other countries the App Store or Google Play
        shows the price in your currency before you pay. If the App Store offers you a free trial, you pay nothing
        until it ends.
      </p>
      <p>
        Payment goes through your Apple Account or your Google Play account. The subscription renews every month
        until you cancel. Cancel in your App Store or Google Play subscriptions before the renewal. On the App
        Store, cancel at least 24 hours before a renewal or the end of a free trial. You keep access until the end
        of the period you paid for. Deleting the app or your Sakha account does not cancel it.
      </p>
      <p>
        Apple or Google Play handles payments and refunds under its own rules. This does not limit any refund right
        the law gives you.
      </p>
      <p>If the price changes, you will be told before you are charged the new price.</p>

      <h2 data-reveal="up">11. Ending your use</h2>
      <p>You can stop at any time and delete your account in the app. We may limit or close an account that breaks these Terms or puts others at risk.</p>

      <h2 data-reveal="up">12. No warranty</h2>
      <p>Sakha is provided &ldquo;as is&rdquo;. We don&apos;t promise that it will always be available or free of errors, or that replies will be accurate.</p>

      <h2 data-reveal="up">13. Limit of liability</h2>
      <p>You use Sakha at your own risk. As far as the law allows, we take no responsibility and pay no compensation for any loss or harm from using Sakha or relying on its replies. Nothing here limits any right or liability that the law does not allow to be limited.</p>

      <h2 data-reveal="up">14. Law and disputes</h2>
      <p>The laws of India apply. The courts of Mohali, Punjab, India handle disputes, unless consumer protection law gives you the right to go elsewhere.</p>

      <h2 data-reveal="up">15. Changes</h2>
      <p>We may update these Terms. We will tell you about important changes in the app or by email. If you keep using Sakha after that, you accept the new Terms.</p>

      <h2 data-reveal="up">16. Contact</h2>
      <p>
        Sakha is provided by Margadeshaka AI Private Limited. Registered office: Flat 1403, T-7, Sushma Grande,
        Zirakpur, Rajpura, Mohali, 140603, Punjab, India.
      </p>
      <p>
        Grievance Officer: Hitesh Gupta. Email:{' '}
        <a href="mailto:contact@margadeshaka.com">contact@margadeshaka.com</a>.
      </p>
      <p>We acknowledge a complaint within 48 hours and resolve it within one month of receiving it.</p>

      <SakhaLegalNav current="terms" />
    </LegalLayout>
  );
}
