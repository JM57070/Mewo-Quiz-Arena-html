// script/resultats.js (ES module)
import { initParticles, setThemeCouleur, setDeclinaison, couleursPole,
         loadState, clearState, resultatsCatalogue, computeProfileKey } from './common.js';

const fondParticules = document.getElementById('fondParticules');
const intituleResultatElt = document.getElementById('intituleResultat');
const detailsFormationElt = document.getElementById('detailsFormation');
const listeMetiersElt = document.getElementById('listeMetiers');
const progressionInterne = document.getElementById('progressionInterne');

const boutonRejouer = document.getElementById('boutonRejouer');
const boutonPartager = document.getElementById('boutonPartager');

const state = loadState();
if(!state || !state.poleDominant || !state.metierGroup || !state.typeN3){ window.location.href='index.html'; }

initParticles(fondParticules);
setThemeCouleur(couleursPole[state.poleDominant] || '#6c9ef8');
setDeclinaison(couleursPole[state.poleDominant], state.typeN3);
progressionInterne.style.width = '100%';

const cle = computeProfileKey(state.poleDominant, state.metierGroup, state.typeN3);
const r = resultatsCatalogue[cle];

if(!r){
  intituleResultatElt.textContent = "Profil non déterminé";
  detailsFormationElt.textContent = "Relance le quiz depuis l’accueil.";
  listeMetiersElt.innerHTML = "";
} else {
  const titre = `${state.poleDominant.toUpperCase()} — ${state.metierGroup} [${state.typeN3}]`;
  intituleResultatElt.textContent = titre;
  detailsFormationElt.textContent = r.formation;
  listeMetiersElt.innerHTML = r.metiers.map(m => `<li>${m}</li>`).join('');
}

boutonRejouer.addEventListener('click', ()=>{
  clearState();
  window.location.href='index.html';
});
boutonPartager.addEventListener('click', async ()=>{
  const texte = `${intituleResultatElt.textContent} — ${detailsFormationElt.textContent}`;
  if(navigator.share){ await navigator.share({ title:'Mewo Quiz Arena', text:texte }); }
  else { await navigator.clipboard.writeText(texte); alert('Résultat copié 📋'); }
});

document.getElementById('optionModeSombre').addEventListener('change',(e)=>{
  document.body.classList.toggle('modeSombre', e.target.checked);
  document.body.classList.toggle('modeClair', !e.target.checked);
});