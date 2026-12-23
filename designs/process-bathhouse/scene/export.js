// What the page ships, taken from the bench frame by frame. Each entry returns { file name: data URL }.
const png=(d)=>{const c=document.createElement('canvas');c.width=d.width;c.height=d.height;c.getContext('2d').putImageData(d,0,0);return c.toDataURL()};
// frames of one moving thing, as the px that differ from the empty room, cropped to their common box
const loop=(cx,list,W)=>{ FRAME({},cx); const bg=GRAB(cx,0,W,280).data, fs=[]; let a=W,b=0,c=280,d=0;
 for(const P of list){ FRAME(P,cx); const im=GRAB(cx,0,W,280),D=im.data; for(let y=0;y<280;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4; if(D[i]===bg[i]&&D[i+1]===bg[i+1]&&D[i+2]===bg[i+2]) D[i]=D[i+1]=D[i+2]=D[i+3]=0; else {if(x<a)a=x;if(x>b)b=x;if(y<c)c=y;if(y>d)d=y}} fs.push(im); }
 const w=b-a+1,h=d-c+1; return {x:a,y:c,w,h,n:fs.length,fs}; };
const sheet=(items,cols=99)=>{ let W=0,H=0; const pl=[]; for(const it of items){ const C=Math.min(cols,it.n),R=Math.ceil(it.n/C); pl.push([H,C]); W=Math.max(W,C*it.w); H+=R*it.h; }
 const c=document.createElement('canvas'); c.width=W;c.height=H; const g=c.getContext('2d'); const t=document.createElement('canvas'),tg=t.getContext('2d');
 items.forEach((it,k)=>{ t.width=it.fs[0].width; t.height=280; it.fs.forEach((f,i)=>{ tg.putImageData(f,0,0); g.drawImage(t,it.x,it.y,it.w,it.h,(i%pl[k][1])*it.w,pl[k][0]+Math.floor(i/pl[k][1])*it.h,it.w,it.h); }); it.sy=pl[k][0]; it.cols=pl[k][1]; delete it.fs; });
 return c.toDataURL(); };
