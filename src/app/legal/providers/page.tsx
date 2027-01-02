/**
 * /legal/providers — the maintained list of who we work with.
 *
 * This page exists because the Terms used to name providers inline, and a legal
 * document does not notice when an integration changes. It named Bitso and
 * MoonPay accurately in the spring; by August neither was integrated and Bridge,
 * which was, appeared nowhere. A provider swap is finished when the page that
 * names the provider is updated, not when the code deploys.
 *
 * Rules for editing this page:
 *  - Only list a provider whose integration exists in the product. No roadmap,
 *    no "coming soon", no counterparty we have merely talked to.
 *  - Never state or imply a contractual status that is not executed. A provider
 *    can be integrated and still be mid-onboarding on their side; `pending`
 *    says the feature is off, it does not claim a signed agreement.
 *  - Registration and licence numbers go in ONLY where verified from the
 *    provider's own filing or agreement. An unverified number is worse than none.
 *  - Bump "Last updated" in the same commit. That date is the whole point.
 */

import { LegalPage } from "@/components/site/legal/LegalPage";

type Provider = {
  name: string;
  entity?: string;
  what: string;
  data: string;
  /** Omit when the feature is live. Set when the feature is not yet enabled. */
  pending?: boolean;
};

const FINANCIAL: Provider[] = [
  {
    name: "Bridge",
    entity:
      "Bridge Building Inc., Delaware, United States (NMLS #2450917, money transmitter licences across all 50 US states and the District of Columbia). For residents of the European Economic Area: Bridge Building S.A., RCS Luxembourg B298785.",
    what:
      "Fiat accounts (USD, EUR and GBP), on-ramp and off-ramp, and conversion between fiat and stablecoins. Bridge opens an account only for a customer it has verified and accepted.",
    data:
      "Your verification result and the identifying and compliance data Bridge requires to open and operate an account in your name, plus the details of the payments you instruct.",
  },
  {
    name: "Stripe",
    what:
      "Adding money with a card: Stripe sells you the stablecoins, checks your identity and delivers them to your own wallet address. Stripe also takes the payment when you buy something from HOLD with a card, Apple Pay or Google Pay.",
    data:
      "To add money: your email, phone number, name, address, date of birth and nationality, an ID number, ID document or selfie where Stripe asks for one, your card details, your wallet address, your IP address and your HOLD account identifier. To buy something: your card details and the details of the payment. Stripe holds your card details and identity documents, not HOLD.",
  },
  {
    name: "Crossmint",
    what: "Card-based purchase of stablecoins, delivered to your own wallet address.",
    data:
      "The details you enter for the purchase. Crossmint runs its own checks and may ask you for information directly.",
    pending: true,
  },
];

const NON_FINANCIAL: Provider[] = [
  // Search only while the backend's flight sales pause for Duffel is on
  // (flight-gate.ts, "lite_only"). If Duffel sells again, it receives the
  // travellers' details: change this entry and the Flight Terms that day.
  {
    name: "Duffel",
    what:
      "Flight search: the routes, times and prices shown in the app. Flights are booked through liteAPI, below.",
    data:
      "The route, the dates, the number of travellers and the ages of any children. No identity verification data.",
  },
  {
    name: "liteAPI (Nuitée)",
    what:
      "Stays and flights booked in the app. You pay HOLD; HOLD reserves the room or books the ticket with liteAPI, which books it with the property or the airline. See the Stay Terms and the Flight Terms.",
    data:
      "For a stay, the details needed to make and hold the booking, such as guest name and dates. For a flight, each traveller's name, date of birth, gender, contact details and, where the airline requires it, document details. No identity verification data.",
  },
  {
    name: "Tiqets",
    entity: "Tiqets International B.V., Amsterdam, the Netherlands.",
    what:
      "Activities, tours, and museum and attraction tickets shown in the app. You book and pay on Tiqets' own site, where Tiqets sells the ticket under its own terms; HOLD may earn a commission. See the Experience Terms.",
    data:
      "Nothing from HOLD for a ticket you book on Tiqets' site: you give your details to Tiqets there. No identity verification data.",
  },
  {
    name: "eSIM Access",
    what: "Mobile data plans (eSIM) bought in the app.",
    data:
      "The technical details needed to issue and activate a data plan on your device. No identity verification data.",
  },
];

