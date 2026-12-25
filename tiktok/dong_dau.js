/* Tự trích từ app HB CĐT bằng lay_dong_dau.ps1, đừng sửa tay */
function anhTu(s){return new Promise(function(ok){var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src=s})}
var QR=null;function layQR(){return QR||(QR=anhTu('qr.jpg'))}
function o(x,X,Y,w,h,r,m){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();x.fillStyle=m;x.fill()}
/* thẻ liên hệ: chân dung + Hải Bùi + Zalo + QR (chị chốt 24/12/2026: góc phải dưới, mờ nhẹ, không để QR giữa ảnh) */
var AV=null;function layAV(){return AV||(AV=anhTu('chan_dung.jpg'))}
var FF='"Be Vietnam Pro",Arial,sans-serif';
function theLH(x,q,av,X,Y,h){ /* vẽ từ mép trái X, cao h; trả về bề rộng. X=null: chỉ đo */
  var pd=h*.09,s=h-2*pd,f1=h*.235,f2=h*.215,so='0938 936 894';x.save();x.textAlign='left';x.textBaseline='middle';x.font='800 '+f1+'px '+FF;var a=x.measureText('Hải Bùi').width;x.font='800 '+f2+'px '+FF;
  var z=x.measureText('Zalo').width+f2*.8,b=z+f2*.4+x.measureText(so).width,tw=Math.max(a,b),w=pd+s+pd*1.6+tw+pd*1.6+(q?s+pd:0);if(X===null){x.restore();return w}
  if(av){var m=Math.min(av.width,av.height);x.save();x.beginPath();x.arc(X+pd+s/2,Y+h/2,s/2,0,7);x.clip();x.drawImage(av,(av.width-m)/2,0,m,m,X+pd,Y+pd,s,s);x.restore();x.beginPath();x.arc(X+pd+s/2,Y+h/2,s/2,0,7);x.lineWidth=h*.025;x.strokeStyle='#1F4E79';x.stroke()}
  var l=X+pd+s+pd*1.6,y1=Y+h*.32,y2=Y+h*.68;x.font='800 '+f1+'px '+FF;x.fillStyle='#1F4E79';x.fillText('Hải Bùi',l,y1);
  o(x,l,y2-f2*.75,z,f2*1.5,f2*.35,'#0068FF');x.font='800 '+f2+'px '+FF;x.fillStyle='#fff';x.fillText('Zalo',l+f2*.4,y2);x.fillStyle='#0068FF';x.fillText(so,l+z+f2*.4,y2);
  if(q)x.drawImage(q,X+w-pd-s,Y+pd,s,s);x.restore();return w}
function dau(x,q,av,W,H){var h=Math.round(Math.min(W,H)*.17),w=theLH(x,q,av,null,0,h);if(w>W*.62){h=Math.round(h*W*.62/w);w=theLH(x,q,av,null,0,h)}
  var g=Math.round(h*.16),c=document.createElement('canvas');c.width=Math.ceil(w);c.height=h;var y=c.getContext('2d');o(y,0,0,c.width,h,h*.16,'#fff');theLH(y,q,av,0,0,h);x.save();x.globalAlpha=.86;x.drawImage(c,W-c.width-g,H-h-Math.round(H*.1));x.restore()}
