import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const origin="https://suntraya.example";
const env={ALLOWED_ORIGINS:origin,RESEND_API_KEY:"test-key",CONTACT_FROM:"website@suntraya.example",CONTACT_TO:"hello@suntraya.example"};
function request(path,body){
  return new Request("https://api.suntraya.example"+path,{method:"POST",headers:{Origin:origin,"Content-Type":"application/json"},body:JSON.stringify(body)});
}
const valid={name:"Ada Lovelace",company:"Analytical Engines Ltd",email:"ada@example.com",service:"software",timeline:"one-month",message:"We need a small customer portal with secure sign-in."};

test("rejects requests from origins not on the allowlist",async()=>{
  const r=await worker.fetch(new Request("https://api.suntraya.example/contact",{method:"POST",headers:{Origin:"https://attacker.example","Content-Type":"application/json"},body:JSON.stringify(valid)}),env);
  assert.equal(r.status,403);
});
test("accepts preflight requests from an allowed origin",async()=>{
  const r=await worker.fetch(new Request("https://api.suntraya.example/contact",{method:"OPTIONS",headers:{Origin:origin}}),env);
  assert.equal(r.status,204);
  assert.equal(r.headers.get("Access-Control-Allow-Origin"),origin);
});
test("rejects invalid service values",async()=>{
  const r=await worker.fetch(request("/contact",{...valid,service:"arbitrary"}),env);
  assert.equal(r.status,400);
});
test("rejects the retired cybersecurity service category",async()=>{
  const r=await worker.fetch(request("/contact",{...valid,service:"cybersecurity"}),env);
  assert.equal(r.status,400);
});
test("accepts not-sure as a valid service category",async()=>{
  const originalFetch=globalThis.fetch;
  let payload;
  globalThis.fetch=async(url,options)=>{payload=JSON.parse(options.body);return new Response(JSON.stringify({id:"email_test"}),{status:200})};
  try{
    const r=await worker.fetch(request("/contact",{...valid,service:"not-sure"}),env);
    assert.equal(r.status,200);
    assert.match(payload.text,/Not sure yet/);
  }finally{globalThis.fetch=originalFetch}
});
test("rejects oversized organisation names",async()=>{
  const r=await worker.fetch(request("/contact",{...valid,company:"x".repeat(121)}),env);
  assert.equal(r.status,400);
});
test("honeypot submissions return success without contacting the provider",async()=>{
  const originalFetch=globalThis.fetch;
  globalThis.fetch=async()=>{throw new Error("provider must not be called")};
  try{
    const r=await worker.fetch(request("/contact",{...valid,website:"bot-filled-this"}),env);
    assert.equal(r.status,200);
    assert.deepEqual(await r.json(),{ok:true});
  }finally{globalThis.fetch=originalFetch}
});
test("rejects unknown routes",async()=>{
  const r=await worker.fetch(request("/newsletter",valid),env);
  assert.equal(r.status,404);
});
test("delivers a valid enquiry through the configured email provider",async()=>{
  const originalFetch=globalThis.fetch;
  let providerRequest;
  globalThis.fetch=async(url,options)=>{
    providerRequest={url,options};
    return new Response(JSON.stringify({id:"email_test"}),{status:200,headers:{"Content-Type":"application/json"}});
  };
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
  try{
    const r=await worker.fetch(request("/contact",valid),env);
    assert.equal(r.status,502);
  }finally{globalThis.fetch=originalFetch}
});

test("rejects oversized streamed JSON even when Content-Length is absent",async()=>{
  const body=JSON.stringify({...valid,message:"x".repeat(13000)});
  const r=await worker.fetch(new Request("https://api.suntraya.example/contact",{method:"POST",headers:{Origin:origin,"Content-Type":"application/json"},body}),env);
  assert.equal(r.status,413);
});
test("rejects non-JSON content types that merely contain the JSON token",async()=>{
  const r=await worker.fetch(new Request("https://api.suntraya.example/contact",{method:"POST",headers:{Origin:origin,"Content-Type":"application/jsonp"},body:JSON.stringify(valid)}),env);
  assert.equal(r.status,415);
});
test("returns a controlled delivery error when the provider request throws",async()=>{
  const originalFetch=globalThis.fetch;
  globalThis.fetch=async()=>{throw new Error("network unavailable")};
  try{
    const r=await worker.fetch(request("/contact",valid),env);
    assert.equal(r.status,502);
    assert.deepEqual(await r.json(),{error:"Message delivery is temporarily unavailable."});
  }finally{globalThis.fetch=originalFetch}
});
