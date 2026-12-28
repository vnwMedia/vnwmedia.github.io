/* Local-only wrapper around Tesseract 5.1.1. Decode bundled language data in this worker. */
const nativeFetch=self.fetch.bind(self),base=new URL("./",self.location.href);
self.fetch=async function(input,options){let url=String(typeof input==="string"?input:input.url||input);if(url.endsWith("/eng.traineddata")){const parts=await Promise.all(Array.from({length:4},(_,i)=>nativeFetch(new URL("eng-"+i+".b64",base)).then(r=>{if(!r.ok)throw Error("OCR language asset unavailable");return r.text()})));let s=atob(parts.join("").replace(/\s/g,"")),bytes=Uint8Array.from(s,c=>c.charCodeAt(0));return new Response(bytes,{status:200,headers:{"content-type":"application/octet-stream"}})}return nativeFetch(input,options)};
importScripts(new URL("worker.min.js",base).href);
