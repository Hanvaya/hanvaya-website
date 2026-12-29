import Link from 'next/link';import {verticals} from '@/lib/content';import {Pic,Cards} from '@/components/ui';
export default function Home(){return <>
<div className="hero"><h1>Shaping Land.<br/>Creating Legacies.</h1><p>Building meaningful destinations through thoughtful land development, strategic investments and a vision for the future.</p><Link className="btn solid" href="/developments">Explore Our Developments</Link><Link className="btn" href="/landowners">Partner With Us</Link></div>
<section className="split"><h2>Beyond Land. Beyond Expectations.</h2><p>HANVAYA is a real estate development company focused on identifying, planning, developing and delivering valuable land and property opportunities.</p></section>
<section><h2>Our business verticals</h2><div className="grid">{verticals.map(([t,d,i])=><article key={t}><Pic n={i}/><h3>{t}</h3><p>{d}</p></article>)}</div></section>
<section><h2>Featured developments</h2><p>Explore our layouts and farm plot projects. Upcoming projects are not yet open for booking.</p><Cards/></section>
<section className="dark split"><h2>Why HANVAYA?</h2><ul>{['Strategic land identification','Thoughtful master planning','Development-oriented approach','Transparent processes','Investment-focused thinking','Long-term value creation','Professional project management'].map(x=><li key={x}>{x}</li>)}</ul></section>
<section><blockquote>Every piece of land holds potential. We create the vision, strategy and infrastructure to transform that potential into destinations of lasting value.</blockquote></section>
<section className="dark"><h2>Let’s Create Something Valuable Together.</h2><Link className="btn solid" href="/contact">Discuss a Project</Link><Link className="btn" href="/investments">Investment Enquiries</Link></section></>}
