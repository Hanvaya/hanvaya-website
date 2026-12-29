import {pages} from '@/lib/content';
export default function s(){const b=process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000';return ['',...Object.keys(pages)].map(p=>({url:`${b}/${p}`}))}