/* in chìm (chị dặn 25/12/2026): chữ chéo mờ + QR mờ trên MỌI ảnh; QR tự tìm chỗ trống nhất. y0..y1: phần ảnh được in (chừa chân thẻ) */
var DACHIM=['r:1lq1VCdY7yv-kjPhzPRyb7kYFf1zOG9RY','r:1NSVKxa8OJgcUsU4UetcA6aGLZrcyP1F8','r:10zobXodeE_j3PoB-o5AP2rvQhLNM90Bu']; /* 3 ảnh giá Gamuda đã in chìm sẵn */
function choTrong(c,s,y0,y1){var k=Math.max(1,Math.min(c.width,c.height)/300),W=Math.round(c.width/k),H=Math.round(c.height/k),n=Math.ceil(s/k)+12,t=document.createElement('canvas');t.width=W;t.height=H;var y=t.getContext('2d');y.drawImage(c,0,0,W,H);var d=y.getImageData(0,0,W,H).data,L=new Float32Array(W*H),I=new Float64Array((W+1)*(H+1)),i,j,g;
  for(i=0;i<W*H;i++)L[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;
  for(j=0;j<H;j++)for(i=0;i<W;i++){g=0;if(i&&j){g=Math.abs(L[j*W+i]-L[j*W+i-1])+Math.abs(L[j*W+i]-L[(j-1)*W+i]);if(g<8)g=0}I[(j+1)*(W+1)+i+1]=I[j*(W+1)+i+1]+I[(j+1)*(W+1)+i]-I[j*(W+1)+i]+g}
  var m=1e18,bx=0,by=0,a=Math.round(H*y0)+2,z=Math.round(H*y1)-n-2,l=Math.round(W*.04);for(j=a;j<=z;j++)for(i=l;i+n<W-l;i++){g=I[(j+n)*(W+1)+i+n]-I[j*(W+1)+i+n]-I[(j+n)*(W+1)+i]+I[j*(W+1)+i]+(Math.abs(i+n/2-W/2)+Math.abs(j+n/2-H/2)*.5)*n*.006;if(g<m){m=g;bx=i;by=j}}
  return [(bx+6)*k,(by+6)*k]}
function inChim(c,q,y0,y1){var x=c.getContext('2d'),W=c.width,H=c.height,m=Math.min(W,H),s=Math.max(Math.round(m*.15),Math.min(130,Math.round(m*.2))),v=q?choTrong(c,s,y0,y1):null,f=m*.036,R=Math.sqrt(W*W+H*H)/2,so='Hải Bùi 0938936894',n=0;
  x.save();x.beginPath();x.rect(0,H*y0,W,H*(y1-y0));x.clip();x.translate(W/2,H/2);x.rotate(-.42);x.textAlign='left';x.textBaseline='middle';x.font='800 '+f+'px '+FF;var w=x.measureText(so).width*1.45,h=m*.21,e=Math.max(1,m*.0014);
  for(var Y=-R;Y<R;Y+=h,n++)for(var X=-R-(n%2?w/2:0);X<R;X+=w){x.fillStyle='rgba(0,0,0,.12)';x.fillText(so,X+e,Y+e);x.fillStyle='rgba(255,255,255,.17)';x.fillText(so,X,Y)}
  x.restore();if(v){x.save();x.globalAlpha=.55;x.imageSmoothingQuality='high';x.drawImage(q,v[0],v[1],s,s);x.restore()}}
function chiChim(s){return Promise.all([anhTu(s),layQR(),document.fonts.load('800 60px "Be Vietnam Pro"').catch(function(){})]).then(function(r){var i=r[0];if(!i)throw new Error('ảnh hỏng');var c=document.createElement('canvas');c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0);inChim(c,r[1],.02,.76);return c.toDataURL('image/jpeg',.93)})}
function dongDau(s){return Promise.all([anhTu(s),layQR(),layAV(),document.fonts.load('800 60px "Be Vietnam Pro"').catch(function(){})]).then(function(r){var i=r[0];if(!i)throw new Error('ảnh hỏng');var c=document.createElement('canvas');c.width=i.width;c.height=i.height;var x=c.getContext('2d');x.drawImage(i,0,0);inChim(c,r[1],.02,.78);dau(x,r[1],r[2],c.width,c.height);return c.toDataURL('image/jpeg',.92)})}
/* ảnh chỉ căn: thẻ liên hệ nằm ở dải trắng dưới chân, không che thông tin trên ảnh */
function dongChan(s){return Promise.all([anhTu(s),layQR(),layAV(),document.fonts.load('800 60px "Be Vietnam Pro"').catch(function(){})]).then(function(r){var i=r[0];if(!i)throw new Error('ảnh hỏng');var W=i.width,h=Math.round(W*.13),c=document.createElement('canvas');c.width=W;c.height=i.height+h;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,c.height);x.drawImage(i,0,0);inChim(c,r[1],0,i.height/c.height);var w=theLH(x,r[1],r[2],null,0,h*.92);theLH(x,r[1],r[2],(W-w)/2,i.height+h*.04,h*.92);return c.toDataURL('image/jpeg',.92)})}
function veBia(b,im,q,av){var W=1080,H=im?1350:1120,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d'),p=daCdt(b.da),F='"Be Vietnam Pro",Arial,sans-serif',ch=im?640:260;
  x.fillStyle=p.mau;x.fillRect(0,0,W,H);
  if(im){var k=Math.max(W/im.width,ch/im.height),w=im.width*k,h=im.height*k;x.save();x.beginPath();x.rect(0,0,W,ch);x.clip();x.drawImage(im,(W-w)/2,(ch-h)/2,w,h);x.restore();x.save();x.globalAlpha=.9;x.shadowColor='#000';x.shadowBlur=8;x.fillStyle='#fff';x.font='500 20px '+F;x.fillText('Ảnh phối cảnh minh hoạ',24,ch-20);x.restore()}
  function dongs(s,max){var r=[],d='';s.split(' ').forEach(function(t){var n=d?d+' '+t:t;if(x.measureText(n).width>max&&d){r.push(d);d=t}else d=n});if(d)r.push(d);return r}
  var Y=im?ch+70:150;x.textAlign='left';x.fillStyle='#FFD766';x.font='800 34px '+F;x.fillText(p.ten.toUpperCase(),60,Y);Y+=im?74:104;
  var sz=im?62:84,L;do{x.font='800 '+sz+'px '+F;L=dongs(b.tieu,W-120);sz-=4}while(L.length>3&&sz>38);sz+=4;x.fillStyle='#fff';L.forEach(function(s){x.fillText(s,60,Y);Y+=sz*1.22});Y+=im?16:44;
  var con=H-190-Y,sy=im?36:50,T;do{x.font='500 '+sy+'px '+F;T=b.y.map(function(s){return dongs(s,W-170)});sy-=2}while(T.reduce(function(n,a){return n+a.length*(sy+2)*1.35+(im?12:26)},0)>con&&sy>22);sy+=2;
  T.forEach(function(a){x.fillStyle='#FFD766';x.fillText('✓',60,Y+sy*.6);x.fillStyle='#fff';a.forEach(function(s){x.fillText(s,110,Y+sy*.6);Y+=sy*1.35});Y+=im?12:26});
  inChim(c,q,0,(H-170)/H);x.fillStyle='#fff';x.fillRect(0,H-166,W,166);var hw=theLH(x,q,av,null,0,150);theLH(x,q,av,(W-hw)/2,H-158,150);
  return c.toDataURL('image/jpeg',.92)}
