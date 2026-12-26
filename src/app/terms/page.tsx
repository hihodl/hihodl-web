"use client";

import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { DefaultPageLayout } from "@/ui/layouts/DefaultPageLayout";
import { Button } from "@/ui/components/Button";
import { Wordmark } from "@/components/site/Wordmark";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function TermsPage() {
  return (
    <DefaultPageLayout>
      <div className="flex h-full w-full flex-col items-center overflow-y-auto overflow-x-hidden bg-gradient-to-b from-[#060B10] to-[#0B1520]">
        {/* ==== TOP BAR ==== */}
        <div className="flex w-full flex-col items-center justify-center bg-[#0a141e66] px-6 py-6 sticky top-0 z-50 backdrop-blur-xl transition-all duration-300 mobile:px-2 mobile:py-2 mb-6 md:mb-8">
          <div className="flex w-full max-w-[1280px] items-center justify-between rounded-2xl bg-[#0a141e26] px-8 py-4 shadow-lg backdrop-blur-2xl border-b border-[rgba(255,255,255,0.12)] border-t-2 border-t-brand-600 mobile:hidden">
            <Link href="/" aria-label="HOLD home" className="text-[#eaf6ffff] hover:text-brand-ffb703 transition">
              <Wordmark className="h-5 w-auto" />
            </Link>
            <Button
              className="hover:shadow-[0_0_28px_rgba(255,183,3,0.5)] hover:shadow-[0_0_28px_rgba(255,183,3,0.5)]:hover inline-flex items-center px-6 py-3 rounded-xl text-black font-['Inter'] font-[700] bg-brand-ffb703 transition-all duration-300"
              onClick={() => (window.location.href = "/#waitlist")}
            >
              Join Beta
            </Button>
          </div>
        </div>

        {/* ==== CONTENT ==== */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex w-full max-w-[900px] flex-col gap-8 px-4 sm:px-6 md:px-8 py-16 md:py-24"
        >
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-['Inter'] font-[700] -tracking-[0.05em] leading-tight text-[#eaf6ffff]">
              Terms of Service
            </h1>
            <p className="text-base sm:text-lg text-[#94a3b8ff] font-['Inter'] font-[400]">
              Last updated: December 26, 2026
            </p>
          </div>

          <div className="flex flex-col gap-8 text-[#eaf6ffff] font-['Inter'] font-[400] leading-relaxed">
            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">1. Acceptance of Terms</h2>
              <p className="text-[#94a3b8ff]">
                These Terms of Service are a binding agreement between you and HIHODL TECHNOLOGIES OÜ, a company incorporated in Estonia (&quot;HOLD&quot;, &quot;we&quot;, &quot;us&quot;). By accessing and using HOLD&apos;s website (hihodl.xyz) and services, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">2. Description of Service</h2>
              <p className="text-[#94a3b8ff]">
                HOLD provides a self-custodial, multichain cryptocurrency wallet and the services built around it: sending, receiving and swapping digital assets, payment links, savings features, the Hi assistant, and travel bookings (flights, stays, experiences and mobile data plans), together with the HiPoints rewards programme. We may modify, suspend, or discontinue any part of the services; where a change takes away something you rely on, we will tell you in advance unless the law, a provider, or security requires us to act at once.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">2.1 Product terms</h3>
              <p className="text-[#94a3b8ff]">
                Some products have their own terms, which apply on top of these Terms when you use that product and are shown or linked before you pay: the{" "}
                <a href="/legal/flights" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">Flight Terms</a>, the{" "}
                <a href="/legal/stays" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">Stay Terms</a>, the{" "}
                <a href="/legal/experiences" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">Experience Terms</a>, the{" "}
                <a href="/legal/esim" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">eSIM Terms of Sale</a>, the{" "}
                <a href="/legal/hipoints" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">HiPoints Terms</a>, and the tokenized stocks disclosures in Section 6. Where product terms and these Terms say different things about that product, the product terms prevail.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">2.2 One product per booking; no package travel</h3>
              <p className="text-[#94a3b8ff]">
                Each travel booking you make through HOLD is a single, separate service: a flight, a stay, a data plan, or an experience, each with its own supplier, price, and contract. HOLD does not combine travel services into packages or sell them as linked travel arrangements, and booking more than one service through HOLD does not create a package between them. Any optional extra offered with a booking (such as seats, bags, or cancellation cover) belongs to that booking and is sold on the terms shown with it.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">3. Eligibility</h2>
              <p className="text-[#94a3b8ff]">
                You must be at least 18 years old to use our services. By using HOLD, you represent and warrant that:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li>You are of legal age to form a binding contract</li>
                <li>You are not prohibited from using our services under applicable laws</li>
                <li>You will comply with all applicable local, state, national, and international laws and regulations</li>
                <li>All information you provide is accurate, current, and complete</li>
              </ul>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">3.1 Booking for other people, including children</h3>
              <p className="text-[#94a3b8ff]">
                You may use HOLD to book travel for other people, including children under 18. When you do, you confirm that you are authorised to act for each of them, that the details you give for them are accurate, and that you accept the applicable terms on their behalf and are responsible for the booking. Children travel under the supplier&apos;s own rules for minors, including any requirement to travel with an adult; HOLD does not book unaccompanied minors. Only the account holder, who must be 18 or over, has a HOLD account; a person you book for does not.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">4. User Accounts and Registration</h2>
              <div className="flex flex-col gap-3 text-[#94a3b8ff]">
                <p>
                  When you create an account, you agree to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain and promptly update your information to keep it accurate</li>
                  <li>Maintain the security of your account credentials</li>
                  <li>Accept responsibility for all activities that occur under your account</li>
                  <li>Notify us immediately of any unauthorized use of your account</li>
                </ul>
              </div>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">5. Self-Custodial Wallet</h2>
              <p className="text-[#94a3b8ff]">
                HOLD is non-custodial software: a multichain self-custody wallet that lets you generate, store, and use cryptographic keys on your own device and interact directly with public blockchain networks. HOLD is a software provider, not a bank, custodian, or exchange. This means:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li>You are the sole owner and controller of your wallet, and you are solely responsible for the security of your private keys, seed phrase (recovery phrase), and PIN</li>
                <li>Your keys are generated on your own device, and we never hold them. We cannot sign with your wallet, and we cannot freeze or seize your funds. Money leaves your wallet only when you authorise it: either one payment at a time from your device, or through a spending permission you signed for a specific feature, within the limit you chose (Section 5.2)</li>
                <li>You are solely responsible for all transactions you authorize from your wallet and bear all risk of any resulting losses</li>
                <li>We never receive your PIN, and we do not transmit your recovery phrase to our servers in readable form</li>
                <li>You must keep your recovery information secure and confidential, and you are responsible for the acts of anyone to whom you grant access to your wallet or device</li>
              </ul>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">5.1 Encrypted cloud backup of your recovery phrase</h3>
              <p className="text-[#94a3b8ff]">
                So that you can restore your wallet on a new device by signing in, HOLD stores an encrypted copy of your recovery phrase. Encryption and decryption happen on your device; the phrase is never sent to us in readable form.
              </p>
              <p className="text-[#94a3b8ff]">
                You should understand what this does and does not mean. The key that encrypts this backup is currently derived from values held on our systems rather than from a secret only you know. That is what allows you to recover your wallet with nothing but your sign-in, and it also means that <span className="text-[#eaf6ffff] font-[600]">HOLD is technically capable of decrypting this backup</span>. We do not do so, it is not part of how the product works, and it does not give us the ability to move your funds without you. We are replacing this design with one in which no single party, HOLD included, holds enough material to decrypt the backup alone. We would rather tell you this plainly than describe our software as something it is not.
              </p>
              <p className="text-[#94a3b8ff]">
                If you do not want us to hold a recoverable backup of your recovery phrase, write your recovery phrase down and keep it somewhere safe, then email{" "}
                <a href="mailto:privacy@hihodl.xyz" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">privacy@hihodl.xyz</a>
                {" "}and we will delete the stored backup. After deletion, your recovery phrase is the only way to restore your wallet, and if you lose it, no one — including us — can recover your funds.
              </p>
              <p className="text-[#94a3b8ff]">
                Any optional time-lock, allowlist, spending-limit, or smart-wallet recovery features are tools you configure and control; they do not transfer custody of your keys or assets to us.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">5.2 Spending permissions you sign</h3>
              <p className="text-[#94a3b8ff]">
                Some features pay for things later without asking you to approve each payment: Hi Go (Hi paying for a booking from the budget you set), the automatic renewal of a data plan, your share of a monthly group bill, and any other feature that says so before you turn it on. To make that possible, you sign one permission on the blockchain that lets a key held by HOLD take money from your wallet later, up to a maximum you choose. You should know how this works:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li>Before you sign, we show you what the permission is for, the token, the network, and the maximum. In total, the key can never take more than that maximum. Taking more needs a new signature from you.</li>
                <li>Each feature has its own key, used only for that feature. A permission you signed for data plan renewals cannot be used to pay for a hotel, and the other way round.</li>
                <li>On the blockchain, the permission has no end date. It lasts until it is used up or you withdraw it. Any tighter limits the feature offers, such as a weekly budget, a per purchase limit, or the kinds of things it may pay for, are applied by our systems before each payment, not by the blockchain.</li>
                <li>You can withdraw a permission at any time: in the app where the feature offers it (Hi Go and data plan renewals do), and in every case by setting it to zero on the blockchain with any compatible wallet. Withdrawing stops future payments; it does not undo payments already made.</li>
                <li>We can pause every payment made this way at once if something looks wrong. A paused payment takes nothing.</li>
                <li>We keep these keys secure and use them only as described here. If one of them were ever compromised, the most it could take from you is what is left of the permission you signed.</li>
              </ul>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">6. Identity Verification (KYC) and Regulated Features</h2>
              <p className="text-[#94a3b8ff]">
                Core self-custody wallet functionality is available broadly, subject to applicable law. However, certain features require identity verification before they can be unlocked.
              </p>
              <div className="flex flex-col gap-3 text-[#94a3b8ff]">
                <div>
                  <h3 className="text-xl font-[600] text-[#eaf6ffff] mb-2">6.1 Verification is required for certain features</h3>
                  <p>
                    To access features such as on-ramps, off-ramps, fiat payment rails (for example SPEI in Mexico), USD and fiat accounts, and the payment card (collectively, &quot;Regulated Features&quot;), you must complete identity verification (&quot;KYC&quot;) in accordance with applicable anti-money-laundering, counter-terrorist-financing, and sanctions requirements.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-[600] text-[#eaf6ffff] mb-2">6.2 Verification is performed by Sumsub</h3>
                  <p>
                    Identity verification is performed by our verification partner, Sumsub (Sum and Substance Ltd.) and/or its affiliates (&quot;Sumsub&quot;). When you complete verification, your identity documents, selfie and liveness check, and biometric data are captured and processed by Sumsub. HOLD does not store your identity documents, selfie, or biometric data on your device or on our servers — HOLD receives only a verification status and the minimum data required for compliance. See our Privacy Policy for details, including the explicit consent required for biometric (special-category) data.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-[600] text-[#eaf6ffff] mb-2">6.3 Downstream providers</h3>
                  <p>
                    To enable Regulated Features, we and/or Sumsub may share your verification result and relevant compliance data (such as country of residence) with regulated third-party providers. Those providers are named, with what each one does and what data it receives, on our{" "}
                    <a href="/legal/providers" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">Service Providers</a>
                    {" "}page, which we keep current as integrations change. Some providers run their own independent KYC and may require additional information directly from you. Your use of a provider&apos;s services is also governed by that provider&apos;s own terms and privacy policy.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-[600] text-[#eaf6ffff] mb-2">6.4 Country eligibility</h3>
                  <p>
                    Availability of Regulated Features depends on your country of residence and on provider coverage. During verification you may be asked to select your country from a list of supported regions; if your country is not listed, the relevant feature is not available to you, and Regulated Features may be unavailable in some jurisdictions. Supported jurisdictions may change as providers add or remove coverage.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-[600] text-[#eaf6ffff] mb-2">6.5 Tokenized stocks (tokenized equities)</h3>
                  <p>
                    HOLD provides passive, non-custodial software that lets you access tokenized stocks (also called tokenized equities) — blockchain tokens that track the price of an underlying share or fund and are issued by a third-party issuer under a prospectus approved in the European Union / Liechtenstein. A tokenized stock is a security and is not the underlying share; holding it does not make you a shareholder and confers no voting or other shareholder rights. In relation to tokenized stocks, HOLD is <span className="text-[#eaf6ffff] font-[600]">not</span> a broker-dealer, exchange, investment firm, financial adviser, or issuer; does not custody, mint, redeem, or take the other side of your trade; and provides no investment advice or recommendation. You buy and sell tokenized stocks yourself, through a non-custodial on-chain swap executed against third-party liquidity from your own wallet. On-chain transactions are irreversible. Tokenized stocks carry issuer, counterparty, market, liquidity, technology, and regulatory risk, including the possible total loss of your capital.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-[600] text-[#eaf6ffff] mb-2">6.6 Eligibility, restrictions, and required disclosures for tokenized stocks</h3>
                  <p>
                    Tokenized stocks are offered only to eligible, identity-verified users resident in supported regions, and are gated by both a location check and a verified-residence (KYC) check. They are not offered, sold, or marketed to U.S. Persons or to persons in the United States, Canada, the United Kingdom, Australia, or any other restricted jurisdiction; the underlying tokens are offered outside the United States to non-U.S. Persons in reliance on Regulation S. By buying, holding, or selling a tokenized stock you represent that you are not a U.S. Person, are not located in or resident of a restricted jurisdiction, and are acting for your own account. Your use of tokenized stocks is additionally governed by, and you must read and accept, the{" "}
                    <a href="/legal/tokenized-stocks" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">Tokenized Stocks Product Disclosure</a>, the{" "}
                    <a href="/legal/stocks-risk" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">Investment Risk Disclosure</a>, and the{" "}
                    <a href="/legal/restricted-jurisdictions" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">Restricted Jurisdictions</a> list. The &quot;as is&quot; / no-warranty disclaimer and the limitation of liability elsewhere in these Terms apply in full to tokenized stocks.
                  </p>
                </div>
                <p>
                  We, our partners, or providers may decline, suspend, or revoke access to Regulated Features if verification is not completed, if documents do not satisfy applicable criteria, or where required by law or risk controls.
                </p>
              </div>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">7. Electronic Communications and E-Signature</h2>
              <p className="text-[#94a3b8ff]">
                The Services are provided electronically. By using HOLD you agree to transact with us, to sign agreements and consents (including KYC and biometric-processing consents collected via our verification partner), and to receive disclosures, notices, and other communications in electronic form. For full details, see our{" "}
                <a href="/e-sign" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">
                  Consent to Electronic Communications and Signatures
                </a>
                .
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">8. Acceptable Use</h2>
              <p className="text-[#94a3b8ff]">
                You agree not to use our services to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li>Violate any applicable laws or regulations</li>
                <li>Engage in any illegal or fraudulent activities</li>
                <li>Infringe upon the rights of others, including intellectual property rights</li>
                <li>Transmit any malicious code, viruses, or harmful software</li>
                <li>Attempt to gain unauthorized access to our systems or other users&apos; accounts</li>
                <li>Interfere with or disrupt the integrity or performance of our services</li>
                <li>Use our services for money laundering, terrorist financing, or other criminal activities</li>
                <li>Use Hi to impersonate someone, to deceive a merchant or another person, or to make a purchase or booking you are not entitled to make</li>
                <li>Use Hi on an account, website, or service you are not entitled to use, or to get around its security checks</li>
                <li>Use Hi to harass, threaten, or spam people, or to contact people who have not agreed to be contacted</li>
                <li>Game referrals, HiPoints, rewards, or the limits we set on Hi</li>
              </ul>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">9. Referral Program</h2>
              <p className="text-[#94a3b8ff]">
                If you participate in our referral program:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li>You must comply with all applicable laws and regulations regarding referrals and marketing</li>
                <li>You may not use spam, fraudulent, or deceptive practices</li>
                <li>We reserve the right to modify, suspend, or terminate the referral program at any time</li>
                <li>We reserve the right to disqualify any referrals that violate these terms</li>
                <li>Referral rewards are subject to change and are not guaranteed</li>
              </ul>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">10. Intellectual Property</h2>
              <p className="text-[#94a3b8ff]">
                All content, features, and functionality of our services, including but not limited to text, graphics, logos, icons, images, and software, are the exclusive property of HOLD and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">11. Disclaimers</h2>
              <p className="text-[#94a3b8ff]">
                Our services are provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, either express or implied. We do not warrant that:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li>Our services will be uninterrupted, secure, or error-free</li>
                <li>Any defects or errors will be corrected</li>
                <li>Our services are free of viruses or other harmful components</li>
                <li>The results obtained from using our services will be accurate or reliable</li>
              </ul>
              <p className="text-[#94a3b8ff] mt-2">
                Cryptocurrency transactions are irreversible. You are solely responsible for verifying transaction details before confirming.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">12. Informational Tools and Estimates (Traveler)</h2>
              <p className="text-[#94a3b8ff]">
                Some features of the Services — including Traveler and any visa-day, Schengen 90/180, tax-residency, or similar calculators, counters, forecasts, and estimates (collectively, &quot;Informational Tools&quot;) — are provided for general informational and planning purposes only. Informational Tools are not tax, legal, accounting, or immigration advice; HOLD is not a tax advisor, law firm, accountancy, or immigration adviser; and no advisory, professional, or fiduciary relationship is created by your use of them.
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li><span className="text-[#eaf6ffff] font-[600]">Estimates only.</span> Outputs are estimates generated from the information you enter and from third-party or public datasets that may be incomplete, outdated, or inapplicable to your specific circumstances.</li>
                <li><span className="text-[#eaf6ffff] font-[600]">No reliance.</span> You must not rely on Informational Tools as the sole basis for any travel, residence, immigration, or tax decision. Immigration officers and tax and other authorities apply their own rules and records, which may differ from ours and which govern.</li>
                <li><span className="text-[#eaf6ffff] font-[600]">Verify with official sources.</span> Before acting, confirm current requirements with the relevant government, consulate, embassy, or tax authority, and, for anything with real consequences, a qualified professional.</li>
                <li><span className="text-[#eaf6ffff] font-[600]">Your responsibility.</span> You are solely responsible for your own compliance with immigration, residence, and tax laws, and for the accuracy of the information you enter.</li>
              </ul>
              <p className="text-[#94a3b8ff]">
                The &quot;as is&quot; / no-warranty disclaimer in Section 11 and the limitation of liability in Section 14 apply in full to the Informational Tools. Further detail on how these estimates are produced, the data behind them, and their limits is available at{" "}
                <a href="/legal/traveler" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">
                  hihodl.xyz/legal/traveler
                </a>
                .
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">13. Hi, Your Assistant</h2>
              <p className="text-[#94a3b8ff]">
                Hi is the AI assistant built into HOLD. It can answer questions, plan trips, find and book travel, read the bookings you forward or that it finds in an account you connected, use websites for you in a browser that runs on our servers, and, if you turn on Hi Go, pay for some bookings from a budget you set. Hi is software, not a person. In the app you may give it another name; these Terms still apply.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">13.1 What you authorise</h3>
              <p className="text-[#94a3b8ff]">
                When you ask Hi to do something, you authorise HOLD to take the steps reasonably needed to do it, within what you asked and the limits you set. Hi is designed to ask you before going further when a request is unclear, when what it found is materially different from what you asked for, or when it would cost you money you have not approved. It may decline or stop a task when it cannot do it safely, when it cannot confirm that you are entitled to do it, or when the outcome is uncertain. You can stop a task Hi is running at any time.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">13.2 Payments and bookings</h3>
              <p className="text-[#94a3b8ff]">
                Apart from Hi Go and the other spending permissions in Section 5.2, Hi does not pay for anything without your approval on your phone. Hi shows you what a booking is and what it costs before you approve it. A payment belongs to one booking. If the price or offer Hi found is no longer available when it comes to pay, Hi does not pay a different price on its own: it tells you, and you decide. Each booking is governed by its product terms (Section 2.1).
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">13.3 Hi Go</h3>
              <p className="text-[#94a3b8ff]">
                If you turn on Hi Go, you choose a budget, what Hi may pay for (for example stays, flights, or data plans), and the amount above which Hi must ask you first. Hi may then pay for a booking it found for you and you chose, within those limits, without asking you to approve that payment on your phone. Hi Go pays through a spending permission you sign, as Section 5.2 explains. Every payment Hi makes appears in Hi Go&apos;s Activity. You can lower your limits or turn Hi Go off at any time; doing so does not cancel bookings already made.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">13.4 Websites and your accounts with other companies</h3>
              <p className="text-[#94a3b8ff]">
                Hi can use a website for you in a browser that runs on our servers, for example to check you in for a flight, sign you up for an event, or reserve a table. You can watch it while it works. When a site asks you to sign in, Hi may fill in the email address or phone number you use on that site. You type your own password and any one-time code yourself, in the live view. We never keep one-time codes, and we keep a password only if you choose to save it, as our Privacy Policy explains. So that you do not have to sign in every time, we keep the signed-in session for the sites you use with Hi, the way a browser remembers you; you can remove them at any time by disconnecting the site in Settings, Connected sites, or by writing to privacy@hihodl.xyz. When a site asks for payment, you enter it yourself, and the step that confirms a booking needs your approval.
              </p>
              <p className="text-[#94a3b8ff]">
                If you ask Hi to do something later, such as checking you in when check-in opens, it does it at that time without asking you again; you can cancel it in the app until it starts. Unless you tell it otherwise, Hi picks options that cost nothing extra, such as a free seat.
              </p>
              <p className="text-[#94a3b8ff]">
                On those sites Hi acts as you, with your account. You remain responsible for that account and for following that site&apos;s terms. Some sites do not allow automated use, and a site may refuse, limit, or close an account; those decisions are the site&apos;s, not ours.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">13.5 Connected accounts and what Hi remembers</h3>
              <p className="text-[#94a3b8ff]">
                When you connect an email account or a calendar, you authorise HOLD to use the access you grant only as our{" "}
                <a href="/privacy" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">Privacy Policy</a>
                {" "}describes. You can disconnect it in the app or with the provider at any time. The Privacy Policy also explains what Hi remembers about you, where it learns it, and how to delete it.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">13.6 Other people</h3>
              <p className="text-[#94a3b8ff]">
                When you ask Hi to book for, message, charge, or add other people, for example in a group, a shared plan, or a bill, you confirm that you are entitled to share their details and to contact them in that way.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">13.7 Hi can be wrong</h3>
              <p className="text-[#94a3b8ff]">
                Hi&apos;s answers and suggestions are generated by AI and can be incomplete, out of date, or wrong, including prices, times, rules, and entry requirements. Check what matters before you rely on it, especially before you pay, travel, or make a decision with financial, legal, medical, or immigration consequences. Hi is not a financial, legal, tax, medical, or immigration adviser. What Hi says about visas, days abroad, or tax is an Informational Tool under Section 12.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">13.8 Your content</h3>
              <p className="text-[#94a3b8ff]">
                You keep ownership of what you give Hi, including messages, voice notes, files, and bookings. You give HOLD a limited licence to host, process, and transmit it only to provide and secure the services and as the Privacy Policy describes. You may use what Hi creates for you; it may not be unique, and other people may receive similar results.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">13.9 Availability</h3>
              <p className="text-[#94a3b8ff]">
                Some of Hi&apos;s features are released gradually. They may be available only to some users or on some plans, have monthly limits, or change or be paused. The &quot;as is&quot; disclaimer in Section 11 and the limitation of liability in Section 14 apply to Hi.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">14. Limitation of Liability</h2>
              <p className="text-[#94a3b8ff]">
                To the maximum extent permitted by law, HOLD and its affiliates, officers, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, use, goodwill, or other intangible losses, resulting from:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li>Your use or inability to use our services</li>
                <li>Any unauthorized access to or use of our servers or your personal information</li>
                <li>Any errors or omissions in our services, including any estimate produced by an Informational Tool</li>
                <li>Any fine, penalty, denied entry, overstay, tax liability, or other consequence arising from your reliance on an Informational Tool</li>
                <li>Any loss of funds due to loss of private keys or seed phrases</li>
                <li>Any blockchain network issues or failures</li>
                <li>Any act or omission of an airline, property, network operator, or other supplier in providing a service you booked through HOLD</li>
                <li>Any decision a website or company makes about an account of yours that Hi used on your instructions</li>
              </ul>
              <p className="text-[#94a3b8ff]">
                To the maximum extent permitted by law, our total liability to you for all claims arising out of or relating to the services in any twelve-month period is limited to the greater of (a) the fees you paid to HOLD in that period and (b) EUR 100. Amounts you paid to a supplier for a booking are governed by the product terms for that booking and are not reduced by this limit.
              </p>
              <p className="text-[#94a3b8ff]">
                Nothing in these Terms excludes or limits liability that cannot be excluded or limited by law, including liability for death or personal injury caused by negligence, for fraud, for gross negligence or wilful misconduct, or your statutory rights as a consumer.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">15. Indemnification</h2>
              <p className="text-[#94a3b8ff]">
                You agree to indemnify, defend, and hold harmless HOLD and its affiliates, officers, employees, and agents from any claims, damages, losses, liabilities, and expenses (including legal fees) arising out of or relating to your use of our services, violation of these terms, or infringement of any rights of another.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">16. Termination</h2>
              <p className="text-[#94a3b8ff]">
                You may stop using HOLD and close your account at any time. We may end these Terms or suspend your access with 30 days&apos; notice, or immediately where you have seriously or repeatedly breached them, where we are required to by law or by a provider or authority, or where it is necessary to protect you, other users, or the services from fraud or a security threat. We will tell you why unless the law prevents us.
              </p>
              <p className="text-[#94a3b8ff]">
                Termination never takes your assets: your wallet is self-custodial, and your recovery phrase continues to give you access to it with any compatible wallet software. Bookings already confirmed stay in force under their product terms, and money owed to you (including refunds) is still paid.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">17. Governing Law</h2>
              <p className="text-[#94a3b8ff]">
                HOLD is operated by HIHODL TECHNOLOGIES OÜ, a company incorporated in Estonia. Except where mandatory local consumer-protection law of your country of residence provides otherwise, these Terms of Service shall be governed by and construed in accordance with the laws of Estonia, without regard to its conflict of law provisions. Any disputes arising from these terms or your use of our services shall be resolved through appropriate legal channels.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">18. Changes to Terms</h2>
              <p className="text-[#94a3b8ff]">
                We may update these Terms. If a change materially affects your rights or obligations, we will give you at least 30 days&apos; notice in the app or by email before it takes effect, and you may close your account before then if you do not agree. Changes required by law, or that only add features or fix errors, may take effect sooner. Each booking is governed by the terms in force when you confirmed it.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">19. Severability</h2>
              <p className="text-[#94a3b8ff]">
                If any provision of these Terms of Service is held to be invalid or unenforceable by a court, the remaining provisions will remain in effect. These Terms of Service, the product terms referred to in Section 2.1, and our Privacy Policy together constitute the entire agreement between you and HOLD regarding our services. These Terms are written in English; where we provide a translation, the English version prevails to the extent permitted by law.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">20. Complaints</h2>
              <p className="text-[#94a3b8ff]">
                If something has gone wrong, write to{" "}
                <a href="mailto:legal@hihodl.xyz" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">legal@hihodl.xyz</a>
                {" "}with your account email and, for a booking, its reference. We acknowledge complaints within 5 business days and aim to give a full answer within 30 days. If you live in the European Union and are not satisfied with our answer, you may refer the dispute to the Estonian Consumer Disputes Committee (Tarbijavaidluste komisjon) or to the consumer dispute body of your own country. This does not affect your right to go to court.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">21. Contact Information</h2>
              <p className="text-[#94a3b8ff]">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="bg-white/5 rounded-xl p-6 border border-[rgba(255,255,255,0.08)] backdrop-blur-xl">
                <p className="text-[#eaf6ffff] font-[600] mb-2">HIHODL TECHNOLOGIES OÜ</p>
                <p className="text-[#94a3b8ff]">Registered in Estonia — the entity behind HOLD</p>
                <p className="text-[#94a3b8ff]">Email: legal@hihodl.xyz</p>
                <p className="text-[#94a3b8ff]">Website: https://hihodl.xyz</p>
              </div>
            </section>
          </div>
        </motion.section>

        {/* ==== FOOTER ==== */}
        <div className="flex w-full flex-col items-center px-4 sm:px-6 md:px-8 py-12 border-t-2 border-[rgba(255,255,255,0.08)] mt-8">
          <div className="flex w-full max-w-[1280px] flex-col items-center gap-6">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              <a href="/privacy" className="text-[#94a3b8ff] hover:text-brand-ffb703 transition text-sm font-['Inter']">
                Privacy
              </a>
              <a href="/terms" className="text-[#94a3b8ff] hover:text-brand-ffb703 transition text-sm font-['Inter']">
                Terms
              </a>
              <a href="/legal/flights" className="text-[#94a3b8ff] hover:text-brand-ffb703 transition text-sm font-['Inter']">
                Flights
              </a>
              <a href="/legal/stays" className="text-[#94a3b8ff] hover:text-brand-ffb703 transition text-sm font-['Inter']">
                Stays
              </a>
              <a href="/legal/experiences" className="text-[#94a3b8ff] hover:text-brand-ffb703 transition text-sm font-['Inter']">
                Experiences
              </a>
              <a href="/legal/hipoints" className="text-[#94a3b8ff] hover:text-brand-ffb703 transition text-sm font-['Inter']">
                HiPoints
              </a>
              <a href="/legal/providers" className="text-[#94a3b8ff] hover:text-brand-ffb703 transition text-sm font-['Inter']">
                Providers
              </a>
              <a href="/e-sign" className="text-[#94a3b8ff] hover:text-brand-ffb703 transition text-sm font-['Inter']">
                E-Sign Consent
              </a>
            </div>
            <span className="font-['Inter'] text-[13px] font-[400] leading-[19px] text-[#94a3b8ff]">
              © 2026 HOLD. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </DefaultPageLayout>
  );
}

