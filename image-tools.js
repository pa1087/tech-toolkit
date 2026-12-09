(()=> {
const names=["Image Resizer","Image Compressor","Image Cropper","Image Converter","Image Rotator","Image Flipper","Image Grayscale","Image Sepia","Image Brightness","Image Contrast","Image Watermarker","Image Border Tool","Image Rounded Corners","Image Thumbnail Maker","Image Aspect Ratio"];
const supports=n=>names.includes(n);
function mount(tool,ui){
ui.innerHTML='<label>Choose image</label><input id="imgFile" class="field single" type="file" accept="image/*"><div id="imgOpts"></div><div class="actions"><button id="imgRun">Process image</button><button class="secondary" id="imgClear">Clear</button></div><p id="imgStatus" class="notice"></p><div id="imgResult"></div>';
const file=ui.querySelector("#imgFile"),opts=ui.querySelector("#imgOpts"),status=ui.querySelector("#imgStatus"),result=ui.querySelector("#imgResult"),n=tool.name;
const add=(label,id,value,type="number")=>{let l=document.createElement("label");l.textContent=label;let i=document.createElement("input");i.className="field single";i.type=type;i.id=id;i.value=value;l.append(i);opts.append(l);return i};
if(n==="Image Resizer"||n==="Image Thumbnail Maker"){add("Width (pixels)","width","800");add("Height (pixels; 0 keeps aspect ratio)","height","0")}
if(n==="Image Compressor")add("Quality (1–100)","quality","75");
if(n==="Image Cropper"){add("X","x","0");add("Y","y","0");add("Width","width","500");add("Height","height","500")}
if(n==="Image Rotator")add("Rotation","rotation","90");
if(n==="Image Brightness")add("Brightness (%)","amount","120");
if(n==="Image Contrast")add("Contrast (%)","amount","120");
if(n==="Image Watermarker"){add("Watermark text","watermark","Tech Toolkit","text");add("Font size","size","32")}
if(n==="Image Border Tool")add("Border width (pixels)","width","20");
if(n==="Image Rounded Corners")add("Corner radius (pixels)","radius","40");
if(n==="Image Converter"){let l=document.createElement("label");l.textContent="Output format";let s=document.createElement("select");s.id="format";s.className="field single";["image/png","image/jpeg","image/webp"].forEach(v=>{let o=document.createElement("option");o.value=v;o.textContent=v.split("/")[1].toUpperCase();s.append(o)});l.append(s);opts.append(l)}
ui.querySelector("#imgRun").onclick=async()=>{
try{
if(!file.files[0])throw Error("Choose an image first.");
const f=file.files[0];let bitmap=await createImageBitmap(f),w=bitmap.width,h=bitmap.height;
if(n==="Image Aspect Ratio"){let gcd=(a,b)=>b?gcd(b,a%b):a;status.textContent="Original dimensions: "+w+" × "+h+" pixels · Aspect ratio "+w/gcd(w,h)+":"+h/gcd(w,h);return}
let canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
if(n==="Image Cropper"){let x=+ui.querySelector("#x").value,y=+ui.querySelector("#y").value,cw=+ui.querySelector("#width").value,ch=+ui.querySelector("#height").value;if(cw<=0||ch<=0||x<0||y<0||x+cw>w||y+ch>h)throw Error("Crop rectangle must fit inside the original image.");canvas.width=cw;canvas.height=ch;ctx.drawImage(bitmap,x,y,cw,ch,0,0,cw,ch)}
else if(n==="Image Resizer"||n==="Image Thumbnail Maker"){let nw=+ui.querySelector("#width").value,nh=+ui.querySelector("#height").value;if(nw<=0)throw Error("Width must be greater than zero.");if(!nh)nh=Math.round(h*nw/w);if(nh<=0)throw Error("Height must be greater than zero.");canvas.width=nw;canvas.height=nh;ctx.drawImage(bitmap,0,0,nw,nh)}
else {canvas.width=w;canvas.height=h;if(n!=="Image Flipper")ctx.drawImage(bitmap,0,0);if(n==="Image Rotator"){let deg=Number(ui.querySelector("#rotation").value)||0,rad=deg*Math.PI/180;if(Math.abs(deg)%180===90){canvas.width=h;canvas.height=w}ctx.translate(canvas.width/2,canvas.height/2);ctx.rotate(rad);ctx.drawImage(bitmap,-w/2,-h/2)}
else if(n==="Image Flipper"){ctx.translate(w,0);ctx.scale(-1,1);ctx.drawImage(bitmap,0,0)}
else if(n==="Image Grayscale"||n==="Image Sepia"||n==="Image Brightness"||n==="Image Contrast"){let im=ctx.getImageData(0,0,w,h),d=im.data,amt=Number(ui.querySelector("#amount")?.value||100)/100;for(let i=0;i<d.length;i+=4){let r=d[i],g=d[i+1],b=d[i+2];if(n==="Image Grayscale"){let v=.299*r+.587*g+.114*b;d[i]=d[i+1]=d[i+2]=v}else if(n==="Image Sepia"){d[i]=Math.min(255,.393*r+.769*g+.189*b);d[i+1]=Math.min(255,.349*r+.686*g+.168*b);d[i+2]=Math.min(255,.272*r+.534*g+.131*b)}else if(n==="Image Brightness"){d[i]=Math.min(255,r*amt);d[i+1]=Math.min(255,g*amt);d[i+2]=Math.min(255,b*amt)}else{let factor=(259*(amt*255+255))/(255*(259-amt*255));d[i]=Math.min(255,Math.max(0,factor*(r-128)+128));d[i+1]=Math.min(255,Math.max(0,factor*(g-128)+128));d[i+2]=Math.min(255,Math.max(0,factor*(b-128)+128))}}ctx.putImageData(im,0,0)}
else if(n==="Image Watermarker"){let text=ui.querySelector("#watermark").value;if(!text)throw Error("Enter watermark text.");let size=Number(ui.querySelector("#size").value)||32;ctx.font="bold "+size+"px sans-serif";ctx.fillStyle="rgba(255,255,255,.65)";ctx.strokeStyle="rgba(0,0,0,.5)";ctx.lineWidth=2;ctx.textAlign="right";ctx.strokeText(text,w-20,h-20);ctx.fillText(text,w-20,h-20)}
else if(n==="Image Border Tool"){let bw=Number(ui.querySelector("#width").value)||0;if(bw<0||bw*2>=Math.min(w,h))throw Error("Border width is too large.");canvas.width=w+bw*2;canvas.height=h+bw*2;ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,bw,bw)}
else if(n==="Image Rounded Corners"){let r=Number(ui.querySelector("#radius").value)||0;ctx.clearRect(0,0,w,h);ctx.beginPath();ctx.roundRect(0,0,w,h,Math.min(r,w/2,h/2));ctx.clip();ctx.drawImage(bitmap,0,0)}
}
let type=n==="Image Compressor"?"image/jpeg":n==="Image Converter"?ui.querySelector("#format").value:n==="Image Compressor"?"image/jpeg":"image/png";let quality=n==="Image Compressor"?Math.max(.1,Math.min(1,(Number(ui.querySelector("#quality").value)||75)/100)):.92;
let blob=await new Promise(resolve=>canvas.toBlob(resolve,type,quality));if(!blob)throw Error("The browser could not encode this image format.");
let url=URL.createObjectURL(blob),img=document.createElement("img");img.src=url;img.alt="Processed image preview";img.style="max-width:100%;max-height:420px;border-radius:10px;display:block;margin:12px 0";result.replaceChildren(img);let a=document.createElement("a");a.href=url;a.download=(f.name.replace(/\.[^.]+$/,"")||"image")+"-processed."+({ "image/jpeg":"jpg","image/png":"png","image/webp":"webp"}[type]);a.className="button";a.textContent="Download processed image";result.append(a);status.textContent="Completed in your browser · "+canvas.width+" × "+canvas.height+" · "+(blob.size/1024).toFixed(1)+" KB";bitmap.close();
}catch(err){status.textContent=err.message}
};
ui.querySelector("#imgClear").onclick=()=>{file.value="";opts.replaceChildren();result.replaceChildren();status.textContent="";mount(tool,ui)};
}
window.ImageTools={supports,mount};
})();