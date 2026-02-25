// script/niveau1.js  (ES module)
import { initParticles, setThemeCouleur, couleursPole, loadState, saveState } from './common.js';
import { questionsNiveau1 } from './questions.js';

// DOM
const mediaFond = document.getElementById('mediaFond');
const fondParticules = document.getElementById('fondParticules');
const ecranAccueil = document.getElementById('ecranAccueil');
const ecranN1 = document.getElementById('ecranN1');
const zoneQuiz = document.getElementById('zoneQuiz');

const progressionInterne = document.getElementById('progressionInterne');
const compteurGlobalElt = document.getElementById('compteurGlobal');

const intituleQuestionElt = document.getElementById('intituleQuestion');
const grilleReponses = document.getElementById('grilleReponses');
const boutonSuivant = document.getElementById('boutonSuivant');
const boutonPrecedent = document.getElementById('boutonPrecedent');

const boutonDemarrer = document.getElementById('boutonDemarrer');
const boutonStartN1 = document.getElementById('boutonStartN1');

// State
let state = loadState() || { 
  niveau:1, 
  index:0, 
  reponses:[], 
  poleDominant:null, 
  metierGroup:null, 
  typeN3:null 
};
saveState(state);

// Particules
const particles = initParticles(fondParticules);
setThemeCouleur(getComputedStyle(document.documentElement).getPropertyValue('--couleurAccent').trim());

// Accueil
function show(elt){ 
  for(const s of document.querySelectorAll('.ecran')) s.classList.remove('ecranActif'); 
  elt.classList.add('ecranActif','animeFadeIn','animeSlideUp'); 
};

function startAccueil(){
  mediaFond.play().catch(()=>{});
  show(ecranAccueil);
  compteurGlobalElt.textContent = '0 / 15';
  progressionInterne.style.width = '0%';
}
startAccueil();

// Transitions
boutonDemarrer.addEventListener('click', ()=>{
  mediaFond.pause(); 
  mediaFond.currentTime=0; mediaFond.style.display='none';
  show(ecranN1);
});

boutonStartN1.addEventListener('click', ()=>{
  show(zoneQuiz); renderQuestion();
});

// Quiz N1
function getQ(){
   return questionsNiveau1[state.index]; 

}


function renderQuestion(){
  const q = getQ(); if(!q) return;
  intituleQuestionElt.textContent = `Q${q.numero} — ${q.intitule}`;
  grilleReponses.innerHTML='';
  const niveauElt = document.getElementById('niveauActuel');
    if (niveauElt) niveauElt.textContent = '1';

  q.choix.forEach(c=>{
    const b = document.createElement('button');
    b.className='carteReponse'; b.type='button'; 
    b.dataset.lettre=c.lettre; b.dataset.poleTag=c.poleTag;
    b.innerHTML = `<strong class="libelleLettre">${c.lettre}</strong><span class="libelleChoix">${c.libelle}</span>`;
    b.addEventListener('click', ()=>{
      [...grilleReponses.children].forEach(x=>x.classList.remove('selectionnee'));
      b.classList.add('selectionnee'); boutonSuivant.disabled=false; navigator.vibrate?.(8);
    });
    grilleReponses.appendChild(b);
  });

  boutonPrecedent.disabled = (state.index===0);
  boutonSuivant.disabled = true;

  const progress = (state.index/15)*100;
  progressionInterne.style.width = `${progress}%`;
  const qAbs = (state.index+1);
  compteurGlobalElt.textContent = `${qAbs} / 15`;
};

function saveAnswer(){
  const sel = grilleReponses.querySelector('.selectionnee'); if(!sel) return false;
  const q = getQ();
  state.reponses = state.reponses.filter(r => !(r.niveau===1 && r.numero===q.numero));
  state.reponses.push({ niveau:1, numero:q.numero, lettre: sel.dataset.lettre, poleTag: sel.dataset.poleTag });
  saveState(state); return true;
};

boutonSuivant.addEventListener('click', ()=>{
  if(!saveAnswer()) return;
  if(state.index===4){
    // Fin N1 → compute pole + route N2
    // computeDominantPole est dans niveau2.js (re-computé), ici on stocke juste N1
    state.niveau=2; 
    state.index=0; 
    saveState(state);
    window.location.href = 'niveau2.html';
  } else {
    state.index++; saveState(state); renderQuestion();
  }
});

boutonPrecedent.addEventListener('click', ()=>{
  if(state.index>0){ state.index--; saveState(state); renderQuestion(); }
});

// Accessibilité
document.getElementById('optionModeSombre').addEventListener('change', (e)=>{
  document.body.classList.toggle('modeSombre', e.target.checked);
  document.body.classList.toggle('modeClair', !e.target.checked);
});
document.getElementById('optionMouvement').addEventListener('change', (e)=>{
  // rien à stopper ici (le moteur boucle rAF), tu peux gérer un flag si besoin
});