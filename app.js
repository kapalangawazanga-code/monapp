const page=document.getElementById('page');
const lire=k=>localStorage.getItem(k)||'';
const lien=(u,t)=>`<a class="carte" href="${u}" target="_blank">${t}</a>`;
function voir(p){
 if(p=='accueil') page.innerHTML='<h1 id="salut"></h1><p>Apprends un peu chaque jour.</p>';
 if(p=='recherche') page.innerHTML='<h1>Recherche</h1><input id="q" placeholder="Ta question"><button onclick="chercher()">Chercher</button>';
 if(p=='carnet'){page.innerHTML='<h1>Carnet</h1><textarea id="note"></textarea><button onclick="garder(\'note\')">Enregistrer</button>';note.value=lire('note');}
 if(p=='livres') page.innerHTML='<h1>Livres</h1>'+lien('https://fr.wikisource.org','Wikisource')+lien('https://fr.wikibooks.org','Wikilivres')+lien('https://openstax.org/subjects','OpenStax');
 if(p=='compte'){page.innerHTML='<h1>Compte</h1><input id="nom" placeholder="Ton nom"><button onclick="garder(\'nom\')">Enregistrer</button>';nom.value=lire('nom');}
 if(p=='accueil') salut.textContent='Bonjour '+lire('nom');
}
function garder(id){localStorage.setItem(id,document.getElementById(id).value);alert('Enregistré');}
function chercher(){location.href='https://www.google.com/search?q='+encodeURIComponent(q.value);}
voir('accueil');
