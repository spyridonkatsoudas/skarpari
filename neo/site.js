/* Σκαρπάρι Άρτας: λειτουργίες της σελίδας */
window.skarpariStops=[["Περδικόβρυση",39.4018,21.255,"","Εδώ έρχονταν οι πέρδικες για να πιουν νερό, γι’ αυτό λέγεται Περδικόβρυση."],["Κομπλούλα",39.4089,21.2495,"Κορομυλουλιά","Πήρε το όνομά της από τις άγριες κορομηλιές που φύτρωναν εκεί."],["Πηγαδούλα",39.4098,21.24645,"","Λέγεται έτσι γιατί εκεί πηγάζει νερό."],["Ξέρακας",39.411,21.2351,"","Η κορυφή είναι γυμνή, χωρίς βλάστηση, γι’ αυτό λέγεται Ξέρακας."],["Φτέρη",39.4092,21.239,"","Η ράχη είναι γεμάτη φτέρες, γι’ αυτό λέγεται Φτέρη."],["Σελιό",39.4165,21.255,"","Όταν οι Σουλιώτες έφυγαν κυνηγημένοι από τον Αλή Πασά, οι Ηπειρώτες ονόμασαν τον τόπο Σελιό, επειδή οι κάτοικοί του ήταν από το Σούλι."],["Αβζιάς",39.4107,21.2603,"","Κατά την παράδοση, το όνομα προέρχεται από τις φωλιές των ασβών που υπήρχαν εκεί."],["Τσιούμα",39.4132,21.2604,"","Λέγεται έτσι επειδή το έδαφος σχηματίζει μυτερή, κωνική κορυφή."],["Κρανιές",39.40842,21.25924,"","Λέγεται έτσι επειδή εκεί φύτρωναν πολλές κρανιές."],["Σπηλιά",39.42104,21.25152,"","Πλαγιά πάνω από τον Αχελώο, προς την Αγία Παρασκευή."],["Ποτιστής",39.41246,21.263,"","Από εδώ κατέβαινε με αυλάκι το νερό του χωριού, γι’ αυτό λέγεται Ποτιστής."],["Σκάλα του Κουρλίγκα",39.3984,21.2693,"","Το απόκρημνο πέρασμα προς τα Κάψαλα και το Αθαμάνιο. Πήρε το όνομά του από τον μηχανικό Κουρλίγκα, που χάραξε τον πρώτο δρόμο."],["Καραγιώργη",39.41466,21.26533,"εικονίσματα","Η θέση με τα εικονίσματα δίπλα στον δρόμο, νότια του χωριού."],["Βάτα",39.40606,21.26516,"","Στην πλαγιά του βουνού, πάνω από τον δρόμο προς τη σήραγγα."],["Κούτσουρα",39.40105,21.26058,"","Ψηλά στο βουνό, στη ρεματιά ανατολικά από την Περδικόβρυση."],["Δεντράκια",39.41005,21.26298,"","Στην πλαγιά ανάμεσα στον Αβζιά και τον δρόμο."],["Σμίξη",39.420965,21.260848,"","Εδώ ο Γκούρας σμίγει με τον Αχελώο, δίπλα στην Αγία Παρασκευή."],["Κακοπέτρι",39.41682,21.26549,"","Λέγεται έτσι επειδή ο τόπος είναι πετρώδης, με βράχους που προεξέχουν."],["Χιλιμόδου",39.412779,21.266965,"Χίλια μόδια","Η λωρίδα ανάμεσα στον δρόμο και τον Αχελώο, νότια του χωριού. Το μόδι ήταν παλιό μέτρο για τα σιτηρά."],["Ο βρός του Μακρή",39.41106,21.26726,"","Στη στροφή του Αχελώου, νότια από τη Χιλιμόδου."],["Ποτιστικό",39.40867,21.26994,"","Στο δάσος ανάμεσα στον δρόμο και τον Αχελώο."]];
/* Illustrative focus rings in metres, not surveyed boundaries. */
window.skarpariRings=window.skarpariStops.map(([,lat,lng],j)=>{
 const r=[95,85,80,80,100,75,60,85,90,70,55,60,28,45,70,36,54,38,43,45,55][j],long=j===11?260:r; /* Σκάλα του Κουρλίγκα: μακρόστενη λωρίδα */
 return Array.from({length:48},(_,k)=>{const angle=k*Math.PI/24;return [lat+long*Math.cos(angle)/111000,lng+r*Math.sin(angle)/86000]})
});

        const defaultBoardMembers = [
            {
                id: 'board-1',
                role: 'Πρόεδρος',
                name: 'ΚΟΥΤΣΟΥΚΗΣ Βασίλειος',
                fatherName: 'του Αθανασίου',
                initials: 'ΚΒ',
                bio: 'Με βαθιές ρίζες στο Σκαρπάρι Άρτας και αδιάλειπτη αγάπη για τον τόπο καταγωγής του, ανέλαβε την προεδρία της Προσωρινής Διοικούσας Επιτροπής με όραμα να ενώσει όλους τους απανταχού Σκαρπαριώτες και να αναδείξει την ιστορία, τις υποδομές και την πολιτιστική κληρονομιά του χωριού.'
            },
            {
                id: 'board-2',
                role: 'Αντιπρόεδρος',
                name: 'ΜΑΚΡΗΣ Σωτήριος',
                fatherName: 'του Ανδρέα',
                initials: 'ΜΣ',
                bio: 'Ενεργό μέλος της τοπικής κοινωνίας με έμπρακτο ενδιαφέρον για τα κοινά και την προστασία του φυσικού περιβάλλοντος της περιοχής. Συμβάλλει καθοριστικά στον συντονισμό των εξωραϊστικών παρεμβάσεων, των μονοπατιών και των καλοκαιρινών δράσεων του Συλλόγου.'
            },
            {
                id: 'board-3',
                role: 'Γενικός Γραμματέας',
                name: 'ΚΑΤΣΟΥΔΑΣ Σπυρίδων',
                fatherName: 'του Χαριλάου',
                initials: 'ΚΣ',
                bio: 'Υπεύθυνος για την οργανωτική συγκρότηση, την τήρηση των πρακτικών και την επικοινωνία του Συλλόγου. Με μεθοδικότητα και αφοσίωση φροντίζει για τις διαδικασίες σύστασης, την ενημέρωση των μελών και τον προγραμματισμό των πολιτιστικών πρωτοβουλιών.'
            },
            {
                id: 'board-4',
                role: 'Ταμίας',
                name: 'ΚΟΥΤΣΟΥΚΗ Ευθυμία',
                fatherName: 'του Αθανασίου',
                initials: 'ΚΕ',
                bio: 'Με αίσθημα ευθύνης και διαφάνειας διαχειρίζεται τους πόρους του Συλλόγου από τα πρώτα βήματα της σύστασής του, στηρίζοντας κάθε προσπάθεια που στοχεύει στην ανάπτυξη, τη φιλοξενία και τη ζωντάνια του Σκαρπαρίου Άρτας.'
            },
            {
                id: 'board-5',
                role: 'Μέλος',
                name: 'ΚΟΝΙΑΡΗ Κυριακή',
                fatherName: 'του Σπυρίδωνος',
                initials: 'ΚΚ',
                bio: 'Με αγάπη για τα ηπειρώτικα έθιμα, τη λαογραφία και τη συμμετοχή της νέας γενιάς, συμμετέχει ενεργά στον σχεδιασμό των πολιτιστικών εκδηλώσεων, των παιδικών εργαστηρίων και των παραδοσιακών ανταμωμάτων του χωριού.'
            }
        ];

        let boardMembers = JSON.parse(localStorage.getItem('skarpari_board_bios_v2') || 'null') || defaultBoardMembers;
        let isEditingBios = false;

        function switchPage(pageId) {
            if(location.hash) history.replaceState(null,'',location.pathname+location.search);
            document.querySelectorAll('.page-section').forEach(section => {
                section.classList.add('hidden');
            });
            const targetSection = document.getElementById(`page-${pageId}`);
            if (targetSection) {
                targetSection.classList.remove('hidden');
            }

            document.querySelectorAll('.page-nav-btn').forEach(btn => {
                if (btn.dataset.page === pageId) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });

            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu) mobileMenu.classList.add('hidden');
            document.getElementById('mobile-menu-btn').setAttribute('aria-expanded','false');
            document.getElementById('explore').open=false;

            window.scrollTo({ top: 0, behavior: "instant" }); document.dispatchEvent(new Event('pagechange'));
        }

        let toastTimeout;
        function showToast(msg) {
            const toast = document.getElementById('toast-notification');
            const toastMsg = document.getElementById('toast-message');
            toastMsg.textContent = msg;
            toast.classList.remove('hidden');
            
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.add('hidden');
                
            }, 3500);
        }

        function copyToClipboard(text) {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                showToast('Αντιγράφηκε στο πρόχειρο!');
            } catch (err) {
                showToast('Δεν ήταν δυνατή η αντιγραφή.');
            }
            document.body.removeChild(textarea);
        }

        function renderBoardMembers() {
            const grid = document.getElementById('board-grid');
            if (!grid) return;

            grid.innerHTML = boardMembers.map(member => `<article class="member"><div class="ini" aria-hidden="true">${member.initials}</div><div class="role">${member.role}</div><h3 class="caps">${member.name}</h3><div>${member.fatherName}</div>${isEditingBios ? `<div class="bio"><label for="bio-${member.id}">Σύντομο Βιογραφικό:</label><textarea id="bio-${member.id}" onchange="updateMemberBio('${member.id}', this.value)" rows="6">${member.bio}</textarea></div>` : `<p class="bio">${member.bio}</p>`}<p class="foot">Προσωρινή Διοικούσα Επιτροπή, 6/12/2026</p></article>`).join('');
        }

        function updateMemberBio(memberId, newBio) {
            const idx = boardMembers.findIndex(m => m.id === memberId);
            if (idx > -1) {
                boardMembers[idx].bio = newBio.trim();
                localStorage.setItem('skarpari_board_bios_v2', JSON.stringify(boardMembers));
                showToast('Το βιογραφικό ενημερώθηκε!');
            }
        }

        {
            renderBoardMembers();

            const menu=document.getElementById('mobile-menu');
const trigger=document.getElementById('mobile-menu-btn');
const explore=document.getElementById('explore');
function closeNavigation(){
 menu.classList.add('hidden');
 trigger.setAttribute('aria-expanded','false');
 explore.open=false
}
trigger.addEventListener('click',()=>{
 const closed=menu.classList.toggle('hidden');
 trigger.setAttribute('aria-expanded',String(!closed));
 if(closed) explore.open=false
});
document.addEventListener('click',e=>{
 if(!e.target.closest('#mast'))closeNavigation();
 else if(!e.target.closest('#explore'))explore.open=false
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(explore.open){explore.open=false;explore.querySelector('summary').focus()}
  else if(!menu.classList.contains('hidden')){closeNavigation();trigger.focus()}
 }
});
explore.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
 closeNavigation();
 if(document.getElementById('page-home').classList.contains('hidden'))switchPage('home');
}));
document.getElementById('toggle-edit-bios-btn').addEventListener('click', () => {
                isEditingBios = !isEditingBios;
                document.getElementById('edit-bios-label').textContent = isEditingBios ? 'Ολοκλήρωση Επεξεργασίας' : 'Επεξεργασία Βιογραφικών';
                renderBoardMembers();
            });

            document.getElementById('copy-announcement-btn').addEventListener('click', () => {
                const text = `ΑΝΑΚΟΙΝΩΣΗ ΙΔΡΥΤΙΚΗΣ ΣΥΝΕΛΕΥΣΗΣ • 6 ΔΕΚΕΜΒΡΙΟΥ 2026
ΠΟΛΙΤΙΣΤΙΚΟΣ & ΕΞΩΡΑΪΣΤΙΚΟΣ ΣΥΛΛΟΓΟΣ ΣΚΑΡΠΑΡΙΟΥ ΑΡΤΑΣ

Αγαπητά ιδρυτικά μέλη,
Με μεγάλη χαρά και ενθουσιασμό σας ενημερώνουμε ότι η Ιδρυτική Συνέλευση του συλλόγου «ΠΟΛΙΤΙΣΤΙΚΟΣ & ΕΞΩΡΑΪΣΤΙΚΟΣ ΣΥΛΛΟΓΟΣ ΣΚΑΡΠΑΡΙΟΥ ΑΡΤΑΣ», που πραγματοποιήθηκε στις 6/12/2026, στους Αγίους Αναργύρους Άρτας, ολοκληρώθηκε με απόλυτη επιτυχία!

Με την ένθερμη παρουσία και συμμετοχή όλων μας, κάναμε το πρώτο ουσιαστικό βήμα για να δώσουμε νέα πνοή στον τόπο μας. Κατά τη διάρκεια της συνέλευσης:
- Συζητήθηκε και εγκρίθηκε ομόφωνα το Καταστατικό του Συλλόγου.
- Υπογράφηκε η Ιδρυτική Πράξη από όλα τα ιδρυτικά μέλη.
- Συγκροτήθηκε η προσωρινή Διοικούσα Επιτροπή:
  - Πρόεδρος: ΚΟΥΤΣΟΥΚΗΣ Βασίλειος του Αθανασίου
  - Αντιπρόεδρος: ΜΑΚΡΗΣ Σωτήριος του Ανδρέα
  - Γενικός Γραμματέας: ΚΑΤΣΟΥΔΑΣ Σπυρίδων του Χαριλάου
  - Ταμίας: ΚΟΥΤΣΟΥΚΗ Ευθυμία του Αθανασίου
  - Μέλος: ΚΟΝΙΑΡΗ Κυριακή του Σπυρίδωνος
- Συγκεντρώθηκαν χρήματα για την κάλυψη των πρώτων αναγκαίων εξόδων σύστασης (αμοιβή δικηγόρου, παράβολα, δημοσιεύσεις κ.λπ.).
- Συζητήθηκαν θέματα και κατατέθηκαν προτάσεις που αφορούν τις μελλοντικές δράσεις του συλλόγου.

Με το πέρας της συνέλευσης, η συνάντηση συνεχίστηκε σε κοντινό κέντρο στους Αγίους Αναργύρους σε ιδιαίτερα θερμό κλίμα.

Με εκτίμηση,
Η Προσωρινή Διοικούσα Επιτροπή`;
                copyToClipboard(text);
            });

        }


