// 여러 장면이 함께 쓰는 부품: 난수, 금빛 필기체 문구, 산타 썰매 그림.
export const mulberry=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};

// 금빛 필기체 "Merry Christmas" + 2026. 펜이 지나간 만큼만 드러난다.
//   const draw=scriptText(겹침캔버스, 시작초);  draw(t, 글상자너비px, 중심x px, 중심y px)
export function scriptText(OC,start=5.6){
const OX=OC.getContext('2d'),TW=1080,TY=96,TH=400;
const txt=document.createElement('canvas');txt.width=TW;txt.height=TH;const mk=document.createElement('canvas');mk.width=TW;mk.height=TH;const MX=mk.getContext('2d');
let tx0=TW,tx1=0;const colY=new Float32Array(TW);
{const x=txt.getContext('2d');let fs=170;x.textAlign='center';x.textBaseline='middle';
  const F=()=>x.font=`700 ${fs}px "Snell Roundhand","Apple Chancery","Brush Script MT",cursive`;F();while(x.measureText('Merry Christmas').width>800&&fs>60){fs-=4;F()}
  x.fillStyle='#fff';x.fillText('Merry Christmas',TW/2,TH/2);
  const im=x.getImageData(0,0,TW,TH).data;
  for(let X=0;X<TW;X++){let sy=0,n=0;for(let y=0;y<TH;y+=2){const a=im[(y*TW+X)*4+3];if(a>40){sy+=y*a;n+=a}}colY[X]=n?sy/n:-1;if(n){tx0=Math.min(tx0,X);tx1=X}}
  const g=x.createLinearGradient(0,TH*.25,0,TH*.75);g.addColorStop(0,'#fff8e2');g.addColorStop(1,'#f3c56a');x.globalCompositeOperation='source-in';x.fillStyle=g;x.fillRect(0,0,TW,TH)}
function drawText(t,bw,cx,cy){t=t-start+5.6;
  OX.setTransform(1,0,0,1,0,0);OX.clearRect(0,0,OC.width,OC.height);const p=Math.min(1,Math.max(0,(t-5.6)/3.3));if(p<=0)return;
  {const k=bw/TW;OX.setTransform(k,0,0,k,cx-bw/2,cy-(TY+TH/2+30)*k)}
  const fx=tx0-10+(tx1-tx0+80)*p;
  MX.globalCompositeOperation='source-over';MX.clearRect(0,0,TW,TH);MX.drawImage(txt,0,0);
  if(p<1){MX.globalCompositeOperation='destination-in';const g=MX.createLinearGradient(fx-46,0,fx,0);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');MX.fillStyle=g;MX.fillRect(0,0,TW,TH)}
  OX.save();OX.shadowColor='rgba(255,170,70,.95)';OX.shadowBlur=30;OX.drawImage(mk,0,TY);OX.shadowBlur=9;OX.shadowColor='rgba(60,20,0,.8)';OX.drawImage(mk,0,TY);OX.restore();
  if(p<1){ // 펜 끝의 불빛과 떨어지는 금가루
    OX.globalCompositeOperation='lighter';
    for(let k=0;k<16;k++){const X=Math.round(Math.min(tx1,Math.max(tx0,fx-22-k*9))),cy=colY[X]<0?TH/2:colY[X],h1=Math.sin(X*12.9898+k*78.233)*43758.5453,j=h1-Math.floor(h1),r=k?2.5*(1-k/16)+1:26;
      const px=X+(k?(j-.5)*26:0),py=TY+cy+(k?k*k*.35+(j-.5)*30:0),g=OX.createRadialGradient(px,py,0,px,py,r*2.2);
      g.addColorStop(0,`rgba(255,244,210,${k?.9*(1-k/16):1})`);g.addColorStop(.3,'rgba(255,190,90,.5)');g.addColorStop(1,'rgba(255,170,60,0)');OX.fillStyle=g;OX.fillRect(px-r*2.2,py-r*2.2,r*4.4,r*4.4)}
    OX.globalCompositeOperation='source-over'}
  const a2=sm(9.1,10,t);if(a2>0){OX.save();OX.globalAlpha=a2;OX.fillStyle='#f1dcab';OX.shadowColor='rgba(255,170,70,.8)';OX.shadowBlur=14;OX.font='500 46px "Didot","Bodoni 72",serif';OX.textAlign='center';OX.textBaseline='middle';
    [...'2026'].forEach((ch,i)=>OX.fillText(ch,TW/2+(i-1.5)*46,TY+TH-78));OX.shadowBlur=0;OX.fillRect(TW/2-190,TY+TH-79,80*a2,1.5);OX.fillRect(TW/2+190-80*a2,TY+TH-79,80*a2,1.5);OX.restore()}}
return drawText}

// 금빛 산타 썰매와 순록 다섯 마리 (1280x320 캔버스, 오른쪽을 향함)
export function santaSprite(rnd){const c=document.createElement('canvas');c.width=1280;c.height=320;const x=c.getContext('2d'),K=3.4;
  const P=f=>{const p=new Path2D();f(p);return p},T2=Math.PI*2;
  const DEER=[P(p=>p.ellipse(0,0,13,5.5,0,0,T2)),P(p=>{p.moveTo(8,-4);p.lineTo(14,-14);p.lineTo(18,-12);p.lineTo(12,2);p.closePath()}),P(p=>p.ellipse(18,-14,5,3,-.2,0,T2)),P(p=>p.ellipse(-13,-3,2.5,1.6,0,0,T2))];
  const ANT=new Path2D('M16,-16 L13,-24 M14.5,-20 L11,-21 M17,-16.5 L17,-25 M17,-21 L20,-23');
  const SL=[new Path2D('M-25,-15 L-21,6 L18,6 Q29,6 29,-7 L25,-7 Q24,0 15,0 L-13,0 L-17,-15 Z'),P(p=>p.ellipse(-17,-13,7,9,0,0,T2)),P(p=>p.ellipse(-4,-8,8,9,0,0,T2)),P(p=>p.arc(-2,-19,4.5,0,T2)),
    P(p=>{p.moveTo(-6.5,-21);p.lineTo(2.5,-21.5);p.lineTo(-11,-31);p.closePath()}),P(p=>p.arc(-11.5,-31,2,0,T2))];
  const RUN=new Path2D('M-25,11 L20,11 Q30,11 30,2 M-14,6 L-14,11 M12,6 L12,11 M2,-10 L12,-8');
  x.shadowColor='#ffb648';x.shadowBlur=14;x.fillStyle=x.strokeStyle='#ffe2a8';x.lineCap='round';
  for(let i=0;i<70;i++){const u=rnd();x.globalAlpha=(1-u)*.9;x.beginPath();x.arc(150-u*140,170+(rnd()-.5)*50*(.3+u),1+rnd()*2.6,0,T2);x.fill()} // 불꽃 꼬리
  x.globalAlpha=1;
  const at=(xl,yo,f)=>{x.save();x.translate(250+xl*K,170+yo*K);x.scale(K,K);f();x.restore()};
  x.lineWidth=.9;x.beginPath();x.moveTo(250+12*K,170-8*K);for(let j=0;j<5;j++)x.lineTo(250+(68+j*36)*K,170+(Math.sin(j*1.3)*5-5)*K);x.stroke();
  at(0,0,()=>{for(const p of SL)x.fill(p);x.lineWidth=1.6;x.stroke(RUN)});
  for(let j=0;j<5;j++)at(62+j*36,Math.sin(j*1.3)*5,()=>{for(const p of DEER)x.fill(p);x.lineWidth=1.3;x.stroke(ANT);x.lineWidth=1.9;x.beginPath();
    for(let q=0;q<4;q++){const bx=q<2?7:-8,a=.5*Math.sin(j*.8+(q&1)*1.6)+(q<2?.35:-.35);x.moveTo(bx,3);x.lineTo(bx+Math.sin(a)*11,3+Math.cos(a)*11)}x.stroke();
    if(j===4){x.fillStyle='#ff4a3a';x.shadowColor='#ff2a1a';x.shadowBlur=18;x.beginPath();x.arc(23,-13.5,2.4,0,T2);x.fill();x.fill()}});
  return c}
