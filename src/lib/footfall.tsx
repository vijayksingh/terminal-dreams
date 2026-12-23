/**
 * Footfall for Next.js (App Router). Copy this one file into the app, for example src/lib/footfall.tsx.
 *
 *   <Footfall />            in the root layout's <head>: page views, errors, speed, and no-flicker tests
 *   <Version flag="headline" show={{ control: "Old words", b: "New words" }} />   in any page
 *   window.footfall.track("signup")                                                in the browser
 *
 * Settings: NEXT_PUBLIC_FOOTFALL_URL and NEXT_PUBLIC_FOOTFALL_KEY. Without them it renders nothing.
 */
import type { ReactNode } from "react";

const URL_ = process.env.NEXT_PUBLIC_FOOTFALL_URL;
const KEY = process.env.NEXT_PUBLIC_FOOTFALL_KEY;

type Flags = Record<string, { salt: string; share: number; done?: 1; variants: { key: string; weight: number }[] }>;

// The page never waits for Footfall: Next keeps the last answer and refreshes it in the background, at most every five minutes.
async function getFlags(): Promise<Flags> {
  try {
    const r = await fetch(`${URL_}/flags?k=${KEY}`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(1500) });
    return r.ok ? await r.json() : {};
  } catch {
    return {};
  }
}

// Runs before the first paint: gives this browser its id, picks its versions, and writes them on <html>. The hash is
// the one in Footfall's server/hash.js; keep them the same.
const inline = `(function(x){try{var L=localStorage,q=new URLSearchParams(location.search),i=L.getItem("ff_id");
if(!i&&crypto.randomUUID)i=crypto.randomUUID();x.id=i;var u=L.getItem("ff_unit")||i,no=L.getItem("ff_off")||navigator.globalPrivacyControl||navigator.webdriver;
if(!no&&i){L.setItem("ff_id",i);L.setItem("ff_unit",u)}
function s(t){var h=2166136261;t+=":"+u;for(var j=0;j<t.length;j++)h=Math.imul(h^t.charCodeAt(j),16777619);
h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);h^=h>>>16;return(h>>>0)%10000}
for(var k in x.flags){var f=x.flags[k],v=q.get("ff_"+k);if(!v&&!no&&u&&s(f.salt+":in")<f.share){var a=s(f.salt);
for(var j=0;j<f.variants.length;j++){if(a<f.variants[j].weight){v=f.variants[j].key;break}a-=f.variants[j].weight}}
if(v)document.documentElement.setAttribute("data-ff-"+k,v)}}catch(e){}window.__ff=x;
window.footfall=window.footfall||{q:[]};["track","identify","reset","error"].forEach(function(m){window.footfall[m]=window.footfall[m]||function(){window.footfall.q.push([m,arguments])}})
})`;

export async function Footfall({ release }: { release?: string }) {
  if (!URL_ || !KEY) return null;
  const boot = JSON.stringify({ key: KEY, url: URL_, release, flags: await getFlags() }).replace(/</g, "\\u003c");
  return (
    <>
      <script id="footfall-boot" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `${inline}(${boot})` }} />
      <script async src={`${URL_}/ff.js`} data-ff-key={KEY} data-ff-release={release} />
    </>
  );
}

/**
 * Shows one of several versions with no flicker. Every version is in the page; CSS shows the chosen one. The first
 * version shows when there is no test, no script, or the visitor isn't in the test. Being shown is counted once.
 */
export function Version({ flag, show }: { flag: string; show: Record<string, ReactNode> }) {
  const names = Object.keys(show).filter((n) => /^[a-z0-9-]+$/.test(n));
  const on = (n: string) => `html[data-ff-${flag}="${n}"] [data-ffv="${flag}:${n}"]`;
  const css = `[data-ffv^="${flag}:"]{display:none}html:not([data-ff-${flag}]) [data-ffv="${flag}:${names[0]}"],${names.map(on).join(",")}{display:contents}`;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {names.map((n) => (
        <span key={n} data-ffv={`${flag}:${n}`}>
          {show[n]}
        </span>
      ))}
    </>
  );
}

declare global {
  interface Window {
    footfall?: {
      track(name: string, props?: Record<string, string | number | boolean>): void;
      identify(userId: string): void;
      reset(): void;
      error(error: unknown): void;
      flag?(name: string): Promise<string | null>;
      flagNow?(name: string): string | null;
    };
  }
}