(()=>{
const get=id=>document.getElementById(id);
/* Το δέντρο των Κουτσουκαίων: [όνομα, έτος γέννησης, σύζυγος, σημείωση, γονέας] */
const clan=[
 ['Θανάσης', 1836, 'α΄ Ελ. Νταραγιάννη, β΄ Γάτα από τα Κάψαλα', '', -1],
 ['Νάσιος', 1838, 'Δημ. Μακρή', '', -1],
 ['Νίκος', 1859, 'Ελένη Γ. Πλακιά', '', 0],
 ['Δημήτρης', 1876, 'Κων/νιά Ιω. Μήτσιου', '', 0],
 ['Φώτης', 1879, 'Βασ. Σερδενέ, Τετράκωμο', '', 0],
 ['Βασίλης', 1885, 'Κων/νιά Σπ. Τλούπα', '', 0],
 ['Κώστας', '', 'Σαββ. Χρ. Διαμάντη', '', 1],
 ['Σταύρος', 1898, 'Βασ. Ηλ. Βασιλάκη, Κάψαλα', '', 2],
 ['Γιώργος', 1899, 'Σπ. Λιάπη, Καπρό', '', 2],
 ['Βασιλική', 1904, 'Θαν. Κουρεμένος, Καπρό', '', 2],
 ['Αποστόλης', 1907, 'Ευθ. Χονδρού, Καπρό', '', 2],
 ['Κώστας', 1910, 'Ευφ. Παντούλα, Τετράκωμο', '', 2],
 ['Παναγιώτα', '', 'Αναγνώστου, Καπρό', '', 2],
 ['Θανάσης', 1905, 'Αθ. Μπουργάνη, Κάψαλα', '', 3],
 ['Γιώργος', 1906, 'Δήμητρα Μπουργάνη, Κάψαλα', '', 3],
 ['Ελένη', 1915, 'Ηλ. Ζάχος, Νεράιδα', '', 3],
 ['Χρυσαυγή', 1917, 'Θεοδόσης Γρ. Γαλάνης', '', 3],
 ['Κυριακή', 1914, 'Μιχ. Β. Κόνιαρης', '', 4],
 ['Ευαγγελή', '', 'παντρεύτηκε στο Κουρνέσι Τρικάλων', '', 5],
 ['Ουρανία', '', 'Γ. Χονδρός, Καπρό', '', 5],
 ['Κώστας', '', '', 'Εγκαταστάθηκε στη Θεσσαλία πριν από το 1915', 5],
 ['Πάνος', 1918, 'Ελένη Σωτ. Πλακιά', '', 6],
 ['Αγαθή', 1921, 'Ανδρ. Β. Κόνιαρης', '', 6]
];
const ids=clan.map((_,i)=>i),up=i=>i<0?-1:clan[i][4],kids=i=>ids.filter(j=>i>=0&&up(j)===i);
const tree=get('tree');
function card(i){
 const [name,year,mate,note]=clan[i],b=document.createElement('div');b.dataset.i=i;b.className='kin';
 const n=document.createElement('b');n.textContent=name;b.append(n);
 if(year){const y=document.createElement('i');y.textContent=year;b.append(y)}
 if(mate){const m=document.createElement('span');m.textContent=mate.startsWith('παντρ')?mate:'⚭ '+mate;b.append(m)}
 if(note){const m=document.createElement('span');m.textContent=note;b.append(m)}
 return b
}
const box=c=>{const d=document.createElement('div');d.className=c;return d};
(()=>{
 const sons=box('sons');
 ids.filter(i=>up(i)<0).forEach(i=>{const limb=box('limb'),row=box('row'),g=kids(i);limb.style.setProperty('--n',g.length);limb.append(card(i),row);
  g.forEach(j=>{const twig=box('twig'),young=box('young');young.append(...kids(j).map(card));twig.append(card(j),young);row.append(twig)});sons.append(limb)});
 tree.innerHTML='<svg aria-hidden="true"></svg>';tree.append(sons)
})();
function branches(){
 const R=tree.getBoundingClientRect();if(!R.width)return;
 const at=el=>{const r=el.getBoundingClientRect();return {x:r.left-R.left+r.width/2,t:r.top-R.top,b:r.bottom-R.top,l:r.left-R.left}};
 const mobile=matchMedia('(max-width:1000px)').matches;
 let art='<defs><g id="olive"><path d="M0 0Q15 -15 44 -13" fill="none" stroke="#766134" stroke-width="1.5"/><path fill="#506741" d="M6 -5Q7 -22 22 -28Q20 -11 6 -5M24 -12Q34 -26 49 -24Q42 -13 24 -12"/><path fill="#859057" d="M14 -9Q32 -8 36 4Q20 5 14 -9M36 -13Q49 -20 61 -12Q48 -6 36 -13"/><circle cx="10" cy="-2" r="3.5" fill="#9b432d"/><circle cx="20" cy="-14" r="3" fill="#bf773c"/></g></defs>';
 const stem=(d,w)=>{art+='<path d="'+d+'" stroke="#745130" stroke-width="'+w+'" fill="none" stroke-linecap="round"/><path d="'+d+'" stroke="#c49d59" stroke-width="'+w*.33+'" fill="none"/>'};
 const leaves=(x,y,a,k=1)=>{art+='<use href="#olive" transform="translate('+x+' '+y+') rotate('+a+') scale('+k+' '+Math.abs(k)+')"/>'};
 const node=i=>at(tree.querySelector('[data-i="'+i+'"]'));
 const side=(a,list,w)=>{ /* κλαδί στο πλάι, για παιδιά το ένα κάτω από το άλλο */
  const x=Math.min(...list.map(c=>c.l))-12,end=list[list.length-1],y=(end.t+end.b)/2;
  stem('M'+a.x+' '+(a.b-3)+' C'+a.x+' '+(a.b+16)+' '+x+' '+(a.b+4)+' '+x+' '+(a.b+26)+' L'+x+' '+(y-14)+' Q'+x+' '+y+' '+(end.l+6)+' '+y,w);
  list.slice(0,-1).forEach(c=>{const m=(c.t+c.b)/2;stem('M'+x+' '+(m-14)+' Q'+x+' '+m+' '+(c.l+6)+' '+m,w*.8)});leaves(x,a.b+20,-4,.42)
 };
 const fan=(a,list,w,k)=>{list.forEach(c=>{const h=c.t-a.b;stem('M'+a.x+' '+(a.b-4)+' C'+a.x+' '+(a.b+h*.62)+' '+c.x+' '+(c.t-h*.62)+' '+c.x+' '+(c.t+6),w)});leaves(a.x,a.b+12,6,k);leaves(a.x,a.b+12,-6,-k)};
 ids.forEach(i=>{const c=kids(i).map(node);if(!c.length)return;const a=node(i),young=up(i)>=0;if(young||mobile)side(a,c,young?2.8:4);else fan(a,c,3.8,.72)});
 tree.querySelector('svg').innerHTML=art
}
new ResizeObserver(branches).observe(tree);document.fonts&&document.fonts.ready.then(branches);
const contactForm=get('association-form');
contactForm.oninput=()=>{
 get('form-feedback').hidden=true;
 get('copy-result').textContent='';
};
contactForm.onsubmit=e=>{
 e.preventDefault();
 for(const id of ['member-name','member-contact'])get(id).value=get(id).value.trim();
 if(!contactForm.reportValidity())return;
 const [subject,name,contact,message]=['request-type','member-name','member-contact','member-message'].map(id=>get(id).value.trim());
 const body=['Προς τον Σύλλογο Σκαρπαρίου Άρτας','','Ονοματεπώνυμο — '+name,'Επικοινωνία — '+contact,'',message].join('\r\n');
 get('mail-copy').value=subject+'\n\n'+body;
 get('form-feedback').hidden=false;
 window.location.href='mailto:skarpari@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
};
get('copy-mail').onclick=async()=>{
 const field=get('mail-copy');
 try{await navigator.clipboard.writeText(field.value);get('copy-result').textContent='Το κείμενο αντιγράφηκε.'}
 catch{field.focus();field.select();get('copy-result').textContent='Επιλέξτε Αντιγραφή στη συσκευή σας.'}
};
function jump(){
 const hash=location.hash,target=get(hash.slice(1)),page=target&&target.closest('.page-section');
 if(!page)return;
 if(page.classList.contains('hidden')){switchPage(page.id.slice(5));history.replaceState(null,'',location.pathname+location.search+hash)}
 if(target.closest('details'))target.closest('details').open=true;
 requestAnimationFrame(()=>target.scrollIntoView())
}
window.addEventListener('hashchange',jump);
window.addEventListener('load',jump);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)jump()}));
})();


