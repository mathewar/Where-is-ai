// Procedural 3D site models for close zoom (fill-extrusion), plus "ports": the physical end of each
// supply link (a power line, a loading dock, a fiber vault) built on the side of the site that faces
// the next facility. Shapes are representative of the kind of facility, not the real buildings.
(function(){
"use strict";

const M_LAT = 110540;
const mLon = lat => 111320*Math.cos(lat*Math.PI/180);
function hash(s){ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
function bearing(a, b){ // degrees clockwise from north
  const R=Math.PI/180, y=Math.sin((b[0]-a[0])*R)*Math.cos(b[1]*R),
    x=Math.cos(a[1]*R)*Math.sin(b[1]*R)-Math.sin(a[1]*R)*Math.cos(b[1]*R)*Math.cos((b[0]-a[0])*R);
  return (Math.atan2(y,x)/R+360)%360;
}
function km(a,b){ const R=Math.PI/180, x=Math.sin((b[1]-a[1])*R/2)**2+Math.cos(a[1]*R)*Math.cos(b[1]*R)*Math.sin((b[0]-a[0])*R/2)**2; return 12742*Math.asin(Math.sqrt(x)); }

// a local frame in metres around a centre, rotated by rot degrees; x east, y north before rotation
function frame(c, rot){
  const r=rot*Math.PI/180, cos=Math.cos(r), sin=Math.sin(r), kx=mLon(c[1]);
  const ll = (x,y) => { const X=x*cos-y*sin, Y=x*sin+y*cos; return [c[0]+X/kx, c[1]+Y/M_LAT]; };
  // world (unrotated) metres, for things laid out by compass bearing
  const llw = (X,Y) => [c[0]+X/kx, c[1]+Y/M_LAT];
  return {ll, llw, rot};
}
const ringOf = pts => pts.concat([pts[0]]);
function rect(F, x, y, w, l, ang){ // centre x,y; w along x, l along y; extra rotation ang (deg)
  const a=(ang||0)*Math.PI/180, c=Math.cos(a), s=Math.sin(a);
  return ringOf([[-w/2,-l/2],[w/2,-l/2],[w/2,l/2],[-w/2,l/2]].map(([u,v])=>F.ll(x+u*c-v*s, y+u*s+v*c)));
}
function disc(F, x, y, r, n){ n=n||20; const p=[]; for(let i=0;i<n;i++){ const t=2*Math.PI*i/n; p.push(F.ll(x+r*Math.cos(t), y+r*Math.sin(t))); } return ringOf(p); }

function capacityMW(n){
  const m = (n.d+' '+n.p).match(/([\d][\d,.]*)\s*(GW|MW)\b/);
  if(!m) return null;
  const v=parseFloat(m[1].replace(/,/g,'')); return m[2]==='GW' ? v*1000 : v;
}
function fuelOf(n){
  const s=(n.p+' '+n.d).toLowerCase();
  for(const f of ['nuclear','hydro','wind','solar','coal','oil','gas','geothermal']) if(s.includes(f)) return f;
  if(/turbine|generator/.test(s)) return 'gas';
  if(/renewable/.test(s)) return 'solar';
  return 'other';
}

// ---------- building templates: return [{ring, h, base, tone}] in local metres plus the pad half-size ----------
// tone: 'b' building, 'r' roof plant, 'd' dark (stacks, yards), 'w' white (towers, domes)
function shapes(n, F){
  const S=[], add=(ring,h,base,tone)=>S.push({ring,h,base:base||0,tone:tone||'b'});
  const k=n.k; let W=300, L=300;
  if(k==='dc'){
    const mw=capacityMW(n), halls=Math.max(2, Math.min(8, Math.round((mw||400)/150)));
    const rows = halls>3 ? 2 : 1, cols=Math.ceil(halls/rows), hw=70, hl=190, gap=34;
    W = cols*(hw+gap)/2 + 40; L = rows*(hl+30)/2 + 50;
    for(let i=0;i<halls;i++){
      const col=i%cols, row=Math.floor(i/cols);
      const x=(col-(cols-1)/2)*(hw+gap), y=(row-(rows-1)/2)*(hl+30);
      add(rect(F,x,y,hw,hl),16);                                                        // data hall
      for(let j=0;j<4;j++) add(rect(F,x+(j%2?16:-16),y+(j<2?-hl/4:hl/4),14,hl/3.2),20,16,'r');   // rooftop chillers
    }
    add(rect(F,-W+30,-L+26,50,32),12,0,'b');      // admin
  } else if(k==='fab' || k==='mem'){
    W=330; L=260;
    add(rect(F,-40,0,380,190),34);                 // cleanroom block
    add(rect(F,210,0,90,190),22);                  // central utilities
    add(rect(F,-40,-150,140,46),26);               // office
    for(let i=0;i<3;i++) add(disc(F,200+i*0,  -70+i*70,5),58,0,'d');  // exhaust stacks
    for(let i=0;i<4;i++) add(disc(F,-230+i*40,150,12),16,0,'w');       // chemical tanks
  } else if(k==='power'){
    const f=fuelOf(n); W=320; L=280;
    if(f==='nuclear'){
      [-70,70].forEach(x=>{ add(disc(F,x,-30,26,24),48,0,'w'); add(disc(F,x,-30,20,24),58,48,'w'); add(disc(F,x,-30,12,24),64,58,'w'); });
      add(rect(F,0,40,220,44),30);
      [-120,120].forEach(x=>{ add(disc(F,x,150,52,28),45,0,'w'); add(disc(F,x,150,42,28),105,45,'w'); add(disc(F,x,150,46,28),140,105,'w'); });
      L=300;
    } else if(f==='coal' || f==='oil'){
      add(rect(F,-60,0,70,70),75); add(rect(F,40,0,160,44),30); add(disc(F,-60,90,9),210,0,'d');
      for(let i=0;i<3;i++) add(rect(F,-60+i*80,-150,60,40),7,0,'d');
    } else if(f==='hydro'){
      add(rect(F,0,0,520,24,0),62,0,'w'); add(rect(F,0,-50,160,40),24); W=300; L=160;
    } else if(f==='solar'){
      for(let i=0;i<16;i++) add(rect(F,0,-180+i*24,420,9),2.2,0.4,'d'); add(rect(F,250,0,40,30),8); W=260; L=220;
    } else if(f==='wind'){
      for(let i=0;i<9;i++){ const x=(i%3-1)*170, y=(Math.floor(i/3)-1)*170; add(disc(F,x,y,2.6,10),95,0,'w'); add(rect(F,x,y+3,6,14),99,93,'w'); }
      W=280; L=280;
    } else { // gas, geothermal, other
      const units=Math.max(2,Math.min(8,Math.round((capacityMW(n)||600)/200)));
      for(let i=0;i<units;i++){ const x=(i-(units-1)/2)*44;
        add(rect(F,x,30,26,60),26); add(disc(F,x,80,5),48,0,'d'); }
      add(rect(F,0,-50,units*44,34),20); W=Math.max(180,units*26+80); L=200;
    }
  } else if(k==='lab' || k==='cloud' || k==='chip' || k==='data'){
    W=170; L=150;
    add(rect(F,0,0,170,110),14);                   // podium
    add(rect(F,-30,10,58,58),k==='lab'?92:70,14);  // tower
    add(rect(F,55,-10,46,46),44,14);
  } else { // tool, mat, fuel, gen: industrial works
    W=260; L=200;
    add(rect(F,-60,0,160,110),20); add(rect(F,100,20,110,80),15); add(disc(F,150,-70,7),55,0,'d');
    add(rect(F,0,-130,90,40),12);
  }
  return {S, W, L};
}

// ---------- ports: one per link, on the pad edge facing the other site ----------
const DOCK = {chips:1, memory:1, fab:1, tools:1, materials:1};
const VEX = 1.7;   // vertical exaggeration so low industrial buildings read at map scale
function spread(list, minGap){ // keep port bearings at least minGap degrees apart
  list.sort((a,b)=>a.b-b.b);
  for(let it=0; it<40; it++){ let moved=false;
    for(let i=0;i<list.length;i++){ const a=list[i], b=list[(i+1)%list.length];
      let d=(b.b-a.b+360)%360; if(list.length>1 && d<minGap){ const p=(minGap-d)/2; a.b=(a.b-p+360)%360; b.b=(b.b+p)%360; moved=true; } }
    if(!moved) break; }
  return list;
}
// point on the (rotated) pad rectangle edge along a world bearing
// returns the world offset (metres east, north) of that edge point and the world unit direction
function edgePoint(W, L, rot, brg){
  const b=brg*Math.PI/180, r=rot*Math.PI/180, wx=Math.sin(b), wy=Math.cos(b);
  const ux=wx*Math.cos(r)+wy*Math.sin(r), uy=-wx*Math.sin(r)+wy*Math.cos(r);   // into the pad's rotated frame
  const s=Math.min(Math.abs(ux)>1e-6?W/Math.abs(ux):Infinity, Math.abs(uy)>1e-6?L/Math.abs(uy):Infinity);
  return [wx*s, wy*s, wx, wy];
}

function build(opts){
  const {nodes, out, color, tone} = opts;
  const solids=[], pads=[], lines=[], hot=[], labels=[];
  // display centres: pull apart sites that share (or nearly share) a pin so their models don't overlap
  const centre={}, size={}, placed=[];
  nodes.forEach(n=>{
    let c=n.c.slice(), k=0;
    while(placed.some(p=>km(p,c)<1.9) && k<24){ k++; const a=k*2.4, r=1.9*Math.ceil(k/6);
      c=[n.c[0]+r*1000*Math.cos(a)/mLon(n.c[1]), n.c[1]+r*1000*Math.sin(a)/M_LAT]; }
    placed.push(c); centre[n.id]=c;
  });
  const byId={}; nodes.forEach(n=>byId[n.id]=n);
  nodes.forEach(n=>{
    const c=centre[n.id], rot=(hash(n.id)%60)-30, F=frame(c, rot);
    const {S, W, L} = shapes(n, F);
    const pw=W+70, pl=L+70, ap=!!n.a; size[n.id]=Math.max(pw,pl);
    pads.push({type:'Feature',properties:{id:n.id,ap},geometry:{type:'Polygon',coordinates:[rect(F,0,0,2*pw,2*pl)]}});
    S.forEach(s=>solids.push({type:'Feature',properties:{id:n.id,h:s.h*VEX,base:s.base*VEX,col:tone(n,s.tone),ap},geometry:{type:'Polygon',coordinates:[s.ring]}}));
    // internal road loop
    lines.push({type:'Feature',properties:{id:n.id,kind:'road'},geometry:{type:'LineString',coordinates:rect(F,0,0,2*W+40,2*L+40)}});
    // ports
    const es = (out[n.id]||[]).map(e=>({e, b:bearing(c, centre[e.t]||byId[e.t].c)}));
    spread(es, Math.min(28, 300/Math.max(1,es.length)));
    es.forEach(({e,b})=>{
      const [X,Y,wx,wy]=edgePoint(pw,pl,rot,b), lf=frame(c,0);
      // pf: a frame at the port, x along the pad edge, y pointing out toward the other site
      const col=color(e.d), at=(d)=>lf.llw(X+wx*d, Y+wy*d), pf=frame(lf.llw(X,Y), -b);
      const props=(extra)=>Object.assign({id:n.id,to:e.t,d:e.d,c:e.c,col,ap:false},extra);
      const P=[];
      const fuelIn = byId[e.t] && (byId[e.t].k==='fuel' || byId[e.t].k==='gen');   // fuel and equipment arrive by truck, not by wire
      if(e.d==='energy' && !fuelIn){
        P.push({ring:rect(pf,0,0,46,46),h:4,base:0});                                  // substation yard
        for(let j=0;j<3;j++) P.push({ring:rect(pf,-12+j*12,0,6,10),h:9,base:4});        // transformers
        for(let j=1;j<=4;j++){ const q=frame(at(80+j*130),0); P.push({ring:disc(q,0,0,3.5,8),h:38,base:0}); P.push({ring:rect(q,0,0,22,3),h:40,base:36}); }
        lines.push({type:'Feature',properties:props({kind:'link'}),geometry:{type:'LineString',coordinates:[at(0),at(900)]}});
      } else if(DOCK[e.d] || fuelIn){
        P.push({ring:rect(pf,0,0,52,26),h:9,base:0});                                  // dock
        for(let j=0;j<3;j++) P.push({ring:rect(pf,-16+j*16,22,9,9),h:6,base:0});        // crates
        lines.push({type:'Feature',properties:props({kind:'link'}),geometry:{type:'LineString',coordinates:[at(0),at(700)]}});
      } else { // compute, data: fiber vault and conduit
        P.push({ring:disc(pf,0,0,13,16),h:5,base:0}); P.push({ring:disc(pf,0,0,5,10),h:16,base:5});
        lines.push({type:'Feature',properties:props({kind:'fiber'}),geometry:{type:'LineString',coordinates:[at(0),at(800)]}});
      }
      P.forEach(p=>hot.push({type:'Feature',properties:props({h:p.h*VEX,base:p.base*VEX}),geometry:{type:'Polygon',coordinates:[p.ring]}}));
      labels.push({id:n.id, to:e.t, d:e.d, c:e.c, at:at(e.d==='energy'&&!fuelIn?230:150), km:Math.round(km(n.c, byId[e.t].c))});
    });
  });
  const fc=f=>({type:'FeatureCollection',features:f});
  return {solids:fc(solids), pads:fc(pads), lines:fc(lines), ports:fc(hot), labels, centre, size};
}

window.SITE3D = {build, bearing};
})();
