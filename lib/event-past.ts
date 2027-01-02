/**
 * Event pages: past notice + title/eyebrow shift by kickoff time (Europe/Madrid clock).
 * Build time uses agendaBuildNow(); layout script uses visitor clock between rebuilds.
 */
import { agendaBuildNow } from "@/lib/fixtures";
import { MATCH_PLAYED_AFTER_MIN } from "@/lib/match-pages";

export type EventPastLocale = "en" | "es";

export function isEventPast(eventStartIso: string, now: Date = agendaBuildNow()): boolean {
  const start = Date.parse(eventStartIso);
  if (Number.isNaN(start)) return false;
  return now.getTime() >= start + MATCH_PLAYED_AFTER_MIN * 60_000;
}

export type EventPastHeadline = {
  eyebrow?: string;
  title: string;
  description: string;
  h1: string;
  lead?: string;
};

/** Headlines for match/event articles once kickoff + buffer has passed. */
export function pastEventHeadlines(
  live: EventPastHeadline,
  locale: EventPastLocale,
): EventPastHeadline {
  const es = locale === "es";
  const pastPrefix = es ? "Evento pasado" : "Past event";
  let eyebrow = live.eyebrow ?? "";
  eyebrow = eyebrow
    .replace(/^(Hoy · |Tonight · |Esta noche · )/i, "")
    .replace(/^(Past event · |Evento pasado · )/i, "");
  if (!eyebrow.toLowerCase().startsWith(pastPrefix.toLowerCase())) {
    eyebrow = eyebrow ? `${pastPrefix} · ${eyebrow}` : pastPrefix;
  }

  const scrub = (t: string) =>
    t
      .replace(/\b(hoy|tonight|esta noche)\b/gi, (m) => {
        const lower = m.toLowerCase();
        if (lower === "hoy" || lower === "esta noche") return "";
        if (lower === "tonight") return "";
        return m;
      })
      .replace(/\s{2,}/g, " ")
      .replace(/\s+([:;,·])/g, "$1")
      .trim();

  let title = scrub(live.title);
  let h1 = scrub(live.h1);
  const pastTag = es ? "evento pasado" : "past event";
  if (!title.toLowerCase().includes(pastTag)) {
    title = es ? `${title} · evento pasado` : `${title}: past event`;
  }
  if (!h1.toLowerCase().includes(pastTag) && h1.length < 120) {
    // h1 stays factual; only strip urgency words unless already archive-style
  }

  let description = live.description;
  if (es) {
    if (!/ya se jugó|ya ha tenido lugar|archivo/i.test(description)) {
      description = `${description} Evento ya celebrado; consulta la Agenda para lo próximo.`;
    }
  } else if (!/has taken place|taken place|archive/i.test(description)) {
    description = `${description} This event has taken place; see What's On for what's next.`;
  }

  return {
    ...live,
    eyebrow,
    title,
    description,
    h1,
    lead: live.lead,
  };
}

export function resolveEventPast(eventStartIso: string | undefined, manualPast?: boolean): boolean {
  if (manualPast === true) return true;
  if (manualPast === false) return false;
  if (!eventStartIso) return false;
  return isEventPast(eventStartIso);
}

export function displayHeadlines(
  live: EventPastHeadline,
  locale: EventPastLocale,
  eventStartIso: string | undefined,
  manualPast?: boolean,
): { live: EventPastHeadline; past: EventPastHeadline; isPast: boolean } {
  const isPast = resolveEventPast(eventStartIso, manualPast);
  const past = pastEventHeadlines(live, locale);
  return { live, past, isPast };
}

/** `<title>` / Open Graph base segment when kickoff has passed. */
export function pastEventMetaTitle(title: string, locale: EventPastLocale): string {
  return pastEventHeadlines(
    { title, description: "", h1: title },
    locale,
  ).title;
}

/** Client clock: flip `[data-oc-event-start]` heroes and notices after kickoff + buffer. */
export const EVENT_PAST_CLOCK_SCRIPT = `(function(){
var BUFFER_MS=${MATCH_PLAYED_AFTER_MIN}*60*1000;
function run(){
 var nodes=document.querySelectorAll("[data-oc-event-start]");
 for(var i=0;i<nodes.length;i++){
  var root=nodes[i];
  var iso=root.getAttribute("data-oc-event-start");
  if(!iso)continue;
  var start=Date.parse(iso);
  if(isNaN(start))continue;
  var past=Date.now()>=start+BUFFER_MS;
  var was=root.getAttribute("data-oc-event-past")==="1";
  if(past&&!was){
   root.setAttribute("data-oc-event-past","1");
   var hero=root.querySelector("[data-oc-event-hero]");
   if(hero){
    var fields=["eyebrow","h1","lead"];
    for(var f=0;f<fields.length;f++){
     var k=fields[f];
     var pv=hero.getAttribute("data-oc-"+k+"-past");
     if(!pv)continue;
     var el=hero.querySelector("[data-oc-"+k+"]")||hero.querySelector(k==="h1"?"h1":(k==="eyebrow"?"p":"p[data-oc-lead]"));
     if(k==="eyebrow"){var ps=hero.querySelectorAll("p");el=ps.length?ps[0]:null;}
     if(k==="h1")el=hero.querySelector("h1");
     if(k==="lead"){var ps2=hero.querySelectorAll("p");el=ps2.length>1?ps2[ps2.length-1]:null;}
     if(el)el.textContent=pv;
    }
   }
   var notices=root.querySelectorAll("[data-oc-past-notice]");
   for(var n=0;n<notices.length;n++)notices[n].removeAttribute("hidden");
  }
  if(!past&&was){
   root.setAttribute("data-oc-event-past","0");
   var hero2=root.querySelector("[data-oc-event-hero]");
   if(hero2){
    ["eyebrow","h1","lead"].forEach(function(k){
     var lv=hero2.getAttribute("data-oc-"+k+"-live");
     if(!lv)return;
     var el2=k==="h1"?hero2.querySelector("h1"):null;
     if(k==="eyebrow"){var ps3=hero2.querySelectorAll("p");el2=ps3.length?ps3[0]:null;}
     if(k==="lead"){var ps4=hero2.querySelectorAll("p");el2=ps4.length>1?ps4[ps4.length-1]:null;}
     if(el2)el2.textContent=lv;
    });
   }
   var notices2=root.querySelectorAll("[data-oc-past-notice]");
   for(var n2=0;n2<notices2.length;n2++)notices2[n2].setAttribute("hidden","");
  }
  document.querySelectorAll("[data-oc-past-notice]").forEach(function(el){
   var wrap=el.closest("[data-oc-event-start]");
   if(!wrap)return;
   var iso2=wrap.getAttribute("data-oc-event-start");
   if(!iso2)return;
   var st=Date.parse(iso2);
   if(isNaN(st))return;
   var p2=Date.now()>=st+BUFFER_MS;
   if(p2)el.removeAttribute("hidden");else el.setAttribute("hidden","");
  });
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
setInterval(run,60000);
document.addEventListener("visibilitychange",function(){if(!document.hidden)run();});
window.addEventListener("pageshow",run);
})();`;