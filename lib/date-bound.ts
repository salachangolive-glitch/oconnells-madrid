/**
 * Date-bound promo blocks on this static site.
 *
 * Root cause of stale cards: highlight copy was gated with one
 * `madridTodayYmd(agendaBuildNow()) <= lastDate` check. That runs only at
 * `next build` (Cloudflare Pages HTML). A multi-match paragraph used the
 * latest date, so a played fixture stayed in the frozen HTML until the
 * next daily rebuild. Visitor clocks never saw a hide rule.
 *
 * Fix: each item has its own `throughYmd` (last Madrid calendar day it may
 * show). Filter at build time, and stamp `data-through-ymd` so a small
 * Europe/Madrid script can hide leftovers between builds.
 *
 * Calendar math matches `madridTodayYmd` in lib/fixtures.ts (Europe/Madrid, en-CA).
 */
export type DateBoundWindow = {
  /** Inclusive last Europe/Madrid calendar day this item may appear. */
  throughYmd: string;
  /** Optional inclusive first Europe/Madrid calendar day. */
  fromYmd?: string;
};

export function madridCalendarYmd(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isVisibleThroughMadridYmd(
  window: DateBoundWindow,
  now: Date,
): boolean {
  const today = madridCalendarYmd(now);
  if (window.fromYmd && today < window.fromYmd) return false;
  return today <= window.throughYmd;
}

export function filterDateBoundItems<T extends DateBoundWindow>(
  items: readonly T[],
  now: Date,
): T[] {
  return items.filter((item) => isVisibleThroughMadridYmd(item, now));
}

/** Inline clock: hide [data-through-ymd] when Madrid today is after throughYmd. */
export const DATE_BOUND_CLOCK_SCRIPT = `(function(){
var TZ="Europe/Madrid";
var fmt=new Intl.DateTimeFormat("en-CA",{timeZone:TZ,year:"numeric",month:"2-digit",day:"2-digit"});
function ymd(ms){return fmt.format(new Date(ms));}
function run(){
 var today=ymd(Date.now());
 var nodes=document.querySelectorAll("[data-through-ymd]");
 for(var i=0;i<nodes.length;i++){
  var el=nodes[i];
  var through=el.getAttribute("data-through-ymd")||"";
  var from=el.getAttribute("data-from-ymd");
  var hide=(!through||today>through)||(from&&today<from);
  if(hide)el.setAttribute("hidden","");
  else el.removeAttribute("hidden");
 }
 var wraps=document.querySelectorAll("[data-date-bound-wrap]");
 for(var w=0;w<wraps.length;w++){
  var wrap=wraps[w];
  var kids=wrap.querySelectorAll("[data-through-ymd]");
  var any=false;
  for(var k=0;k<kids.length;k++){
   if(!kids[k].hasAttribute("hidden")){any=true;break;}
  }
  if(kids.length&&!any)wrap.setAttribute("hidden","");
  else wrap.removeAttribute("hidden");
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
setInterval(run,60000);
document.addEventListener("visibilitychange",function(){if(!document.hidden)run();});
window.addEventListener("pageshow",run);
})();`;