(()=>{
const by=id=>document.getElementById(id);
const base='https://theodoriana.com/wp-content/uploads/2007/10/';
const article='https://theodoriana.com/3022/';
const pins=[
 {label:'Το Σκαρπάρι',point:[39.41608,21.2635],ids:[0],offset:[50,-5]},
 {label:'Πέτρινα κτίσματα',point:[39.41789,21.26195],ids:[2,3],offset:[-56,-31]},
 {label:'Αχελώος',point:[39.41776,21.2654],ids:[4,5,6],offset:[24,-41]}
];
const gallery=[
 {title:'Η πλατεία με τη βρύση',kind:'photo',thumb:'flight/square.webp',full:'flight/square.webp'},
 {title:'Η Αγία Παρασκευή',kind:'photo',thumb:'photos/agia-paraskevi-small.jpg',full:'photos/agia-paraskevi.jpg'},
 {title:'Το στενό με τα πέτρινα σπίτια',kind:'photo',thumb:'photos/path-small.jpg',full:'photos/path.jpg'},
 {title:'Δημοτικό Σχολείο',kind:'photo',thumb:'photos/stone-small.jpg',full:'photos/stone.jpg'}
];
const river=[
 {title:'Αχελώος · Σκαρπάρι',kind:'video',thumb:'photos/river-poster.jpg',full:'photos/river.mp4'},
 {title:'Στις όχθες του Αχελώου',kind:'photo',thumb:'photos/river7-small.jpg',full:'photos/river7.jpg'},
 {title:'Τα νερά του Αχελώου',kind:'photo',thumb:'photos/river8-small.jpg',full:'photos/river8.jpg'}
];
gallery.push(...river,{title:'Θεοδώριανα Άρτας',kind:'video',yt:'ytLqmWCvg7M',credit:'Ελληνικός Ήλιος · 2018',place:1,thumb:'https://i.ytimg.com/vi/ytLqmWCvg7M/hqdefault.jpg'});
const recent=[
 ['path','Στενό','Στο στενό με τα πέτρινα σπίτια',[39.41612855234166, 21.262851646982046],[-70,72]],
 ['stone','Δημοτικό Σχολείο','Δημοτικό Σχολείο',[39.41684068679678, 21.262932398620954],[-40,17]],
 ['balcony','Μπαλκόνι','Τα βουνά από το μπαλκόνι',[39.41604603866601, 21.26342090481249],[70,72]],
 ['garden','Κήπος','Από τον κήπο στην απέναντι πλαγιά',[39.41608907038135, 21.263318670295018],[0,76]],
 ['petrino','Το Πέτρινο<br>Εστιατόριο','Το Πέτρινο του Αχελώου · Εστιατόριο',[39.41998963083383,21.25878756837392],[0,-59],'png'],
 ['christmas-tree','Στολισμένο<br>δέντρο','Χριστουγεννιάτικο δέντρο στο Σκαρπάρι',[39.41588888888889,21.263694444444443],[0,-64]],
 ['agia-paraskevi','Αγία Παρασκευή','Η εκκλησία της Αγίας Παρασκευής',[39.41971,21.2619],[24,-66],'jpg'],
].map(([file,label,title,point,offset,ext='jpg',more=[]])=>{
 const photo={title,point,kind:'photo',thumb:'photos/'+file+'-small.jpg',full:'photos/'+file+'.'+ext};
 pins.push({label,point,offset,ids:[gallery.length,...more]});
 gallery.push(photo);
 return photo;
});
const album=[...recent,...gallery.slice(0,8)];
const dialog=by('album-dialog'),stage=by('media-stage');
let sequence=gallery,idx=0;
function show(){
 const item=sequence[idx];
 by('album-count').textContent=(item.place?'Θεοδώριανα':'Σκαρπάρι')+'　·　'+(idx+1)+' / '+sequence.length;
 by('album-title').textContent=item.title;
 const source=by('media-source');
 source.href=item.yt?'https://www.youtube.com/watch?v='+item.yt:article;
 source.textContent=item.yt?item.credit+' · YouTube':'';
 if(item.point||river.includes(item)){
  source.href=item.full;
  source.textContent='';
 }
 clearStage();
 if(item.kind==='video'&&!item.yt){
 const video=document.createElement('video');
 video.controls=true;video.playsInline=true;video.preload='metadata';
 video.poster=item.thumb;video.src=item.full;video.title=item.title;
 stage.append(video);
 }else if(item.yt){
 const frame=document.createElement('iframe');
 frame.title=item.title;frame.allowFullscreen=true;frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
 frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.src='https://www.youtube-nocookie.com/embed/'+item.yt+'?rel=0&playsinline=1';
 stage.append(frame)
 }else{
 const pic=new Image();pic.alt=item.title;
 pic.onerror=()=>{if(!pic.isConnected)return;if(pic.getAttribute('src')!==item.thumb)pic.src=item.thumb;else stage.replaceChildren('Ανοίξτε τη φωτογραφία στην πηγή παρακάτω.')};
 pic.onload=()=>pic.classList.add('album-ready');
 pic.src=item.full;stage.append(pic)
 }
 by('next-item').disabled=by('back-item').disabled=sequence.length===1;
}
function openSet(set,i=0){sequence=set;idx=i;show();dialog.showModal()}
function move(delta){idx=(idx+delta+sequence.length)%sequence.length;show()}
by('dismiss').onclick=()=>dialog.close();
by('next-item').onclick=()=>move(1);by('back-item').onclick=()=>move(-1);
function clearStage(){
 const video=stage.querySelector('video');
 if(video)video.pause();
 stage.replaceChildren();
}
dialog.onclose=clearStage;
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
by('photo-open').onclick=()=>openSet(gallery.filter(x=>x.kind==='photo'));
by('video-open').onclick=()=>openSet(gallery.filter(x=>x.kind==='video'));
function display(kind){
 const set=album.filter(x=>kind==='all'||x.kind===kind);
 if(!by('choices'))return;by('choices').replaceChildren();
 document.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kind===kind)));
 set.forEach((item,i)=>{
 const b=document.createElement('button'),img=new Image(),label=document.createElement('span'),badge=document.createElement('b');
 b.type='button';img.alt='';img.loading='lazy';img.src=item.thumb;img.onerror=()=>img.hidden=true;
 badge.textContent=item.kind==='video'?'▶ Βίντεο':'Φωτογραφία';label.textContent=item.title;
 b.append(img,badge,label);b.onclick=()=>openSet(set,i);by('choices').append(b)
 })
}
document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>display(b.dataset.kind));
display('all');
const box=by('tour-map');
function fallback(){
 box.innerHTML='<iframe title="Χάρτης Σκαρπαρίου" src="https://www.openstreetmap.org/export/embed.html?bbox=21.257%2C39.412%2C21.271%2C39.422&amp;layer=mapnik&amp;marker=39.41608%2C21.2635"></iframe>';
 by('reset-view').textContent='Λεύκωμα';by('reset-view').onclick=()=>openSet(gallery)
}
function startMap(){
 if(!window.L){fallback();return}
 const map=L.map(box,{zoomControl:false,scrollWheelZoom:false,attributionControl:true,zoomSnap:.25});
 L.control.zoom({position:'bottomleft',zoomInTitle:'Μεγέθυνση',zoomOutTitle:'Σμίκρυνση'}).addTo(map);
 const photos=L.layerGroup().addTo(map), names=L.layerGroup(), stops=window.skarpariStops, high=16, /* οι πρώτες 16 θέσεις είναι στο βουνό, οι άλλες στο ποτάμι */ toggle=by('show-places');
 const note=L.control({position:'topleft'});
 note.onAdd=()=>{const n=L.DomUtil.create('div','local-note');n.textContent='Πατήστε ένα όνομα';return n};
 const coords=stops.map(s=>s.slice(1,3));
 const rings=window.skarpariRings.map((points,j)=>L.polygon(points,{dashArray:null,interactive:false,color:'#dc111b',weight:3,fillColor:'#ff1422',fillOpacity:.11}));
 const areas=L.layerGroup(rings).addTo(names);
 let focused=-1;
 function focusArea(j){
 focused=j;
 rings.forEach((r,k)=>r.setStyle({opacity:j<0 ? .85:j===k?1:.26,weight:j===k?4:2.5,fillOpacity:j===k ? .22:j<0 ? .11:.025}));
 markers.forEach((m,k)=>m.getElement()?.classList.toggle('selected-area',k===j))
 }
 const markers=stops.map(([name,lat,lng,alt],j)=>{
 const title=name+(alt?' ('+alt+')':'');
 const icon=L.divIcon({className:'local-name '+(j<high?'mountain':'river'),iconSize:[24,24],iconAnchor:[12,12],html:'<span>'+(j+1)+'</span> '+name});
 return L.marker([lat,lng],{icon,title,riseOnHover:true}).addTo(names).bindPopup('<strong>'+title+'</strong><br>'+stops[j][4],{autoPan:false,offset:[0,-10]})
 .on('popupopen',()=>{
 focusArea(j);map.fitBounds(rings[j].getBounds(),{paddingTopLeft:[32,176],paddingBottomRight:[50,48],maxZoom:17,animate:false})
 }).on('popupclose',()=>{if(focused===j)focusArea(-1)})
 });
 const leads=L.layerGroup().addTo(names);
 function layoutNames(){
 if(!map.hasLayer(names))return;
 leads.clearLayers();
 const W=box.clientWidth,H=box.clientHeight,cp=map.latLngToContainerPoint(center.getLatLng());
 /* πιασμένος χώρος: σημείωση, κουμπιά +/−, στοιχεία χάρτη, όνομα χωριού */
 const used=[[0,150,0,42],[0,50,H-80,H],[W-200,W,H-18,H]];
 if(names.hasLayer(center))used.push([cp.x-77,cp.x+7,cp.y-11,cp.y+11]);
 const list=markers.map((m,j)=>({m,j,n:m.getElement()})).filter(o=>o.n&&names.hasLayer(o.m)).map(o=>{o.n.style.margin='-12px 0 0 -12px';o.p=map.latLngToContainerPoint(o.m.getLatLng());o.w=o.n.offsetWidth;return o});
 const inside=o=>o.p.x>=0&&o.p.x<=W&&o.p.y>=0&&o.p.y<=H;
 const free=[],dots=list.map(o=>o.p);
 list.forEach(o=>{if(!inside(o)||o.j===focused)used.push([o.p.x-12,o.p.x-12+o.w,o.p.y-12,o.p.y+12]);else free.push(o)});
 /* υποψήφιες θέσεις για κάθε ταμπέλα· το άκρο της γραμμής είναι το πιο κοντινό σημείο της ταμπέλας */
 const cross=(p,e,q,f)=>{const d=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);return d(p,e,q)*d(p,e,f)<0&&d(q,f,p)*d(q,f,e)<0};
 const lap=(l,y,w,[a,b,c,d])=>Math.max(0,Math.min(l+w+3,b)-Math.max(l-3,a))*Math.max(0,Math.min(y+26,d)-Math.max(y-2,c));
 const clear=(p,e,[a,b,c,d])=>{for(let t=.12;t<1;t+=.11){const x=p.x+(e.x-p.x)*t,y=p.y+(e.y-p.y)*t;if(x>a&&x<b&&y>c&&y<d)return 0}return 1};
 free.forEach(o=>{
 const {p,w}=o,seen=new Set();o.c=[];
 for(let k=-14;k<=14;k++)for(const x of [p.x-12,p.x+12-w,p.x+16,p.x-16-w,p.x+40,p.x-40-w,p.x+75,p.x-75-w,4,W-w-4]){
 const y=p.y-12+k*13,l=Math.max(4,Math.min(W-w-4,x)),id=(l|0)+','+k;
 if(y<3||y+24>H-3||seen.has(id))continue;seen.add(id);
 const e={x:Math.max(l+4,Math.min(l+w-4,p.x)),y:Math.max(y+4,Math.min(y+20,p.y))},far=Math.hypot(Math.max(l-p.x,0,p.x-l-w),Math.max(y-p.y,0,p.y-y-24));
 const own=used.reduce((t,r)=>t+lap(l,y,w,r),0)*40+far*1.6+far*far*.02+Math.abs(l-p.x+12)*.02+dots.reduce((t,q)=>t+(q!==p&&q.x>l-4&&q.x<l+w+4&&q.y>y-4&&q.y<y+28?26:0),0);
 o.c.push({x:l,y,e,far,own,r:[l,l+w,y,y+24]})
 }
 o.c.sort((a,b)=>a.own-b.own);o.at=null
 });
 const price=(o,c)=>{let t=c.own;for(const q of free){if(q===o||!q.at)continue;t+=lap(c.x,c.y,o.w,q.at.r)*40;if(c.far>5&&!clear(o.p,c.e,q.at.r))t+=45;if(q.at.far>5&&!clear(q.p,q.at.e,c.r))t+=45;if(c.far>5&&q.at.far>5&&cross(o.p,c.e,q.p,q.at.e))t+=70}return t};
 for(let pass=0;pass<7;pass++){
 let moved=0;
 for(const o of free){let best=o.at,cost=o.at?price(o,o.at)-.01:Infinity;for(const c of o.c){if(c.own>=cost)break;const t=price(o,c);if(t<cost){cost=t;best=c}}if(best!==o.at){o.at=best;moved++}}
 if(!moved)break
 }
 free.forEach(({m,n,p,at})=>{
 if(!at)return;
 n.style.margin=(at.y-p.y)+'px 0 0 '+(at.x-p.x)+'px';
 if(at.far>5)L.polyline([m.getLatLng(),map.containerPointToLatLng([at.e.x,at.e.y])],{color:'#8f0d15',weight:1.5,opacity:.9,interactive:false}).addTo(leads)
 })
 }
 map.on('zoomend moveend',layoutNames);
 const center=L.marker([39.41589,21.26369],{icon:L.divIcon({className:'village-center',iconSize:[76,20],iconAnchor:[75,10],html:'Σκαρπάρι ◆'}),title:'Κέντρο Σκαρπαρίου'}).on('click',()=>by('reset-view').click());
 let mode='all';
 function selectMode(next){
 mode=next;
 for(const [id,value] of [['show-places','all'],['mountain-view','mountain'],['river-view','river'],['reset-view','village']])by(id).setAttribute('aria-pressed',String(mode===value))
 }
 const overview=()=>map.fitBounds(mode==='mountain'?coords.slice(0,high):mode==='river'?coords.slice(high):coords,{paddingTopLeft:[28,box.clientWidth<600?100:70],paddingBottomRight:box.clientWidth<600?[60,90]:[126,65],maxZoom:16,animate:false});
 function showNames(which){
 if(!map.hasLayer(names)){map.removeLayer(photos);names.addTo(map);note.addTo(map)}
 map.closePopup();map.invalidateSize();
 const single=Number.isInteger(Number(which));
 selectMode(single?'all':which);
 markers.forEach((m,j)=>{
 const visible=mode==='all'||(mode==='mountain'?j<high:j>=high);
 if(visible){names.addLayer(m);areas.addLayer(rings[j])}
 else{names.removeLayer(m);areas.removeLayer(rings[j])}
 });
 if(mode==='mountain')names.removeLayer(center);else names.addLayer(center);
 if(single)markers[which].openPopup();else overview();
 layoutNames()
 }
 by('mountain-view').onclick=()=>showNames('mountain');
 by('river-view').onclick=()=>showNames('river');
 toggle.hidden=false;toggle.onclick=()=>showNames('all');
 document.querySelectorAll('[data-stop]').forEach(a=>a.addEventListener('click',()=>showNames(a.dataset.stop)));
 const bounds=pins.map(p=>p.point);
 const reset=()=>map.fitBounds(bounds,{paddingTopLeft:[40,104],paddingBottomRight:[98,115],maxZoom:17,animate:false});
 reset();by('reset-view').onclick=()=>{map.closePopup();map.removeLayer(names);note.remove();photos.addTo(map);selectMode('village');reset()};
 const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'});
 let ok=0,errors=0;
 tiles.on('tileload',()=>ok++).on('tileerror',()=>errors++).once('load',()=>{
 if(!ok&&errors){tiles.remove();L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png',{attribution:'&copy; OpenStreetMap &copy; CARTO'}).addTo(map)}
 }).addTo(map);
 pins.forEach(({label,point,ids,offset})=>{
 const set=ids.map(i=>gallery[i]);
 const exact=!!set[0].point;
 const title=exact?set[0].title:label+' · ενδεικτική περιοχή';
 const [x,y]=offset||[0,0];
 const line=offset?'<i style="width:'+Math.hypot(x,y)+'px;transform:rotate('+Math.atan2(y,x)+'rad)"></i><em></em>':'';
 const twoLines=['Δημοτικό Σχολείο','Αγία Παρασκευή','Πέτρινα κτίσματα'].includes(label)||label.includes('<br>');
 const icon=L.divIcon({className:'village-pin'+(exact?' exact':'')+(twoLines?' two-lines':''),
 iconSize:[64,58],iconAnchor:[32-x,29-y],
 html:(offset?'<span class="anchor" style="left:'+(32-x)+'px;top:'+(29-y)+'px">'+line+'</span>':'')+
 '<span class="pin-pictures">'+set.slice(0,exact?1:2).map(x=>'<img alt="" src="'+x.thumb+'">').join('')+(set[0].kind==='video'?'<b>▶</b>':'')+'</span><span class="pin-name">'+label+'</span>'});
 const m=L.marker(point,{icon,title,keyboard:true,riseOnHover:true}).addTo(photos);
 m.getElement().setAttribute('aria-label',title+' · '+(set[0].kind==='video'?'βίντεο και δύο φωτογραφίες':set.length===1?'φωτογραφία':'δύο φωτογραφίες'));
 m.on('click',()=>exact&&set.length===1?openSet(recent,recent.indexOf(set[0])):openSet(set))
 });
 showNames('all');
 let lastWidth=box.clientWidth;
 new ResizeObserver(()=>{
 if(!box.clientWidth)return;
 map.invalidateSize({pan:false});
 if(Math.abs(box.clientWidth-lastWidth)>70){lastWidth=box.clientWidth;map.hasLayer(names)?(focused<0?overview():showNames(focused)):reset()}
 }).observe(box)
}
const lib=document.createElement('script');lib.src='neo/leaflet/leaflet.js';
lib.onload=startMap;lib.onerror=fallback;document.head.append(lib);
})();