const INFRASTRUCTURE: Provider[] = [
  {
    name: "Supabase",
    what: "Database and authentication for your HOLD account.",
    data: "Your account record and the app data described in the Privacy Policy.",
  },
  {
    name: "Render",
    what: "Hosting for our backend services.",
    data: "Processes data in transit as part of running the service.",
  },
  {
    name: "Sentry",
    what: "Crash and error reporting.",
    data: "Technical diagnostics such as error traces, device model and app version.",
  },
  {
    name: "Mixpanel",
    what: "Product analytics.",
    data: "Usage events, so we can see which parts of the app and of this website are used.",
  },
  {
    name: "AppsFlyer",
    what: "Measuring which ad or invite link brought someone to the app.",
    data:
      "Identifiers of your device and installation, including the advertising ID on Android, your HOLD user identifier, and the fact that you made a first deposit, never its amount. It may pass the install and first deposit on to the advertising platform whose ad brought you, such as Meta or TikTok. Turning off Share usage analytics stops the app from reporting to it; if your installation was already reported, your first deposit may still be counted.",
  },
  {
    name: "Resend",
    what:
      "Transactional email delivery, and receiving the emails you forward to an older personal trips.hihodl.xyz address.",
    data:
      "Your email address and the content of the message being sent to you. For an email you forward: the email and its attachments, handled as described in the Privacy Policy.",
  },
  {
    name: "Cloudflare (Email Routing)",
    what: "Receiving the email sent to your HOLD email address (username@hihodl.xyz) and passing it to our servers.",
    data: "Each email sent to that address, with its attachments, while it is passed on. Cloudflare checks where it came from (SPF, DKIM and DMARC) and does not keep it.",
  },
  {
    name: "Anthropic",
    what:
      "The AI model behind Hi, the assistant in the app, and behind reading the emails you forward, the files you share and the messages in an Outlook account you connected, to find bookings, appointments, bills and anything else you may need to act on.",
    data:
      "The messages you send Hi and the context it needs to answer. For an email or file: the email that passed our first check (one that plainly holds nothing to help you with is never sent), the PDF or image you shared, or a new message in an Outlook account you connected that passed the same kind of check, so the details can be read from it. When you ask Hi about your agenda: the busy times, and event names if you turned them on, from a calendar you connected. Not used to train models.",
  },
  {
    name: "Geoapify, HERE and Transport for London",
    what: "Finding a place on the map and the way there, so Hi can tell you when to leave.",
    data: "Geoapify: the address to look up, which can be your home address if you gave it to Hi, your hotel's or your appointment's. HERE, or Transport for London in London: the start and end points and the time of the journey. Never your name or account.",
  },
  {
    name: "Google (Calendar API)",
    what:
      "Only if you connect your Google account: the HOLD calendar in your Google Calendar, with your busy times to warn you of a clash. HOLD does not request access to Gmail.",
    data:
      "Your Google address and an access token. In Google Calendar we write only the HOLD calendar, read busy times around a new booking, and read event names (for a clash, or to remind you the evening before) or move an event only if you turned those on. Our use follows the Google API Services User Data Policy, including the Limited Use requirements.",
  },
  {
    name: "Microsoft (Microsoft Graph)",
    what:
      "Only if you connect a Microsoft account: your Outlook inbox to find your bookings, appointments, bills and anything else you may need to act on, and the HOLD calendar in your Outlook calendar, with your busy times to warn you of a clash.",
    data:
      "Your Microsoft address and an access token. We check the new messages in your inbox, read those that may hold something to help you with, and keep only the details taken from them. We write only the HOLD calendar, read busy times around a new booking, and read event names (for a clash, or to remind you the evening before) or move an event only if you turned those on.",
  },
  {
    name: "Unsplash",
    what: "Photos of the places on your trips.",
    data: "The name of the place (a city or a country), never anything about you.",
  },
];

