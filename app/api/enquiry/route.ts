const say=(message:string,status=200)=>Response.json({message},{status});
export async function POST(req:Request){
 const raw=await req.text();if(raw.length>8000)return say('The message is too long.',413);
 let d:Record<string,string>;try{d=JSON.parse(raw)}catch{return say('Invalid request.',400)}
 if(d?.website)return say('Thank you.');
 if(!['name','mobile','email','city','message'].every(k=>typeof d?.[k]==='string'&&d[k].trim())||!/^\S+@\S+\.\S+$/.test(d.email)||!/^\+?[0-9 -]{8,18}$/.test(d.mobile))return say('Check the required fields, email and mobile number.',400);
 const url=process.env.ENQUIRY_WEBHOOK_URL;
 if(!url)return say('Online enquiries are not yet connected, so this was not sent. Please email hanvayaprojects@gmail.com.',503);
 try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),signal:AbortSignal.timeout(8000)});if(!r.ok)throw 0}catch{return say('Your enquiry was not sent. Please try again shortly.',502)}
 return say('Thank you. Your enquiry has been sent.');
}