(()=>{
const el=id=>document.getElementById('wx-'+id);
const url='https://api.open-meteo.com/v1/forecast?latitude=39.41608&longitude=21.2635&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FAthens&forecast_days=5';
const cloud='<path d="M10 28a7 7 0 0 1-1-14 10 10 0 0 1 19 2 6 6 0 0 1 0 12Z" fill="#e1e9e3"/>';
const sun='<g stroke="#b77119"><circle cx="20" cy="20" r="9" fill="#f3c265"/><path d="M20 3v4m0 26v4M3 20h4m26 0h4M8 8l3 3m18 18 3 3M8 32l3-3m18-18 3-3"/></g>';
const moon='<path d="M25 5a15 15 0 1 0 10 21A15 15 0 0 1 25 5Z" fill="#e5c27e"/>';
function condition(c,day=true){
 const sky=day?sun:moon;
 if(c===0)return ['Αίθριος',sky];
 if(c===1||c===2)return [c===1?'Σχεδόν αίθριος':'Λίγες νεφώσεις','<g transform="translate(11 -1) scale(.7)">'+sky+'</g>'+cloud];
 if(c===3)return ['Συννεφιά',cloud];
 if(c===45||c===48)return ['Ομίχλη','<path d="M5 11h24M11 17h24M4 23h26M10 29h23"/>'];
 if(c>=95)return ['Καταιγίδα',cloud+'<path d="M21 21l-7 10h6l-2 7 9-12h-7Z" fill="#e7ad45"/>'];
 if((c>=71&&c<=77)||c===85||c===86)return ['Χιονόπτωση',cloud+'<path d="M10 33h.1m6 3h.1m6-4h.1m6 4h.1" stroke-width="4"/>'];
 return [c===66||c===67||c===56||c===57?'Παγωμένη βροχή':c<60?'Ψιλόβροχο':c>=80?'Μπόρες':'Βροχή',cloud+'<path d="M13 31l-2 5m10-5-2 5m10-5-2 5" stroke="#417797"/>']
}
function icon([name,art]){
 return '<svg viewBox="0 0 40 40" role="img" aria-label="'+name+'" fill="none" stroke="#3c5f82" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><title>'+name+'</title>'+art+'</svg>'
}
const days=['Κυρ','Δευ','Τρί','Τετ','Πέμ','Παρ','Σάβ'];
function render({current:c,daily:d}){
 if(![c.temperature_2m,c.apparent_temperature,c.relative_humidity_2m,c.wind_speed_10m,c.weather_code,c.is_day].every(Number.isFinite)||d.time.length!==5||!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(c.time))throw Error();
 const now=condition(c.weather_code,c.is_day),round=Math.round;
 const forecast=d.time.map((date,i)=>{
 const day=new Date(date+'T12:00:00Z'),hi=d.temperature_2m_max[i],lo=d.temperature_2m_min[i],code=d.weather_code[i];
 if(![+day,hi,lo,code].every(Number.isFinite))throw Error();
 return '<div role="listitem">'+(i?days[day.getUTCDay()]+' '+day.getUTCDate():'Σήμερα')+icon(condition(code))+'<b title="Μέγιστη">'+round(hi)+'°</b> <span title="Ελάχιστη">'+round(lo)+'°</span></div>'
 }).join('');
 el('days').innerHTML=forecast;
 el('now').innerHTML='<div>'+icon(now)+'<strong>'+round(c.temperature_2m)+'°C</strong></div><div><b>'+now[0]+'</b><span>Αίσθηση '+round(c.apparent_temperature)+'°C · Υγρασία '+round(c.relative_humidity_2m)+'%</span><span>Άνεμος '+round(c.wind_speed_10m)+' χλμ./ώρα</span></div>';
 el('time').textContent='Εκτίμηση για '+c.time.slice(8,10)+'/'+c.time.slice(5,7)+' · '+c.time.slice(11)+' ώρα Ελλάδας';
 document.getElementById('top-temp').textContent=round(c.temperature_2m)+'°';el('data').hidden=false;el('status').textContent='';
}
let last=0;
async function update(){
 if(el('refresh').disabled)return;
 el('refresh').disabled=true;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
 try{
 const res=await fetch(url,{signal:controller.signal,credentials:'omit'});
 if(!res.ok)throw Error();
 render(await res.json());last=Date.now();
 }catch{
 if(!last||Date.now()-last>3600000){el('data').hidden=true;el('time').textContent=''}
 el('status').textContent=el('data').hidden?'Ο καιρός δεν είναι διαθέσιμος αυτή τη στιγμή. Δοκιμάστε ξανά.':'Η ανανέωση απέτυχε. Εμφανίζεται η προηγούμενη πρόγνωση.';
 }finally{clearTimeout(timer);el('refresh').disabled=false}
}
el('refresh').onclick=update;
const refresh=()=>{if(!document.hidden&&Date.now()-last>=900000)update()};
setInterval(refresh,60000);document.addEventListener('visibilitychange',refresh);update();
})();

