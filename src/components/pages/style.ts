/**
 * A page's type scale, spacing and motion, scoped to `.pg`. It sits inside the
 * shared trip's Frame (`.trip`), so it reads that frame's colours: --ink,
 * --sub, --dim, --card, --line, --hair, --chip, --chip-line, --solid.
 *
 * The three moods change the scale and the rhythm, not only a colour:
 *   calm       medium weights, open spacing, soft cards
 *   bold       black weights, tight tracking, big filled shapes, close rhythm
 *   editorial  light italic serif headings, hairline rules, thin marks, air
 *
 * Motion: each piece marked `data-build` rises in once, one after another, as
 * it comes into view (Build.tsx); bars and rings grow with it. Nothing loops,
 * and with reduced motion everything is simply there.
 */
export const PAGE_CSS = `
.pg{--pg-accent:#5B8CFF;--pg-on-accent:#0A1929;--pg-ease:cubic-bezier(.16,1,.3,1)}
.pg[data-mood=calm]{--pg-h1:clamp(36px,9.4vw,60px);--pg-h1-w:760;--pg-h1-t:-.035em;--pg-h2:clamp(27px,6.8vw,38px);--pg-h2-w:720;--pg-h2-t:-.028em;--pg-hero:clamp(62px,18.5vw,112px);--pg-hero-w:640;--pg-hero-t:-.05em;--pg-cw:.6;--pg-num:clamp(25px,6.4vw,31px);--pg-num-w:680;--pg-gap:76px;--pg-in:24px;--pg-label-t:.14em;--pg-bar:10px;--pg-ring:5.2}
.pg[data-mood=bold]{--pg-h1:clamp(46px,13.4vw,92px);--pg-h1-w:900;--pg-h1-t:-.058em;--pg-h2:clamp(36px,10vw,60px);--pg-h2-w:900;--pg-h2-t:-.05em;--pg-hero:clamp(86px,28vw,176px);--pg-hero-w:900;--pg-hero-t:-.07em;--pg-cw:.64;--pg-num:clamp(30px,8vw,40px);--pg-num-w:880;--pg-gap:56px;--pg-in:14px;--pg-label-t:.06em;--pg-bar:22px;--pg-ring:9}
.pg[data-mood=editorial]{--pg-h1:clamp(44px,12vw,82px);--pg-h1-w:300;--pg-h1-t:-.025em;--pg-h2:clamp(34px,9vw,54px);--pg-h2-w:300;--pg-h2-t:-.02em;--pg-hero:clamp(78px,25vw,156px);--pg-hero-w:200;--pg-hero-t:-.06em;--pg-cw:.54;--pg-num:clamp(28px,7vw,36px);--pg-num-w:250;--pg-gap:92px;--pg-in:32px;--pg-label-t:.22em;--pg-bar:3px;--pg-ring:1.6}
.pg-h1{font-size:var(--pg-h1);font-weight:var(--pg-h1-w);letter-spacing:var(--pg-h1-t);line-height:.98;text-wrap:balance}
.pg-h2{font-size:var(--pg-h2);font-weight:var(--pg-h2-w);letter-spacing:var(--pg-h2-t);line-height:1.02;text-wrap:balance}
.pg[data-mood=editorial] :is(.pg-h1,.pg-h2,.pg-serif){font-family:"Source Serif 4",Georgia,serif;font-style:italic;font-weight:300;letter-spacing:-.01em}
.pg[data-mood=editorial] .pg-h1{line-height:1.02}
.pg-hero{font-size:var(--pg-hero);font-weight:var(--pg-hero-w);letter-spacing:var(--pg-hero-t);line-height:.9;font-variant-numeric:tabular-nums;white-space:nowrap}
.pg-num{font-size:var(--pg-num);font-weight:var(--pg-num-w);letter-spacing:-.035em;line-height:1.04;font-variant-numeric:tabular-nums}
.pg-box{container-type:inline-size}
.pg-box .pg-hero{font-size:min(var(--pg-hero),calc(100cqw / (var(--len,6) * var(--pg-cw))))}
.pg-box .pg-num{font-size:min(var(--pg-num),calc(100cqw / (var(--len,6) * var(--pg-cw))))}
.pg-tab{font-variant-numeric:tabular-nums}
.pg-label{font-size:11.5px;line-height:14px;font-weight:800;letter-spacing:var(--pg-label-t);text-transform:uppercase}
.pg[data-mood=editorial] .pg-label{font-weight:600}
.pg-sections{display:flex;flex-direction:column;gap:var(--pg-gap)}
.pg-blocks{display:flex;flex-direction:column;gap:var(--pg-in)}
.pg-bar{height:var(--pg-bar)}
.pg-ring{stroke-width:var(--pg-ring)}
.trip[data-theme=light] .pg-mark{filter:saturate(1.08) brightness(.94)}
.pg-anim [data-build]{opacity:0;transform:translate3d(0,22px,0);filter:blur(10px);transition:opacity .7s var(--pg-ease),transform 1s var(--pg-ease),filter .7s var(--pg-ease)}
.pg-anim:not(.pg-live) [data-build]{animation:pg-safe .01s 2.5s forwards}
.pg-anim [data-build][data-built]{opacity:1;transform:none;filter:none}
@keyframes pg-safe{to{opacity:1;transform:none;filter:none}}
.pg-grow{transition:width 1.15s var(--pg-ease) var(--d,0ms)}
.pg-live [data-build]:not([data-built]) .pg-grow{width:0!important}
.pg-arc{transition:stroke-dasharray 1.3s var(--pg-ease) var(--d,0ms)}
.pg-live [data-build]:not([data-built]) .pg-arc{stroke-dasharray:0 100!important}
@media (prefers-reduced-motion:reduce){.pg [data-build]{opacity:1!important;transform:none!important;filter:none!important;transition:none!important;animation:none!important}.pg-grow,.pg-arc{transition:none!important}}
`;

/** Turns motion on before anything is drawn, so nothing flashes in and out. */
export const MOTION_ON = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.currentScript.parentElement.classList.add("pg-anim")}catch(e){}`;
