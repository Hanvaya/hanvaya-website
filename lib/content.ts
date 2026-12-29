export const nav=[['about','About'],['developments','Developments'],['layout-developments','Layouts'],['farm-plots','Farm Plots'],['investments','Investments'],['landowners','Landowners'],['gallery','Gallery'],['contact','Contact']];
// Replace demo entries with verified project data only.
export const projects=[
{id:'demo-layout',name:'The Meridian Layout',cat:'Layout Developments',status:'Upcoming',img:'layout'},
{id:'demo-farm',name:'Grove Estate',cat:'Farm Plots',status:'Under Development',img:'farm'},
{id:'demo-residential',name:'Courtyard Residences',cat:'Residential',status:'Upcoming',img:'residential'}];
export const filters=['All Projects','Layout Developments','Farm Plots','Residential','Commercial','Agricultural Land','Upcoming Developments'];
export const verticals=[
['Layout Developments','Planned plotted communities with roads, services and open space.','layout'],
['Farm Plot Developments','Countryside parcels planned around water, planting and access.','farm'],
['Residential Developments','Homes and neighbourhoods designed for daily life.','residential'],
['Land Aggregation & Development','Assembling parcels into developable, coherent sites.','aerial'],
['Real Estate Investments','Land-led opportunities assessed on fundamentals.','invest'],
['Property Sales & Advisory','Guidance for buyers and owners, from search to documentation.','sales'],
['Joint Ventures & Strategic Partnerships','Structures that align landowners, capital and development.','partner'],
['Integrated Land Development','From feasibility to handover under one plan.','infra']];
type Page={title:string,h:string,desc:string,img:string,form?:string,blocks:[string,string[]|string][]};
export const pages:Record<string,Page>={
about:{title:'About Us',h:'A long view of land',img:'about',desc:'The vision, mission and values of HANVAYA Projects Pvt. Ltd.',blocks:[
['Who we are','HANVAYA Projects Pvt. Ltd. is a real estate development company focused on identifying, planning, developing and delivering land and property opportunities.'],
['Our story','[HANVAYA Projects Pvt. Ltd. was founded in 2026 on a simple belief: land, planned with care, can create value that lasts for generations. From our base in JP Nagar, Bengaluru, we set out to bring clarity and discipline to land development. We aim to study each site before we design it, plan around how people will live on and use the land, and communicate openly with landowners, buyers and investors. Our focus spans layout developments, farm plots, residential projects and strategic partnerships. As a young company with a long view, our ambition is to grow into a trusted development company across India, one well-planned destination at a time.]'],
['Vision','To become a trusted Pan-India real estate development company, creating sustainable destinations and meaningful investment opportunities.'],
['Mission','To transform land into thoughtfully planned developments through strategic planning, responsible execution and a commitment to long-term value.'],
['Core values',['Integrity','Transparency','Innovation','Sustainability','Excellence','Long-term relationships']],
['Business philosophy and approach','We study a site before we design it, plan before we build, and state clearly what is confirmed and what is still in progress.'],
['Leadership',['[Name, role and biography]','[Name, role and biography]','[Name, role and biography]']]]},
'layout-developments':{title:'Layout Developers and Plotted Developments',h:'Planned With Precision. Developed With Purpose.',img:'layout',desc:'Residential plot and layout development planning, from feasibility to execution.',blocks:[
['Before design',['Land identification and acquisition','Feasibility studies','Land planning','Statutory approval coordination']],
['The master plan',['Concept master planning','Road networks','Plot subdivision','Parks and open spaces','Landscaping']],
['Infrastructure and delivery',['Infrastructure planning','Drainage systems','Water supply','Electrical infrastructure','Street lighting','Development execution']]]},
'farm-plots':{title:'Farm Plot and Agricultural Land Development',h:'Reconnect With Land. Invest In Nature.',img:'farm',desc:'Farm plot developments planned around water, plantation, access and landscape.',blocks:[
['The land',['Farm plot planning','Agricultural land development','Plantation-oriented developments','Sustainable landscape planning']],
['Water and access',['Internal road infrastructure','Water management','Drip irrigation planning','Green spaces']],
['Life in the countryside',['Farmhouse opportunities, subject to local rules','Recreational countryside developments']],
['Before you buy','Eligibility to buy agricultural land and permitted construction vary by state. NRIs and OCIs are generally not permitted to purchase agricultural land, plantation property or farmhouses. Please take independent legal advice.']]},
investments:{title:'Real Estate Investment Opportunities',h:'Strategic Investments. Enduring Value.',img:'invest',form:'Investment enquiry',desc:'Land, plotted development and partnership-led real estate investment enquiries.',blocks:[
['Investment philosophy','We begin with the land: title, access, permitted use, infrastructure and demand. Returns and appreciation are never guaranteed, and capital is at risk.'],
['Opportunities',['Land investments','Plotted development investments','Joint development opportunities','Landowner partnerships','Strategic acquisitions','Development partnerships','Investment-led real estate']],
['Partnership model',['Discuss objectives','Review the opportunity and diligence','Agree structure in writing','Develop and report']],
['Investor relationship','Each enquiry is handled individually. [Add investor contact and reporting commitments.]']]},
landowners:{title:'Joint Venture Land Development',h:'Your Land. Our Vision. A Shared Future.',img:'partner',form:'Landowner partnership',desc:'Joint development and land partnership options for landowners.',blocks:[
['Ways to work together',['Joint development agreements','Land development partnerships','Strategic land acquisition','Development management']],
['From land to project',['Development feasibility','Layout planning','Project structuring','Approvals and execution']]]},
developments:{title:'Our Developments',h:'Our developments',img:'aerial',desc:'Explore HANVAYA development categories and demonstration projects.',blocks:[]},
gallery:{title:'Gallery',h:'Gallery',img:'aerial',desc:'Layouts, master plans, farm landscapes, infrastructure and architecture.',blocks:[]},
contact:{title:'Contact',h:'Speak with HANVAYA',img:'about',form:'General enquiry',desc:'Property, investment, landowner and business enquiries.',blocks:[
['Enquiries',['General enquiries','Property enquiries','Investment enquiries','Landowner partnerships','Business collaborations']],
['HANVAYA PROJECTS PVT. LTD.',['Address: 6th Main, Anjanapura Main Road, JP Nagar 9th Phase, near Avalahalli Lake, Bengaluru, Karnataka 560108','Phone: [Contact number]','Email: hanvayaprojects@gmail.com','Social: [LinkedIn, Instagram, YouTube links]']]]},
privacy:{title:'Privacy Policy',h:'Privacy policy',img:'',desc:'How enquiry information is handled.',blocks:[['Draft for legal review','We collect the details you submit in order to respond to your enquiry, and share them only with service providers who help us do so, or where law requires. Contact: hanvayaprojects@gmail.com. [Add retention period and your procedure for access, correction and erasure requests.]']]},
terms:{title:'Terms of Use',h:'Terms of use',img:'',desc:'Terms governing use of this website.',blocks:[['Draft for legal review','Content is for general information and is not an offer, or legal or investment advice. Demonstration projects and illustrations are not available for sale. [Add governing law, jurisdiction and RERA details.]']]}};
