import {useState,useEffect} from "react";
import {LINKS,SKILLS,JOBS,PROJECTS,EDU,CERTS,STATS,IC,IMPACT,TECH,NAV,DV,DEV,CORE,CI,TAGS,PHOTO,CERT_LINKS} from "./data";
import {Reveal,Section,Chip,Logo,Tag} from "./components/ui";
import {HeroViz} from "./components/Visuals";
import {Impact,Job,Proj} from "./components/Cards";

export default function App(){
 const[dark,setDark]=useState(true),[col,setCol]=useState(false),[drawer,setDrawer]=useState(false),[act,setAct]=useState("top");
 useEffect(()=>{try{if(localStorage.getItem("theme")==="light")setDark(false)}catch(e){}},[]);
 useEffect(()=>{document.documentElement.classList.toggle("dark",dark);try{localStorage.setItem("theme",dark?"dark":"light")}catch(e){}},[dark]);
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setAct(e.target.id)}),{rootMargin:"-40% 0px -55% 0px"});NAV.forEach(n=>{const el=document.getElementById(n[0]);el&&o.observe(el)});return()=>o.disconnect()},[]);
 useEffect(()=>{const k=e=>{if(e.key==="Escape")setDrawer(false)};window.addEventListener("keydown",k);return()=>window.removeEventListener("keydown",k)},[]);
 const btn="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400";
 const ghost=btn+" glass hover:border-emerald-500";
 const item=(on)=>"flex items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 text-sm font-medium transition "+(on?"border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400":"mut border-transparent hover:bg-[var(--p2)] hover:text-[var(--fg)]");
 return <div>
 <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black">Skip to content</a>
 <div className="fx glass sticky top-0 z-30 flex items-center justify-between px-4 py-3 lg:hidden">
  <button onClick={()=>setDrawer(true)} aria-label="Open menu" className="rounded-lg border px-3 py-1.5 text-sm" style={{borderColor:"var(--line)"}}>☰ Menu</button>
  <span className="disp font-bold">MRP<span className="text-emerald-500">.</span></span>
  <button onClick={()=>setDark(!dark)} aria-label="Toggle light and dark mode" className="rounded-lg border px-3 py-1.5 text-xs" style={{borderColor:"var(--line)"}}>{dark?"Light":"Dark"}</button>
 </div>
 {drawer&&<div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={()=>setDrawer(false)}></div>}
 <aside aria-label="Sidebar" className={"fx glass fixed inset-y-0 left-0 z-40 flex w-64 flex-col p-3 transition-all duration-300 lg:translate-x-0 "+(drawer?"translate-x-0":"-translate-x-full")+(col?" lg:w-[72px]":" lg:w-60")}>
  <div className="mb-4 flex items-center justify-between px-1 pt-2">
   <a href="#top" className="flex items-center gap-2"><span className="disp grid h-9 w-9 place-items-center rounded-full bg-emerald-500 text-sm font-bold text-black">MRP</span>{!col&&<span className="disp font-bold">Portfolio</span>}</a>
   <button onClick={()=>setCol(!col)} aria-label="Collapse or expand sidebar" className="mut hidden rounded-md px-2 py-1 hover:bg-[var(--p2)] lg:block">{col?"»":"«"}</button>
  </div>
  <nav className="flex-1 space-y-1 overflow-y-auto">{NAV.map(n=><a key={n[0]} href={"#"+n[0]} title={n[1]} aria-current={act===n[0]?"true":undefined} onClick={()=>setDrawer(false)} className={item(act===n[0])+(col?" lg:justify-center":"")}><span aria-hidden="true" className="w-5 text-center">{n[2]}</span><span className={col?"lg:hidden":""}>{n[1]}</span></a>)}</nav>
  <div className="space-y-1 border-t pt-3" style={{borderColor:"var(--line)"}}>
   <a href={LINKS.resume} download title="Download Resume" className={item(false)+" !border-transparent !bg-emerald-500 !text-black font-semibold"+(col?" lg:justify-center":"")}><span aria-hidden="true" className="w-5 text-center">⇩</span><span className={col?"lg:hidden":""}>Download Resume</span></a>
   <button onClick={()=>setDark(!dark)} title="Toggle theme" className={item(false)+" hidden w-full lg:flex"+(col?" lg:justify-center":"")}><span aria-hidden="true" className="w-5 text-center">◐</span><span className={col?"lg:hidden":""}>{dark?"Light mode":"Dark mode"}</span></button>
  </div>
 </aside>

 <main className={"transition-all duration-300 "+(col?"lg:ml-[72px]":"lg:ml-60")}>
  <div className="mx-auto max-w-6xl">
  <section id="top" className="relative px-5 pt-6 sm:px-8 sm:pt-8"><div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"><span className="blob -left-20 -top-10 h-72 w-72 bg-emerald-500"></span><span className="blob -right-16 top-24 h-80 w-80 bg-cyan-500" style={{animationDelay:"-8s"}}></span></div>
   <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
    <Reveal>
     <div className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold" style={{borderColor:"var(--line)",background:"var(--p2)"}}><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none"></span><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span></span>Open to Opportunities</div>{PHOTO&&<img src={PHOTO} alt="Portrait of Meghana Reddy Pothula" width="80" height="80" className="mb-4 h-20 w-20 rounded-full object-cover ring-2 ring-emerald-500"/>}<p className="mb-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">Hi, I’m</p>
     <h1 className="disp text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">Meghana Reddy Pothula</h1>
     <p className="mt-3 text-lg font-semibold sm:text-xl" style={{opacity:.92}}>Java Backend & Cloud Software Engineer</p>
     <p className="mt-3 max-w-xl leading-relaxed" style={{opacity:.85}}>I design and operate scalable, distributed systems with Java, Spring Boot, AWS and Kafka, from event-driven microservices to production reliability. Based in the Greater Seattle Area.</p>
     <div className="mt-6 flex flex-wrap gap-3">
      <a href={LINKS.resume} download className={btn+" bg-emerald-500 text-black hover:bg-emerald-400"}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 20h16"/></svg>Download Resume</a>
      <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className={ghost}>GitHub</a>
      <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={ghost}>LinkedIn</a>
      <a href="#contact" className={ghost}>Contact</a>
     </div>
     <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">{STATS.map(s=><div key={s[1]} className="panel px-3 py-2.5"><div className="disp text-xl font-bold text-emerald-600 dark:text-emerald-400">{s[0]}</div><div className="mut text-[11px] leading-tight">{s[1]}</div></div>)}</div>
    </Reveal>
    <Reveal><HeroViz/></Reveal>
   </div>
   <Reveal className="mt-8"><h3 className="disp text-2xl font-bold tracking-tight">Engineering Impact<span className="text-emerald-500">.</span></h3><p className="mut mb-4 mt-1 text-sm">Measurable improvements in performance, reliability and software quality.</p>
    <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-4">{IMPACT.map((d,i)=><Impact key={d[1]+d[2]} d={d} i={i}/>)}</div></Reveal>
  </section>

  <Section id="about" title="About Me">
   <Reveal><div className="panel max-w-3xl space-y-3 p-5 leading-relaxed" style={{opacity:.95}}>
    <p>I’m a Software Development Engineer with 3+ years of experience building scalable backend applications, REST APIs, microservices and cloud-based distributed systems. I’ve worked on high-volume financial and healthcare applications, including services supporting 50K+ transactions per day.</p>
    <p>My work spans API and microservice development, asynchronous messaging, database optimization, performance engineering, automated testing, production troubleshooting, incident response and root-cause analysis. I hold an M.S. in Computer Science with a strong foundation in algorithms, multithreading, databases, cloud computing and system design.</p>
   </div></Reveal>
  </Section>

  <Section id="experience" title="Experience">
   <ol className="relative space-y-5 border-l pl-6" style={{borderColor:"var(--line)"}}>{JOBS.map((j,i)=><Job key={j.co} j={j} open0={i===0}/>)}</ol>
  </Section>

  <Section id="skills" title="Technical Skills">
   <Reveal><div className="panel mb-4 p-4"><h3 className="mut mb-3 text-xs font-semibold uppercase tracking-wider">Core expertise</h3>
    <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">{CORE.map(c=><div key={c[0]} className="flex flex-col items-center gap-1.5 rounded-lg border px-1 py-3 text-center text-xs font-semibold" style={{borderColor:"var(--line)",background:"var(--p2)"}}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-emerald-500">{CI[c[0]].map((p,k)=><path key={k} d={p}/>)}</svg>{c[0]}</div>)}</div></div></Reveal>
   <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{SKILLS.map(s=><Reveal key={s[0]}><div className="panel h-full p-4"><div className="mb-3 flex items-center justify-between border-b pb-2" style={{borderColor:"var(--line)"}}><h3 className="disp text-sm font-semibold">{s[0]}</h3></div><div className="flex flex-wrap gap-1.5">{s[1].map(t=><Chip key={t} t={t}/>)}</div></div></Reveal>)}</div>
  </Section>

  <Section id="projects" title="Featured Projects">
   <div className="grid gap-4 md:grid-cols-2">{PROJECTS.map((p,i)=><Reveal key={p.name}><Proj p={p} i={i}/></Reveal>)}</div>
  </Section>

  <Section id="education" title="Education">
   <div className="grid gap-3 md:grid-cols-2">{EDU.map((e,i)=><Reveal key={e.sch}><div className="panel hov flex h-full gap-4 p-4"><span className="disp grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-emerald-500/15 text-xs font-bold text-emerald-600 dark:text-emerald-400">{i?"KITS":"UCM"}</span><div><h3 className="disp font-semibold">{e.deg}</h3><p className="text-sm text-emerald-600 dark:text-emerald-400">{e.sch}</p><p className="mut text-xs">{e.d}</p><p className="mut mt-2 text-sm">Coursework: {e.c}</p></div></div></Reveal>)}</div>
  </Section>

  <Section id="certifications" title="Certifications">
   <div className="grid gap-3 sm:grid-cols-2">{CERTS.map(c=><Reveal key={c}><div className="panel hov flex items-center gap-3 p-4"><span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500/15 text-emerald-500">✓</span><span className="text-sm font-medium">{c}</span>{CERT_LINKS[c]&&<a href={CERT_LINKS[c]} target="_blank" rel="noopener noreferrer" className="ml-auto text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400">Verify ↗</a>}</div></Reveal>)}</div>
  </Section>

  <Section id="contact" title="Contact">
   <Reveal><div className="panel p-6 text-center sm:p-8">
    <p className="mx-auto max-w-xl" style={{opacity:.9}}>I’m open to Software Engineer, Backend Engineer, Java Developer and Full-Stack roles, and I’m willing to relocate across the US. Let’s talk.</p>
    <div className="mt-5 flex flex-wrap justify-center gap-3">
     <a href={"mailto:"+LINKS.email} className={btn+" bg-emerald-500 text-black hover:bg-emerald-400"}>{LINKS.email}</a>
     <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={ghost}>LinkedIn</a>
     <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className={ghost}>GitHub</a>
    </div>
   </div></Reveal>
  </Section>
  <footer className="mut px-5 py-6 text-center text-xs">© 2026 Meghana Reddy Pothula</footer>
  </div>
 </main>
 </div>;
}
