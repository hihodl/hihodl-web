/**
 * /legal/partner-terms: the HOLD Partners terms every person on a team accepts,
 * the owner when applying and everyone else when joining from an invite.
 *
 * The version is PARTNER_TERMS_VERSION (server/services/partners/partner-rules.ts),
 * kept on each membership with the time it was accepted. A material change
 * means a new date there AND in "Last updated" below, in the same commit.
 *
 * Every number on this page is a live constant in partner-rules.ts:
 *   DEFAULT_SHARE_BPS = 4000          (40% of HOLD's margin, per partner in the desk)
 *   DEFAULT_ATTRIBUTION_MONTHS = 12
 *   payableAfterOf: stay = day after check out, flight = day after last departure,
 *                   eSIM = ESIM_HOLD_DAYS (14) after delivery
 *   PAYOUT_MIN_USDC = 10, PAYOUT_CEILING_USDC = 2500 (a bigger month is paid in parts, pickPayoutRows)
 *   Payout currency: partner_billing.payout_currency, USD (USDC) or EUR (EURC) on Base; a euro
 *   payout is converted at a fresh rate when claimed (eurPayoutOf, fx_rate on the payout row)
 *   Self-billed invoice: partner-statement-pdf.ts, numbered HP-YYYY-NNNNNN (statementNumberOf)
 *   payoutPeriodFor / nextPayoutOn: the 1st of the month pays the month before
 *   clawbackOf: a paid commission on a booking cancelled later comes off the next payout
 *
 * Pending a review by HOLD's counsel in Estonia before PARTNER_PAYOUTS_ENABLED
 * is switched on.
 */

import { LegalPage } from "@/components/site/legal/LegalPage";

