import { LegalPage } from "@/components/site/legal/LegalPage";

export default function ESignPage() {
  return (
    <LegalPage current="/e-sign">
      <header>
        <h1>Electronic Communications &amp; Signatures Consent</h1>
        <p>Last updated: June 7, 2026</p>
      </header>

      <section>
        <h2>1. Purpose</h2>
        <p>
          This consent (&quot;E-Sign Consent&quot;) explains how HOLD, a service of HIHODL TECHNOLOGIES OÜ, provides agreements, disclosures, notices, and other communications electronically, and obtains your agreement and signatures electronically. By accepting it, you agree to transact with us, and to receive disclosures from us, in electronic form. This E-Sign Consent supplements our{" "}
          <a href="/terms">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="/privacy">
            Privacy Policy
          </a>
          .
        </p>
      </section>

      <section>
        <h2>2. Your Consent</h2>
        <p>
          By tapping &quot;I agree&quot; (or an equivalent action) where this E-Sign Consent is presented, you consent to:
        </p>
        <ul>
          <li>Receive all Communications (defined below) electronically; and</li>
          <li>Use electronic records and electronic signatures in connection with the Services, and you agree that your electronic signature is the legal equivalent of your handwritten signature and is binding.</li>
        </ul>
        <p>
          &quot;Communications&quot; means any agreement, disclosure, notice, statement, receipt, record, policy, consent (including KYC and biometric-processing consents collected via our verification partner), and other information we provide to you or that you sign or submit in connection with the Services.
        </p>
      </section>

      <section>
        <h2>3. Method of Delivery</h2>
        <p>
          We may provide Communications by:
        </p>
        <ul>
          <li>Displaying them in the HOLD app or on our website</li>
          <li>Sending them to the email address associated with your account</li>
          <li>In-app notifications or messages</li>
          <li>Other electronic means we make available</li>
        </ul>
        <p>
          You agree that any of these methods constitutes good and effective delivery.
        </p>
      </section>

      <section>
        <h2>4. Hardware and Software Requirements</h2>
        <p>
          To access and retain Communications, you need a compatible smartphone or device; a current operating system and the HOLD app; a valid email account and email software; internet access; and sufficient storage or a printer to save or print Communications. By consenting, you confirm you have access to the necessary hardware and software and can access and retain Communications.
        </p>
      </section>

      <section>
        <h2>5. Keeping Your Information Current</h2>
        <p>
          You must keep your contact information, including your email address, accurate and up to date. You can update it in the app. We are not responsible for non-delivery of Communications caused by an outdated or incorrect email address you provided.
        </p>
      </section>

      <section>
        <h2>6. Withdrawing Consent</h2>
        <p>
          You may withdraw your consent to receive Communications electronically by contacting us at the email address below. Withdrawal is effective only after we have a reasonable period to process it.
        </p>
        <p>
          Because the Services are provided electronically, withdrawing this consent may mean you can no longer use some or all of the Services, including features that require electronic disclosures, agreements, or verification. Withdrawal does not affect the legal validity of Communications provided before withdrawal takes effect.
        </p>
      </section>

      <section>
        <h2>7. Requesting Paper Copies</h2>
        <p>
          You may request a paper copy of any Communication we are legally required to provide by contacting us at the email address below. We may charge a reasonable fee for paper copies, except where prohibited by law. Requesting a paper copy does not, by itself, withdraw your consent to electronic Communications.
        </p>
      </section>

      <section>
        <h2>8. Legal Effect</h2>
        <p>
          You acknowledge that your electronic consent and signatures are valid and enforceable under the U.S. Electronic Signatures in Global and National Commerce Act (ESIGN Act), the Uniform Electronic Transactions Act (UETA), and, as applicable, the EU eIDAS Regulation and other applicable electronic-transactions laws.
        </p>
      </section>

      <section>
        <h2>9. Contact</h2>
        <p>
          If you have any questions about this E-Sign Consent, please contact us at:
        </p>
        <div data-card>
          <p>HOLD</p>
          <p>Email: legal@hihodl.xyz</p>
          <p>Website: https://hihodl.xyz</p>
        </div>
      </section>
    </LegalPage>
  );
}
