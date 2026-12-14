import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";
const origin="https://suntraya.example";
const env={ALLOWED_ORIGINS:origin,RESEND_API_KEY:"test-key",CONTACT_FROM:"website@suntraya.example",CONTACT_TO:"hello@suntraya.example"};
function request(path,body){return new Request("https://api.suntraya.example"+path,{method:"POST",headers:{Origin:origin,"Content-Type":"application/json"},body:JSON.stringify(body)})}
const valid={name:"Ada Lovelace",company:"Analytical Engines Ltd",email:"ada@example.com",service:"software",timeline:"one-month",message:"We need a small customer portal with secure sign-in."};
test("rejects requests from origins not on the allowlist",async()=>{const r=await worker.fetch(new Request("https://api.suntraya.example/contact",{method:"POST",headers:{Origin:"https://attacker.example","Content-Type":"application/json"},body:JSON.stringify(valid)}),env);assert.equal(r.status,403)});
test("accepts preflight requests from an allowed origin",async()=>{const r=await worker.fetch(new Request("https://api.suntraya.example/contact",{method:"OPTIONS",headers:{Origin:origin}}),env);assert.equal(r.status,204);assert.equal(r.headers.get("Access-Control-Allow-Origin"),origin)});
test("rejects invalid service values",async()=>{const r=await worker.fetch(request("/contact",{...valid,service:"arbitrary"}),env);assert.equal(r.status,400)});
test("rejects oversized organisation names",async()=>{const r=await worker.fetch(request("/contact",{...valid,company:"x".repeat(121)}),env);assert.equal(r.status,400)});
test("honeypot submissions return success without contacting provider",async()=>{const r=await worker.fetch(request("/contact",{...valid,website:"bot-filled-this"}),env);assert.equal(r.status,200);assert.deepEqual(await r.json(),{ok:true})});
test("rejects unknown routes",async()=>{const r=await worker.fetch(request("/admin",valid),env);assert.equal(r.status,404)});

test("rejects the retired cybersecurity service category",async()=>{const r=await worker.fetch(request("/contact",{...valid,service:"cybersecurity"}),env);assert.equal(r.status,400)});
test("accepts not-sure as a valid enquiry category before delivery configuration",async()=>{const r=await worker.fetch(request("/contact",{...valid,service:"not-sure"}),{...env,CONTACT_FROM:"",CONTACT_TO:""});assert.equal(r.status,503)});

test("rejects the retired cybersecurity service category",async()=>{const r=await worker.fetch(request("/contact",{...valid,service:"cybersecurity"}),env);assert.equal(r.status,400)});
test("accepts not-sure as a valid enquiry category before delivery configuration",async()=>{const r=await worker.fetch(request("/contact",{...valid,service:"not-sure"}),{...env,CONTACT_FROM:"",CONTACT_TO:""});assert.equal(r.status,503)});
test("delivers a valid enquiry through the configured email provider",async()=>{
  const originalFetch=globalThis.fetch;
  let providerRequest;
  globalThis.fetch=async(url,options)=>{providerRequest={url,options};return new Response(JSON.stringify({id:"email_test"}),{status:200,headers:{"Content-Type":"application/json"}})};
  try{
    const r=await worker.fetch(request("/contact",valid),env);
    assert.equal(r.status,200);
    assert.deepEqual(await r.json(),{ok:true});
    assert.equal(providerRequest.url,"https://api.resend.com/emails");
    const payload=JSON.parse(providerRequest.options.body);
    assert.equal(payload.reply_to,valid.email);
    assert.match(payload.text,/Software development/);
    assert.doesNotMatch(payload.text,/Estimated budget/);
  }finally{globalThis.fetch=originalFetch}
});
test("returns a delivery error when the email provider fails",async()=>{
  const originalFetch=globalThis.fetch;
  globalThis.fetch=async()=>new Response("provider unavailable",{status:500});
  try{const r=await worker.fetch(request("/contact",valid),env);assert.equal(r.status,502)}finally{globalThis.fetch=originalFetch}
});
