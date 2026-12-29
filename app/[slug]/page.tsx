import {notFound} from 'next/navigation';import {pages} from '@/lib/content';import {Pic,Portfolio,Gallery,EnquiryForm} from '@/components/ui';
type P={params:Promise<{slug:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(pages).map(slug=>({slug}));
export async function generateMetadata({params}:P){const{slug}=await params;const p=pages[slug];return p&&{title:p.title,description:p.desc,alternates:{canonical:'/'+slug}}}
export default async function Page({params}:P){const{slug}=await params;const p=pages[slug];if(!p)notFound();const map=process.env.NEXT_PUBLIC_MAP_EMBED_URL||'https://www.google.com/maps?q=6th+Main,+Anjanapura+Main+Road,+JP+Nagar+9th+Phase,+near+Avalahalli+Lake,+Bengaluru,+Karnataka+560108&output=embed';
return <><div className="hero short" style={p.img?{backgroundImage:`linear-gradient(#0e1b2c99,#0e1b2ccc),url(/images/${p.img}.jpg),var(--art)`}:undefined}><h1>{p.h}</h1></div>
{p.blocks.map(([h,b])=><section className="split" key={h}><h2>{h}</h2>{typeof b==='string'?<p>{b}</p>:<ul>{b.map((x,i)=><li key={i}>{x}</li>)}</ul>}</section>)}
{(slug==='layout-developments'||slug==='farm-plots')&&<section><h2>How we design spaces</h2><ol>{[['Study the land','Title, survey, levels, water, soil and access.'],['Define the brief','Who the space is for, and how they will use it.'],['Plan the structure','Entrance, road hierarchy, drainage and plot subdivision.'],['Shape shared spaces','Water, planting, play, fitness and community areas.'],['Detail and approve','Infrastructure drawings, statutory approvals and revisions.']].map(([h,t])=><li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ol><figure className="full"><img src="/images/sample-design.jpg" alt="Sample concept design of a farmland community" loading="lazy"/><figcaption>Sample concept design, shown to illustrate our approach. It is not a project or an offer for sale, and features depend on land and approvals.</figcaption></figure></section>}
{slug==='developments'&&<section><Portfolio/></section>}{slug==='gallery'&&<section><Gallery/></section>}
{p.form&&<section><h2>{p.form}</h2><EnquiryForm category={p.form}/></section>}
{slug==='contact'&&<section><p><a className="btn solid" href="mailto:hanvayaprojects@gmail.com">Email us</a></p><iframe title="Office location" src={map} loading="lazy"/></section>}</>}
