import {notFound} from 'next/navigation';import {projects} from '@/lib/content';import {EnquiryForm} from '@/components/ui';
type P={params:Promise<{id:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>projects.map(({id})=>({id}));
export async function generateMetadata({params}:P){const{id}=await params;const p=projects.find(x=>x.id===id);return p&&{title:p.name,description:p.summary}}
export default async function Project({params}:P){const{id}=await params;const p=projects.find(x=>x.id===id);if(!p)notFound();
return <><div className="hero short" style={{backgroundImage:`linear-gradient(#0e1b2c33,#0e1b2cdd),url(/images/${p.img}.jpg),var(--art)`}}><h1>{p.name}</h1><p>Status: {p.status}</p></div>
{p.details.map(([h,t])=><section className="split" key={h}><h2>{h}</h2><p>{t}</p></section>)}
{p.views.length>0&&<section><h2>Plan and views</h2><p>Illustrations only. The actual development may differ.</p>{p.views.map(([i,t])=><figure className="full" key={i}><img src={`/images/${i}.jpg`} alt={t} loading="lazy"/><figcaption>{t}</figcaption></figure>)}</section>}
<section><h2>{p.status==='Upcoming'?'Register your interest':'Enquire about this project'}</h2><EnquiryForm category="Property enquiry"/></section></>}
