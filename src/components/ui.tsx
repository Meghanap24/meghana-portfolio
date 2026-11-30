import {useState,useEffect,useRef} from "react";
import {DV,DEV} from "../data";
export function Logo({n,s=16}){const k=n.startsWith("AWS")?"AWS":n;const p=DEV[k];if(!p)return null;return <img src={DV+p+".svg"} alt="" width={s} height={s} loading="lazy" onError={e=>{e.currentTarget.style.display="none"}} style={{width:s,height:s}}/>}
export function useSeen(){const r=useRef<HTMLDivElement>(null);const[s,setS]=useState(false);
 useEffect(()=>{const el=r.current;if(!el)return;const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){setS(true);o.disconnect()}},{threshold:.1});o.observe(el);return()=>o.disconnect()},[]);return[r,s] as const}
export function Reveal({children,className=""}){const[r,s]=useSeen();return <div ref={r} className={"rv "+(s?"in ":"")+className}>{children}</div>}
export function Section({id,title,children}){return <section id={id} className="px-5 py-8 sm:px-8 sm:py-10"><Reveal><h2 className="disp mb-5 text-2xl font-bold tracking-tight">{title}<span className="text-emerald-500">.</span></h2></Reveal>{children}</section>}
export const Tag=({t,c}:{t:string;c?:boolean})=><span className={"rounded-full border px-2.5 py-0.5 text-xs font-medium "+(c?"border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300":"border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300")}>{t}</span>;
export const Chip=({t})=><span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition hover:border-emerald-500" style={{borderColor:"var(--line)",background:"var(--p2)"}}><Logo n={t} s={14}/>{t}</span>;
export const Concept=()=><span className="absolute left-2 top-2 rounded bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white">Conceptual illustration</span>;