function ProviderTable({ rows }: { rows: Provider[] }) {
  return (
    <div data-rows>
      {rows.map((p) => (
        <div key={p.name} data-card="note">
          <h3>
            {p.name}
            {p.pending ? <span data-tag>Not yet enabled</span> : null}
          </h3>
          {p.entity ? <p>{p.entity}</p> : null}
          <p>
            <strong>What they do: </strong>
            {p.what}
          </p>
          <p>
            <strong>What they receive: </strong>
            {p.data}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function ProvidersLegalPage() {
  return (
    <LegalPage current="/legal/providers">
      <header>
        <h1>Service providers</h1>
        <p>Last updated: January 2, 2027</p>
      </header>

      <aside>
        <p>
          HOLD is software. Every regulated financial activity in the app —
          opening a fiat account, executing a payment, converting between
          fiat and stablecoins — is performed by a licensed institution
          acting in its own name. This page lists those institutions and our
          other suppliers, and says what each one receives. We keep it
          current: when an integration changes, this page changes with it.
        </p>
        <p>
          Providers marked{" "}
          <strong>
            Not yet enabled
          </strong>{" "}
          are built into the app, but the feature they power is not
          switched on in the public release yet. They are listed in advance
          so that nothing about where your data goes is a surprise on the
          day a feature ships.
        </p>
      </aside>

      <section>
        <h2>
          1. Regulated financial institutions
        </h2>
        <p>
          These providers hold the licences under which regulated features
          operate. Each performs its own customer onboarding and screening
          under its own programme, and each decides for itself whether to
          accept a customer. HOLD does not hold client money and does not
          settle fiat at any point.
        </p>
        <ProviderTable rows={FINANCIAL} />
      </section>

      <section>
        <h2>
          2. Identity verification
        </h2>
        <p>
          The provider that runs a regulated feature also checks who you
          are, under its own programme and its own privacy policy. You do
          not need a check to receive, hold or send digital assets.
        </p>
        <ul>
          <li>
            <strong>Adding money with a card:</strong> Stripe. HOLD receives
            the result of the check and its level.
          </li>
          <li>
            <strong>Opening a fiat account:</strong> Bridge, which runs its
            check with its own supplier, Persona, or relies on a check you
            completed with Stripe where Stripe can share it.
          </li>
        </ul>
        <p>
          HOLD also has an identity check of its own, performed by{" "}
          <strong>
            Sum and Substance Ltd. (&quot;Sumsub&quot;)
          </strong>
          , company number 09688671, registered in England and Wales at
          30 St. Mary Axe, London EC3A 8BF. It is paused, and new checks do
          not start with Sumsub at present. What follows applies to checks
          made with Sumsub.
        </p>
        <p>
          Sumsub acts as our data processor under a Data Processing
          Agreement and processes your data on our documented
          instructions. Your identity documents, selfie and biometric data
          are captured and held by Sumsub, not by HOLD; we receive the
          verification outcome and the minimum data required for
          compliance. Sumsub is registered with the UK Information
          Commissioner&apos;s Office and maintains ISO/IEC 27001, 27017
          and 27018, SOC 2 Type 2, and PCI DSS.
        </p>
      </section>

      <section>
        <h2>
          3. Commercial suppliers
        </h2>
        <p>
          These power the non-financial things you can buy in the app.
          They perform no regulated financial activity and receive no
          identity verification data.
        </p>
        <ProviderTable rows={NON_FINANCIAL} />
      </section>

      <section>
        <h2>
          4. Technical infrastructure
        </h2>
        <p>
          The services we use to run the product itself. They are
          processors acting on our instructions and are not given identity
          verification data.
        </p>
        <ProviderTable rows={INFRASTRUCTURE} />
      </section>

      <section>
        <h2>
          5. Providers we do not use
        </h2>
        <p>
          Versions of our Terms of Service and Privacy Policy published
          before August 13, 2026 named{" "}
          <strong>Bitso</strong> and{" "}
          <strong>MoonPay</strong> as
          downstream regulated providers. That reflected an integration
          plan we did not proceed with. We have no contractual
          relationship with either and neither is integrated in the live
          product. They are named here so that anyone who read the earlier
          wording can see it was corrected rather than quietly removed.
        </p>
      </section>

      <section>
        <h2>
          6. Blockchain networks
        </h2>
        <p>
          Transactions you authorise are broadcast to public blockchain
          networks — Solana, Polygon, Base and Ethereum. These are public,
          permissionless networks operated by no one in particular. Data
          written to them is public, permanent, and outside the control of
          HOLD or any provider on this page.
        </p>
      </section>

      <section>
        <h2>
          7. Questions
        </h2>
        <p>
          For questions about this page or about how a specific provider
          handles your data, contact us at{" "}
          <a href="mailto:privacy@hihodl.xyz">
            privacy@hihodl.xyz
          </a>
          . See also our{" "}
          <a href="/privacy">
            Privacy Policy
          </a>{" "}
          and{" "}
          <a href="/terms">
            Terms of Service
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
