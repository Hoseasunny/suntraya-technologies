const corsHeaders=(origin)=>({"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Vary":"Origin"});
function json(data,status,origin){return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...corsHeaders(origin)}})}
function validEmail(value){return typeof value==="string"&&value.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)}
const services=new Set(["software","data","cybersecurity","other"]);
const budgets=new Set(["not-sure","under-500","500-2000","2000-5000","5000-plus"]);
const timelines=new Set(["flexible","two-weeks","one-month","one-three-months","three-plus-months"]);
export default {async fetch(request,env){
const origin=request.headers.get("Origin")||"",allowed=(env.ALLOWED_ORIGINS||"").split(",").map(x=>x.trim()).filter(Boolean);
if(!allowed.includes(origin))return new Response("Origin not allowed",{status:403});
if(request.method==="OPTIONS")return new Response(null,{status:204,headers:corsHeaders(origin)});
if(request.method!=="POST")return json({error:"Method not allowed"},405,origin);
const url=new URL(request.url);
if(url.pathname!=="/contact"&&url.pathname!=="/newsletter")return json({error:"Not found"},404,origin);
if(!(request.headers.get("Content-Type")||"").includes("application/json"))return json({error:"Expected JSON"},415,origin);
let body;try{body=await request.json()}catch{return json({error:"Invalid request"},400,origin)}
if(body&&typeof body.website==="string"&&body.website.trim())return json({ok:true},200,origin);
if(!env.RESEND_API_KEY)return json({error:"The message service is not configured."},503,origin);
if(url.pathname==="/contact"){
const {name,company="",email,service,budget="not-sure",timeline="flexible",message}=body||{};
if(typeof name!=="string"||name.trim().length<2||name.length>100||typeof company!=="string"||company.length>120||!validEmail(email)||!services.has(service)||!budgets.has(budget)||!timelines.has(timeline)||typeof message!=="string"||message.trim().length<10||message.length>4000)return json({error:"Please check your enquiry details and try again."},400,origin);
if(!env.CONTACT_FROM||!env.CONTACT_TO)return json({error:"The contact service is not configured."},503,origin);
const serviceLabel={software:"Software development",data:"Data solutions",cybersecurity:"Cybersecurity",other:"Other"}[service];
const budgetLabel={"not-sure":"Not sure yet","under-500":"Under $500","500-2000":"$500–$2,000","2000-5000":"$2,000–$5,000","5000-plus":"$5,000+"}[budget];
const timelineLabel={flexible:"Flexible","two-weeks":"Within 2 weeks","one-month":"Within 1 month","one-three-months":"1–3 months","three-plus-months":"3+ months"}[timeline];
const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":`Bearer ${env.RESEND_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({from:env.CONTACT_FROM,to:[env.CONTACT_TO],reply_to:email,subject:`SUNTRAYA enquiry: ${serviceLabel}`,text:`Name: ${name.trim()}
Organisation: ${company.trim()||"Not provided"}
Email: ${email}
Service: ${serviceLabel}
Estimated budget: ${budgetLabel}
Timeline: ${timelineLabel}

Project brief:
${message.trim()}`})});
if(!response.ok)return json({error:"Message delivery is temporarily unavailable."},502,origin);
return json({ok:true},200,origin);
}
if(!validEmail(body?.email)||!env.NEWSLETTER_AUDIENCE_ID)return json({error:"Please provide a valid email address."},400,origin);
const response=await fetch("https://api.resend.com/audiences/"+encodeURIComponent(env.NEWSLETTER_AUDIENCE_ID)+"/contacts",{method:"POST",headers:{"Authorization":`Bearer ${env.RESEND_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({email:body.email,unsubscribed:false})});
if(!response.ok)return json({error:"Subscription is temporarily unavailable."},502,origin);
return json({ok:true},200,origin);
}};