import {notFound} from 'next/navigation';import {projects} from '@/lib/content';import {Pic,EnquiryForm} from '@/components/ui';
type P={params:Promise<{id:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>projects.map(({id})=>({id}));
export async function generateMetadata({params}:P){const{id}=await params;const p=projects.find(x=>x.id===id);return p&&{title:p.name+' (demonstration)',description:'Demonstration project page for '+p.cat+'.',robots:{index:false}}}
export default async function Project({params}:P){const{id}=await params;const p=projects.find(x=>x.id===id);if(!p)notFound();
return <><div className="hero short"><h1>{p.name}</h1><p>Demonstration project, not for sale. Status: {p.status}</p></div>
{[['Project overview','[Purpose, scale and design intent]'],['Project location','[Address, map and connectivity]'],['Development features','[Confirmed features]'],['Amenities','[Confirmed amenities]'],['Infrastructure','[Roads, drainage, water and power]'],['Specifications','[Area, plot sizes, approvals and RERA number]']].map(([h,t])=><section className="split" key={h}><h2>{h}</h2><p>{t}</p></section>)}
<section><div className="grid">{[['Site photographs',p.img],['Master plan','plan'],['Aerial view','aerial']].map(([t,i])=><article key={t}><Pic n={i} label={t}/><h3>{t}</h3></article>)}</div></section>
<section><h2>Enquire about this project</h2><EnquiryForm category="Property enquiry"/></section></>}
