const translations = {
 en: ['Support','Wishlist','The world fell silent. But people still have things to say.','Wishlist on Steam','Watch Trailer','A cozy post-apocalyptic pigeon post office game about letters, care, and connection.','Language'],
 ru: ['Поддержка','В желаемое','Мир замолчал. Но людям всё ещё есть что сказать.','В желаемое Steam','Смотреть трейлер','Уютная постапокалиптическая игра о голубиной почте, письмах, заботе и связи между людьми.','Язык'],
 'pt-BR': ['Suporte','Lista de desejos','O mundo silenciou. Mas as pessoas ainda têm o que dizer.','Lista de desejos Steam','Ver trailer','Um jogo pós-apocalíptico aconchegante sobre correio de pombos, cartas, carinho e conexões.','Idioma'],
 fr: ['Assistance','Liste de souhaits','Le monde s’est tu. Mais les gens ont encore des choses à dire.','Ajouter sur Steam','Voir la bande-annonce','Un jeu post-apocalyptique chaleureux de poste aux pigeons, de lettres, de bienveillance et de liens.','Langue'],
 de: ['Support','Wunschliste','Die Welt verstummte. Doch die Menschen haben noch etwas zu sagen.','Auf die Steam-Wunschliste','Trailer ansehen','Ein gemütliches postapokalyptisches Taubenpostspiel über Briefe, Fürsorge und Verbundenheit.','Sprache'],
 'zh-CN': ['客服支持','愿望单','世界陷入了沉寂，但人们依然有话想说。','加入 Steam 愿望单','观看预告片','一款温馨的末日后鸽子邮局游戏，关于书信、关怀与人与人之间的联系。','语言'],
 'es-ES': ['Soporte','Lista de deseos','El mundo enmudeció. Pero la gente aún tiene cosas que decir.','Añadir a deseados en Steam','Ver tráiler','Un acogedor juego posapocalíptico de correo con palomas, sobre cartas, cuidados y conexiones.','Idioma'],
 pl: ['Wsparcie','Lista życzeń','Świat zamilkł. Ale ludzie wciąż mają coś do powiedzenia.','Dodaj do listy życzeń Steam','Zobacz zwiastun','Przytulna postapokaliptyczna gra o gołębiej poczcie, listach, trosce i więziach.','Język'],
 ja: ['サポート','ウィッシュリスト','世界は静まり返った。それでも、人々には伝えたいことがある。','Steamのウィッシュリストに追加','トレーラーを見る','手紙、思いやり、人とのつながりを描く、心温まる終末世界の鳩の郵便局ゲーム。','言語']
};
const extra={
 en:['Official game website','Open on YouTube ↗','Close','Game navigation','Social media'],
 ru:['Официальный сайт игры','Открыть на YouTube ↗','Закрыть','Навигация','Социальные сети'],
 'pt-BR':['Site oficial do jogo','Abrir no YouTube ↗','Fechar','Navegação','Redes sociais'],
 fr:['Site officiel du jeu','Ouvrir sur YouTube ↗','Fermer','Navigation','Réseaux sociaux'],
 de:['Offizielle Spielwebsite','Auf YouTube öffnen ↗','Schließen','Navigation','Soziale Medien'],
 'zh-CN':['游戏官方网站','在 YouTube 上打开 ↗','关闭','游戏导航','社交媒体'],
 'es-ES':['Sitio web oficial del juego','Abrir en YouTube ↗','Cerrar','Navegación','Redes sociales'],
 pl:['Oficjalna strona gry','Otwórz na YouTube ↗','Zamknij','Nawigacja','Media społecznościowe'],
 ja:['ゲーム公式サイト','YouTubeで開く ↗','閉じる','ゲームナビゲーション','ソーシャルメディア']
};
const keys=['support','short','tag','wish','trailer','desc','language','official','external','close','navigation','socials'];
const select=document.getElementById('lang');
function setLanguage(lang){if(!Object.prototype.hasOwnProperty.call(translations,lang))lang='en';const dict=Object.fromEntries(keys.map((k,i)=>[k,[...translations[lang],...extra[lang]][i]]));document.documentElement.lang=lang;select.value=lang;document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=dict[el.dataset.i]});document.querySelectorAll('[data-label]').forEach(el=>el.setAttribute('aria-label',dict[el.dataset.label]));document.title='Post Bird — '+dict.official;document.querySelector('meta[name=description]').content=dict.desc;const frame=document.querySelector('#video iframe');if(frame)frame.title=dict.trailer;try{localStorage.setItem('post-bird-language',lang)}catch(e){}}
let initial='en';try{initial=localStorage.getItem('post-bird-language')||'en'}catch(e){}setLanguage(initial);select.addEventListener('change',()=>setLanguage(select.value));
const modal=document.getElementById('trailer-modal'), video=document.getElementById('video'), trailer=document.getElementById('trailer-link');
trailer.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||typeof modal.showModal!=='function')return;e.preventDefault();const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/iOdsgkwkc2Y?autoplay=1&rel=0';frame.title=translations[select.value][4];frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';video.replaceChildren(frame);modal.showModal();document.getElementById('close-trailer').focus();});
document.getElementById('close-trailer').addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}});modal.addEventListener('close',()=>{video.replaceChildren();trailer.focus()});
const motes=document.getElementById('motes');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<24;i++){let el=document.createElement('i');el.className='mote';el.style.setProperty('--x',((i*37+11)%100)+'%');el.style.setProperty('--y',((i*13)%53)+'%');el.style.setProperty('--s',(2+(i%3))+'px');el.style.setProperty('--duration',(7+(i%8))+'s');el.style.setProperty('--delay',(-i*.69)+'s');motes.append(el)}}
if(matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches){const scene=document.querySelector('.page');scene.addEventListener('pointermove',e=>{scene.style.setProperty('--px',((e.clientX/innerWidth-.5)*8).toFixed(2)+'px');scene.style.setProperty('--py',((e.clientY/innerHeight-.5)*6).toFixed(2)+'px')});scene.addEventListener('pointerleave',()=>{scene.style.setProperty('--px','0px');scene.style.setProperty('--py','0px')})}
