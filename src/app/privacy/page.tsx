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

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-base sm:text-lg text-[#94a3b8ff] font-['Inter'] font-[400]">
              Last updated: December 26, 2026
            </p>
          </div>

          <div className="flex flex-col gap-8 text-[#eaf6ffff] font-['Inter'] font-[400] leading-relaxed">
            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">1. Introduction</h2>
              <p className="text-[#94a3b8ff]">
                Welcome to HOLD, a service of HIHODL TECHNOLOGIES OÜ, a company incorporated in Estonia (&quot;HOLD&quot;, &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your privacy and ensuring you have a positive experience on our website and in using our products and services. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website hihodl.xyz or use our services.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">2. Information We Collect</h2>
              <div className="flex flex-col gap-3 text-[#94a3b8ff]">
                <div>
                  <h3 className="text-xl font-[600] text-[#eaf6ffff] mb-2">2.1 Information You Provide</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Email address when you join our waitlist</li>
                    <li>Referral information and codes</li>
                    <li>Any other information you voluntarily provide to us</li>
                  </ul>
                  <p className="mt-3">
                    <strong>Bookings you add to a plan.</strong> You can send a booking email to your HOLD email address (described below), or share a PDF, screenshot or text into the HOLD app. We read it to pull out the trip details: the kind of booking, dates and times, places, the flight, train or hotel, the booking reference, the names of the passengers or guests, and the price. A PDF, screenshot or text you share is not stored once it has been read; an email that reaches your HOLD email address is kept in Hi&apos;s Mailbox as described below. If a detail is not in the booking, we leave it empty rather than guess it.
                  </p>
                  <p className="mt-3">
                    <strong>Your HOLD email address and Hi&apos;s Mailbox.</strong> Your HOLD username is also an email address, <em>username@hihodl.xyz</em> (older accounts may also have a personal trips.hihodl.xyz address, which keeps working). You can forward emails to it one by one, or set your email provider, for example Gmail, to forward a copy of every email you receive. Email to this address is received by Cloudflare and passed to our servers. What we do with each email:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 mt-3">
                    <li>A first check, without AI, looks at the sender, the subject, the start of the text and the kind of attachments. An email that is plainly not a booking, an event or appointment, a bill, a subscription or a payment (for example a newsletter, a social network notification or a personal message) is not read by AI and nothing is taken from it.</li>
                    <li>Every other email is read by our AI provider to pull out what it holds: bookings, events and appointments, bills and subscriptions (provider, amount, due date, period and the lines on the bill), orders, and anything else you may need to act on (for example a free trial about to end, a price going up, a payment that failed, a document that expires, money you can claim, or someone waiting for your answer). Hi uses them to fill your plans, your agenda and your Bills, to remind you before a payment is due, and to ask whether you want help with the rest. Of that last kind we keep only who it is from, one short line and the date.</li>
                    <li>An email that comes from one of your own addresses is used straight away. An email from anyone else is read, but nothing from it is added to your plans, agenda or Bills until you tap Add in Hi&apos;s Mailbox; you can also mark it Not mine.</li>
                    <li>A sign in code sent by a website Hi uses for you (for example an airline) is used only so Hi can sign in for you. It is never shown in the Mailbox and its text is not kept.</li>
                    <li>Each email appears in Hi&apos;s Mailbox with its sender, subject, date and what Hi did with it. Its text and its PDF and picture attachments are stored encrypted (AES-256-GCM) so you can open it in the app. Its text is cleaned first: scripts, forms and trackers are removed, and pictures load through our server, so the sender cannot tell when or where you opened it.</li>
                    <li>An email nothing was taken from, a sign in email, or one you marked Not mine or dismissed is deleted after 7 days; every other email after 30 days, unless you tap Keep. You can delete any email from the Mailbox at any time. While an email is being read, its original copy is held for at most 24 hours and then deleted.</li>
                  </ul>
                  <p className="mt-3">
                    What is taken from an email is only data for Hi: nothing written in an email can make Hi do something.
                  </p>
                  <p className="mt-3">
                    <strong>Where a booking goes.</strong> HOLD puts every booking you add into a trip for you, and tells you where it went so you can move it with one tap. It goes to a trip that already holds the same booking reference; or to a plan you share with others in a group or a one to one chat, but only when its dates overlap the booking and its place or its members match the booking (the destination, or the names of the passengers or guests); or to one of your own personal trips with the same dates; or, if nothing fits, to a new personal trip named after the destination. Dates alone never put a booking into a plan other people see. To match passengers we compare their names only with the names of the people in your own chats, never with anyone else on HOLD. A booking from a sender we could not verify only ever goes to your own personal trips.
                  </p>
                  <p className="mt-3">
                    <strong>Personal trips.</strong> A personal trip is a plan only you can see. Nobody else is in it unless you move a booking into a plan you share.
                  </p>
                  <p className="mt-3">
                    Members of the plan see the trip details. The booking reference, passenger names and price are shown only to the person who added the booking and to the people travelling on it; when the passengers on a booking are members of the plan, they count as travelling on it. A forwarded email counts as yours only when it comes from one of your own addresses (your account&apos;s email, your connected Gmail, or the travel email you confirmed) and passes the sender&apos;s email authentication (DMARC). If a booking is later changed or cancelled and you forward that email too, we update or remove the trip item it matches. You can create a new trips address at any time, and the old one stops working.
                  </p>
                  <p className="mt-3">
                    <strong>Your travel email.</strong> You can tell HOLD which email address your booking confirmations go to, even if it is not the one you sign in with. We send a six digit code to that address and use it only after you enter the code. HOLD fills it in as the contact email when you book a stay, a flight or an experience in the app, so the confirmation reaches the inbox your trips are built from. You can change or remove it at any time.
                  </p>
                  <p className="mt-3">
                    <strong>Gmail.</strong> HOLD does not ask Google for access to your Gmail. To bring your email to HOLD, you set Gmail to forward it to your HOLD email address, as described above, and you can stop that at any time in Gmail&apos;s settings. HOLD&apos;s use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. We use Google Calendar data only for what is described below; we do not use it for advertising, we do not sell it, we do not let people read it except with your permission, for security or to comply with the law, and we do not use it to train AI models.
                  </p>
                  <p className="mt-3">
                    <strong>Your phone&apos;s calendar.</strong> If you choose Add to my calendar, HOLD writes the trip items you travel on into a calendar named HOLD on your phone. If you also allow HOLD to see your phone&apos;s calendars (the app asks your phone for permission the first time Hi needs it), then while you talk to Hi the app sends the times you are busy over the next weeks, without the names of your events, so Hi can tell you whether you are free and whether a booking clashes with something. Those busy times are sent to our AI provider only to answer you and are not used to train models; HOLD does not store them, and never changes an event in your phone&apos;s calendars. The app can also remind you, the evening before, of what is in your phone&apos;s calendar: it reads it on your phone and your phone sets the notification itself, so those events are never sent to HOLD. You can turn that off in Settings, Connected accounts. You can withdraw the permission at any time in your phone&apos;s settings.
                  </p>
                  <p className="mt-3">
                    <strong>Your address book.</strong> If you allow HOLD to see your contacts, the app turns each phone number into a one way code (a hash) on your phone and asks which codes belong to people on HOLD who verified their number and let others find them by it. Only the codes are sent, and we do not keep them. While you talk to Hi, the app also sends the names you saved for the people it found, so Hi can find &quot;Marta&quot; when you ask to pay or ask her; we do not keep those names, and only the names that match what you asked for reach our AI provider. You can withdraw the permission at any time in your phone&apos;s settings.
                  </p>
                  <p className="mt-3">
                    <strong>Where you are.</strong> If you allow HOLD to use your location while you use the app, your phone turns it into the name of the city and country you are in, and only that is sent with your messages to Hi, so it can suggest an eSIM, places or the local money for where you are. HOLD never asks for your location in the background, does not store it, and never sends your exact position to Hi.
                  </p>
                  <p className="mt-3">
                    <strong>Reminders.</strong> When you ask Hi to remind you of something, the reminder is set on your phone as a notification. HOLD does not keep it on its servers. Hi also sends you a message the evening before an appointment in your agenda or a booking you travel on, and for some of them another about an hour before. We use the title, time, place and anything the email asked you to bring. To tell you when to leave, we ask our maps provider for the way there from the hotel you sleep in that night or, if there is none, from the home address you gave Hi. If you turned on Show event names, the evening message also names what is in your own Google or Outlook calendar the next day (never its place on a map). Ask Hi not to remind you of a booking, or of your own calendar, and it stops.
                  </p>
                  <p className="mt-3">
                    <strong>Connecting your Google Calendar.</strong> If you allow it when you connect your Google account, HOLD creates a calendar named HOLD in your Google account and keeps the trip items you travel on in it: the title, times, place, booking reference and a link back to the app. HOLD changes only that calendar, updates an event when the booking changes and removes it when the booking is cancelled; an event you delete yourself is never added back. If you also allow HOLD to see when you are busy, then when a new booking reaches your trips we ask Google whether you are busy at that time, and only learn the busy times, not what they are; if something clashes, Hi sends you a message about it. Two more choices are off unless you turn them on in Settings, Connected accounts: <em>Show event names</em> lets HOLD read the names and times of your own events around your bookings, so Hi can tell you which one clashes, and of the next day&apos;s events, so Hi can remind you of them the evening before; <em>Let Hi move my events</em> lets HOLD move one of your events to another time, only after you tap yes, and never an event that has other people on it. Event names are shown only to you; a message that names one waits for the app to collect it for at most 30 days and is then part of your chat with Hi, which is sent to our AI provider when you write to Hi; and when you ask Hi about your agenda, the times and names it needs are sent to our AI provider to answer you and are not used to train models. You can turn any of this off, or disconnect, at any time; disconnecting removes the HOLD calendar from your Google account and deletes our token.
                  </p>
                  <p className="mt-3">
                    <strong>Connecting a Microsoft account.</strong> You can also connect an Outlook, Hotmail or work Microsoft account. Microsoft asks you to let HOLD read your mail and read and write your calendars, because Microsoft offers no narrower permission. HOLD uses that access only this way: we check the new messages in your inbox. A first check, without AI, sets aside those that plainly hold nothing to help you with, such as most newsletters and social network notifications. The others, which can include personal messages, are read by our AI provider to find bookings, appointments, bills, orders and anything else you may need to act on (for example a free trial about to end, a payment that failed, a document that expires, or someone waiting for your answer). We keep only the details taken from them, not the messages, and Hi may message you about what it finds; for your calendar we do what is described above for Google Calendar: we write only the HOLD calendar we create; we look at your busy times around a new booking; and we read event names or move an event only if you turned those on. We keep your account address and an encrypted access token. When you disconnect, we delete the HOLD calendar from your account, stop reading and delete the token; Microsoft does not let apps withdraw their own access, so the app also shows you where to remove HOLD in your Microsoft account.
                  </p>
                  <p className="mt-3">
                    <strong>When Hi uses a website for you.</strong> Hi can check you in for a flight, sign you up for an event, reserve a table or prepare an order in a browser that runs on our servers, and you can watch it live. To decide each step, Hi sends screenshots of that page to our AI provider; they are used to do your task and not to train models. HOLD does not store those screenshots: the live view you watch is held for up to 15 minutes. Our AI provider deletes what it receives within 30 days, unless it must keep it longer by law or to enforce its usage policy. What we handle:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                    <li><em>Your sign in on that site.</em> Hi may fill in the email address or phone number you use there. You type your password and any one-time code yourself; what you type goes to the page once and is never logged or kept. HOLD keeps a password only if you choose to save it: it stays on your phone and, if you also choose to keep a copy with HOLD, that copy is encrypted and is deleted when you remove it, when you close your account, or after 180 days without use.</li>
                    <li><em>Which login you use where.</em> For each site and kind of site (flights, hotels, restaurants, rides, shopping, events), Hi remembers the email addresses or phone numbers you use there, labelled work or personal, so it tries the right one. It learns them from what you tell it, from a login that worked before, and from the address a booking confirmation was first sent to. They are kept on our servers only, until you close your account or ask us to delete them.</li>
                    <li><em>Staying signed in.</em> After you sign in, we keep that site&apos;s session (its cookies), encrypted, so the next task starts signed in. We delete it when you disconnect the site in Settings, Connected sites, when you close your account, or after 90 days without use. You can also write to <a href="mailto:privacy@hihodl.xyz" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">privacy@hihodl.xyz</a> and we delete it.</li>
                    <li><em>What the site needs.</em> For a reservation, the site receives your name, email address and phone number from your profile, as it would if you booked yourself. These go to that task only and are not stored with it.</li>
                    <li><em>A check-in you schedule.</em> The passengers&apos; names, dates of birth, nationalities and travel document details (type, number, expiry date and issuing country) are kept encrypted until the check-in is done, fails, expires or you cancel it, and are then deleted. The flight is kept without its booking reference.</li>
                    <li><em>The result.</em> We keep a screenshot of the last screen of each task as proof of what happened and, for a check-in, the boarding pass the airline showed, so you can see them in the app. We delete both from the task after 30 days. A boarding pass that was added to a flight in your plan stays with that flight until you remove it.</li>
                    <li><em>The record of the task.</em> The site, what you asked for and how it ended are kept until you close your account.</li>
                  </ul>
                  <p className="mt-3">
                    Hi uses your details, and those of the passengers on your own booking, to do the task you asked for. In the browser that runs on our servers, apart from the speakers printed in the programme of an event you ask about, Hi does not collect from the websites it visits other people&apos;s names, email addresses, phone numbers or other contact details, does not build records or profiles of them, does not sell personal information, and does not gather it to contact anyone.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-[600] text-[#eaf6ffff] mb-2">2.2 Automatically Collected Information</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>IP address and browser type</li>
                    <li>Device information and operating system</li>
                    <li>Usage data and interaction patterns</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                  <p className="mt-3">
                    When you open a Luma event inside the HOLD app on your phone (not in the browser Hi uses on our servers), HOLD may record whether the organiser asks guests about sponsoring the event: the text of that registration question and its options, with any contact details in it removed. We do not collect the organiser&apos;s contact details. We never record your answers, and we don&apos;t keep your account with it: only a one-way code that lets us count how many different people saw the same question.
                  </p>
                </div>
              </div>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">3. How We Use Your Information</h2>
              <p className="text-[#94a3b8ff]">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li>Provide, maintain, and improve our services</li>
                <li>Process your waitlist registration and manage referrals</li>
                <li>Send you updates, newsletters, and marketing communications (with your consent)</li>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Monitor and analyze usage patterns and trends</li>
                <li>Detect, prevent, and address technical issues and security threats</li>
                <li>Comply with legal obligations and enforce our terms</li>
                <li>Read the emails that reach your HOLD email address, the bookings you share, and the new messages in an Outlook account you connected; add each booking to the trip it belongs to, each event or appointment to your agenda and each bill to your Bills; remind you of your appointments and before a payment is due; and tell you about anything else in them you may need to act on</li>
                <li>Keep your bookings in the HOLD calendar of a Google or Microsoft account you connected, and tell you when a new booking clashes with your calendar</li>
                <li>Let Hi, the assistant in the app, write to you about a trip of yours when it notices something worth knowing, for example a night with nowhere to stay; you can turn these trip ideas off in Settings, or for one trip or one kind of idea from the message itself</li>
                <li>Let Hi remember what helps it help you without asking again: places you tell it (such as home or work, with their address), the apps and companies you use for each thing, the venues you return to, your tastes and your routines. Hi learns these from what you tell it, from your bookings and the booking and appointment emails we read for you, from payments with your HOLD card, and from the names of repeating events in a calendar you connected and allowed Hi to read. What Hi remembers never includes passwords, card numbers, codes, documents or health conditions. You can see, correct and delete everything Hi remembers in Settings, under What Hi knows about you, or by asking Hi to forget it. Hi uses it only in your own chat with Hi, never in a group or a chat with another person</li>
                <li>Let Hi use a website for you when you ask it to, signed in as you, as described in section 2.1 under When Hi uses a website for you</li>
              </ul>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">4. Information Sharing and Disclosure</h2>
              <p className="text-[#94a3b8ff]">
                We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li><strong>Service Providers:</strong> With trusted third-party service providers who assist us in operating our website and conducting our business</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                <li><strong>With Your Consent:</strong> When you have given us explicit permission to share your information</li>
              </ul>
            </section>

            <section id="google-user-data" className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">5. Google User Data</h2>
              <p className="text-[#94a3b8ff]">
                This section describes, in one place, how HOLD accesses, uses, shares, protects, keeps and deletes data it receives from Google when you connect your Google account. It applies only if you choose to connect one, in Settings, Connected accounts.
              </p>
              <p className="text-[#94a3b8ff]">
                <strong>Limited Use.</strong> HOLD&apos;s use and transfer to any other app of information received from Google APIs will adhere to the 
                <a href="https://developers.google.com/terms/api-services-user-data-policy" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">Google API Services User Data Policy</a>
                , including the Limited Use requirements. The use of raw or derived user data received from Workspace APIs will adhere to the Google User Data Policy, including the Limited Use requirements.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">5.1 What we access</h3>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li><strong>Your Google Account email address</strong>, to show you which account is connected and to recognise booking emails you forward from it.</li>
                <li><strong>Google Calendar.</strong> A secondary calendar named HOLD that HOLD creates in your account, and the events HOLD puts in it; your free and busy times around a new booking; and, only if you turn them on, the names, times and places of your own events around your bookings and on the next day (Show event names) and the ability to move one of your events after you tap yes (Let Hi move my events).</li>
                <li><strong>Gmail</strong>: HOLD does not request access to Gmail. Email you choose to forward from Gmail reaches your HOLD email address and is handled as described in section 2.1.</li>
              </ul>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">5.2 How we use it</h3>
              <p className="text-[#94a3b8ff]">
                Only to provide the features you see in the app: keeping your bookings in the HOLD calendar, warning you when a new booking clashes with something, reminding you the evening before of what is in your calendar, answering you when you ask Hi about your agenda, and moving an event when you ask and confirm. We do not use Google user data for advertising, retargeting or interest based ads, to determine credit worthiness or for lending, or to build profiles unrelated to these features. We do not use it, raw or aggregated or anonymized, to develop, improve or train AI or machine learning models.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">5.3 Who we share it with</h3>
              <p className="text-[#94a3b8ff]">
                We do not sell Google user data and do not share it with advertisers, data brokers or information resellers. It reaches only the service providers needed to run these features, under contracts that limit them to doing so:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li><strong>Anthropic</strong> (the AI model behind Hi): when you ask Hi about your agenda, the busy times and event names it needs to answer you, and, as part of your chat, the evening messages Hi sent you that name an event. Anthropic processes this data only to return the answer to us, under commercial terms under which it does not use it to train its models.</li>
                <li><strong>Supabase</strong> (our database) and <strong>Render</strong> (our servers), which store and run the encrypted token and the trip details described below.</li>
              </ul>
              <p className="text-[#94a3b8ff]">
                Nobody at HOLD reads your Google data, except with your explicit permission for a specific message, when needed for security (such as investigating abuse), or to comply with the law. The full list of our providers is on our 
                <a href="/legal/providers" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">providers page</a>
                .
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">5.4 How we protect it</h3>
              <p className="text-[#94a3b8ff]">
                Data travels only over encrypted connections (TLS). We keep only the refresh token Google gives us, encrypted at rest with AES-256-GCM and bound to your account, so it cannot be used for anyone else; no screen or API ever returns it. Access to production systems is limited to the people who run the service.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">5.5 How long we keep it and how to delete it</h3>
              <p className="text-[#94a3b8ff]">
                HOLD receives no email from Google. Event names and busy times are fetched when needed and not stored, except a clash message, which is kept for at most 30 days. You can disconnect at any time in Settings, Connected accounts, or at 
                <a href="https://myaccount.google.com/permissions" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">myaccount.google.com/permissions</a>
                . Disconnecting stops all access at once, removes the HOLD calendar from your Google account and deletes the token. Trip details already added to a plan stay there until you delete them or close your account, and you can ask us to delete everything at any time by writing to the address in Contact Us.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">6. Identity Verification (KYC) Data</h2>
              <p className="text-[#94a3b8ff]">
                When you choose to access features that require identity verification (such as on/off-ramps, fiat payment rails, fiat accounts, and the payment card), the following identity data is collected and processed by our verification partner, Sumsub (Sum and Substance Ltd.), and not by HOLD:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li>Legal name, date of birth, and nationality</li>
                <li>Government-issued identification (for example, passport or ID, including document number, issuing country, expiry, and embedded data)</li>
                <li>Selfie images and facial biometric data derived from your selfie and liveness check</li>
                <li>Residence and address information</li>
              </ul>
              <p className="text-[#94a3b8ff]">
                HOLD does not maintain, store, or retain your identity documents, selfie, or biometric data in our own systems. As your verification partner, Sumsub captures and processes this data on our documented instructions. HOLD receives only a verification status and the minimum data needed for compliance — for example, the verification outcome, your country of residence, and a verification reference.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">7. Biometric and Special-Category Data</h2>
              <p className="text-[#94a3b8ff]">
                Facial biometric data is &quot;special category&quot; or sensitive personal data under the GDPR, UK GDPR, and comparable laws (for example, LGPD).
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li><strong>Explicit consent:</strong> Where required, biometric data is processed only on the basis of your explicit consent, which you provide at the point of verification. You may withdraw your consent at any time; withdrawal does not affect processing carried out before withdrawal and may mean you can no longer access features that require verification.</li>
                <li><strong>Processor:</strong> Biometric processing is carried out by Sumsub as a processor acting on our documented instructions. Sumsub captures and processes the biometric data for identity verification and liveness confirmation; HOLD does not receive or store the underlying biometric data.</li>
              </ul>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">8. Sharing With Regulated Providers</h2>
              <p className="text-[#94a3b8ff]">
                To unlock features you request, we and/or Sumsub may share your verification result and relevant compliance data (such as country of residence and identifying details required by the provider) with regulated third-party providers, including:
              </p>
              <p className="text-[#94a3b8ff]">
                Those providers — who they are, what each one does, and what data each one receives — are listed on our{" "}
                <a href="/legal/providers" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">Service Providers</a>
                {" "}page. We maintain that page as a live list and update it when an integration changes, so it is always the accurate answer to &quot;who receives my data&quot;. It also names our commercial suppliers and technical sub-processors.
              </p>
              <p className="text-[#94a3b8ff]">
                Versions of this Policy published before August 13, 2026 named Bitso and MoonPay in this section. That reflected an integration plan we did not proceed with; neither is integrated in the live product and we have no contractual relationship with either. The Service Providers page records this correction.
              </p>
              <p className="text-[#94a3b8ff]">
                Each regulated provider acts as an independent controller for its own processing and is governed by its own privacy policy. Residence and address data you provide during verification is collected by Sumsub and passed to providers as needed for their compliance and to determine feature eligibility. HOLD does not store your full residential address beyond what is operationally required, such as your country of residence for eligibility and compliance.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">9. Data Security</h2>
              <p className="text-[#94a3b8ff]">
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
              <h3 className="text-xl font-[600] text-[#eaf6ffff] mt-2">9.1 Encrypted backup of your wallet recovery phrase</h3>
              <p className="text-[#94a3b8ff]">
                So that you can restore your wallet on a new device by signing in, we store an encrypted copy of your wallet recovery phrase. It is encrypted and decrypted on your device and is never transmitted to us in readable form. The key that encrypts it is currently derived from values held on our systems rather than from a secret only you know, which means HOLD is technically capable of decrypting that backup. We do not do so, and we are replacing this design with one in which no single party, HOLD included, can decrypt it alone. This is explained in full, including how to have the backup deleted, in{" "}
                <a href="/terms" className="text-brand-ffb703 underline underline-offset-2 hover:opacity-80 transition">Section 5.1 of our Terms of Service</a>
                .
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">10. Your Rights and Choices</h2>
              <p className="text-[#94a3b8ff]">
                Depending on your location, you may have certain rights regarding your personal information, including:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#94a3b8ff]">
                <li>The right to access and receive a copy of your personal data</li>
                <li>The right to rectify inaccurate or incomplete information</li>
                <li>The right to request deletion of your personal data</li>
                <li>The right to object to or restrict processing of your data</li>
                <li>The right to data portability</li>
                <li>The right to withdraw consent at any time, including consent to biometric processing</li>
                <li>The right to opt-out of marketing communications</li>
                <li>The right to lodge a complaint with your data-protection supervisory authority</li>
              </ul>
              <p className="text-[#94a3b8ff] mt-2">
                To exercise these rights, please contact us at the email address provided below. Because your biometric and KYC data are held by Sumsub rather than by HOLD, some requests may be fulfilled by or directed to Sumsub as our processor; we will assist as required.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">11. Cookies and Tracking Technologies</h2>
              <p className="text-[#94a3b8ff]">
                We use cookies and similar tracking technologies to track activity on our website and store certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our website.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">12. Third-Party Links</h2>
              <p className="text-[#94a3b8ff]">
                Our website may contain links to third-party websites or services. We are not responsible for the privacy practices of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">13. Children&apos;s Privacy</h2>
              <p className="text-[#94a3b8ff]">
                Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">14. International Data Transfers</h2>
              <p className="text-[#94a3b8ff]">
                Your information may be transferred to and maintained on computers located outside of your state, province, country, or other governmental jurisdiction where data protection laws may differ, including by Sumsub, our cloud providers, engineering contractors who work for us from outside the European Economic Area, and downstream regulated providers. Where required, such transfers are protected by appropriate safeguards, such as the EU standard contractual clauses or an adequacy decision. By using our services, you consent to the transfer of your information to these facilities.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">15. Data Retention</h2>
              <p className="text-[#94a3b8ff]">
                We retain personal information only for as long as necessary for the purposes described in this Policy, including to provide the services, comply with legal and anti-money-laundering obligations, resolve disputes, and enforce our agreements. KYC and biometric data captured by Sumsub are retained and deleted in accordance with Sumsub&apos;s retention practices and applicable law; HOLD does not hold this data. Retention periods required by anti-money-laundering law may extend beyond account closure. Trip details read from a booking are kept as part of the plan they were added to. A file or image you share is not kept after it has been read. An email that reaches your HOLD email address is kept in Hi&apos;s Mailbox for 7 or 30 days, or until you delete it if you tapped Keep, as described in section 2.1. What you tell Hi to remember is kept until you delete it or close your account. What Hi learns from your bookings, emails, card payments and calendar is not copied: it is read from them when Hi needs it, so it goes when they go, and when you ask Hi to forget something, HOLD keeps only its name, so Hi does not learn it again; closing your account deletes that too.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">16. Changes to This Privacy Policy</h2>
              <p className="text-[#94a3b8ff]">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. You are advised to review this Privacy Policy periodically for any changes.
              </p>
            </section>

            <section className="flex flex-col gap-4">
              <h2 className="text-2xl font-[700] text-[#eaf6ffff]">17. Contact Us</h2>
              <p className="text-[#94a3b8ff]">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="bg-white/5 rounded-xl p-6 border border-[rgba(255,255,255,0.08)] backdrop-blur-xl">
                <p className="text-[#eaf6ffff] font-[600] mb-2">HOLD</p>
                <p className="text-[#94a3b8ff]">Email: privacy@hihodl.xyz</p>
                <p className="text-[#94a3b8ff]">Website: https://hihodl.xyz</p>
              </div>
            </section>
          </div>
        </motion.section>

        {/* ==== FOOTER ==== */}
        <div className="flex w-full flex-col items-center px-4 sm:px-6 md:px-8 py-12 border-t-2 border-[rgba(255,255,255,0.08)] mt-8">
          <div className="flex w-full max-w-[1280px] flex-col items-center gap-6">
            <div className="flex gap-6">
              <a href="/privacy" className="text-[#94a3b8ff] hover:text-brand-ffb703 transition text-sm font-['Inter']">
                Privacy
              </a>
              <a href="/terms" className="text-[#94a3b8ff] hover:text-brand-ffb703 transition text-sm font-['Inter']">
                Terms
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

