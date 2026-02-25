// script/niveau2.js (ES module)
import {
  initParticles, setThemeCouleur, setDeclinaison, couleursPole,
  loadState, saveState, computeDominantPole, computeMetierGroup
} from './common.js';
import { questionsN2 } from './questions.js';

const fondParticules = document.getElementById('fondParticules');
const ecranN2 = document.getElementById('ecranN2');
const zoneQuiz = document.getElementById('zoneQuiz');
const titrePoleN2 = document.getElementById('titrePoleN2');
const badgePole = document.getElementById('badgePole');
const libellePole = document.getElementById('libellePole');

const progressionInterne = document.getElementById('progressionInterne');
const compteurGlobalElt = document.getElementById('compteurGlobal');

const intituleQuestionElt = document.getElementById('intituleQuestion');
const grilleReponses = document.getElementById('grilleReponses');
const boutonSuivant = document.getElementById('boutonSuivant');
const boutonPrecedent = document.getElementById('boutonPrecedent');
const boutonStartN2 = document.getElementById('boutonStartN2');

let state = loadState();
if(!state || !state.reponses?.length){ window.location.href='index.html'; }

const particles = initParticles(fondParticules);

// Si pas de poleDominant (accès direct), calcule-le
if(!state.poleDominant){
  const n1 = state.reponses.filter(r=>r.niveau===1);
  state.poleDominant = computeDominantPole(n1);
  saveState(state);
}

const pole = state.poleDominant;
setThemeCouleur(couleursPole[pole] || '#6c9ef8');
titrePoleN2.textContent = (pole||'Ton pôle').toUpperCase();
badgePole.hidden = false; libellePole.textContent = pole;

// Transition → quiz
function show(elt){ 
  for(const s of document.querySelectorAll('.ecran')) s.classList.remove('ecranActif'); 
  elt.classList.add('ecranActif','animeFadeIn','animeSlideUp'); 
}

boutonStartN2.addEventListener('click', ()=>{ show(zoneQuiz); renderQuestion(); });

// Quiz N2
function getPack(){ 
return questionsN2[pole] || []; 
}

function getQ(){ 
return getPack()[state.index]; 
}


function renderQuestion(){
  const q = getQ(); if(!q){ // sécurité
    state.niveau=3; state.index=0; 
    saveState(state); window.location.href='niveau3.html'; return;
  }
  document.getElementById('niveauActuel').textContent='2';
  intituleQuestionElt.textContent=`Q${q.numero} — ${q.intitule}`;
  grilleReponses.innerHTML='';
  q.choix.forEach(c=>{
    const b=document.createElement('button');
    b.className='carteReponse'; 
    b.type='button'; 
    b.dataset.lettre=c.lettre;
    b.innerHTML = `<strong class="libelleLettre">${c.lettre}</strong><span class="libelleChoix">${c.libelle}</span>`;
    b.addEventListener('click', ()=>{ [...grilleReponses.children].forEach(x=>x.classList.remove('selectionnee')); b.classList.add('selectionnee'); 
    boutonSuivant.disabled=false; 
    navigator.vibrate?.(8); });
    grilleReponses.appendChild(b);
  });

  boutonPrecedent.disabled = (state.index===0);
  boutonSuivant.disabled = true;

  const qAbs = 5 + (state.index+1);
  compteurGlobalElt.textContent = `${qAbs} / 15`;
  const progress = ((5 + state.index)/15)*100;
  progressionInterne.style.width = `${progress}%`;
}

function saveAnswer(){
  const sel = grilleReponses.querySelector('.selectionnee'); if(!sel) return false;
  const q = getQ();
  state.reponses = state.reponses.filter(r => !(r.niveau===2 && r.numero===q.numero));
  state.reponses.push({ niveau:2, numero:q.numero, lettre: sel.dataset.lettre });
  saveState(state); return true;
}

boutonSuivant.addEventListener('click', ()=>{
  if(!saveAnswer()) return;
  if(state.index===4){
    // Fin N2 → compute groupe + route N3
    const rN2 = state.reponses.filter(r=>r.niveau===2);
    state.metierGroup = computeMetierGroup(rN2, pole);
    state.niveau=3; state.index=0; saveState(state);
    // petite nuance de couleur pré‑N3
    setDeclinaison(couleursPole[pole], 'A');
    window.location.href='niveau3.html';
  } else { state.index++; saveState(state); renderQuestion(); }
});
boutonPrecedent.addEventListener('click', ()=>{
  if(state.index>0){ state.index--; saveState(state); renderQuestion(); }
  else { state.niveau=1; state.index=4; saveState(state); window.location.href='index.html'; }
});

// Options
document.getElementById('optionModeSombre').addEventListener('change',(e)=>{
  document.body.classList.toggle('modeSombre', e.target.checked);
  document.body.classList.toggle('modeClair', !e.target.checked);
});