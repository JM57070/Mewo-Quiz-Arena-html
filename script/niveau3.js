// script/niveau3.js (ES module)
import {
  initParticles, setThemeCouleur, setDeclinaison, couleursPole,
  loadState, saveState, computeTypeN3
} from './common.js';
import { questionsN3 } from './questions.js';

const fondParticules = document.getElementById('fondParticules');
const ecranN3 = document.getElementById('ecranN3');
const zoneQuiz = document.getElementById('zoneQuiz');

const badgePole = document.getElementById('badgePole');
const libellePole = document.getElementById('libellePole');

const progressionInterne = document.getElementById('progressionInterne');
const compteurGlobalElt = document.getElementById('compteurGlobal');

const intituleQuestionElt = document.getElementById('intituleQuestion');
const grilleReponses = document.getElementById('grilleReponses');
const boutonSuivant = document.getElementById('boutonSuivant');
const boutonPrecedent = document.getElementById('boutonPrecedent');
const boutonStartN3 = document.getElementById('boutonStartN3');

let state = loadState();
if(!state || !state.poleDominant || !state.metierGroup){ window.location.href='index.html'; }

const particles = initParticles(fondParticules);
setThemeCouleur(couleursPole[state.poleDominant] || '#6c9ef8');
badgePole.hidden=false; libellePole.textContent = state.poleDominant;

// Page key
function keyN3(){
  if(state.poleDominant==='info') return `info_${state.metierGroup}`;
  if(state.poleDominant==='sante') return `sante_${state.metierGroup}`;
  if(['animal','juridique','service'].includes(state.poleDominant)) return state.poleDominant;
  return null;
}

function show(elt){ for(const s of document.querySelectorAll('.ecran')) s.classList.remove('ecranActif'); elt.classList.add('ecranActif','animeFadeIn','animeSlideUp'); }

boutonStartN3.addEventListener('click', ()=>{ show(zoneQuiz); renderQuestion(); });

function getPack(){ return questionsN3[keyN3()] || []; }
function getQ(){ return getPack()[state.index]; }

function renderQuestion(){
  const q = getQ(); if(!q){ window.location.href='resultats.html'; return; }
  document.getElementById('niveauActuel').textContent='3';
  intituleQuestionElt.textContent = `Q${q.numero} — ${q.intitule}`;
  grilleReponses.innerHTML='';
  q.choix.forEach(c=>{
    const b=document.createElement('button');
    b.className='carteReponse'; b.type='button'; b.dataset.lettre=c.lettre;
    b.innerHTML = `<strong class="libelleLettre">${c.lettre}</strong><span class="libelleChoix">${c.libelle}</span>`;
    b.addEventListener('click', ()=>{ [...grilleReponses.children].forEach(x=>x.classList.remove('selectionnee')); b.classList.add('selectionnee'); boutonSuivant.disabled=false; navigator.vibrate?.(8); });
    grilleReponses.appendChild(b);
  });

  boutonPrecedent.disabled = (state.index===0);
  boutonSuivant.disabled = true;

  const qAbs = 10 + (state.index+1);
  compteurGlobalElt.textContent = `${qAbs} / 15`;
  const progress = ((10 + state.index)/15)*100;
  progressionInterne.style.width = `${progress}%`;
}

function saveAnswer(){
  const sel = grilleReponses.querySelector('.selectionnee'); if(!sel) return false;
  const q = getQ();
  state.reponses = state.reponses.filter(r => !(r.niveau===3 && r.numero===q.numero));
  state.reponses.push({ niveau:3, numero:q.numero, lettre: sel.dataset.lettre });
  saveState(state); return true;
}

boutonSuivant.addEventListener('click', ()=>{
  if(!saveAnswer()) return;
  if(state.index===4){
    // Fin N3
    const rN3 = state.reponses.filter(r=>r.niveau===3);
    state.typeN3 = computeTypeN3(rN3);
    // Déclinaison couleur finale
    setDeclinaison(couleursPole[state.poleDominant], state.typeN3);
    saveState(state);
    window.location.href='resultats.html';
  } else { state.index++; saveState(state); renderQuestion(); }
});
boutonPrecedent.addEventListener('click', ()=>{
  if(state.index>0){ state.index--; saveState(state); renderQuestion(); }
  else { state.niveau=2; state.index=4; saveState(state); window.location.href='niveau2.html'; }
});

document.getElementById('optionModeSombre').addEventListener('change',(e)=>{
  document.body.classList.toggle('modeSombre', e.target.checked);
  document.body.classList.toggle('modeClair', !e.target.checked);
});