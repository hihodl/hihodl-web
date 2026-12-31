/**
 * /legal/accounts — the terms of a virtual account (EUR, GBP, USD), opened from
 * the sheet where the person accepts Bridge's terms before verifying who they
 * are (hihodl-wallet PartnerPage).
 *
 * The facts are the backend's (hihodl-backend): Bridge opens the account after
 * its own check (rails.router.ts), whether it is in the person's name is said
 * per account (heldInYourName), and deposits are converted and sent to the
 * person's own wallet (bridge.adapter.ts). Change one there, change it here.
 * Accepting Bridge's own terms happens on Bridge's page; this one explains.
 */

import LegalDoc, { A, P, Ul } from "@/components/site/LegalDoc";

export default function AccountTermsPage() {
  return (
    <LegalDoc
      current="/legal/accounts"
      title="Account Terms"
      reviewed="December 31, 2026"
      callout={
        <>
          <p>
            A virtual account gives you bank details that other people and companies can pay into. Bridge, a regulated
            partner, opens and runs it. HOLD shows it to you in the app and is not a bank.
          </p>
          <p>
            What arrives is changed into digital dollars (USDC) and sent to your own HOLD wallet, which only you
            control.
          </p>
        </>
      }
      sections={[
        {
          title: "Who opens your account",
          body: (
            <>
              <P>
                Bridge Building Inc. (Delaware, United States) or, if you live in the European Economic Area, Bridge
                Building S.A. (Luxembourg). Their registration details are on our{" "}
                <A href="/legal/providers">Service Providers</A> page. This page covers
                the accounts Bridge opens.
              </P>
              <P>
                Bridge has its own terms of service and privacy policy. You accept them with Bridge, on the screen the
                app shows before you verify your identity, where both are linked. They apply between you and Bridge. This
                page and our <A href="/terms">Terms of Service</A> apply between you and HOLD.
              </P>
            </>
          ),
        },
        {
          title: "Checking who you are",
          body: (
            <>
              <P>
                Bridge must verify your identity before it opens an account. It does this with its own supplier,
                Persona, which receives your document and your selfie. HOLD receives the result, not those images.
              </P>
              <P>
                A review usually takes from a few minutes to 24 hours. Bridge decides whether to open the account, may
                ask you for more information, and may say no. The account exists only once the app shows you its details.
              </P>
            </>
          ),
        },
        {
          title: "What you can receive",
          body: (
            <Ul
              items={[
                "The account can be in your name or in our partner's name. Where it is in our partner's name, the app says so next to the details. Some employers and banks only pay an account in the recipient's own name.",
                "Some accounts only take payments from certain senders, or from a smallest amount. The app says so next to the details. A payment outside those limits can be delayed, refused or sent back, and a very small one may not reach your balance.",
                "Bridge may hold a payment while it checks it.",
              ]}
            />
          ),
        },
        {
          title: "What happens to the money",
          body: (
            <>
              <P>
                Each payment is converted into USDC and sent to your wallet. The amount you receive depends on the
                exchange rate at that moment and on the fees shown in the app.
              </P>
              <P>
                USDC in your wallet is not a bank deposit and is not covered by a deposit guarantee scheme.
              </P>
            </>
          ),
        },
        {
          title: "If an account is paused or closed",
          body: (
            <P>
              Bridge can pause or close an account, for example when the law requires it or when it cannot confirm your
              information. We tell you in the app. Money that already reached your wallet stays yours to use. Ask anyone
              who pays into the account to stop until it is open again.
            </P>
          ),
        },
        {
          title: "Your information",
          body: (
            <P>
              We share with Bridge what it needs to open and run your account. What we share and why is in our{" "}
              <A href="/privacy">Privacy Policy</A>.
            </P>
          ),
        },
        {
          title: "Help and complaints",
          body: (
            <P>
              Ask in the app&apos;s chat and we will help you, including with a question for Bridge. How to make a formal
              complaint is in our <A href="/terms">Terms of Service</A>.
            </P>
          ),
        },
      ]}
    />
  );
}
