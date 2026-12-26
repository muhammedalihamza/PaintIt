/* PaintIt brush library: parametric original brushes. */
const families=[
 ['Mürekkep','ink',['Fine liner','Dip pen','Studio ink','Technical','Fude','Calligraphy','Brush pen','Dry ink'],[.55,.7,1,.3,1.3,1.1,1.5,.8]],
 ['Kurşun','grain',['H','HB','2B','4B','6B','Graphite','Sketch','Mechanical'],[.45,.65,.85,1,1.3,1.6,.75,.35]],
 ['Pastel','grain',['Soft pastel','Hard pastel','Chalk','Oil pastel','Conté','Crayon','Dust','Velvet'],[1.2,.8,1.4,1.1,.65,.95,1.6,1.8]],
 ['Suluboya','wash',['Light wash','Wet wash','Bloom','Glaze','Granulation','Gouache','Dry wash','Water stain'],[.8,1.1,1.5,.65,1.2,1.4,.9,1.7]],
 ['Yağlıboya','bristle',['Flat oil','Round oil','Filbert','Impasto','Dry oil','Bristles','Palette knife','Acrylic'],[1.3,1,.85,1.5,.65,1.1,1.7,.95]],
 ['Airbrush','soft',['Fine spray','Soft air','Diffuse','Fog','Mist','Glow','Cloud','Shadow'],[.6,.9,1.2,1.55,1.8,1.05,1.6,.85]],
 ['Doku','scatter',['Stipple','Speckle','Sand','Charcoal','Grunge','Foliage','Stars','Paper grain'],[.65,1,.8,1.3,1.6,1.45,.9,.5]]
];
export const brushes={round:{name:'Yuvarlak',type:'ink',scale:1,alpha:1,spacing:.12},soft:{name:'Yumuşak',type:'soft',scale:1,alpha:.3,spacing:.16},marker:{name:'Marker',type:'marker',scale:1,alpha:.55,spacing:.1},pencil:{name:'Kurşun',type:'grain',scale:1,alpha:.55,spacing:.1}};
for(const [family,type,names,scales] of families)names.forEach((name,i)=>{brushes[family+i]={name,family,type,scale:scales[i],alpha:type==='ink'?1:type==='bristle'?.65:type==='wash'?.13:type==='soft'?.25:.45,spacing:type==='scatter'?.35:type==='wash'?.2:.11,grain:.13+i*.1,angle:i*.29,variant:i}});
export const blends=[['source-over','Normal'],['multiply','Çarp'],['screen','Ekran'],['overlay','Kaplama'],['soft-light','Yumuşak ışık'],['hard-light','Sert ışık'],['darken','Koyulaştır'],['lighten','Açıklaştır'],['color-dodge','Renk açma'],['color-burn','Renk yakma'],['difference','Fark'],['exclusion','Dışlama'],['hue','Ton'],['saturation','Doygunluk'],['color','Renk'],['luminosity','Parlaklık']];
export function brushStroke(g,a,b,{preset='round',size=12,color='#000000',opacity=1,erase=false,alphaLock=false,tilt=true}={}){
 const p=brushes[preset]||brushes.round, pressure=Math.max(.07,(a.p+b.p)/2),w=Math.max(.75,size*p.scale*pressure),dist=Math.hypot(b.x-a.x,b.y-a.y);
 g.save();g.globalCompositeOperation=erase?'destination-out':alphaLock?'source-atop':'source-over';g.fillStyle=g.strokeStyle=color;g.lineCap='round';g.lineJoin='round';g.globalAlpha=opacity*p.alpha;
 if(erase||p.type==='ink'||p.type==='marker'){
   g.globalAlpha=erase?opacity:g.globalAlpha;g.lineWidth=erase?size*pressure:w;if(p.type==='marker'&&!erase)g.lineCap='square';if(!erase&&p.type==='ink'&&[4,5,6,7].includes(p.variant)){const ang=Math.atan2(b.y-a.y,b.x-a.x),n=Math.max(1,Math.ceil(dist/Math.max(1,w*.18)));for(let i=0;i<=n;i++){g.save();g.translate(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n);g.rotate(p.variant===5?-.75:ang);g.globalAlpha=opacity*(p.variant===7?.45:1);g.beginPath();g.ellipse(0,0,w*.6,Math.max(.5,w*(p.variant===5?.13:p.variant===4?.23:.36)),0,0,Math.PI*2);g.fill();g.restore()}}else{g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x+.001,b.y);g.stroke()}g.restore();return;
 }
 const n=Math.min(320,Math.max(1,Math.ceil(dist/Math.max(1,w*p.spacing)))), lean=tilt?Math.min(1,Math.hypot(b.tx||0,b.ty||0)/90):0;
 for(let i=0;i<=n;i++){
  const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n,r=w*.5;
  g.save();g.translate(x,y);g.rotate((p.angle||0)+Math.atan2(b.ty||0,b.tx||1));g.scale(1+lean*.8,1-lean*.25);
  if(p.type==='soft'||p.type==='wash'){const rad=Math.max(1,r*(p.type==='wash'?1.45:1.8)),grad=g.createRadialGradient(0,0,0,0,0,rad);grad.addColorStop(0,color);grad.addColorStop(p.type==='wash'?.7:.25,color+'77');grad.addColorStop(1,color+'00');g.fillStyle=grad;g.fillRect(-rad,-rad,rad*2,rad*2);if(p.type==='wash'){g.fillStyle=color;g.globalAlpha*=.15;for(let k=0;k<8;k++){const a=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*rad;g.fillRect(Math.cos(a)*d,Math.sin(a)*d,1,1)}}}
  else if(p.type==='bristle'){g.lineCap='round';g.lineWidth=Math.max(.6,w*(p.variant===6?.16:.06));for(let k=0;k<Math.min(35,Math.ceil(w/2)+4);k++){const z=(Math.random()-.5)*w;g.globalAlpha=opacity*p.alpha*(.3+Math.random()*.7);g.beginPath();g.moveTo(-r,z);g.lineTo(r,z+Math.random()*2);g.stroke()}}
  else {const count=Math.min(85,Math.max(5,Math.ceil(w*(p.type==='scatter'?.45:1.1))));for(let k=0;k<count;k++){const angle=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*r*(p.type==='scatter'?2:1),radius=Math.max(.5,w*(p.type==='scatter'?.03:.018)*(1+(p.grain||.2)));g.globalAlpha=opacity*p.alpha*(.25+Math.random()*.75);const px=Math.cos(angle)*d,py=Math.sin(angle)*d;if(p.type==='scatter'&&p.variant===5){g.beginPath();g.ellipse(px,py,radius*3,radius,angle,0,Math.PI*2);g.fill()}else if(p.type==='scatter'&&p.variant===6){g.fillRect(px-radius*2,py-radius*.4,radius*4,radius*.8);g.fillRect(px-radius*.4,py-radius*2,radius*.8,radius*4)}else if(p.type==='scatter'&&p.variant===4){g.fillRect(px,py,radius*2,radius*.65)}else{g.beginPath();g.arc(px,py,radius,0,Math.PI*2);g.fill()}}}
  g.restore();
 }
 g.restore();
}
export function smudge(g,a,b,size,strength){
 const r=Math.max(2,size/2),w=Math.ceil(r*2),sample=document.createElement('canvas');sample.width=sample.height=w;const sg=sample.getContext('2d');
 sg.drawImage(g.canvas,a.x-r,a.y-r,w,w,0,0,w,w);sg.globalCompositeOperation='destination-in';const grad=sg.createRadialGradient(r,r,0,r,r,r);grad.addColorStop(0,'#fff');grad.addColorStop(1,'#fff0');sg.fillStyle=grad;sg.fillRect(0,0,w,w);g.save();g.globalAlpha=Math.min(.8,strength*.65);g.drawImage(sample,b.x-r,b.y-r);g.restore();
}
export function mirrorPoints(p,W,H,mode){const pts=[p];if(mode==='vertical'||mode==='both')pts.push({...p,x:W-p.x});if(mode==='horizontal'||mode==='both')pts.push({...p,y:H-p.y});if(mode==='both')pts.push({...p,x:W-p.x,y:H-p.y});return pts}
export function drawGuides(c,W,H,mode,sym){const g=c.getContext('2d');g.clearRect(0,0,W,H);g.save();g.strokeStyle='#64748b99';g.lineWidth=Math.max(1,W/1000);g.setLineDash([10,8]);function line(x,y,a,b){g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()}if(mode==='grid'){const step=Math.max(30,Math.round(Math.min(W,H)/12));for(let x=step;x<W;x+=step)line(x,0,x,H);for(let y=step;y<H;y+=step)line(0,y,W,y)}
 if(mode==='perspective'||mode==='twoPoint'){line(0,H*.45,W,H*.45);const centers=mode==='twoPoint'?[W*.12,W*.88]:[W*.5];for(const x of centers)for(let i=-1;i<=11;i++){line(x,H*.45,W*i/10,H);line(x,H*.45,W*i/10,0)}}
 g.strokeStyle='#e97c68cc';g.setLineDash([14,7]);if(sym==='vertical'||sym==='both')line(W/2,0,W/2,H);if(sym==='horizontal'||sym==='both')line(0,H/2,W,H/2);g.restore()}
export async function recordFrames(frames,fps=10){if(!window.MediaRecorder)throw Error('Bu tarayıcı video kaydını desteklemiyor.');const c=document.createElement('canvas'),g=c.getContext('2d');const img=await loadFrame(frames[0]);c.width=img.width;c.height=img.height;const stream=c.captureStream(fps),mime=['video/mp4','video/webm;codecs=vp9','video/webm'].find(x=>MediaRecorder.isTypeSupported(x));const recorder=new MediaRecorder(stream,mime?{mimeType:mime}:undefined),parts=[];let done;const end=new Promise((res,rej)=>{recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};recorder.onstop=()=>res(new Blob(parts,{type:recorder.mimeType}));recorder.onerror=rej});recorder.start();try{for(const src of frames){const im=await loadFrame(src);g.drawImage(im,0,0,c.width,c.height);await new Promise(r=>setTimeout(r,1000/fps))}}finally{if(recorder.state!=='inactive')recorder.stop();stream.getTracks().forEach(t=>t.stop())}return end}
export function loadFrame(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src})}
