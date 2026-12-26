import { LegalPage } from "@/components/site/legal/LegalPage";

export default function StocksRiskDisclosurePage() {
  return (
    <LegalPage current="/legal/stocks-risk">
      <header>
        <h1>Tokenized Stocks — Investment Risk Disclosure</h1>
        <p>Last updated: July 14, 2026</p>
      </header>

      <section>
        <div data-card>
          <p>
            Investing carries risk. The value of a tokenized stock can go down as well as up, and you may get back less than you invested, including a total loss. Do not invest more than you can afford to lose. This disclosure is not investment advice.
          </p>
        </div>
        <p>
          This disclosure summarizes the main risks of buying, holding, and selling tokenized stocks in the HOLD app. Read it together with the{" "}
          <a href="/legal/tokenized-stocks">Product Disclosure</a> and our{" "}
          <a href="/terms">Terms of Service</a>. It is not exhaustive.
        </p>
      </section>

      <section>
        <h2>1. Market risk</h2>
        <p>
          Prices move. The value of a tokenized stock follows the price of the underlying share or fund, which can fall sharply and without warning due to company performance, economic conditions, interest rates, or broader market sentiment. You may lose some or all of your capital. Past performance is not a reliable indicator of future results.
        </p>
      </section>

      <section>
        <h2>2. Issuer and counterparty risk</h2>
        <p>
          A tokenized stock is a claim against a third-party issuer (Backed Finance) and depends on the custodians and counterparties holding the underlying securities. If the issuer, a custodian, or another counterparty defaults or becomes insolvent, access to the underlying shares may be delayed or impossible, and you may face a partial or total loss. HOLD does not guarantee the issuer&apos;s obligations and cannot compensate you for their failure.
        </p>
      </section>

      <section>
        <h2>3. No shareholder rights</h2>
        <p>
          Holding a tokenized stock does not make you a shareholder of the underlying company. You have no voting rights and none of the other legal rights of directly holding the share. Corporate actions may be handled by the issuer differently from a directly held share.
        </p>
      </section>

      <section>
        <h2>4. Liquidity and pricing risk</h2>
        <p>
          Tokenized stocks trade against on-chain liquidity, which can be thin. You may not be able to sell quickly, or at all, at a price close to the underlying share. The price you receive can differ from the last-traded price of the underlying and from the price shown before you confirm (slippage). On-chain liquidity trades around the clock, so a token&apos;s price can move while the underlying stock market is closed.
        </p>
      </section>

      <section>
        <h2>5. Technology, custody, and irreversibility risk</h2>
        <p>
          Tokenized stocks are settled on the Solana blockchain and held non-custodially in your own wallet. You are solely responsible for the security of your keys and recovery phrase. On-chain transactions are irreversible once broadcast: HOLD cannot cancel, reverse, or refund a trade, and cannot recover funds lost to a mistaken transaction, a lost recovery phrase, a smart-contract flaw, an oracle failure, or network congestion or outage.
        </p>
      </section>

      <section>
        <h2>6. Currency risk</h2>
        <p>
          Tokenized stocks are priced and traded in a stablecoin (for example USDC). If the value shown to you is converted into your local currency, exchange-rate movements and any de-pegging of the stablecoin can affect what you actually receive.
        </p>
      </section>

      <section>
        <h2>7. Regulatory risk</h2>
        <p>
          Tokenized securities are a developing area, and the legal and regulatory treatment varies by country and can change. Future regulation, or a change in a provider&apos;s regulatory status, could restrict, suspend, or end the availability of tokenized stocks, or affect your ability to hold or sell them. Availability is limited to eligible users in supported regions and excludes restricted jurisdictions.
        </p>
      </section>

      <section>
        <h2>8. No advice; your responsibility</h2>
        <p>
          HOLD is not a broker, adviser, or issuer, and provides no investment, tax, or legal advice and no personal recommendation. Any information in the app (including prices, charts, and company names) is for general information only. You are solely responsible for your own investment decisions and for any tax arising from them. Consider taking independent professional advice before you invest.
        </p>
      </section>

      <section>
        <h2>9. Contact</h2>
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