const X=i=>240+480*i;
const EXPORT = {
 // the empty house, and the parts of it that stand in front of the walking visitor
 house() {
  const o={}; FRAME({}); o['bg.png']=png(GRAB(0,0,2880,280));
  // what stands nearer to us than the walking visitor (z 1.6): a flat card at that depth shows where it is covered
  const r=R, sc=SC, d=GRAB(0,0,2880,280); const rend=sc.render; sc.render=(R,t)=>{R.fx.style({blend:'alpha',lit:false,gain:1,z:.472}); R.fx.rect(0,0,2880,280,0xff00ff,1);}; FRAME({}); const m=GRAB(0,0,2880,280); sc.render=rend;
  for(let i=0;i<d.data.length;i+=4){ if(!(m.data[i]===d.data[i]&&m.data[i+1]===d.data[i+1]&&m.data[i+2]===d.data[i+2])) d.data[i]=d.data[i+1]=d.data[i+2]=d.data[i+3]=0; }
  o['front.png']=png(d); return o;
 },
 // people, falling water and the fire: one strip per thing, one sheet per room; cast.json lists where everything sits
 cast() {
  const o={},B=[0,1],A={};
  const V=(i,z,dress,m)=>({i,x:SC.STAND[i],z,dress,...m});
  const put=(n,list)=>{ const I=list.map(([k,c,P])=>({k,...loop(c,P,480)})); o[n+'-cast.png']=sheet(I); A[n]=I; };
  const each=(...L)=>L.reduce((a,l)=>a.flatMap(x=>l.map(y=>[...x,y])),[[]]);
  put('shoes',[['clerk',X(0),each(B,B).map(([b,e])=>({clerk:[b,e]}))],['me',X(0),each([1,-1],B,B).map(([d,b,e])=>({visitor:V(0,1.6,'street',{y:.2,dir:d,breath:b,blink:e})}))]]);
  put('wash',[['a',X(1),each(B,B).map(([b,h])=>({wash2:[b,h]}))],['me',X(1),each(B,B).map(([b,h])=>({visitor:V(1,3.5,'wash',{sit:'wash',breath:b,hand:h})}))]]);
  put('soak',[['b1',X(2),each(B,[0,1,2]).map(([e,k])=>({b1:[e],ring:[-.9,3.7,k]}))],['b2',X(2),each(B,[0,1,2]).map(([e,k])=>({b2:[e],ring:[2.6,2.6,k]}))],['fall',X(2),[0,1,2,3,4,5].map(k=>({fall:k/6}))],
   ['me',X(2),each([1,-1],B,[0,1,2]).map(([d,e,k])=>({visitor:V(2,1.6,'soak',{y:-.1,wet:1,sink:SC.SOAK,dir:d,blink:e}),ring:[.6,1.6,k]}))]]);
  put('cool',[['me',X(3),each(B,B).map(([b,e])=>({visitor:V(3,1.75,'robe',{sit:'cool',breath:b,blink:e})}))]]);
  put('rest',[['fire',X(4),Array.from({length:16},(_,k)=>({fire:k/16}))],['r1',X(4),B.map(b=>({r1:[b]}))],['me',X(4),each(B,B).map(([b,e])=>({visitor:V(4,1.5,'robe',{sit:'rest',breath:b,blink:e})}))]]);
  o['cast.json']='data:application/json;base64,'+btoa(JSON.stringify(A,null,1)); return o;
 },
 async walk() {
  // the walk as sprites: against two flat greys, what stays the same is the figure, what changes is its soft shadow
  const o={},L=[]; for(const c of [0xc8c8c8,0x585858]) L.push((await PX.bakeSceneAsync({seed:3,view:[480,280],size:[480,280],layers:[{name:'sky',z:PX.Z.SKY,parallax:1},{name:'play',z:PX.Z.SURFACE,parallax:1}],stages:[{name:'g',paint(k){k.layers.sky.brush({z:1,mat:{unlit:true},ztest:false}).rect(0,0,480,280,c)}}]})).layers);
  const N=16,q=SC.at(240,0,0,1.6),w=48,h=84,x0=Math.round(q[0])-24,y0=Math.round(q[1])-80; 
  for(const dress of ['street','robe','soak']){ const c=document.createElement('canvas'); c.width=N*w; c.height=2*h; const g=c.getContext('2d');
   for(let d=0;d<2;d++) for(let k=0;k<N;k++){ const im=[],P={visitor:{i:-.5,x:0,z:1.6,dress,walk:k/N,dir:d?-1:1}}; for(const l of L){ R.setLayers(l); FRAME(P,0); FRAME(P,0); im.push(GRAB(0,0,480,280).data); }
    const f=new ImageData(w,h), bgA=im[0].slice(0,3), bgB=im[1].slice(0,3); for(let y=0;y<280;y++)for(let x=0;x<480;x++){const i=(y*480+x)*4,A=[...im[0].slice(i,i+3)],B=[...im[1].slice(i,i+3)]; const isA=A.every((v,j)=>v===bgA[j]),isB=B.every((v,j)=>v===bgB[j]); if(isA&&isB) continue; const X=x-x0,Y=y-y0; if(X<0||X>=w||Y<0||Y>=h)continue; const j=(Y*w+X)*4;
     if(A.every((v,m)=>v===B[m])) f.data.set([...A,255],j); else { const r=(A[0]+A[1]+A[2])/(bgA[0]+bgA[1]+bgA[2]); f.data.set([12,8,14,Math.max(0,Math.min(200,Math.round((1-r)*255)))],j); } }
    const t=document.createElement('canvas'); t.width=w;t.height=h;t.getContext('2d').putImageData(f,0,0); g.drawImage(t,k*w,d*h); }
   o['walk-'+dress+'.png']=c.toDataURL(); }
  SC.show(); return o;
 },
 // steam: 72 frames, 1/9 s of scene time apart, closed into a loop by the scene itself; the page plays ten a second
 ...Object.fromEntries([['pool', 2], ['wash', 1], ['vent', 2]].map(([k, room]) => ['steam-' + k, () => { const it = loop(X(room), Array.from({ length: 72 }, (_, i) => ({ steam: [k, i / 9, 8] })), 480), cols = Math.floor(4096 / it.w); console.log(k, 'x', it.x, 'y', it.y, 'w', it.w, 'h', it.h, 'frames per row', cols); return { ['steam-' + k + '.png']: sheet([it], cols) }; }])),
};
