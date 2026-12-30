/* Ανοίγει ένα παιχνίδι σε όλη την οθόνη. Για νέο παιχνίδι φτάνει ένας σύνδεσμος με class="gm-card" προς τον φάκελό του. */
(()=>{
let stage=null,from=null;
function close(){
 if(!stage)return;const s=stage;stage=null;
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 try{screen.orientation.unlock()}catch(e){}
 navigator.keyboard?.unlock?.();
 s.remove();document.documentElement.classList.remove('gm-open');from?.focus({preventScroll:true})
}
function open(link){
 from=link;stage=document.createElement('div');stage.id='gm-stage';stage.setAttribute('role','dialog');stage.setAttribute('aria-modal','true');
 const name=link.querySelector('.gm-name').textContent;stage.setAttribute('aria-label',name);
 const f=document.createElement('iframe');f.title=name;f.allow='fullscreen; autoplay';f.src=link.href;f.onload=()=>f.contentWindow?.focus();
 const b=document.createElement('button');b.type='button';b.textContent='×';b.setAttribute('aria-label','Κλείσιμο παιχνιδιού');b.onclick=()=>history.back();
 stage.append(f,b);document.body.append(stage);document.documentElement.classList.add('gm-open');
 history.pushState({game:1},'');
 const full=stage.requestFullscreen||stage.webkitRequestFullscreen;
 if(full)Promise.resolve(full.call(stage,{navigationUI:'hide'})).then(()=>{screen.orientation?.lock?.('landscape').catch(()=>{});navigator.keyboard?.lock?.(['Escape']).catch(()=>{});f.focus()}).catch(()=>{})
}
document.querySelectorAll('#games a.gm-card').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();if(!stage)open(a)}));
addEventListener('popstate',close)
})();
