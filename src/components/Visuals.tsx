export function HeroViz(){
 const N=[["Clients",6,133],["API Gateway|(AWS)",106,133],["Spring Boot|service A",206,75],["Spring Boot|service B",206,191],["Apache|Kafka",306,133],["Consumer|service",406,75],["PostgreSQL|Redis",406,191]];
 const L=["M78 150L106 150","M178 150L206 92","M178 150L206 208","M278 92L306 150","M278 208L306 150","M378 150L406 92","M442 109L442 191"];
 return <figure className="panel relative p-2"><svg viewBox="0 58 484 198" role="img" aria-label="Conceptual distributed-systems diagram: clients, API gateway, Spring Boot services, Kafka, consumer service, PostgreSQL and Redis" className="w-full">
  <rect x="198" y="63" width="88" height="170" rx="10" fill="none" stroke="#22d3ee" strokeOpacity=".6" strokeDasharray="3 4"/><text x="242" y="249" textAnchor="middle" fontSize="9" fill="#22d3ee">Docker · Kubernetes</text>
  {L.map(d=><path key={d} d={d} className="flow" fill="none" stroke="#10b981" strokeWidth="1.6"/>)}
  {N.map(n=>{const ls=n[0].split("|");return <g key={n[0]}><rect x={n[1]} y={n[2]} width="72" height="34" rx="7" style={{fill:"var(--panel)"}} stroke="#10b981" strokeOpacity=".8"/>{ls.map((t,k)=><text key={k} x={n[1]+36} y={n[2]+(ls.length>1?15+k*11:21)} textAnchor="middle" fontSize="9" style={{fill:"var(--fg)"}}>{t}</text>)}</g>})}
 </svg><figcaption className="mut px-2 pb-1 pt-2 text-center text-[11px]">Conceptual technology visualization of the stack I work with. It is not an employer’s actual architecture.</figcaption></figure>}

export function LoadViz(){return <svg viewBox="0 0 320 130" role="img" aria-label="Conceptual illustration of a thread pool sending parallel HTTP requests to an API and collecting metrics into a CSV report" className="h-full w-full">
 <rect x="6" y="12" width="104" height="104" rx="8" fill="none" stroke="#10b981" strokeDasharray="3 4"/><text x="58" y="27" textAnchor="middle" fontSize="9" fill="#10b981">ExecutorService</text>
 {[0,1,2,3].map(k=><g key={k}><rect x="18" y={36+18*k} width="80" height="14" rx="4" fill="#10b981" fillOpacity=".22" stroke="#10b981"/><text x="58" y={46+18*k} textAnchor="middle" fontSize="8" fill="#e5e7eb">thread {k+1}</text><path className="flow" d={"M98 "+(43+18*k)+"L142 66"} stroke="#22d3ee" strokeWidth="1.2" fill="none"/></g>)}
 <rect x="142" y="44" width="58" height="44" rx="7" fill="#0b1f1a" stroke="#22d3ee"/><text x="171" y="64" textAnchor="middle" fontSize="9" fill="#e5e7eb">Target</text><text x="171" y="76" textAnchor="middle" fontSize="9" fill="#e5e7eb">API</text>
 <path className="flow" d="M200 66L232 66" stroke="#10b981" strokeWidth="1.4" fill="none"/>
 <rect x="232" y="12" width="82" height="104" rx="8" fill="#0b1f1a" stroke="#10b981"/>{["latency","throughput","success rate","timeouts","failures","→ CSV report"].map((t,k)=><text key={t} x="273" y={32+k*16} textAnchor="middle" fontSize="9" fill={k===5?"#10b981":"#e5e7eb"}>{t}</text>)}
 <text x="76" y="126" textAnchor="middle" fontSize="8" fill="#9ca3af">parallel HTTP requests</text></svg>}
export function ChatViz(){return <svg viewBox="0 0 320 130" role="img" aria-label="Conceptual chatbot interface" className="h-full w-full">
 <rect x="70" y="6" width="180" height="118" rx="12" fill="#0b1f1a" stroke="#10b981"/>
 <rect x="150" y="18" width="90" height="20" rx="8" fill="#10b981" fillOpacity=".35"/><rect x="158" y="25" width="52" height="5" rx="2" fill="#e5e7eb" fillOpacity=".7"/>
 <rect x="80" y="46" width="124" height="34" rx="8" fill="#22d3ee" fillOpacity=".18" stroke="#22d3ee" strokeOpacity=".5"/><text x="88" y="60" fontSize="8" fill="#22d3ee">Rasa · FastAPI</text><rect x="88" y="66" width="90" height="5" rx="2" fill="#e5e7eb" fillOpacity=".6"/>
 <rect x="80" y="96" width="160" height="16" rx="8" fill="none" stroke="#10b981" strokeOpacity=".6"/><text x="92" y="107" fontSize="8" fill="#9ca3af">Student question…</text></svg>}
export const VIZ=[<LoadViz/>,<ChatViz/>];

