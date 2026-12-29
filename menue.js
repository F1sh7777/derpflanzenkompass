/* Menü und Lupe: auf jeder Seite gleich, rechts oben. Ohne JavaScript bleiben die alten Knöpfe stehen. */
(()=>{
const start=/(\/|index\.html)$/.test(location.pathname);
const zu=h=>(start?'':'index.html')+'#'+h;
const css=`
.top a.back,header.nav .links,.menu3{display:none!important}
.top .right3{visibility:hidden}
.pk-wort{display:inline-block;flex:none;background:#232825;color:#fff;padding:9px 13px;border-radius:999px;font:800 16px/1 Archivo,sans-serif;font-stretch:72%;text-transform:uppercase;letter-spacing:.01em;white-space:nowrap}.pk-wort span{color:#c6e36b}
.top a.logo{display:flex!important}
@media(max-width:400px){.pk-wort{font-size:13px;padding:8px 9px}}
@media(max-width:340px){.pk-wort{font-size:11px;padding:7px}}
.pk-oben{position:fixed;top:9px;right:clamp(14px,3vw,38px);z-index:70;display:flex;gap:8px;font:800 12.5px/1 Figtree,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.05em}
.pk-oben a,.pk-oben button,.pkm-zu{display:flex;align-items:center;justify-content:center;gap:8px;height:44px;min-width:44px;box-sizing:border-box;border-radius:999px;border:2px solid #2b2f2c;cursor:pointer;font:inherit;text-transform:inherit;letter-spacing:inherit}
.pk-oben a{background:#fff;color:#2b2f2c}.pk-oben button{background:#2b2f2c;color:#fff;padding:0 16px;box-shadow:0 0 0 1px #fff6}
.pk-oben i{width:14px;height:8px;border-block:2px solid currentColor;box-sizing:border-box}
.pkm{position:fixed;inset:0;z-index:80;background:#232825;color:#fff;overflow-y:auto;padding:9px clamp(14px,3vw,38px) 26px;visibility:hidden;clip-path:inset(0 0 100% 0);transition:clip-path .6s cubic-bezier(.2,.8,.2,1),visibility 0s .6s}
.pkm.auf{visibility:visible;clip-path:inset(0);transition:clip-path .6s cubic-bezier(.2,.8,.2,1)}
.pkm a{color:#fff;text-decoration:none}
.pkm-kopf{display:flex;justify-content:space-between;align-items:center;min-height:44px}
.pkm-kopf>a{font:800 18px/1 Archivo,sans-serif;font-stretch:75%;text-transform:uppercase}
.pkm-zu{background:#fff;color:#2b2f2c;border-color:#fff;padding:0 16px;font:800 12.5px Figtree,sans-serif;text-transform:uppercase}
.pkm-feld{position:relative;height:max(540px,calc(100dvh - 190px));margin:0 calc(-1*clamp(14px,3vw,38px))}
.pkm-mitte{position:absolute;left:50%;top:50%;translate:-50% -50%;margin:0;font:800 clamp(58px,9vw,150px)/.84 Archivo,sans-serif;font-stretch:68%;text-transform:uppercase;text-align:center;pointer-events:none}
.pkm-mitte span{display:block;color:#c6e36b}
.pk-ding{position:absolute;translate:-50% -50%;left:var(--x);top:var(--y);text-align:center;opacity:0;scale:.6;transition:opacity .5s,scale .6s cubic-bezier(.2,.8,.2,1)}
.pkm.auf .pk-ding{opacity:1;scale:1;transition-delay:calc(var(--i)*70ms + .2s)}
.pk-ding>i{display:block;font-style:normal;animation:schweb 6s ease-in-out infinite;animation-delay:calc(var(--i)*-1.1s);filter:drop-shadow(0 22px 20px #000a)}
.pk-ding>i>*{transition:scale .35s,rotate .35s}
.pk-ding:hover>i>*,.pk-ding:focus-visible>i>*{scale:1.1;rotate:0deg}
.pkm a:focus-visible,.pkm button:focus-visible,.pk-oben :focus-visible{outline:3px solid #c6e36b;outline-offset:4px}
@keyframes schweb{50%{translate:0 -12px}}
.pk-ding b{display:block;font:900 clamp(15px,1.7vw,24px)/1 Archivo,sans-serif;font-stretch:80%;text-transform:uppercase;letter-spacing:.02em}
.pk-buch{width:clamp(108px,11vw,170px);aspect-ratio:3/4.2;box-sizing:border-box;border-radius:4px 10px 10px 4px;rotate:-9deg;background:linear-gradient(90deg,#0d3d28 0 9%,#2f9b6c 10%,#0f5a3c 12%,#1e8a5f 60%,#176b49);box-shadow:5px 0 0 -1px #f4efe0,7px 0 0 -1px #cfc8b4,9px 2px 0 -1px #0d3d28;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:0 8px 0 18px}
.pk-ding .pk-buch b{font-size:clamp(17px,1.9vw,28px)}.pk-buch small{font:700 11px/1.3 Figtree,sans-serif;color:#c6e36b;border-top:2px solid #c6e36b;padding-top:8px}
.pk-akte{width:clamp(140px,15vw,230px);aspect-ratio:4/3;rotate:7deg;position:relative}
.pk-akte::before{content:'';position:absolute;inset:0;border-radius:4px 10px 8px 8px;background:#b8914f;clip-path:polygon(0 0,42% 0,50% 14%,100% 14%,100% 100%,0 100%)}
.pk-akte::after{content:'';position:absolute;inset:26% 0 0;border-radius:4px 4px 8px 8px;background:linear-gradient(170deg,#e6c483,#cfa764);box-shadow:0 -3px 8px #0004}
.pk-akte span{position:absolute;left:12%;right:8%;top:8%;bottom:20%;background:repeating-linear-gradient(#fdfcf7 0 9px,#c9d3da 9px 10px);rotate:-4deg}
.pk-ding .pk-akte b{position:absolute;z-index:1;left:8%;right:8%;top:50%;padding:9px 2px;background:#fffdf5;color:#222;border:1px solid #0003;rotate:-2deg;font-size:clamp(13px,1.5vw,22px)}
.pk-auge{width:clamp(130px,14vw,215px);aspect-ratio:1;border-radius:50%;position:relative;overflow:hidden}
.pk-auge img{width:100%;height:100%;object-fit:cover;scale:1.1}
.pk-ding .pk-auge b{position:absolute;left:50%;top:50%;translate:-50% -50%;white-space:nowrap;text-shadow:0 2px 6px #000,0 0 14px #000}
.pk-foto{position:relative;container-type:inline-size}.pk-foto img{width:100%;height:auto;display:block}.pk-ding .pk-foto b{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:13.5cqw;line-height:1.05}
.f-buch{width:clamp(108px,11vw,170px);rotate:-8deg}.pk-ding .f-buch b{left:12%;right:14%;top:30%;color:#f4efe0}.f-buch small{font:700 7cqw/1.25 Figtree,sans-serif;text-transform:none;color:#c6e36b;border-top:2px solid #c6e36b;margin-top:6cqw;padding-top:5cqw;text-align:center}
.f-mappe{width:clamp(122px,12.5vw,195px);rotate:6deg}.pk-ding .f-mappe b{left:7%;right:7%;top:24%;height:23%;background:#fbf9f2;color:#2b2112;border-radius:3px;box-shadow:0 2px 6px #0006;font-size:13cqw}
@media(max-width:700px){.f-mappe{width:94px}.f-siegel{width:100px}.f-buch small{display:none}}
.f-siegel{width:clamp(120px,12.5vw,190px);rotate:-8deg}.pk-ding .f-siegel b{inset:0;color:#f4efe0;font-size:14cqw}
.pk-komp{width:clamp(140px,15vw,235px);position:relative}
.pk-komp img{width:100%;height:auto;display:block;border-radius:50%}
.pk-ding .pk-komp b{position:absolute;left:50%;bottom:-6px;translate:-50% 0;white-space:nowrap;background:#1e8a5f;padding:8px 12px;border-radius:8px;rotate:-3deg}
.pk-dose2{width:clamp(96px,9.5vw,150px);position:relative;rotate:8deg;container-type:inline-size}
.pk-dose2 img{width:100%;height:auto;display:block}
.pk-ding .pk-dose2 b{position:absolute;left:7.5%;right:7.5%;top:45.5%;height:28%;display:flex;align-items:center;justify-content:center;font-size:22cqw;color:#173d2b;background:linear-gradient(90deg,#b9b6aa,#f7f5ea 22%,#fffdf4 55%,#cfccc0)}
.pk-siegel{width:clamp(120px,12.5vw,190px);aspect-ratio:1;rotate:-10deg}.pk-siegel svg{width:100%;height:100%;display:block}
.pkm-ich{display:flex;align-items:center;gap:14px;max-width:560px;margin:0 auto;padding:14px 18px;border-radius:18px;background:#ffffff14}
.pkm-ich img{width:56px;height:56px;border-radius:50%;border:3px solid #c6e36b;object-fit:cover}
.pkm-ich b{display:block;font:800 20px Archivo,sans-serif;font-stretch:75%;text-transform:uppercase}.pkm-ich small{color:#ffffffb8;font:500 14px Figtree,sans-serif}
.pkm-fuss{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 22px;margin-top:24px;font:800 12px Figtree,sans-serif;text-transform:uppercase;letter-spacing:.05em}
@media(max-width:700px){.pkm-feld{height:max(600px,calc(100dvh - 130px))}.pk-ding{left:var(--hx);top:var(--hy)}.pk-oben button{padding:0 13px}.pk-auge{width:112px}.pk-komp{width:124px}.pk-siegel{width:108px}}
@media(max-width:1100px){.groups3{display:none!important}}
.groups3{gap:clamp(16px,2.4vw,36px)!important}
@media(prefers-reduced-motion:reduce){.pk-ding>i{animation:none}.pk-ding,.pkm{transition:none!important}}
@media print{.pk-oben,.pkm{display:none}}`;
const ding=(i,name,h,x,y,hx,hy,bild)=>`<a class="pk-ding" href="${h}" aria-label="${name}" style="--i:${i};--x:${x}%;--y:${y}%;--hx:${hx}%;--hy:${hy}%"><i>${bild}</i></a>`;
const zacken=Array.from({length:48},(_,i)=>{const a=i*Math.PI/24,r=i%2?92:99;return (100+r*Math.cos(a)).toFixed(1)+','+(100+r*Math.sin(a)).toFixed(1)}).join(' ');
const lupe='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>')
document.querySelectorAll('.top .logo,header.nav>a.keep,.mtop .logo').forEach(l=>l.innerHTML='<b class="pk-wort">Pflanzen<span>kompass</span></b>');;
document.body.insertAdjacentHTML('beforeend',`<div class="pk-oben"><a href="${zu('suche')}" aria-label="Suche">${lupe}</a><button type="button" aria-expanded="false" aria-controls="pkm"><i aria-hidden="true"></i>Menü</button></div>
<div class="pkm" id="pkm" role="dialog" aria-modal="true" aria-label="Menü">
<div class="pkm-kopf"><a href="${zu('start')}">Pflanzen<span style="color:#c6e36b">kompass</span></a><button type="button" class="pkm-zu">Schließen ✕</button></div>
<div class="pkm-feld" role="navigation" aria-label="Seiten"><p class="pkm-mitte" aria-hidden="true">Pflanzen<span>kompass</span></p>
${ding(0,'Erste Schritte',zu('faq'),50,15,27,12,'<div class="pk-komp"><img src="bilder/weg-kompass.webp" alt="" loading="lazy"><b>Erste Schritte</b></div>')}
${ding(1,'Dossiers','dossiers.html',18,27,75,20,'<div class="pk-foto f-buch"><img src="bilder/menue/buch.webp" alt="" loading="lazy"><b>Dossiers<small>50 Themen mit Quellen</small></b></div>')}
${ding(2,'Aufklärung','aufklaerung.html',82,26,27,31,'<div class="pk-auge"><img src="bilder/iris.jpg" alt="" loading="lazy"><b>Aufklärung</b></div>')}
${ding(3,'Spickzettel','spickzettel.html',19,75,72,69,'<div class="pk-foto f-mappe"><img src="bilder/menue/mappe.webp" alt="" loading="lazy"><b>Spickzettel</b></div>')}
${ding(4,'Alltag','alltag.html',50,83,26,82,'<div class="pk-dose2"><img src="bilder/alltag/dose.webp" alt="" loading="lazy"><b>Alltag</b></div>')}
${ding(5,'Siegel','siegel.html',81,75,74,88,'<div class="pk-foto f-siegel"><img src="bilder/menue/siegel.webp" alt="" loading="lazy"><b>Siegel</b></div>')}
</div>
<a class="pkm-ich" href="ueber-mich.html"><img src="bilder/ich/avatar.jpg" alt="" loading="lazy"><span><b>Über mich</b><small>Wer hinter Pflanzenkompass steckt</small></span></a>
<p style="margin:14px 0 0;text-align:center;font:500 12px Figtree,sans-serif;color:#ffffffa0">Die Gegenstände im Menü sind teils KI-Bilder.</p><div class="pkm-fuss"><a href="${zu('start')}">Start</a><a href="${zu('suche')}">Suche</a><a href="${zu('impressum')}">Impressum</a><a href="${zu('datenschutz')}">Datenschutz</a><a href="${zu('haftung')}">Haftungsausschluss</a></div></div>`);
const M=document.getElementById('pkm'),K=document.querySelector('.pk-oben button'),X=M.querySelector('.pkm-zu');
const setze=o=>{if(o===M.classList.contains('auf'))return;M.classList.toggle('auf',o);K.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';if(o)setTimeout(()=>X.focus(),60);else K.focus({preventScroll:true})};
K.onclick=()=>setze(true);X.onclick=()=>setze(false);
M.addEventListener('click',e=>{if(e.target.closest('a'))setze(false)});
M.addEventListener('keydown',e=>{if(e.key==='Escape')setze(false);if(e.key!=='Tab')return;const f=[...M.querySelectorAll('a,button')],a=f[0],z=f[f.length-1];
 if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
addEventListener('pageshow',()=>setze(false));
const oben=document.querySelectorAll('.groups3 a');
const jetzt=()=>oben.forEach(a=>a.classList.toggle('cur',a.getAttribute('href')===location.hash));
addEventListener('hashchange',()=>{setze(false);jetzt()});jetzt();
// Leiste oben wie auf der Startseite (nur dort steht sie schon im HTML)
if(!start&&!document.querySelector('.groups3')){
const hier=location.pathname.split('/').pop(),ziel=[['Dossiers','dossiers.html'],['Spickzettel','spickzettel.html'],['Aufklärung','aufklaerung.html'],['Erste Schritte','index.html#faq'],['Alltag','alltag.html'],['Siegel','siegel.html']];
const nav=document.createElement('div');nav.className='pk-leiste';nav.setAttribute('role','navigation');nav.setAttribute('aria-label','Bereiche');
nav.innerHTML=ziel.map(([t,h])=>'<a href="'+h+'"'+(h===hier||(h==='dossiers.html'&&hier.startsWith('dossier-'))?' aria-current="page"':'')+'>'+t+'</a>').join('');
const st=document.createElement('style');st.textContent='.pk-leiste{position:fixed;top:9px;left:50%;transform:translateX(-50%);z-index:69;display:flex;gap:clamp(14px,2.2vw,40px);white-space:nowrap;font:800 13px/1 Figtree,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.05em}.pk-leiste a{display:flex;align-items:center;gap:7px;height:44px;color:#2b2f2c;text-decoration:none}.pk-leiste a:before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor;transform:scale(0);transition:transform .3s}.pk-leiste a:hover:before,.pk-leiste a[aria-current]:before{transform:scale(1)}@media(max-width:1020px){.pk-leiste{display:none}}@media print{.pk-leiste{display:none}}';
document.head.append(st);document.body.append(nav)}
})();

/* KI-Hinweis beim ersten Sehen (KI-Verordnung Art. 50) auf den Seiten mit erzeugten Bildern. */
if(/\/(alltag|spickzettel|siegel|dossiers)(\.html)?$/.test(location.pathname)){
const p=document.createElement('p');p.textContent='Bilder auf dieser Seite sind teils mit KI erzeugt.';
p.style.cssText='position:fixed;left:10px;bottom:10px;z-index:60;margin:0;padding:6px 10px;border-radius:999px;background:#000b;color:#fff;font:600 12px/1.3 Figtree,system-ui,sans-serif;pointer-events:none';
document.body.append(p);addEventListener('scroll',()=>p.hidden=scrollY>innerHeight,{passive:true});
}
