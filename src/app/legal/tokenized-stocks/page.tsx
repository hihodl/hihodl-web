import { LegalPage } from "@/components/site/legal/LegalPage";

export default function TokenizedStocksDisclosurePage() {
  return (
    <LegalPage current="/legal/tokenized-stocks">
      <header>
        <h1>Tokenized Stocks — Product Disclosure</h1>
        <p>Last updated: July 14, 2026</p>
      </header>

      <section>
        <p>
          This disclosure explains how tokenized stocks work inside the HOLD app. It applies to HIHODL TECHNOLOGIES OÜ, a company incorporated in Estonia (&quot;HOLD&quot;, &quot;we&quot;, &quot;us&quot;). Read it together with our{" "}
          <a href="/terms">Terms of Service</a>, the{" "}
          <a href="/legal/stocks-risk">Investment Risk Disclosure</a>, and the{" "}
          <a href="/legal/restricted-jurisdictions">Restricted Jurisdictions</a> list. Nothing here is investment, tax, or legal advice.
        </p>
      </section>

      <section>
        <h2>1. What a tokenized stock is</h2>
        <p>
          A tokenized stock (for example AAPLx, TSLAx, or SPYx) is a blockchain token that tracks the price of an underlying share or fund. The tokens made available in HOLD are issued by a third-party issuer, Backed Finance AG and its affiliates (&quot;Backed&quot;), under a base prospectus approved in the European Union / Liechtenstein. Each token is intended to be backed 1:1 by the corresponding underlying security held by the issuer or its custodians.
        </p>
        <p>
          A tokenized stock is a security (a transferable financial instrument), not a cryptocurrency. It is <strong>not</strong> the underlying share itself. Holding the token does not make you a shareholder of the underlying company.
        </p>
      </section>

      <section>
        <h2>2. HOLD&apos;s role — a non-custodial, passive interface</h2>
        <p>
          HOLD is self-custodial wallet software. In relation to tokenized stocks:
        </p>
        <ul>
          <li>HOLD is <strong>not a broker-dealer, exchange, investment firm, financial adviser, or issuer</strong>, and does not provide investment advice, portfolio management, or personal recommendations.</li>
          <li>HOLD does not issue, mint, redeem, hold, or take custody of tokenized stocks. The tokens are generated and held under your sole control in your own wallet, on the Solana network.</li>
          <li>HOLD does not match orders, operate an order book, act as counterparty to your trade, or hold client money or client assets.</li>
          <li>When you buy or sell a tokenized stock, <strong>you</strong> initiate and authorize a peer-to-pool swap that executes against public, third-party on-chain liquidity (a decentralized exchange aggregator). HOLD provides only the interface that helps you construct and broadcast that transaction from your own keys.</li>
        </ul>
        <p>
          Backed&apos;s own documentation states that its tokens are offered only through licensed entities and that distributors are responsible for complying with the regulatory requirements in the jurisdictions where they operate. HOLD provides passive, non-custodial software and does not act as Backed&apos;s distributor or agent.
        </p>
      </section>

      <section>
        <h2>3. No voting or shareholder rights</h2>
        <p>
          A tokenized stock does not confer voting rights, and it does not make you a registered shareholder of the underlying company. You do not acquire the governance, pre-emption, or other rights attached to directly holding the underlying share. Any economic events (such as price movements, corporate actions, or splits) are handled by the issuer under its own terms and may be reflected in the token differently from a directly held share.
        </p>
      </section>

      <section>
        <h2>4. Issuer and counterparty risk</h2>
        <p>
          Your tokenized stock is a claim whose value depends on the issuer (Backed) and the custodians and counterparties it relies on. Backed is exposed to the credit risk of the institutions with which it holds cash, crypto, and securities, including the depositary institutions holding the underlying shares that collateralize the tokens.
        </p>
        <p>
          If the issuer, a custodian, or another counterparty fails to meet its obligations or becomes insolvent, access to the underlying securities may be delayed or impossible, and you may face a partial or total loss of your invested capital. Because the product is non-custodial, HOLD cannot reverse a transaction, recover the underlying share, or compensate you for issuer or counterparty failure.
        </p>
      </section>

      <section>
        <h2>5. How buying and selling works</h2>
        <ul>
          <li>You spend a stablecoin you already hold (for example USDC on Solana) to receive the tokenized stock, or the reverse when selling.</li>
          <li>The transaction is a token swap executed on-chain against third-party liquidity. Prices are set by that market, not by HOLD, and can differ from the last-traded price of the underlying share and from the price shown before you confirm.</li>
          <li>On-chain transactions are irreversible once broadcast. You are responsible for verifying the details before you confirm.</li>
          <li>Network fees, swap fees, and price slippage may apply and are shown, where available, before you confirm.</li>
          <li>Underlying stock markets have opening hours; on-chain token liquidity does not, so a token&apos;s price may move when the underlying market is closed.</li>
        </ul>
      </section>

      <section>
        <h2>6. Eligibility, identity verification, and restricted regions</h2>
        <p>
          Tokenized stocks are offered only to eligible users in supported regions. They are <strong>not</strong> offered to U.S. Persons or to persons in the United States, Canada, the United Kingdom, or Australia, or in any other restricted jurisdiction. The underlying tokens have not been and will not be registered under the U.S. Securities Act of 1933 and are offered only outside the United States to non-U.S. Persons in reliance on Regulation S.
        </p>
        <p>
          Access to tokenized stocks in the app requires you to complete identity verification (KYC) and to be resident in a supported region. We apply both a location check and a verified-residence check. Your wallet, swaps, and other features are unaffected by these controls. See the full{" "}
          <a href="/legal/restricted-jurisdictions">Restricted Jurisdictions</a> list.
        </p>
      </section>

      <section>
        <h2>7. Taxes</h2>
        <p>
          You are solely responsible for determining and meeting any tax obligations arising from buying, holding, or selling tokenized stocks, including any obligation to report gains, income, or holdings to the relevant authorities. HOLD does not provide tax advice.
        </p>
      </section>

      <section>
        <h2>8. Risk warning</h2>
        <p>
          Investing carries risk. The value of a tokenized stock can go down as well as up, and you may get back less than you put in, including a total loss. Past performance is not a reliable indicator of future results. Do not invest more than you can afford to lose. Read the full{" "}
          <a href="/legal/stocks-risk">Investment Risk Disclosure</a> before you trade.
        </p>
      </section>

      <section>
        <h2>9. Contact</h2>
        <p>
          Questions about this disclosure:
        </p>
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
