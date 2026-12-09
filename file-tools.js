(()=> {
const names=["File Metadata Inspector","MIME Sniffer","Base64 File Encoder","Base64 File Decoder","Text File Splitter","Text File Merger","JSON File Viewer","CSV Preview","XML File Viewer","Log File Viewer","Markdown File Preview"];
const supports=n=>names.includes(n);
const save=(blob,name)=>{let u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)};
function mount(tool,ui){
const n=tool.name;
ui.innerHTML='<label>Select file(s)</label><input id="fileInput" class="field single" type="file" '+(n==="Text File Merger"?'multiple':'')+'><div id="fileOpts"></div><div class="actions"><button id="fileRun">Run file tool</button><button class="secondary" id="fileClear">Clear</button></div><label>Result</label><textarea id="fileOut" class="field" readonly></textarea><div class="actions" id="fileActions"></div><p id="fileStatus" class="notice"></p><div id="filePreview"></div>';
const input=ui.querySelector("#fileInput"),out=ui.querySelector("#fileOut"),status=ui.querySelector("#fileStatus"),actions=ui.querySelector("#fileActions"),opts=ui.querySelector("#fileOpts"),preview=ui.querySelector("#filePreview");
if(n==="Text File Splitter"){let l=document.createElement("label");l.textContent="Maximum characters per part";let x=document.createElement("input");x.id="chunkSize";x.className="field single";x.value="10000";l.append(x);opts.append(l)}
if(n==="Base64 File Decoder"){let l=document.createElement("label");l.textContent="Base64 input";let x=document.createElement("textarea");x.id="base64Input";x.className="field";l.append(x);opts.append(l)}
const action=(label,fn)=>{let b=document.createElement("button");b.className="secondary";b.textContent=label;b.onclick=fn;actions.append(b)};
ui.querySelector("#fileRun").onclick=async()=>{
try{
actions.replaceChildren();preview.replaceChildren();out.value="";
if(n==="Base64 File Decoder"){let raw=ui.querySelector("#base64Input").value.trim(),m=raw.match(/^data:([^;,]+)?;base64,(.*)$/s),mime=m?.[1]||"application/octet-stream",b64=(m?m[2]:raw).replace(/\\s/g,"");if(!b64||!/^[A-Za-z0-9+/]*={0,2}$/.test(b64))throw Error("Enter valid Base64 data or a Base64 data URL.");let bin=atob(b64),bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));action("Download decoded file",()=>save(new Blob([bytes],{type:mime}),"decoded-file"));out.value="Decoded "+bytes.length+" bytes · "+mime;status.textContent="Completed in your browser.";return}
const files=[...input.files];if(!files.length)throw Error("Choose a file first.");
if(n==="Text File Merger"){let texts=await Promise.all(files.map(f=>f.text()));let merged=texts.join("\\n");out.value="Merged "+files.length+" files · "+merged.length+" characters";action("Download merged text",()=>save(new Blob([merged],{type:"text/plain;charset=utf-8"}),"merged.txt"))}
else {let f=files[0],buf=await f.arrayBuffer(),bytes=new Uint8Array(buf),textContent=null;
if(n==="File Metadata Inspector"){out.value=JSON.stringify({name:f.name,sizeBytes:f.size,sizeKB:(f.size/1024).toFixed(2),mimeType:f.type||"unknown",lastModified:new Date(f.lastModified).toISOString(),extension:f.name.includes(".")?f.name.split(".").pop().toLowerCase():""},null,2)}
if(n==="MIME Sniffer"){let b=[...bytes.slice(0,16)].map(v=>v.toString(16).padStart(2,"0")).join(" ");let mime=bytes[0]===0x25&&bytes[1]===0x50?"application/pdf":bytes[0]===0x89&&bytes[1]===0x50?"image/png":bytes[0]===0xff&&bytes[1]===0xd8?"image/jpeg":bytes[0]===0x47&&bytes[1]===0x49?"image/gif":bytes[0]===0x50&&bytes[1]===0x4b?"application/zip":"unknown";out.value=JSON.stringify({declaredType:f.type||"unknown",detectedType:mime,firstBytes:b},null,2)}
if(n==="Base64 File Encoder"){let bin="";for(let i=0;i<bytes.length;i+=0x8000)bin+=String.fromCharCode(...bytes.subarray(i,i+0x8000));let b64=btoa(bin);out.value="data:"+(f.type||"application/octet-stream")+";base64,"+b64;action("Download Base64 text",()=>save(new Blob([out.value],{type:"text/plain"}),f.name+".base64.txt"))}
if(n==="Text File Splitter"){textContent=await f.text();let size=Math.max(100,Number(ui.querySelector("#chunkSize").value)||10000),parts=[];for(let i=0;i<textContent.length;i+=size)parts.push(textContent.slice(i,i+size));out.value="Split into "+parts.length+" parts · "+textContent.length+" characters";parts.forEach((part,i)=>action("Download part "+(i+1),()=>save(new Blob([part],{type:"text/plain;charset=utf-8"}),f.name+".part"+(i+1)+".txt")))}
if(n==="JSON File Viewer"){textContent=await f.text();let obj=JSON.parse(textContent);out.value=JSON.stringify(obj,null,2)}
if(n==="CSV Preview"){textContent=await f.text();let rows=textContent.split(/\\r?\\n/).filter(Boolean).slice(0,100);out.value="Showing first "+rows.length+" rows (max 100):\\n"+rows.join("\\n")}
if(n==="XML File Viewer"||n==="Log File Viewer"){textContent=await f.text();if(n==="XML File Viewer"){let doc=new DOMParser().parseFromString(textContent,"application/xml");if(doc.querySelector("parsererror"))throw Error("Invalid XML document.");out.value=new XMLSerializer().serializeToString(doc)}else out.value=textContent.slice(0,1000000)}
if(n==="Markdown File Preview"){textContent=await f.text();let html=textContent.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/^### (.*)$/gm,"<h3>$1</h3>").replace(/^## (.*)$/gm,"<h2>$1</h2>").replace(/^# (.*)$/gm,"<h1>$1</h1>").replace(/\\*\\*(.*?)\\*\\*/g,"<strong>$1</strong>").replace(/\\*(.*?)\\*/g,"<em>$1</em>").replace(/\\n/g,"<br>");let frame=document.createElement("iframe");frame.sandbox="";frame.style="width:100%;height:350px;background:white;border:1px solid #334;border-radius:8px";frame.srcdoc=html;preview.append(frame);out.value="Rendered sanitized Markdown preview."}
}
status.textContent="Completed in your browser.";
}catch(err){status.textContent=err.message}
};
ui.querySelector("#fileClear").onclick=()=>{input.value="";out.value="";status.textContent="";actions.replaceChildren();preview.replaceChildren()};
}
window.FileTools={supports,mount};
})();