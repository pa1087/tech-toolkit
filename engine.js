(()=> {
const groups = {
"Text": ["Text Deduplicator","Line Sorter","Line Reverser","Whitespace Cleaner","Text Trimmer","Text Repeater","Text Reverser","Character Frequency Counter","Reading Time Calculator","Sentence Case Converter","Title Case Converter","camelCase Converter","PascalCase Converter","kebab-case Converter","snake_case Converter","Text Diff","Find and Replace","Morse Code Converter","Binary Text Converter","ASCII Converter","Unicode Inspector","Emoji Remover","Diacritics Remover","Keyword Counter","Hashtag Generator","List Numbering Tool","Quotation Cleaner","Text Wrap Tool","Word Frequency Analyzer","Palindrome Checker","Markdown to HTML","HTML to Markdown","Text Byte Counter","Filename Cleaner","Line Ending Converter","BOM Detector","Text File Splitter","URL Slug Generator"],
"Data": ["CSV Viewer","CSV Cleaner","TSV to CSV","JSON Array Flattener","JSON Array Sorter","JSON Data Generator","JSON Diff","JSON Merge","Data Anonymizer","Data Masker","Duplicate Row Finder","Column Extractor","Column Renamer","NDJSON Parser","INI Parser","CSV Statistics","Data Profiler","Nested JSON Explorer"],
"Developer": ["Cron Expression Helper","Diff Checker","UUID Validator","SQL Minifier","HTML Formatter","JSON to YAML","JSON Schema Generator","HTTP Header Parser","MIME Type Lookup","IP Address Parser","CIDR Calculator","Subnet Calculator","Chmod Calculator","Git Command Builder","Gitignore Generator","Cron Explainer","URL Query Builder","Query String Parser","Environment File Parser","Path Normalizer","Path Splitter"],
"Security": ["Password Strength Checker","Passphrase Generator","SHA-512 Hash","SHA-1 Hash","JWT Claims Inspector","JWT Expiry Checker","Base64 Decoder","URL Safe Base64","Random Token Generator","Secure Random Number","Checksum Calculator","Entropy Calculator","Password Entropy Estimator","Hex Encoder","Hex Decoder","ROT13 Converter","Caesar Cipher","Cookie Parser","Data Redactor"],
"Utilities": ["Percentage Calculator","Percentage Change Calculator","Tip Calculator","Split Bill Calculator","Loan Payment Calculator","Compound Interest Calculator","Simple Interest Calculator","Age Calculator","Date Calculator","BMI Calculator","Fuel Cost Calculator","Temperature Converter","Length Converter","Weight Converter","Volume Converter","Area Converter","Speed Converter","Data Storage Converter","Bandwidth Calculator","Download Time Calculator","Random Number Generator","Dice Roller","Calendar Week Number","Leap Year Checker","Working Days Calculator","Unix Time Now"],
"Business": ["Profit Margin Calculator","Markup Calculator","VAT Calculator","Sales Tax Calculator","Discount Calculator","Break Even Calculator","ROI Calculator","CAC Calculator","LTV Calculator","MRR Calculator","ARR Calculator","Commission Calculator","Hourly Rate Calculator","Salary to Hourly Calculator","Freelance Rate Calculator","Revenue Growth Calculator","Conversion Rate Calculator","Churn Calculator","Gross Margin Calculator","Net Margin Calculator","Business Days Calculator"],
"Social": ["Bio Character Counter","Instagram Line Break Tool","YouTube Title Counter","TikTok Caption Counter","LinkedIn Post Formatter","X Post Character Counter","UTM Link Builder","Hashtag Cleaner","Mention Formatter","YouTube Tags Formatter","Caption Formatter"],
"Career": ["ATS Plain Text Preview","Cover Letter Outline","STAR Story Builder","LinkedIn Headline Helper","Job Description Keyword Extractor","Recruiter Message Draft","Networking Follow-up Draft","Professional Bio Builder","Portfolio README Builder","Job Application Tracker","Resume Date Formatter"]
};
const supported = new Set(Object.values(groups).flat());
const parseCSV = s => {let a=[],r=[],v="",q=false;for(let i=0;i<s.length;i++){let c=s[i];if(q){if(c==='"'&&s[i+1]==='"'){v+='"';i++}else if(c==='"')q=false;else v+=c}else if(c==='"')q=true;else if(c===","){r.push(v);v=""}else if(c==="\n"){r.push(v);a.push(r);r=[];v=""}else if(c!=="\r")v+=c}r.push(v);if(r.some(x=>x))a.push(r);return a};
const csvOut = rows => rows.map(r=>r.map(x=>{x=String(x??"");return /[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x}).join(",")).join("\n");
async function run(n,s,e){let t=s.trim(),w=t?t.split(/\s+/):[],l=s.split(/\r?\n/),a=t.split(/[ ,]+/).map(Number),x=a[0]||0,y=a[1]||0,z=a[2]||0;
if(n==="Text Deduplicator")return [...new Set(l)].join("\n");
if(n==="Line Sorter")return l.sort().join("\n");
if(n==="Line Reverser")return l.reverse().join("\n");
if(n==="Text Reverser")return [...s].reverse().join("");
if(n==="Whitespace Cleaner")return s.replace(/[ \t]+/g," ").replace(/\s*\n\s*/g,"\n").trim();
if(n==="Text Trimmer")return l.map(v=>v.trim()).join("\n");
if(n==="Text Repeater")return Array(Math.min(100,Math.max(1,Number(e.count)||3))).fill(s).join("\n");
if(n==="Reading Time Calculator")return "Words: "+w.length+"\nReading time: "+Math.max(1,Math.ceil(w.length/225))+" min";
if(n==="Sentence Case Converter")return t.toLowerCase().replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g,m=>m.toUpperCase());
if(n==="Title Case Converter")return t.toLowerCase().replace(/\b[a-z]/g,m=>m.toUpperCase());
if(["camelCase Converter","PascalCase Converter","kebab-case Converter","snake_case Converter"].includes(n)){let q=t.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);return n==="snake_case Converter"?q.join("_"):n==="kebab-case Converter"?q.join("-"):q.map((v,i)=>i||n==="PascalCase Converter"?v[0].toUpperCase()+v.slice(1):v).join("")}
if(n==="Text Diff"||n==="Diff Checker"){let b=(e.second||"").split(/\r?\n/);return [...l.filter(v=>!b.includes(v)).map(v=>"- "+v),...b.filter(v=>!l.includes(v)).map(v=>"+ "+v)].join("\n")||"No differences"};
if(n==="Find and Replace")return s.split(e.find||"").join(e.replace||"");
if(n==="Binary Text Converter")return [...s].map(c=>c.charCodeAt(0).toString(2).padStart(8,"0")).join(" ");
if(n==="ASCII Converter")return [...s].map(c=>c.charCodeAt(0)).join(" ");
if(n==="Unicode Inspector")return [...s].map(c=>c+" U+"+c.codePointAt(0).toString(16).toUpperCase()).join("\n");
if(n==="Emoji Remover")return s.replace(/\p{Extended_Pictographic}/gu,"");
if(n==="Diacritics Remover")return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
if(n==="List Numbering Tool")return l.map((v,i)=>(i+1)+". "+v).join("\n");
if(n==="Quotation Cleaner")return s.replace(/[“”]/g,'"').replace(/[‘’]/g,"'");
if(n==="Text Byte Counter")return "UTF-8 bytes: "+new TextEncoder().encode(s).length+"\nCharacters: "+s.length;
if(n==="Filename Cleaner")return s.replace(/[<>:"/\\|?*\x00-\x1F]/g,"_").trim();
if(n==="Line Ending Converter")return s.replace(/\r\n?/g,"\n");
if(n==="BOM Detector")return s.charCodeAt(0)===65279?"BOM detected":"No BOM detected";
if(n.includes("Slug"))return s.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
if(n==="Word Frequency Analyzer"||n==="Character Frequency Counter"){let q=n.startsWith("Word")?w.map(v=>v.toLowerCase()):[...s],o={};q.forEach(v=>o[v]=(o[v]||0)+1);return Object.entries(o).sort((a,b)=>b[1]-a[1]).map(v=>v[0]+" : "+v[1]).join("\n")}
if(n==="Palindrome Checker"){let q=t.toLowerCase().replace(/[^a-z0-9]/g,"");return String(q===[...q].reverse().join(""))}
if(n==="Markdown to HTML")return l.map(v=>v.startsWith("# ")?'<h1>'+v.slice(2)+'</h1>':'<p>'+v+'</p>').join("\n");
if(n==="CSV Viewer"||n==="CSV Cleaner"||n==="TSV to CSV"){let rows=parseCSV(s);if(n==="CSV Cleaner")rows=rows.filter(r=>r.some(v=>v.trim()));return JSON.stringify(rows,null,2)}
if(n==="CSV Statistics"){let r=parseCSV(s);return JSON.stringify({rows:r.length-1,columns:r[0]?.length||0,headers:r[0]||[]},null,2)}
if(n==="Duplicate Row Finder"){let r=parseCSV(s),seen=new Set();return r.filter(row=>{let k=JSON.stringify(row);if(seen.has(k))return true;seen.add(k);return false}).map(r=>r.join(",")).join("\n")||"No duplicates"}
if(n==="NDJSON Parser")return JSON.stringify(l.filter(Boolean).map(JSON.parse),null,2);
if(n==="JSON Array Flattener"||n==="Nested JSON Explorer"){let o=JSON.parse(s),r={};function f(v,p){if(v&&typeof v==="object")Object.entries(v).forEach(([k,x])=>f(x,p?p+"."+k:k));else r[p]=v}f(o,"");return JSON.stringify(r,null,2)}
if(n==="JSON Array Sorter")return JSON.stringify(JSON.parse(s).sort((a,b)=>String(a).localeCompare(String(b))),null,2);
if(n==="JSON Merge")return JSON.stringify({...JSON.parse(s),...JSON.parse(e.second||"{}")},null,2);
if(n==="JSON Diff"){let a=JSON.parse(s),b=JSON.parse(e.second||"{}");return JSON.stringify(Object.keys({...a,...b}).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k])).map(k=>({key:k,before:a[k],after:b[k]})),null,2)}
if(n==="JSON Data Generator")return JSON.stringify(Array.from({length:10},(_,i)=>({id:i+1,name:"Sample "+(i+1),active:i%2===0})),null,2);
if(n==="Environment File Parser"||n==="INI Parser")return JSON.stringify(Object.fromEntries(l.filter(v=>v.trim()&&!v.trim().startsWith("#")).map(v=>{let i=v.indexOf("=");return [v.slice(0,i).trim(),v.slice(i+1).trim()]})),null,2);
if(n==="MIME Type Lookup"){let ext=t.split(".").pop().toLowerCase();return ({json:"application/json",html:"text/html",css:"text/css",js:"text/javascript",txt:"text/plain",pdf:"application/pdf",png:"image/png",jpg:"image/jpeg",svg:"image/svg+xml",webp:"image/webp",csv:"text/csv",xml:"application/xml",zip:"application/zip"})[ext]||"Unknown MIME type"}
if(n==="URL Query Builder"||n==="Query String Parser")return JSON.stringify(Object.fromEntries(new URL(t.includes("://")?t:"https://x/?"+t).searchParams),null,2);
if(n==="Gitignore Generator")return ".DS_Store\n.env\nnode_modules/\ndist/\ncoverage/\n*.log\n";
if(n==="Git Command Builder")return "git status\ngit add .\ngit commit -m \"message\"\ngit push";
if(n==="Cron Expression Helper"||n==="Cron Explainer"){let p=t.split(/\s+/);if(p.length!==5)throw Error("Enter five cron fields");return JSON.stringify({minute:p[0],hour:p[1],dayOfMonth:p[2],month:p[3],dayOfWeek:p[4]},null,2)}
if(n==="UUID Validator")return String(/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(t));
if(n==="SQL Minifier")return s.replace(/--[^\\n]*/g," ").replace(/\\/\\*[\\s\\S]*?\\*\\//g," ").replace(/\\s+/g," ").replace(/\\s*([(),=<>+*/;])\\s*/g,"$1").trim();
if(n==="HTML Formatter"){let src=s.replace(/>\\s*</g,">\\n<").trim(),depth=0;return src.split("\\n").map(line=>{let v=line.trim();if(/^<\\//.test(v))depth=Math.max(0,depth-1);let out="  ".repeat(depth)+v;if(/^<[^!?/][^>]*[^/]?>$/.test(v)&&!/^<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)\\b/i.test(v))depth++;return out}).join("\\n")}
if(n==="JSON to YAML"){const scalar=v=>v===null?"null":typeof v==="string"?JSON.stringify(v):String(v);const yaml=(v,d=0)=>{let pad="  ".repeat(d);if(Array.isArray(v))return v.length?v.map(x=>pad+"- "+(x&&typeof x==="object"?"\\n"+yaml(x,d+1).replace(/^/gm,"  "):scalar(x))).join("\\n"):pad+"[]";if(v&&typeof v==="object")return Object.entries(v).map(([k,x])=>pad+k+": "+(x&&typeof x==="object"?"\\n"+yaml(x,d+1):scalar(x))).join("\\n");return pad+scalar(v)};return yaml(JSON.parse(s))}
if(n==="JSON Schema Generator"){const schema=v=>{if(v===null)return {type:"null"};if(Array.isArray(v))return {type:"array",items:v.length?schema(v[0]):{}};if(typeof v==="object"){let properties={};for(const [k,x] of Object.entries(v))properties[k]=schema(x);return {type:"object",properties,required:Object.keys(v),additionalProperties:false}}return {type:typeof v==="number"?(Number.isInteger(v)?"integer":"number"):typeof v}};return JSON.stringify({$schema:"https://json-schema.org/draft/2020-12/schema",...schema(JSON.parse(s))},null,2)}
if(n==="HTTP Header Parser"){let rows=s.split(/\\r?\\n/).filter(Boolean),first=rows.shift()||"",headers={};for(const row of rows){let i=row.indexOf(":");if(i>0)headers[row.slice(0,i).trim().toLowerCase()]=row.slice(i+1).trim()}return JSON.stringify({startLine:first,headers},null,2)}
if(n==="IP Address Parser"||n==="CIDR Calculator"||n==="Subnet Calculator"){let [ip,prefixText]=t.split("/"),oct=ip.split(".").map(Number);if(oct.length!==4||oct.some(v=>!Number.isInteger(v)||v<0||v>255)||oct.join(".")!==ip)throw Error("Enter a valid IPv4 address");let num=oct.reduce((a,v)=>(a*256+v)>>>0,0)>>>0;if(n==="IP Address Parser")return JSON.stringify({ip,octets:oct,binary:oct.map(v=>v.toString(2).padStart(8,"0")).join("."),class:oct[0]<128?"A":oct[0]<192?"B":oct[0]<224?"C":oct[0]<240?"D":"E",private:(oct[0]===10)||(oct[0]===172&&oct[1]>=16&&oct[1]<=31)||(oct[0]===192&&oct[1]===168)},null,2);let p=prefixText===undefined?24:Number(prefixText);if(!Number.isInteger(p)||p<0||p>32)throw Error("CIDR prefix must be 0–32");let mask=p===0?0:(0xffffffff<<(32-p))>>>0,network=(num&mask)>>>0,broadcast=(network|(~mask>>>0))>>>0,fmt=n=>[n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join(".");return JSON.stringify({cidr:ip+"/"+p,network:fmt(network),broadcast:fmt(broadcast),subnetMask:fmt(mask),usableHosts:p>=31?Math.pow(2,32-p):Math.max(0,Math.pow(2,32-p)-2),firstHost:p>=31?fmt(network):fmt(network+1),lastHost:p>=31?fmt(broadcast):fmt(broadcast-1)},null,2)}
if(n==="Chmod Calculator"){let m=t.match(/^(?:0o)?([0-7]{3,4})$/);if(!m)throw Error("Enter an octal mode such as 755 or 0644");let v=parseInt(m[1],8),bits=[(v>>6)&7,(v>>3)&7,v&7],names=["read","write","execute"];return JSON.stringify({octal:m[1].padStart(4,"0"),symbolic:bits.map(b=>(b&4?"r":"-")+(b&2?"w":"-")+(b&1?"x":"-")).join(""),permissions:bits.map((b,i)=>({who:["owner","group","others"][i],read:!!(b&4),write:!!(b&2),execute:!!(b&1)}))},null,2)}
if(n==="Git Command Builder"){let branch=(e.branch||"main").trim(),msg=(e.message||"update").replace(/"/g,'\\"');return "git status\\ngit switch "+branch+"\\ngit add .\\ngit commit -m \""+msg+"\"\\ngit push -u origin "+branch}
if(n==="Gitignore Generator"){let kind=t.toLowerCase();let sets={node:"node_modules/\\ndist/\\n.env\\n*.log\\n",python:"__pycache__/\\n*.py[cod]\\n.venv/\\n.env\\n",java:"target/\\n*.class\\n.gradle/\\n",mac:".DS_Store\\n.AppleDouble\\n",terraform:".terraform/\\n*.tfstate\\n*.tfstate.*\\n*.tfvars\\n"};return (sets[kind]||".DS_Store\\n.env\\nnode_modules/\\ndist/\\ncoverage/\\n*.log\\n")}
if(n==="URL Query Builder"){let o={};for(let row of l){let i=row.indexOf("=");if(i>0)o[row.slice(0,i).trim()]=row.slice(i+1).trim()}return new URLSearchParams(o).toString()}
if(n==="Query String Parser"){let u=new URL(t.includes("://")?t:"https://local/?"+t.replace(/^\\?/,""));return JSON.stringify(Object.fromEntries(u.searchParams),null,2)}
if(n==="Environment File Parser"){return JSON.stringify(Object.fromEntries(l.filter(v=>v.trim()&&!v.trim().startsWith("#")).map(v=>{let i=v.indexOf("=");if(i<1)return [v.trim(),""];let k=v.slice(0,i).trim(),val=v.slice(i+1).trim().replace(/^(['"])(.*)\\1$/,"$2");return [k,val]})),null,2)}
if(n==="Path Normalizer"){let abs=t.startsWith("/"),parts=[];for(let p of t.replace(/\\\\/g,"/").split("/")){if(!p||p===".")continue;if(p==="..")parts.pop();else parts.push(p)}return (abs?"/":"")+parts.join("/")+(t.endsWith("/")&&parts.length?"/":"")}
if(n==="Path Splitter"){let p=t.replace(/\\\\/g,"/"),i=p.lastIndexOf("/"),base=p.slice(i+1),j=base.lastIndexOf(".");return JSON.stringify({directory:i>=0?p.slice(0,i)||"/":"",basename:j>0?base.slice(0,j):base,extension:j>0?base.slice(j+1):""},null,2)}

if(n==="Hex Encoder")return [...s].map(c=>c.charCodeAt(0).toString(16).padStart(2,"0")).join("");
if(n==="Hex Decoder")return (t.match(/[0-9a-f]{2}/gi)||[]).map(h=>String.fromCharCode(parseInt(h,16))).join("");
if(n==="ROT13 Converter")return s.replace(/[a-z]/gi,c=>String.fromCharCode((c<="Z"?65:97)+(c.charCodeAt(0)-(c<="Z"?65:97)+13)%26));
if(n==="Caesar Cipher"){let k=Number(e.shift)||3;return s.replace(/[a-z]/gi,c=>String.fromCharCode((c<="Z"?65:97)+(c.charCodeAt(0)-(c<="Z"?65:97)+k+26)%26))}
if(n==="Password Strength Checker"||n==="Password Entropy Estimator"){let pool=(/[a-z]/.test(s)?26:0)+(/[A-Z]/.test(s)?26:0)+(/[0-9]/.test(s)?10:0)+(/[^a-zA-Z0-9]/.test(s)?32:0),bits=s.length*Math.log2(Math.max(1,pool));return JSON.stringify({length:s.length,entropyBits:Math.round(bits),strength:bits<40?"Weak":bits<70?"Moderate":bits<100?"Strong":"Very strong"},null,2)}
if(n==="Random Token Generator"||n==="Secure Random Number")return Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,"0")).join("");
if(n==="ROT13 Converter")return s;
if(n==="Data Redactor")return s.replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g,"[EMAIL]").replace(/\b\d{3}[-.]?\d{2}[-.]?\d{4}\b/g,"[ID]");
if(n.includes("Hash")||n==="Checksum Calculator"){let alg=n.includes("512")?"SHA-512":n.includes("SHA-1")?"SHA-1":"SHA-256",buf=await crypto.subtle.digest(alg,new TextEncoder().encode(s));return [...new Uint8Array(buf)].map(v=>v.toString(16).padStart(2,"0")).join("")}
if(n==="Percentage Calculator")return String(x*y/100);
if(n==="Percentage Change Calculator")return String((y-x)/x*100)+"%";
if(n==="Tip Calculator")return JSON.stringify({tip:x*y/100,total:x*(1+y/100),perPerson:x*(1+y/100)/Math.max(1,z||1)},null,2);
if(n==="Split Bill Calculator")return String(x/Math.max(1,y));
if(n==="Loan Payment Calculator"){let r=y/1200,months=(z||30)*12;return String(r?x*r/(1-Math.pow(1+r,-months)):x/months)}
if(n==="Compound Interest Calculator")return String(x*Math.pow(1+y/100,Math.max(1,z||1)));
if(n==="Simple Interest Calculator")return String(x*(1+y/100*(z||1)));
if(n==="BMI Calculator")return String(x/Math.pow(y/100,2));
if(n==="Discount Calculator")return String(x*(1-y/100));
if(n==="Markup Calculator")return String(x*(1+y/100));
if(n==="Profit Margin Calculator"||n==="Gross Margin Calculator"||n==="Net Margin Calculator")return String((x-y)/x*100)+"%";
if(n==="ROI Calculator")return String((y-x)/x*100)+"%";
if(n==="Commission Calculator")return String(x*y/100);
if(n==="Hourly Rate Calculator"||n==="Salary to Hourly Calculator")return String(x/2080);
if(n==="Revenue Growth Calculator")return String((y-x)/x*100)+"%";
if(n==="Conversion Rate Calculator"||n==="Churn Calculator")return String(x/y*100)+"%";
if(n==="VAT Calculator"||n==="Sales Tax Calculator")return String(x*(1+y/100));
if(n==="Age Calculator"){let d=new Date(t),now=new Date();return isNaN(d)?"Enter date":String(now.getFullYear()-d.getFullYear()-((now.getMonth()<d.getMonth()||(now.getMonth()===d.getMonth()&&now.getDate()<d.getDate()))?1:0))}
if(n==="Unix Time Now")return String(Math.floor(Date.now()/1000));
if(n==="Leap Year Checker")return String(x%4===0&&(x%100!==0||x%400===0));
if(n==="Temperature Converter")return x+" C = "+(x*9/5+32)+" F";
if(n==="Length Converter")return x+" m = "+(x*3.28084)+" ft";
if(n==="Weight Converter")return x+" kg = "+(x*2.20462)+" lb";
if(n==="Speed Converter")return x+" km/h = "+(x/1.60934)+" mph";
if(n==="Data Storage Converter")return x+" MB = "+(x/1024)+" GB";
if(n==="Random Number Generator")return String(x+crypto.getRandomValues(new Uint32Array(1))[0]%(Math.max(1,y-x+1)));
if(n==="Dice Roller")return String(1+crypto.getRandomValues(new Uint32Array(1))[0]%6);
if(n==="Bio Character Counter"||n==="YouTube Title Counter"||n==="TikTok Caption Counter"||n==="X Post Character Counter")return "Characters: "+s.length+"\nWords: "+w.length;
if(n==="Instagram Line Break Tool")return s.trim().replace(/\n{2,}/g,"\n\n");
if(n==="Hashtag Cleaner")return [...new Set((s.match(/#[\w]+/g)||[]).map(v=>v.toLowerCase()))].join(" ");
if(n==="YouTube Tags Formatter")return [...new Set(s.split(/[,\n]/).map(v=>v.trim()).filter(Boolean))].join(", ");
if(n==="ATS Plain Text Preview")return s.replace(/[•▪●]/g,"-").replace(/[^\x09\x0A\x0D\x20-\x7E]/g,"");
if(n==="Job Description Keyword Extractor"){let o={};w.map(v=>v.toLowerCase().replace(/\W/g,"")).filter(v=>v.length>3).forEach(v=>o[v]=(o[v]||0)+1);return Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,30).map(v=>v.join(": ")).join("\n")}
if(n==="STAR Story Builder")return "Situation: "+s+"\n\nTask: [Your responsibility]\n\nAction: [What you did]\n\nResult: [Measurable outcome]";
if(n==="Cover Letter Outline")return "Opening: Interest in role\nRelevant experience: "+s+"\nEvidence: Add measurable achievements\nCompany fit: Connect skills to needs\nClosing: Request interview";
if(n==="Recruiter Message Draft")return "Hi [Name],\n\nI am interested in the [Role] opportunity. My experience includes "+s+". Would you be open to a brief conversation?\n\nThank you,\n[Your name]";
if(n==="Professional Bio Builder")return s+" — focused on measurable outcomes, collaboration and continuous learning.";
if(n==="Portfolio README Builder")return "# Project\n\n## Overview\n"+s+"\n\n## Features\n- [Feature]\n\n## Setup\n[Instructions]\n\n## License\n[License]";
if(n==="Job Application Tracker")return "Company\tRole\tApplied\tStatus\n"+l.map(v=>v+"\t\t\tApplied").join("\n");
return s;
}
function mount(tool,ui){ui.innerHTML='<label>Input</label><textarea id="tt-in" class="field" placeholder="Paste text, data or values here"></textarea><div id="tt-opt"></div><div class="actions"><button id="tt-run">Run tool</button><button class="secondary" id="tt-clear">Clear</button></div><label>Output</label><textarea id="tt-out" class="field" readonly></textarea><div class="actions"><button class="secondary" id="tt-copy">Copy</button><button class="secondary" id="tt-download">Download</button></div><p id="tt-status" class="notice"></p>';let e={};let opt=document.querySelector("#tt-opt");function field(k,v){let l=document.createElement("label");l.textContent=k;let i=document.createElement("input");i.className="field single";i.value=v||"";i.oninput=()=>e[k.toLowerCase().replace(/ /g,"_")]=i.value;l.append(i);opt.append(l)}if(tool.name==="Text Repeater")field("Count","3");if(tool.name==="Find and Replace"){field("Find");field("Replace")}if(["Text Diff","Diff Checker","JSON Diff","JSON Merge"].includes(tool.name))field("Second","{}");if(tool.name==="Caesar Cipher")field("Shift","3");document.querySelector("#tt-run").onclick=async()=>{try{let v=await run(tool.name,document.querySelector("#tt-in").value,e);document.querySelector("#tt-out").value=typeof v==="string"?v:JSON.stringify(v,null,2);document.querySelector("#tt-status").textContent="Completed in your browser."}catch(err){document.querySelector("#tt-status").textContent=err.message}};document.querySelector("#tt-clear").onclick=()=>{document.querySelector("#tt-in").value="";document.querySelector("#tt-out").value="";document.querySelector("#tt-status").textContent=""};document.querySelector("#tt-copy").onclick=()=>navigator.clipboard.writeText(document.querySelector("#tt-out").value);document.querySelector("#tt-download").onclick=()=>{let b=new Blob([document.querySelector("#tt-out").value],{type:"text/plain"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=tool.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".txt";a.click();URL.revokeObjectURL(a.href)}}
window.TTEngine={supports:n=>supported.has(n),mount};
})();