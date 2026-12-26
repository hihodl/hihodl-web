/**
 * /legal/referral-terms — linked from the app's referral promo fine print
 * (`src/features/referral/promo.ts` → `termsUrl`) and 404'd until 2026-08-13.
 *
 * Every number on this page is copied from a live constant, not from a deck:
 *   HIPOINTS.REFERRAL_QUALIFIED_POINTS = 2500   (server/services/hipoints.service.ts)
 *   HIPOINTS.REFERRAL_WELCOME_POINTS   = 1000
 *   HIPOINTS.REFERRAL_QUALIFY_INVEST_USD = 100
 *   HIPOINTS.REFERRAL_INVEST_HOLD_DAYS   = 30
 *   HIPOINTS.REFERRAL_QUALIFY_STAY_USD = 100
 *   HIPOINTS.REFERRAL_WINDOW_DAYS      = 90
 *   HIPOINTS.MAX_REFERRAL_AWARDS       = 10
 *   HIPOINTS.EXPIRY_DAYS               = 180
 *   POINT_USD                          = 0.01   (server/services/rewards-economics.ts)
 *   24h code window (server/api/referrals.router.ts)
 *
 * If one of those constants moves, this page moves in the same commit. A terms
 * page that disagrees with the ledger is worse than no terms page, because it is
 * the document a user will hold us to.
 */

import { LegalPage } from "@/components/site/legal/LegalPage";

export default function ReferralTermsPage() {
  return (
    <LegalPage current="/legal/referral-terms">
      <header>
        <h1>Referral program terms</h1>
        <p>Last updated: October 26, 2026</p>
      </header>

      <aside>
        <p>
          In short: your friend joins with your invite link and, within 90
          days, completes a stay of $100 or more, or invests $100 in
          Savings and keeps it there for 30 days. You both get HiPoints: 2,500 for you, 1,000 for them. Up to
          10 rewarded invites per account. The detail is below, and it is
          the detail our systems actually apply.
        </p>
      </aside>

      <section>
        <h2>1. Who can take part</h2>
        <p>
          You need a HOLD account in good standing. Every account gets a
          personal invite code and link. You may not refer yourself, and
          you may not create accounts in order to refer them.
        </p>
      </section>

      <section>
        <h2>2. How a referral is registered</h2>
        <ul>
          <li>Your friend must be a new HOLD user. An invite code can only be applied within <strong>24 hours</strong> of their account being created.</li>
          <li>Each account can be referred once. If a code has already been applied to an account, another cannot replace it.</li>
          <li>Once registered, the referral has <strong>90 days</strong> to qualify. After that it expires and no reward is paid to either side.</li>
        </ul>
      </section>

      <section>
        <h2>3. What qualifies</h2>
        <p>
          A referral qualifies on whichever of these two happens first,
          within the 90-day window:
        </p>
        <ul>
          <li>
            A stay booked in the app after the referral was registered,
            paid at least{" "}
            <strong>$100</strong>{" "}
            after any HiPoints used, and completed: it counts once your
            friend has checked out. A cancelled stay does not count.
          </li>
          <li>
            At least{" "}
            <strong>$100</strong>{" "}
            invested in Savings and kept there for{" "}
            <strong>30 days</strong>{" "}
            in a row, never dropping below $100. Only money put in after
            the referral was registered counts, interest does not count,
            and the 30 days have to end inside the 90-day window, so your
            friend needs to invest by about day 60. Taking money out and
            putting it back does not count twice.
          </li>
        </ul>
        <p>
          Signing up, installing the app, applying the code, swapping, or
          simply holding a balance outside Savings does not by itself earn
          anything on either side. We pay both of you for the same event, and that event is
          one of the two above.
        </p>
      </section>

      <section>
        <h2>4. What each side gets</h2>
        <div data-card="note">
          <p>
            <strong>You (the referrer): </strong>
            2,500 HiPoints per qualified referral.
          </p>
          <p>
            <strong>Your friend: </strong>
            1,000 HiPoints, credited at the same moment.
          </p>
        </div>
        <p>
          Both are paid in HiPoints, our rewards balance. HiPoints are not
          money, are not a deposit, are not a financial instrument, cannot
          be bought, sold, transferred between users, or withdrawn as
          cash, and have no value outside HOLD. They are redeemable inside
          the app at a rate of{" "}
          <strong>$0.01 per point</strong>.
          Rewards are paid in HiPoints only. A referral does not earn a
          paid plan or any time on one.
        </p>
        <p>
          HiPoints and the places you can spend them are rolling out
          progressively. Points you earn are recorded against your account
          whether or not the balance is visible in your build of the app
          yet.
        </p>
      </section>

      <section>
        <h2>5. Caps and expiry</h2>
        <ul>
          <li>A maximum of <strong>10 rewarded referrals</strong> per account. Beyond that, referrals can still be registered and can still qualify, but no further referrer reward is paid.</li>
          <li>Awarded points expire <strong>180 days</strong> after they are granted if they have not been used. We notify you before they do.</li>
          <li>A promotional round may add its own end date or cap. Where one applies, it is shown in the app next to the offer.</li>
        </ul>
      </section>

      <section>
        <h2>6. Abuse</h2>
        <p>
          We may withhold or reverse rewards, and suspend participation,
          where we identify self-referral, duplicate or automated account
          creation, funding done solely to trigger a reward and then
          withdrawn, spam or deceptive promotion, or any breach of our{" "}
          <a href="/terms">Terms of Service</a>.
          Rewards already spent may be recovered as a negative balance.
        </p>
      </section>

      <section>
        <h2>7. Changes</h2>
        <p>
          We may change or end the program at any time. Changes apply to
          referrals registered after the change; a referral already
          registered and still inside its 90-day window is settled on the
          terms in force when it was registered. Material changes are
          reflected on this page with a new &quot;Last updated&quot; date.
        </p>
      </section>

      <section>
        <h2>8. Tax and general</h2>
        <p>
          Any tax arising from a reward is yours to handle. This program is
          offered by HIHODL TECHNOLOGIES OÜ and is governed by, and forms
          part of, our{" "}
          <a href="/terms">Terms of Service</a>.
          Where a term here conflicts with the Terms of Service, this page
          governs for the referral program only. The program is void where
          prohibited by law.
        </p>
        <p>
          Questions:{" "}
          <a href="mailto:support@hihodl.xyz">support@hihodl.xyz</a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
