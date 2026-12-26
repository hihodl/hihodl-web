import { LegalPage } from "@/components/site/legal/LegalPage";

// Reg S hard prohibitions (mirrors Backed / xStocks public disclosures).
const REGS_PROHIBITED = [
  "United States (and U.S. Persons)",
  "Canada",
  "United Kingdom",
  "Australia",
];

// Sanctioned / OFAC regions excluded from all regulated features. The same 19
// countries as the app and the server (hihodl-backend
// server/config/sanctioned-countries.ts): AF BY CU IR IQ LB LY MM NI KP PA RU
// SO SS SD SY VE YE ZW. Change them together.
const SANCTIONED = [
  "Afghanistan",
  "Belarus",
  "Cuba",
  "Iran",
  "Iraq",
  "Lebanon",
  "Libya",
  "Myanmar",
  "Nicaragua",
  "North Korea",
  "Panama",
  "Russia",
  "Somalia",
  "South Sudan",
  "Sudan",
  "Syria",
  "Venezuela",
  "Yemen",
  "Zimbabwe",
];

function CountryList({ items }: { items: string[] }) {
  return (
    <ul data-columns>
      {items.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
  );
}

export default function RestrictedJurisdictionsPage() {
  return (
    <LegalPage current="/legal/restricted-jurisdictions">
      <header>
        <h1>Tokenized Stocks — Restricted Jurisdictions</h1>
        <p>Last updated: November 6, 2026</p>
      </header>

      <section>
        <p>
          Tokenized stocks are offered only to eligible users in supported regions. This page lists the jurisdictions where HOLD does <strong>not</strong> offer, market, or make tokenized stocks available. These controls apply only to the tokenized-stocks feature. Your self-custodial wallet and its other functions are not restricted by country. See the{" "}
          <a href="/legal/tokenized-stocks">Product Disclosure</a> for how the feature works.
        </p>
      </section>

      <section>
        <h2>1. Regulation S — prohibited jurisdictions</h2>
        <p>
          The underlying tokens are offered outside the United States to non-U.S. Persons in reliance on Regulation S and have not been registered under the U.S. Securities Act of 1933. They are not offered, sold, marketed, or made available to residents or persons located in, or to nationals or citizens of, the following:
        </p>
        <CountryList items={REGS_PROHIBITED} />
      </section>

      <section>
        <h2>2. Sanctioned and high-risk jurisdictions</h2>
        <p>
          In addition, tokenized stocks (like all of HOLD&apos;s regulated features) are not available to persons resident in, or otherwise connected to, jurisdictions subject to comprehensive sanctions or heightened financial-crime controls, including:
        </p>
        <CountryList items={SANCTIONED} />
        <p>
          The HOLD wallet itself works everywhere the App Store and Google Play offer it, these countries included: you can hold, send, receive and swap dollars without verifying your identity. What is not offered there are the products provided with regulated partners: bank accounts, the HOLD card, tokenized stocks and the identity verification they need.
        </p>
        <p>
          This list may be updated to reflect changes in applicable sanctions and regulatory requirements.
        </p>
      </section>

      <section>
        <h2>3. How we apply these restrictions</h2>
        <p>
          We apply the restrictions using two independent checks: a location check based on the network location from which you access the service, and a verified-residence check based on the identity verification (KYC) you complete in the app. A user must clear both checks and be resident in a supported region to access tokenized stocks. Additional regions are only marketed and made available progressively, as our regulatory position in each market is confirmed.
        </p>
      </section>

      <section>
        <h2>4. No circumvention</h2>
        <p>
          You must not use a VPN, proxy, false residence, or any other means to access tokenized stocks from a restricted jurisdiction or to misrepresent your location or residence. Doing so breaches our Terms of Service.
        </p>
      </section>

      <section>
        <h2>5. Contact</h2>
        <div data-card>
          <p>HIHODL TECHNOLOGIES OÜ</p>
          <p>Registered in Estonia — the entity behind HOLD</p>
          <p>Email: legal@hihodl.xyz</p>
          <p>Website: https://hihodl.xyz</p>
        </div>
      </section>
    </LegalPage>
  );
}
