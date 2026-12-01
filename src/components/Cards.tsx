import {useState} from "react";
import type {CSSProperties} from "react";
import {IC,TAGS,TECH,LINKS} from "../data";
import {Tag,Concept,Reveal} from "./ui";
import {VIZ} from "./Visuals";
export function Impact({d,i}){const[o,setO]=useState(false);
 return <div className={"panel hov p-4 "+(i<2||i>5?"lg:col-span-2":"")}>
  <div className="flex items-center justify-between"><span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500/15 text-emerald-500"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{IC[d[4]].map((p,k)=><path key={k} d={p}/>)}</svg></span>
  <span className={"disp font-bold tracking-tight text-emerald-600 dark:text-emerald-400 "+(i===0?"text-4xl":"text-3xl")}>{d[0]}</span></div>
  <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">{TAGS[i]}</p><h4 className="mt-0.5 text-sm font-semibold">{d[1]}</h4><p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">{d[2]}</p>
  <button onClick={()=>setO(!o)} aria-expanded={o} className="mut mt-2 text-xs font-medium hover:text-emerald-500">{o?"Hide details ▴":"Details ▾"}</button>
  {o&&<p className="mut mt-2 text-xs leading-relaxed">{d[3]}</p>}</div>}

export function Job({j,open0}){const[o,setO]=useState(open0);const pts=o?j.pts:j.pts.slice(0,3);
 return <li className="relative"><span className="absolute -left-[29px] top-6 h-3 w-3 rounded-full bg-emerald-500 ring-4" style={{"--tw-ring-color":"var(--bg)"} as CSSProperties}></span>
 <Reveal><div className="panel hov p-5">
  <div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="disp text-xl font-bold">{j.co}</h3><p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">{j.role} · {j.loc}</p></div><span className="rounded-full px-3 py-1 text-xs font-medium" style={{background:"var(--p2)"}}>{j.dates}</span></div>
  <div className="mt-3 flex flex-wrap gap-1.5">{TECH[j.co].map(t=><Tag key={t} t={t} c/>)}</div>
  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">{pts.map((p,i)=><li key={i}>{p}</li>)}</ul>
  {j.pts.length>3&&<button onClick={()=>setO(!o)} aria-expanded={o} className="mt-3 text-sm font-semibold text-emerald-600 hover:underline dark:text-emerald-400">{o?"Show less":"Show all "+j.pts.length+" achievements"}</button>}
 </div></Reveal></li>}
export function Proj({p,i}){const[o,setO]=useState(false);const parts=p.desc.split(/(?<=\.)\s+/);
 return <div className="panel hov flex h-full flex-col overflow-hidden"><div className="relative h-40 p-3" style={{background:"var(--p2)"}}><Concept/>{VIZ[i]}</div>
  <div className="flex flex-1 flex-col p-5"><h3 className="disp text-lg font-bold">{p.name}</h3><div className="mt-2 flex flex-wrap gap-1.5">{p.stack.map(t=><Tag key={t} t={t}/>)}</div>
  <p className="mut mt-3 text-sm leading-relaxed">{o?p.desc:parts[0]}</p>
  <div className="mt-auto flex items-center justify-between pt-4">{parts.length>1?<button onClick={()=>setO(!o)} aria-expanded={o} className="text-sm font-semibold text-emerald-600 hover:underline dark:text-emerald-400">{o?"Show less":"Show details"}</button>:<span></span>}<a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="mut text-sm hover:text-emerald-500">More on GitHub →</a></div></div></div>}

