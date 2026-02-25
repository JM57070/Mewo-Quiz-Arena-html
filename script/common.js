// script/common.js (ES module)

// ---------- Storage ----------
const STORAGE_KEY = 'mqa_state';

export function loadState(){
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null; }
  catch { return null; }
}

export function saveState(state){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearState(){ 
  localStorage.removeItem(STORAGE_KEY); 

}

// ---------- Thèmes ----------
export const couleursPole = {
  info:'#0D47A1', 
  sante:'#880E4F', 
  animal:'#00796B', 
  juridique:'#2E7D32', 
  service:'#BF360C',
}

export function setThemeCouleur(hex){
  document.documentElement.style.setProperty('--couleurAccent', hex);
  document.documentElement.style.setProperty('--couleurPole', hex);
}

function clamp(n,min,max){ 
  return Math.max(min, Math.min(max, n)); 
}

function hslDeclinaison(hex, deltaLightness = 10){
  const c = hex.replace('#',''); const b = parseInt(c,16);
  const r=(b>>16)&255, g=(b>>8)&255, bl=b&255;
  const r1=r/255, g1=g/255, b1=bl/255;
  const max=Math.max(r1,g1,b1), min=Math.min(r1,g1,b1);
  let h,s,l=(max+min)/2;
  if(max===min){ h=s=0; } else {
    const d=max-min; s = l>0.5 ? d/(2-max-min) : d/(max+min);
    switch(max){ case r1: h=(g1-b1)/d + (g1<b1?6:0); break;
      case g1: h=(b1-r1)/d + 2; break; case b1: h=(r1-g1)/d + 4; break; } h/=6;
  }
  const newL = clamp(l + (deltaLightness/100), 0, 1);
  function hslToRgb(h,s,l){ if(s===0){ const v=Math.round(l*255); return [v,v,v]; }
    const hue2rgb=(p,q,t)=>{ if(t<0)t+=1; if(t>1)t-=1; if(t<1/6)return p+(q-p)*6*t; if(t<1/2)return q; if(t<2/3)return p+(q-p)*(2/3-t)*6; return p; };
    const q = l<.5 ? l*(1+s) : l+s-l*s; const p = 2*l - q;
    const R=hue2rgb(p,q,h+1/3), G=hue2rgb(p,q,h), B=hue2rgb(p,q,h-1/3);
    return [Math.round(R*255), Math.round(G*255), Math.round(B*255)];
  }
  const [R,G,B]=hslToRgb(h,s,newL);
  return `#${(1<<24 | (R<<16) | (G<<8) | B).toString(16).slice(1).toUpperCase()}`;
}

export function setDeclinaison(hex, typeAB){
  const delta = typeAB==='A' ? +14 : -10;
  document.documentElement.style.setProperty('--couleurDeclinaison', hslDeclinaison(hex, delta));
  document.documentElement.style.setProperty('--couleurAccent', hslDeclinaison(hex, delta));
}

// ---------- Particules ----------
export function initParticles(canvas){
  const ctx = canvas.getContext('2d', { alpha:true });
  let running = true;
  let color = getComputedStyle(document.documentElement).getPropertyValue('--couleurAccent').trim() || '#6c9ef8';
  let particules=[];
  function resize(){
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(innerWidth*ratio);
    canvas.height = Math.floor(innerHeight*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
  }
  function seed(n=72){
    particules = Array.from({length:n}, ()=>({
      x: Math.random()*innerWidth, y: Math.random()*innerHeight,
      vx:(Math.random()-.5)*0.55, vy:(Math.random()-.5)*0.55,
      r:1.2 + Math.random()*2.2, a:.18 + Math.random()*.4
    }));
  }
  function loop(){
    if(!running) return;
    ctx.clearRect(0,0,innerWidth,innerHeight);
    ctx.fillStyle = color + '33';
    for(const p of particules){
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<-50) p.x=innerWidth+50; if(p.x>innerWidth+50) p.x=-50;
      if(p.y<-50) p.y=innerHeight+50; if(p.y>innerHeight+50) p.y=-50;
      ctx.globalAlpha=p.a; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  window.addEventListener('resize', resize);
  resize(); seed(); loop();
  return {
    setColor(hex){ color = hex; }
  };
}

// ---------- Calculs entonnoir ----------
export function computeDominantPole(reponsesN1){
  const cpt={}; for(const r of reponsesN1){ if(!r.poleTag) continue; cpt[r.poleTag]=(cpt[r.poleTag]||0)+1; }
  let best=null, bestV=-1; for(const [k,v] of Object.entries(cpt)){ if(v>bestV){ best=k; bestV=v; } }
  return best || 'info';
}

export function computeMetierGroup(reponsesN2, pole){
  let a=0,b=0; reponsesN2.forEach(r=>{ if(r.lettre==='A') a++; else b++; });
  const isA=a>=b;
  switch(pole){
    case 'info': return isA?'terrain':'dev';
    case 'sante': return isA?'contact':'expertise';
    case 'animal': return isA?'clinique':'gestion';
    case 'juridique': return isA?'redaction':'conseil';
    case 'service': return isA?'enfance':'animation';
    default: return null;
  }
}

export function computeTypeN3(reponsesN3){
  let a=0,b=0; reponsesN3.forEach(r=>{ if(r.lettre==='A') a++; else b++; });
  return a>=b?'A':'B';
}

// ---------- Résultats ----------
export const resultatsCatalogue = {
  info_terrain_A:{ formation:"Technicien prox. (Bac N4) / Technicien infra & sécurité (BTS N5)", metiers:["Technicien informatique","Technicien infra & sécurité"] },
  info_terrain_B:{ formation:"Admin Systèmes Réseaux & Cyber (Licence N6) / Expert Réseau (Master N7)", metiers:["Admin SI","Expert cybersécurité"] },
  info_dev_A:{ formation:"BTS SIO (N5) / Concepteur Dev Web Full Stack (Licence N6)", metiers:["Développeur","Développeur full stack"] },
  info_dev_B:{ formation:"Expert Architecture & Dév logiciel (Master N7)", metiers:["Architecte logiciel","Lead Tech / Expert Dev"] },
  sante_contact_A:{ formation:"Aide-soignant·e (Bac N4)", metiers:["Aide-soignant·e"] },
  sante_contact_B:{ formation:"Secrétaire médicale (Bac N4)", metiers:["Secrétaire médicale"] },
  sante_expertise_A:{ formation:"BTS Diététique (N5)", metiers:["Diététicien·ne"] },
  sante_expertise_B:{ formation:"BTS Opticien Lunettier (N5)", metiers:["Opticien·ne lunettier"] },
  animal_A:{ formation:"Auxiliaire spécialité vétérinaire (Bac N4)", metiers:["Auxiliaire vétérinaire — soins"] },
  animal_B:{ formation:"Auxiliaire spécialité vétérinaire (Bac N4)", metiers:["Chargé·e de gestion animalière"] },
  juridique_A:{ formation:"BTS Assistant Juridique (N5)", metiers:["Assistant·e juridique (rédaction/actes)"] },
  juridique_B:{ formation:"BTS Assistant Juridique (N5)", metiers:["Collaborateur·trice juriste/notarial·e (conseil)"] },
  service_A:{ formation:"CAP Petite Enfance AEPE (N3)", metiers:["Accompagnant éducatif","Animateur périscolaire"] },
  service_B:{ formation:"CAP Petite Enfance AEPE (N3)", metiers:["Assistante maternelle","Garde d’enfant"] }
};

export function computeProfileKey(pole, metierGroup, typeN3){
  if(pole==='info') return (metierGroup==='terrain') ? `info_terrain_${typeN3}` : `info_dev_${typeN3}`;
  if(pole==='sante') return (metierGroup==='contact') ? `sante_contact_${typeN3}` : `sante_expertise_${typeN3}`;
  if(['animal','juridique','service'].includes(pole)) return `${pole}_${typeN3}`;
  return null;
}