(()=>{
const by=id=>document.getElementById('wd-'+id);
const sources=[
 ['Σκαρπάρι · Δ. Στεργιούλης','https://theodoriana.com/3022/'],
 ['Κυψέλη Άρτας · Ντοπιολαλιά','https://kypseliartas.gr/ντοπιολαλιά/'],
 ['Θεοδώριανα · Δ. Στεργιούλης','https://theodoriana.com/wp-content/uploads/2015/05/glosikadaneia.pdf#page=']
];
const bank=[
 ['χειμαδιά','Μέρη όπου περνούσαν τον χειμώνα','Αποθήκες για το σανό','Μονοπάτια για τις κορφές','Στο Σκαρπάρι κατέβαιναν τον χειμώνα οικογένειες από τα Θεοδώριανα, γιατί εκεί το κρύο ήταν ηπιότερο.',0],
 ['κατεβασιές','Ορμητικά νερά που κατεβαίνουν','Μετακινήσεις κοπαδιών','Απότομες κατηφόρες','Όταν φούσκωνε ο Γκούρας τον χειμώνα, το πέρασμα προς το Σκαρπάρι γινόταν αδιάβατο.',0],
 ['π’νάου','Πεινάω','Πονάω','Περνάω','Χάνεται ο άτονος ήχος «ει» και το τελικό «ω» ακούγεται σαν «ου».',1],
 ['μπλάρ’','Μουλάρι','Κριάρι','Μοσχάρι','Στη λέξη «μουλάρι» χάνονται φωνήεντα και δίπλα στο μ ακούγεται π.',1],
 ['σ’κώνουμι','Σηκώνομαι','Σκεπάζομαι','Σκύβω','Αν ξαναβάλεις το «η» μετά το σ, ακούς πιο εύκολα το «σηκώνομαι».',1],
 ['μπσός','Μισός','Ψηλός','Σκυφτός','Από το «μισός» χάνεται το άτονο ι και ανάμεσα στο μ και στο σ μπαίνει π.',1],
 ['δάχ’λα','Δάχτυλα','Δαχτυλίδια','Δαγκώματα','Εδώ λείπει το «τυ» από τη μέση της λέξης.',1],
 ['λέμαν','Λέγαμε','Λέμε','Λέγατε','Στον παρατατικό χάνεται το «γα» και ακούγεται η κατάληξη «μαν».',1],
 ['ζιουμπερέκι','Το μάνταλο της πόρτας','Το χερούλι του κουβά','Το κλειδί της κασέλας','Το τραβάς για να ασφαλίσεις την πόρτα. Είναι ένας μεταλλικός σύρτης.',2,5],
 ['γριντιά','Το δοκάρι της στέγης','Το κατώφλι του σπιτιού','Η πέτρα της αυλής','Κρατά τη σκεπή και συχνά ήταν φτιαγμένη από ξύλο κέδρου.',2,5],
 ['ζέφκι','Το γλέντι','Το παζάρι','Το παράπονο','Όταν η παρέα το ρίχνει στη διασκέδαση, έχει ζέφκι.',2,5],
 ['καρδάρι','Δοχείο για το άρμεγμα','Κουδούνι του κοπαδιού','Ραβδί του βοσκού','Εκεί μάζευαν το γάλα την ώρα που άρμεγαν. Το έφτιαχναν από ξύλο.',2,6],
 ['κατσιούλα','Η κουκούλα','Η ποδιά','Η μάλλινη κάλτσα','Είναι το μέρος του πανωφοριού που ανεβάζεις στο κεφάλι όταν βρέχει.',2,6],
 ['λακριντί','Η κουβέντα','Το μοιρολόι','Το νανούρισμα','Αν πιάσαμε το λακριντί, καθίσαμε να τα πούμε.',2,7],
 ['κουρκούλι','Στρογγυλεμένη πέτρα','Ξερό κλαδί','Άγουρο καρύδι','Μια λεία κροκάλα, σαν αυτές που συναντάς στην όχθη του Αχελώου.',2,7],
 ['μπλέτσι','Κολοκυθόπιτα','Ψωμί από καλαμπόκι','Γλυκό με καρύδια','Στην τοπική συνταγή το κολοκύθι σμίγει με τυρί και η πίτα ψήνεται χωρίς φύλλο.',2,8],
 ['μπχαρί','Η καμινάδα','Το προσάναμμα','Η στάχτη','Από εκεί βγαίνει έξω ο καπνός του τζακιού.',2,8]
];
function source(link,q){link.textContent=''}
for(const q of [...bank].sort((a,b)=>a[0].localeCompare(b[0],'el'))){
 const box=document.createElement('div'),word=document.createElement('dt'),meaning=document.createElement('dd'),link=document.createElement('small');
 word.textContent=q[0];meaning.textContent=q[1]+'. '+q[4];source(link,q);
 meaning.append(link);box.append(word,meaning);by('list').append(box)
}
function mix(a){
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
let pools,round,index,results;
const opts=by('options'),title=by('term'),note=by('feedback'),link=by('source'),next=by('next');
function start(){
 if(!pools||!pools[0].length)pools=sources.map((_,i)=>mix(bank.filter(q=>q[5]===i)));
 round=mix(pools.flatMap((p,i)=>p.splice(0,i+1)));index=0;results=[];show()
}
function progress(){
 by('score').textContent='Σκορ '+results.filter(Boolean).length+' / '+round.length;
 by('steps').replaceChildren(...round.map((_,i)=>{
 const s=document.createElement('i');s.className=i<results.length?(results[i]?'correct':'miss'):i===index?'current':'';return s
 }))
}
function show(){
 opts.replaceChildren();note.textContent='';link.hidden=true;next.hidden=true;progress();
 if(index===round.length){
 const missed=round.filter((_,i)=>!results[i]);
 by('count').textContent='Τέλος γύρου';
 title.textContent=missed.length?'Σωστές απαντήσεις · '+(round.length-missed.length)+' / '+round.length:'Έξι στα έξι!';
 note.textContent=missed.length?'Για να τις θυμάσαι — '+missed.map(q=>q[0]+' → '+q[1].toLocaleLowerCase('el')).join(' · '):'Μπράβο! Τα βρήκες όλα.';
 next.textContent='Νέος γύρος';next.hidden=false;return
 }
 const q=round[index];by('count').textContent='Λέξη '+(index+1)+' από '+round.length;title.textContent='«'+q[0]+'»';
 mix(q.slice(1,4)).forEach((answer,i)=>{
 const b=document.createElement('button');b.type='button';b.dataset.key='ΑΒΓ'[i];b.textContent=answer;
 b.onclick=()=>{
 if(results.length!==index)return;
 const ok=answer===q[1];results.push(ok);
 for(const btn of opts.children){
 btn.disabled=true;
 if(btn.textContent===q[1]){btn.classList.add('correct');btn.dataset.key='✓'}
 else if(btn===b){btn.classList.add('miss');btn.dataset.key='×'}
 }
 progress();note.textContent=(ok?'Σωστά! ':'Η σωστή απάντηση είναι «'+q[1]+'». ')+q[4];
 source(link,q);link.hidden=false;next.textContent=index===round.length-1?'Δες το αποτέλεσμα':'Επόμενη λέξη';next.hidden=false;next.focus({preventScroll:true})
 };opts.append(b)
 })
}
next.onclick=()=>{if(index===round.length)start();else{index++;show()}title.focus({preventScroll:true});by('count').scrollIntoView({block:'nearest'})};
start();
})();


(()=>{
 const by=id=>document.getElementById(id);
 const dialog=by('christmas-dialog');
 const items=Array.from(document.querySelectorAll('[data-christmas-photo]')).sort((a,b)=>Number(a.dataset.christmasPhoto)-Number(b.dataset.christmasPhoto));
 let index=0;
 function show(){
  const item=items[index].querySelector('img');
  by('christmas-dialog-count').textContent='Στολισμός Δένδρου · '+(index+1)+' / '+items.length;
  const pic=by('christmas-dialog-img');
  pic.src=item.src;pic.alt=item.alt;
  by('christmas-dialog-title').textContent=item.alt;
  by('christmas-full').href=item.src;
 }
 function move(delta){index=(index+delta+items.length)%items.length;show()}
 items.forEach((item,i)=>item.addEventListener('click',()=>{index=i;show();dialog.showModal()}));
 by('christmas-prev').addEventListener('click',()=>move(-1));
 by('christmas-next').addEventListener('click',()=>move(1));
 by('christmas-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}else if(e.key==='ArrowRight'){e.preventDefault();move(1)}});
 by('copy-christmas-btn').addEventListener('click',()=>copyToClipboard(by('christmas-announcement').querySelector('h2').textContent+'\n\n'+by('christmas-copy-text').innerText));
 by('print-christmas-btn').addEventListener('click',()=>{
  document.body.classList.add('print-christmas');
  try{window.print()}finally{document.body.classList.remove('print-christmas')}
 });
})();

/* Αρχικό βίντεο: τέσσερις φωτογραφίες με πολύ ελαφριά κίνηση, η μία σβήνει μέσα στην άλλη */
(()=>{
const reel=document.querySelector('.reel'),btn=document.querySelector('.reel-btn');if(!reel)return;
const still=reel.querySelector('img'),V=[...reel.querySelectorAll('video')],tall=matchMedia('(max-aspect-ratio:4/5)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,thrifty=!!(navigator.connection||{}).saveData;
const N=4,FADE=1500,ver='?v=1';let cur=0,on=0,paused=false,seen=true,fading=false,photos=0,timer=0;
const src=i=>'neo/'+(tall.matches?'t':'w')+(i%N+1)+'.mp4'+ver;
const PAUSE='<path d="M3 2h3.500v12H3zM9.500 2H13v12H9.500z"/>',PLAY='<path d="M4 1.800v12.400L14 8z"/>';
function load(v,i){v.src=src(i);v.preload='auto';v.load()}
function next(){
 if(fading)return;fading=true;
 const a=V[on],b=V[1-on];b.currentTime=0;
 b.play().then(()=>{
  b.style.zIndex=2;a.style.zIndex=1;b.style.transition='opacity '+FADE+'ms linear';b.classList.add('on');
  setTimeout(()=>{on=1-on;cur++;a.style.transition='none';a.classList.remove('on');a.pause();load(a,cur+1);fading=false},FADE+60)
 }).catch(()=>{fading=false})
}
V.forEach(v=>{
 v.muted=true;
 v.addEventListener('timeupdate',()=>{if(v===V[on]&&!fading&&v.duration&&v.currentTime>v.duration-FADE/1000-.35&&V[1-on].readyState>2)next()});
 v.addEventListener('ended',()=>{if(v===V[on]&&!fading){if(V[1-on].readyState>2)next();else V[1-on].addEventListener('canplay',next,{once:true})}})
});
/* αν ο browser δεν αφήνει βίντεο να ξεκινήσει μόνο του: οι ίδιες φωτογραφίες, μία μία */
function slides(){
 reel.classList.add('still');
 const go=()=>{if(paused||!seen)return;photos++;const n=new Image();n.alt='';n.onload=()=>{n.style.opacity=0;reel.append(n);n.offsetWidth;n.style.transition='opacity '+FADE+'ms linear';n.style.opacity=1;setTimeout(()=>{reel.querySelectorAll(':scope>img').forEach(x=>{if(x!==n)x.remove()})},FADE+60)};n.src='neo/'+(tall.matches?'t':'w')+(photos%N+1)+'.jpg'};
 timer=setInterval(go,7000)
}
function run(){
 if(timer)return;
 if(paused||!seen||document.hidden){V.forEach(v=>v.pause());return}
 const v=V[on];if(!v.src)load(v,cur);
 v.play().then(()=>{if(!v.classList.contains('on')){v.style.transition='opacity .5s';v.classList.add('on')}btn.hidden=false;if(!V[1-on].src)load(V[1-on],cur+1);if(paused||!seen)v.pause()}).catch(e=>{if(e.name==='NotAllowedError'){btn.hidden=false;slides()}})
}
if(calm||thrifty)return;
btn.onclick=()=>{paused=!paused;btn.querySelector('svg').innerHTML=paused?PLAY:PAUSE;btn.setAttribute('aria-label',paused?'Συνέχεια βίντεο':'Παύση βίντεο');reel.style.setProperty('animation-play-state',paused?'paused':'running');run()};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;run()},{threshold:.05}).observe(reel);
document.addEventListener('visibilitychange',run);
tall.addEventListener('change',()=>{V.forEach(v=>{v.pause();v.classList.remove('on');v.removeAttribute('src')});on=0;fading=false;run()});
})();
/* κεφάλαια του χωριού */
(()=>{
const all=[...document.querySelectorAll('.chapters>.shot')];
const set=(b,open)=>{b.setAttribute('aria-expanded',String(open));document.getElementById(b.getAttribute('aria-controls')).hidden=!open};
all.forEach(b=>{
 b.onclick=()=>{const open=b.getAttribute('aria-expanded')!=='true';all.forEach(x=>set(x,x===b&&open));
  if(open){const r=b.getBoundingClientRect(),p=document.getElementById(b.getAttribute('aria-controls')).getBoundingClientRect();if(p.top>innerHeight*.72||r.top<70)scrollBy({top:r.top-90,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}};
 document.getElementById(b.getAttribute('aria-controls')).querySelector('[data-close]').onclick=()=>{set(b,false);b.focus({preventScroll:true});b.scrollIntoView({block:'center'})}
})
})();
/* το μενού μένει στην κορυφή όταν κατεβαίνεις */
(()=>{
const m=document.getElementById('mast');let on=false;
const f=()=>{const h=innerHeight*.62,y=scrollY,v=on?y>180:y>Math.min(h,420);if(v!==on){on=v;m.classList.toggle('stuck',v)}};
addEventListener('scroll',f,{passive:true});document.addEventListener('pagechange',f);f()
})();
