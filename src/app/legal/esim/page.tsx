import { LegalPage } from "@/components/site/legal/LegalPage";

export default function EsimLegalPage() {
  return (
    <LegalPage current="/legal/esim">
      <header>
        <h1>eSIM Terms of Sale</h1>
        <p>Last reviewed: December 26, 2026</p>
      </header>

      <aside>
        <p>
          You are buying a mobile data plan from HIHODL TECHNOLOGIES OÜ, an
          Estonian company (registry code 17460059). We are the seller: our
          price, our receipt, our refund. The network your phone connects to
          is not ours — it is run by our connectivity partner eSIM Access and the
          mobile operators they work with in each country. These terms cover
          what we owe you. Where something is decided by the operator rather
          than by us, this page says so.
        </p>
      </aside>

      <section>
        <h2>
          1. What you are buying
        </h2>
        <p>
          A data-only eSIM: a digital SIM profile that you install on your
          phone and that gives you mobile data in the destination you chose,
          up to the allowance and for the validity period shown on the plan
          before you paid.
        </p>
        <p>
          Data only means data only. There is no phone number attached, so
          you cannot make or receive normal calls or SMS on it — including
          SMS one-time codes from your bank. Apps that work over data (calls
          in messaging apps, email, maps, HOLD itself) work normally. Your
          existing SIM keeps your number and stays where it is; an eSIM sits
          alongside it.
        </p>
      </section>

      <section>
        <h2>
          2. Your phone has to be able to take it
        </h2>
        <p>
          Two conditions, both about your device and neither of which we can
          check for you before you buy: the phone must support eSIM, and it
          must not be carrier-locked. Most phones sold in the last few years
          support eSIM; phones bought on contract from a mobile operator are
          often locked to that operator, and a locked phone will refuse the
          profile even though everything else worked.
        </p>
        <p>
          If the profile cannot be installed on your device, you get your
          money back. See section 8.
        </p>
      </section>

      <section>
        <h2>
          3. Coverage, speed and fair use
        </h2>
        <p>
          Coverage is whatever the local operators provide where you
          physically are. We show you which country or region a plan covers;
          we cannot promise a signal at a given address, a given speed, or a
          given generation of network. Rural areas, buildings, borders and
          busy events all change what you get, and none of them are things
          we control.
        </p>
        <p>
          Speeds are set by the operator and by the plan. Where a plan is
          described as unlimited, that refers to the amount of data, not to
          the speed: operators apply fair-use policies and may slow a
          connection down once a threshold is passed. Tethering or hotspot
          use may be restricted on some networks.
        </p>
        <p>
          A plan sold by the day gives you a full speed allowance every day
          of the plan. Once the day&apos;s allowance is used, the connection
          keeps working at the slower speed shown before you pay, until the
          next day starts.
        </p>
        <p>
          Some destinations are not available at all. Our connectivity
          partner does not operate in every country, and where they do not,
          we have nothing to sell you — the destination simply will not
          appear.
        </p>
      </section>

      <section>
        <h2>
          4. When your plan starts, and when it ends
        </h2>
        <p>
          Every plan has a validity period in days, shown before you pay.
          When the clock starts is set by the operator and differs between
          bundles: some begin counting when the profile is assigned to your
          device, others when the device first connects to a network in the
          destination. We do not apply a single rule to all of them, because
          there is not one.
        </p>
        <p>
          Your plan ends when the validity period runs out or when the data
          allowance is used up, whichever happens first. Unused data does
          not roll over into another plan, and days left on an expired plan
          are not refundable. HOLD shows the data and the days you have left
          for as long as the plan is live.
        </p>
      </section>

      <section>
        <h2>
          5. What you pay, and how
        </h2>
        <p>
          The price you see at checkout is the price you pay. It is shown in
          your display currency and settled from your HOLD balance in USDC,
          or by card or Apple Pay where the checkout offers it;
          where your display currency is not the US dollar, the checkout
          converts at the rate in force at that moment and tells you if that
          rate is not live. There is no separate booking fee, card fee or
          delivery fee. Local taxes, where they apply to a digital service in
          your country, are included in the price shown.
        </p>
        <p>
          Payment leaves the account you selected at checkout. If that
          balance is earning yield, the amount needed is taken out of the
          yield position and paid in the same step — you approve once, and
          the rest of the balance keeps earning.
        </p>
      </section>

      <section>
        <h2>6. HiPoints</h2>
        <p>
          You can put HiPoints toward a plan at checkout. A point is worth
          the same wherever it is spent, and the checkout shows exactly how
          many points are being applied and what they take off the price
          before you confirm. Points applied to a purchase are spent; if the
          purchase is refunded, the points that were applied go back to your
          balance along with the money.
        </p>
        <p>
          Buying a plan does not earn points. Points are a loyalty benefit,
          not money and not a claim on us: they have no cash value and
          cannot be transferred or withdrawn.
        </p>
      </section>

      <section>
        <h2>7. Auto-renew</h2>
        <p>
          Auto-renew is off unless you turn it on at checkout. When it is on
          and you run out of data before your validity period ends, we buy
          you the same plan once more, at the price you paid — not the price
          on the day — and tell you when we have.
        </p>
        <p>
          It renews once and then stops on its own. Operators cap a plan at
          60 days, so a second period is as far as this can go. Turning it on
          authorises us to take that one amount from your wallet when the
          renewal happens, up to that ceiling and no further; the money stays
          in your wallet until then, and you can cancel the arrangement at
          any time before it fires from the plan in HOLD.
        </p>
      </section>

      <section>
        <h2>
          8. Refunds, and your right to change your mind
        </h2>
        <p>
          <strong>
            Trip guarantee: if it does not work, we replace it or refund it in full.
          </strong>{" "}
          If the profile cannot be installed on your device, or it installs
          and never connects in the destination, tell us from the eSIM in
          HOLD (&quot;This eSIM isn&apos;t working&quot;) or write to us. We
          replace it or refund the purchase in full, points included. That is
          the promise the checkout makes and it is not conditional on you
          being right about why.
        </p>
        <p>
          <strong>
            An eSIM you never installed comes back in full.
          </strong>{" "}
          You can return an eSIM you have not installed from the eSIM in
          HOLD, for the whole price and every point you applied, for as long
          as the network still holds it unused (usually around 180 days).
          There is no fee. The money goes back the way you paid: to your HOLD
          balance, or to your card.
        </p>
        <p>
          <strong>
            Once data has been used, only the unused part can come back.
          </strong>{" "}
          Poor coverage in a specific spot, a phone that was carrier-locked
          and has since been unlocked, or a trip that did not happen after
          the plan started are not grounds for a full refund.
        </p>
        <p>
          <strong>
            The 14-day withdrawal right.
          </strong>{" "}
          Under EU consumer law you have 14 days to withdraw from a distance
          contract. When you confirm a purchase you ask us to supply the eSIM
          straight away, so within those 14 days you pay for the part that was
          supplied and get the rest back: we measure the larger of the days
          that have passed and the data you have used, and the plan in HOLD
          shows the amount before you confirm. Everything above is what we
          offer regardless, and it does not limit any statutory right you
          have that cannot be waived.
        </p>
      </section>

      <section>
        <h2>
          9. If something goes wrong
        </h2>
        <p>
          Talk to us first, not to the operator. That is not a preference,
          it is how this works: we are your support, for installation, for
          coverage, for billing and for refunds, and the operator has no
          relationship with you to act on. Write to{" "}
          <a href="mailto:hello@hihodl.xyz">
            hello@hihodl.xyz
          </a>{" "}
          with the destination and the date you bought, and we will take it
          up with our partner.
        </p>
        <p>
          What we are responsible for is delivering a working plan and
          refunding you when we cannot. We are not responsible for what an
          outage costs you — a missed booking, a missed flight, a call that
          did not connect. Nothing here excludes liability that cannot be
          excluded by law.
        </p>
      </section>

      <section>
        <h2>
          10. Fair use of the service itself
        </h2>
        <p>
          These plans are sold for personal use while travelling. Reselling
          them, using them as a permanent home connection, or using them for
          anything unlawful in the country you are in is a reason for us to
          stop supplying you.
        </p>
        <p>
          The network also prohibits a specific set of uses, and these reach
          you through us: the connection may not be used to run a GSM
          gateway, a SIM box or an unlicensed signal booster, to send or
          host unlawful or defamatory material, or to provide a commercial
          service of your own on top of it. Doing any of those can get the
          profile cut off by the operator, not just by us.
        </p>
      </section>

      <section>
        <h2>
          11. What the network operator knows about you
        </h2>
        <p>
          Buying a data plan means a network somewhere carries your traffic,
          and the operators behind it are required to know who their users
          are. Our connectivity partner can ask us for the identity and
          contact details of the person a specific eSIM belongs to, and we
          are obliged to provide them. We do not hand over anything else,
          and we do not hand over anything at all about people who have not
          bought a plan.
        </p>
        <p>
          What passes over the network itself — the sites you visit, the
          apps you use — is between you and the operator carrying it, exactly
          as it is on any mobile network. We do not see it. Our{" "}
          <a href="/privacy">
            Privacy Policy
          </a>{" "}
          covers everything else we hold.
        </p>
      </section>

      <section>
        <h2>
          12. Changes, law, and contact
        </h2>
        <p>
          We may update these terms. The version that governs your purchase
          is the one published when you confirmed it, and the date at the top
          of this page tells you when it last changed. These terms sit
          alongside our{" "}
          <a href="/terms">
            Terms of Service
          </a>{" "}
          and our{" "}
          <a href="/privacy">
            Privacy Policy
          </a>
          ; where they say different things about a data plan, this page
          wins.
        </p>
        <p>
          Estonian law governs this contract, without prejudice to the
          consumer protections of the country you live in. Questions:{" "}
          <a href="mailto:hello@hihodl.xyz">
            hello@hihodl.xyz
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
