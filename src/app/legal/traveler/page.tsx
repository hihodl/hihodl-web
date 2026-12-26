import { LegalPage } from "@/components/site/legal/LegalPage";

export default function TravelerLegalPage() {
  return (
    <LegalPage current="/legal/traveler">
      <header>
        <h1>Traveler: how we calculate your days</h1>
        <p>Last reviewed: July 12, 2026 · Dataset version 2026.07</p>
      </header>

      <aside>
        <p>
          Traveler is an informational tool that helps you estimate your visa
          allowance and tax-residency days. It is not tax, legal, or
          immigration advice, and HOLD is not a tax advisor, law firm, or
          immigration adviser. Estimates can be incomplete or out of date.
          Always confirm your situation with official government sources and,
          where it matters, a qualified professional before you rely on it.
        </p>
      </aside>

      <section>
        <h2>
          1. What Traveler is, and what it is not
        </h2>
        <p>
          Traveler helps travelers keep a running count of two things: how
          many days of a visa or visa-free allowance they have used in a
          country, and how many days they have spent in a country toward
          its tax-residency threshold. You enter the stays yourself.
          Traveler does the arithmetic and shows an estimate.
        </p>
        <p>
          Traveler does not file anything, does not talk to any government,
          does not grant or deny entry, and does not determine your legal
          tax residency. Immigration officers and tax authorities make
          those decisions on their own rules and records, which may differ
          from ours.
        </p>
      </section>

      <section>
        <h2>
          2. Visa rules are relative to your passport
        </h2>
        <p>
          The same destination means different rules to different people. A
          Spanish citizen has free movement inside the Schengen Area; a US
          citizen gets a 90-day visa-free allowance; a citizen of many
          other countries needs a visa before travel. So Traveler asks for
          your passport (or two, for dual nationals) and resolves the rule
          for your nationality. For a dual national, Traveler shows the
          more favorable of the two passports.
        </p>
      </section>

      <section>
        <h2>
          3. How we count visa days
        </h2>
        <ul>
          <li>
            <strong>
              Schengen 90/180.
            </strong>{" "}
            For the Schengen Area we apply the standard rule: at most 90
            days of stay in any rolling 180-day period, pooled across all
            Schengen member states. The same 90/180 math applies whether
            you enter visa-free (Annex II) or on a short-stay Type C visa
            (Annex I).
          </li>
          <li>
            <strong>
              Other rolling windows.
            </strong>{" "}
            A few countries use their own rolling window (for example 90
            days in any 180, or 180 days in a year). Where we know of one,
            we apply it; otherwise a visa-free allowance is treated as a
            per-entry allowance.
          </li>
          <li>
            <strong>
              Counting convention.
            </strong>{" "}
            We count both the day you arrive and every day you are present
            as a day in-country, in UTC. This is the conservative
            convention used by immigration authorities. An open (ongoing)
            stay counts through today.
          </li>
          <li>
            <strong>
              Permits that lift the cap.
            </strong>{" "}
            If you record a residence or long-stay permit, Traveler stops
            counting a short-stay cap for you there, because you are no
            longer a short-stay visitor. Inside Schengen, a residence
            permit from one member is treated as lifting the short-stay
            cap area-wide.
          </li>
        </ul>
      </section>

      <section>
        <h2>
          4. How we count tax-residency days
        </h2>
        <p>
          Tax residency is separate from your visa. Many countries treat
          spending 183 days or more in a calendar year as a trigger for tax
          residency, so Traveler counts your days in each country during
          the current tax year against that threshold (some countries use a
          different number, which we apply where we know it). The day count
          is only one of several tests real tax authorities use. Ties to a
          country such as a home, family, or center of economic interest
          can make you a tax resident on far fewer days, and totalization or
          double-tax treaties can change the outcome. Treat the tax figure
          as a prompt to look into it, never as a determination.
        </p>
      </section>

      <section>
        <h2>
          5. Where the data comes from
        </h2>
        <p>
          The passport-to-destination requirements are seeded from an open,
          publicly maintained dataset (the passport-index dataset,
          published under the MIT license) covering visa-free, visa-on-
          arrival, electronic authorization, e-visa, and visa-required
          statuses across roughly 200 passports and destinations. On top of
          that we maintain a small curated layer for area rules the raw
          dataset does not express, such as Schengen pooling, specific
          rolling windows, and tax thresholds. The dataset carries a version
          and a last-reviewed date, shown at the top of this page, and is
          refreshed periodically.
        </p>
      </section>

      <section>
        <h2>
          6. Important limitations
        </h2>
        <ul>
          <li>
            Rules change. A requirement can change between our reviews, and
            your result may be based on outdated data.
          </li>
          <li>
            The dataset covers the general case for an ordinary passport. It
            does not capture every nuance: bilateral visa-waiver
            agreements, specific visa sub-types, purpose-of-travel
            conditions, prior overstays, entry bans, border-officer
            discretion, minors, diplomatic or service passports, and
            similar exceptions.
          </li>
          <li>
            Traveler only knows the stays you enter. If your entries are
            incomplete or inexact, the counts will be too.
          </li>
          <li>
            Day-boundary and time-zone handling is done at day granularity
            in UTC, which can differ by a day from how a specific authority
            counts.
          </li>
          <li>
            ETIAS, ESTA, ETA and similar pre-authorizations, and e-visa or
            visa-on-arrival processes, have their own eligibility, cost, and
            processing times that Traveler does not manage.
          </li>
        </ul>
      </section>

      <section>
        <h2>
          7. Always verify with official sources
        </h2>
        <p>
          Before you travel or make a decision based on a Traveler estimate,
          verify the current requirement with an official source: the
          destination government&apos;s immigration or foreign-ministry
          website, the relevant consulate or embassy, or, for tax, the
          national tax authority. For anything with real consequences,
          consult a qualified immigration lawyer or tax adviser. If you find
          a figure in Traveler that looks wrong, please tell us so we can
          review it.
        </p>
      </section>

      <section>
        <h2>
          8. No warranty and no liability
        </h2>
        <p>
          Traveler is provided on an &quot;as is&quot; and &quot;as
          available&quot; basis, without warranties of any kind, express or
          implied, including accuracy, completeness, or fitness for a
          particular purpose. To the fullest extent permitted by law, HOLD
          and its affiliates are not liable for any loss, penalty, fine,
          denied entry, overstay, tax consequence, or other damage arising
          from your use of, or reliance on, Traveler estimates. You remain
          solely responsible for your own compliance with immigration and
          tax law. Your use of Traveler is also governed by our{" "}
          <a href="/terms">
            Terms of Service
          </a>{" "}
          (see the &quot;Informational Tools and Estimates&quot; section) and
          our{" "}
          <a href="/privacy">
            Privacy Policy
          </a>
          .
        </p>
      </section>

      <section>
        <h2>9. Contact</h2>
        <p>
          Questions about how Traveler calculates something, or a correction
          to report? Email{" "}
          <a href="mailto:hello@hihodl.xyz">
            hello@hihodl.xyz
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