export default function PartnerTermsPage() {
  return (
    <LegalPage current="/legal/partner-terms">
      <header>
        <h1>HOLD Partners terms</h1>
        <p>Last updated: October 16, 2026</p>
      </header>

      <aside>
        <p>
          In short: travellers who sign up through your link are yours for 12 months. You earn a share of HOLD&apos;s
          margin on the stays, flights and eSIMs they book, once the trip has happened. We pay it monthly in USD or EUR into
          your HOLD Savings, after your billing details are checked. If a paid booking is cancelled later, it comes off
          your next payout.
        </p>
      </aside>

      <section>
        <h2>1. Who can be a partner</h2>
        <p>
          HOLD Partners is for travel agencies, creators, event organisers and other teams who bring travellers to HOLD. You apply from your HOLD account and we review every application by hand. Your partner account starts when we approve it, and we may decline an application without giving a reason.
        </p>
        <p>
          Every person on a partner team signs in with their own HOLD account and accepts these terms when they join. The person who applied is the owner and is responsible for the team.
        </p>
      </section>
      <section>
        <h2>2. Who your travellers are</h2>
        <ul>
          <li>A traveller is yours when they create a HOLD account through your link, your QR code or one of your trip invites, or enter your code when they sign up.</li>
          <li>They stay yours for <strong>12 months</strong> from that day, unless your terms in the desk say otherwise. Bookings they make in that window count for you.</li>
          <li>A traveller belongs to one partner only. The first link they sign up through decides it, and it cannot be moved afterwards.</li>
          <li>Bookings made by you or by anyone on your team never count, and neither do accounts created to book for yourself.</li>
        </ul>
      </section>
      <section>
        <h2>3. What you earn</h2>
        <p>
          You earn a share of <strong>HOLD&apos;s margin</strong> on the stays, flights and eSIMs your travellers book and pay for in HOLD. It is never a share of the price. The default share is <strong>40%</strong>; the share agreed for your account is always shown in your desk under Settings, and it is the one that applies.
        </p>
        <p>
          The margin is what HOLD keeps on the booking, after anything we give back to the traveller on it, such as cashback. Your travellers always pay HOLD&apos;s normal prices. Nothing is added to them because they came through you.
        </p>
        <p>
          A traveller who earns you commission does not also earn you HiPoints from the standard referral program, so the same person is never paid for twice. They still get their own welcome points.
        </p>
      </section>
      <section>
        <h2>4. When a commission is earned</h2>
        <p>
          A commission is pending until the booking can no longer be cancelled by the traveller, and earned after that:
        </p>
        <ul>
          <li>A stay: the day after check out.</li>
          <li>A flight: the day after the last departure on the booking.</li>
          <li>An eSIM: <strong>14 days</strong> after it is delivered.</li>
        </ul>
        <p>
          A booking cancelled or refunded while it is pending earns nothing.
        </p>
      </section>
      <section>
        <h2>5. Payouts</h2>
        <ul>
          <li>On the <strong>1st of each month</strong> we pay what you earned in the month before, in <strong>USD or EUR</strong> (as USDC or EURC, the digital dollar and euro issued by Circle), into the HOLD Savings of the person being paid. You choose dollars or euros under Settings, and can change it at any time.</li>
          <li>Commissions are counted in US dollars. A payout in euros is converted at the market rate on the day it is sent.</li>
          <li>A payout under <strong>$10</strong> (or the same in euros) is not sent. It carries over to the next month.</li>
          <li>We pay only once your billing details (your name or company, address, country and tax ID) are filled in under Settings and checked by HOLD. Until then your commissions keep adding up and nothing is lost.</li>
          <li>A month above <strong>$2,500</strong> is paid in parts: up to $2,500 now, the rest with the next payouts.</li>
          <li>A team can be paid in one of two ways, chosen by its owner: everything to the owner, or each member paid their agreed part of the commission on their own travellers straight into their own Savings, with the rest to the owner.</li>
          <li>You never need to send us an invoice. For each payout, HOLD issues a numbered invoice on your behalf (self-billing) and puts it in your desk, with your billing details, every commission inside the payout and the transfer that paid it. By accepting these terms you agree to self-billing and agree not to issue your own invoice for the same payout. If your billing details change, update them in Settings before the next payout so the invoice is right. You can end self-billing by leaving HOLD Partners.</li>
        </ul>
      </section>
      <section>
        <h2>6. Cancellations after a payout</h2>
        <p>
          If a booking is cancelled or refunded after its commission was paid, the same amount comes off the next payout of the person who was paid it. Your desk shows it as a clawback line. If there is not enough to cover it, it carries over until there is.
        </p>
      </section>
      <section>
        <h2>7. How you promote HOLD</h2>
        <ul>
          <li>Say clearly that you earn from HOLD. On social media that means marking the post as an ad or paid partnership (<strong>#ad</strong>), as the rules of the platform and of your country require.</li>
          <li>Do not promise returns, prices or availability HOLD has not published, and do not present yourself as HOLD or speak on HOLD&apos;s behalf.</li>
          <li>No spam, no bought traffic, no fake accounts, and no ads bidding on the HOLD name.</li>
          <li>Follow the advertising and consumer law of every country you promote in.</li>
        </ul>
      </section>
      <section>
        <h2>8. Your team</h2>
        <p>
          Owners and admins can invite people, set their part of the commission and remove them. Anyone can leave a team from Settings; what they earned until then is still paid. The owner can hand the team to another member. The travellers they brought stay with the team, and the commission on them goes to the owner from that day.
        </p>
      </section>
      <section>
        <h2>9. Tax</h2>
        <p>
          You are responsible for declaring what you earn and for any tax, VAT or social contributions on it in your country. HOLD is not registered for VAT, so it charges none, and the amounts on your invoices exclude VAT. HOLD may ask for more information before paying, and may withhold or report where the law requires it.
        </p>
      </section>
      <section>
        <h2>10. Suspension and abuse</h2>
        <p>
          We may pause or close a partner account, withhold commissions that are not yet paid, and recover commissions already paid, where we find self booking, fake or bought sign ups, misleading promotion, a breach of these terms or of our <a href="/terms">Terms of Service</a>, or anything the law does not allow. A paused account keeps what it earned honestly before the pause.
        </p>
      </section>
      <section>
        <h2>11. Changes</h2>
        <p>
          We may change or end the program. Changes apply from the day they are published on this page with a new &quot;Last updated&quot; date. Bookings already made are settled on the terms in force when they were made.
        </p>
      </section>
      <section>
        <h2>12. General</h2>
        <p>
          HOLD Partners is offered by HIHODL TECHNOLOGIES OÜ and forms part of our <a href="/terms">Terms of Service</a>. Where a term here conflicts with the Terms of Service, this page governs for HOLD Partners only. Nothing here makes you an employee, agent or representative of HOLD.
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
