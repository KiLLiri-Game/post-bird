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
const keys=['support','short','tag','wish','trailer','desc','language'];
const select=document.getElementById('lang');
function setLanguage(lang){if(!Object.hasOwn(translations,lang))lang='en';document.documentElement.lang=lang;select.value=lang;document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=translations[lang][keys.indexOf(el.dataset.i)]});try{localStorage.setItem('post-bird-language',lang)}catch(e){}}
let initial='en';try{initial=localStorage.getItem('post-bird-language')||'en'}catch(e){}setLanguage(initial);select.addEventListener('change',()=>setLanguage(select.value));
