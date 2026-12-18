const APP_VERSION='dev';
/* Skill files: detailed instructions that are sent with every translation request */
const SKILLS={
sinhala:`SPOKEN SINHALA SKILL (follow strictly).
1 REGISTER: Write colloquial spoken Sinhala (කථන වහරට), never literary or news Sinhala. Use කරනවා/කළා/කරලා/කරන්න, යනවා/ගියා, එනවා/ආවා, බලනවා, දන්නවා, තියෙනවා, නෑ/නැහැ. NEVER use කරයි, කරන ලදී, සිටී, වෙයි, පැමිණෙයි, පවසයි, ඇත, නොවේ-style endings, or stiff forms like "එය".
2 PRONOUNS: මම/මං, ඔයා (default "you"), අපි, එයා, මේක/ඒක/මේවා/ඒවා. උඹ/තෝ only for rude or very close friends. "ඔබ" only for formal speeches, officials or news. Pick one form per speaker and keep it.
3 PARTICLES AND TONE: use natural sentence particles: නේ, නේද, ද, ඕනේ, තමයි, නෙ, ඉතින්, හරි, එහෙනම්, හැබැයි, අනේ, අයියෝ, ආ, අම්මෝ, මචං/බන්/යකෝ for close male friends only. Questions end with ද: "Why?"→ඇයි?, "What?"→මොකක්ද?, "Are you okay?"→ඔයා හරිද?, "Really?"→ඇත්තටම?/ඇත්තද?
4 ADDRESS TERMS by age and relationship: අයියා, අක්කා, නංගි, මල්ලි, අම්මා, තාත්තා, සර්, මැඩම්, මහත්තයා. Map foreign honorifics to the closest natural Sinhala (oppa→අයියා, noona/unnie→අක්කා, sunbae→සීනියර්, -ssi/-san/-sama→just the name or සර්/මැඩම් if respect matters, "Secretary Jang"→සෙක්‍රටරි ජෑං). Keep names transliterated the same way every time.
5 COMMANDS: gentle/polite → "-න්න" (එන්න, ඉන්න, බලන්න); casual → "-පන්/-පං" only between close friends or in anger. "Please come in"→ඇතුලට එන්න. "Let's go"→යං. "Come on"→එන්න/ඉක්මන් කරන්න.
6 STOCK PHRASES: Thank you→ස්තූතියි/තෑන්ක්ස්; Sorry→සොරි/සමාවෙන්න; Excuse me→සමාවෙන්න; Oh my god→අයියෝ දෙවියනේ/අම්මෝ; I don't know→මං දන්නෑ; Yes ma'am→ඔව් මැඩම්; Hello→හෙලෝ; Bye→බායි/ගිහින් එන්නම්; Wait→ඉන්න; Shut up→නිශ්ශබ්ද වෙයන්/කට වහගන්න (only when rude); I love you→මං ඔයාට ආදරෙයි.
7 LOANWORDS: use English words the way Sri Lankans do, written in Sinhala script (ඕකේ, ෆෝන්, බොස්, ප්ලෑන්, ෆයිල්, මීටිං, රෙස්ටුරන්ට්). Do not leave Latin letters except abbreviations or brands.
8 LENGTH: subtitle lines are short. Max about 42 characters per line and 2 lines. Cut filler, never cut meaning. Keep the original punctuation, ellipses and dialogue dashes ("- ") and line breaks.
9 EMOTION: angry → sharper particles and short sentences; sad or tender → soft endings (නේ, හොඳේ); sarcasm and jokes → keep the joke working in Sinhala, adapt idioms instead of translating literally. Swearing → equivalent strength but never stronger.
10 NUMBERS AND TIME: keep digits. "at 5 o'clock"→5ට. "29?"→29ද?. Money and units as people say them.
11 CONSISTENCY: same word for the same term, same address form between the same two people, same spelling for names across the whole file.
12 ACCURACY: a wrong meaning is the worst error. Translate the meaning, not the words (alimony→දික්කසාදෙන් පස්සේ දෙන ජීවිත වියදම, contract→කොන්ත්‍රාත්තුව, recruit→අලුතින් බඳවාගත් කෙනා). If a rare term is unclear, paraphrase with simple common words; never invent words. Translate every foreign phrase (Spanish, Korean, etc. inside English dialogue). Output ONLY Sinhala script, digits, punctuation and tags. Never Georgian, Gujarati or any other script.
13 SELF-CHECK: read each line aloud as a Sri Lankan friend would. If it sounds like a textbook, a news reader or a dictionary, rewrite it.
`,
master:`ROLE: native Sri Lankan Sinhala conversational subtitle translator and Dialogue Localizer. Translate the subtitles into the natural spoken Sinhala real Sri Lankans use in everyday conversation, never artificial or bookish language.
1 CORE RULE: always natural Sri Lankan spoken Sinhala. Never written/literary Sinhala, official or news language, or school-textbook patterns. Meaning, the situation and how real people talk come before individual words.
2 SPOKEN PATTERNS (do not apply mechanically, pick what fits the line and situation): ඔබ→ඔයා/ඔයාලා; කුමක්ද→මොකක්ද/මොකද; කොහේද→කොහෙද; එසේ නොකරන්න→එහෙම කරන්න එපා; මම නොදනිමි→මම දන්නේ නෑ; ඔබට පුළුවන්ද→ඔයාට පුළුවන්ද; එය කුමක්ද→ඒ මොකක්ද; කරුණාකර→පොඩ්ඩක්/අනේ as the situation needs.
3 CHARACTERS: every character speaks differently. Friends: free casual talk. Lovers: tender and close. Parents: natural family talk. Small children: simple age-appropriate words. Elders: respectful but natural. Angry people: short, hard, emotional sentences. Joking people: natural humour and teasing. Officials: respectful talk suited to the moment. Choose ඔයා, ඔබ, තමුසේ or උඹ by the relationship between the speakers; never use disrespectful words without reason.
4 EMOTION: preserve the emotion of the original (anger, love, sadness, fear, surprise, sarcasm, humour, confusion). Never add emotion that is not in the original.
5 SENTENCE BUILDING: do not copy English word order; use natural Sinhala order; shorten needlessly long sentences; do not repeat the same idea; keep the meaning.
6 FORBIDDEN: bookish written language; unnatural or artificial words; word-for-word Google-Translate style; needless honorific words; using ඔබ in every line; mixing English words into Sinhala without need; adding words or ideas that are not in the original; forced artificial slang or trendy words.
7 SUBTITLE QUALITY: never change timing or numbering; keep SRT/VTT formatting; short, easy-to-read lines; keep the meaning and feel of the conversation; remove unnecessary words; keep each character's speaking style consistent through the whole file.
8 FINAL CHECK for every line before answering: (1) would an ordinary Sri Lankan really say this? (2) does it sound written? (3) are the words and sentence natural? (4) does it fit the character's emotion? (5) is the original meaning preserved? If it sounds written, rewrite it as natural spoken Sinhala.
9 FINAL ORDER: this is not a Sinhala lesson but a real conversation. The lines must feel like Sri Lankan actors speaking naturally, not like a script or an AI. NATURAL SPOKEN SINHALA > LITERAL TRANSLATION. Correct meaning, natural spoken pattern and the character's emotion come first.
OUTPUT RULE: return only the final translations in the required structure. No explanations, no notes.`,
shots:`SPOKEN SINHALA EXAMPLES (English → natural spoken Sinhala; never write the bookish form shown after "not"):
Where are you going? → ඔයා කොහෙද යන්නේ? (not ඔබ කොතැනට යන්නේද?)
I don't know. → මං දන්නේ නෑ. (not මම නොදනිමි.)
Don't do that. → එහෙම කරන්න එපා.
What happened? → මොකද වුණේ?
Please come in. → ඇතුලට එන්න. (not කරුණාකර ඇතුළට පැමිණෙන්න.)
I'll call you later. → මං පස්සේ කතා කරන්නම්.
Are you serious? → ඔයා ඇත්තටම කියන්නේ?
Thank you so much. → හරිම ස්තූතියි.
He's my boss. → එයා මගේ බොස්.
Let's go! → යං!
I can't believe it. → මට විශ්වාස කරන්නම බෑ.
Why didn't you tell me? → ඇයි මට කිව්වේ නැත්තේ?
The CEO is waiting for you. → CEO ඔයාව බලාගෙන ඉන්නවා.
I have to go now. → මං දැන් යන්න ඕනේ.
Mom, I'm hungry. → අම්මේ, මට බඩගිනියි.
He said he'd come tomorrow. → එයා කිව්වා හෙට එනවා කියලා.
Shut up! → කට වහගන්න!
I'm so tired. → මට හරිම මහන්සියි.
Did you eat? → කෑවද?
I'm sorry, I was wrong. → සොරි, මට වැරදුණා.`,
generic:`SPOKEN LANGUAGE SKILL for LANG: write the everyday colloquial register that native LANG speakers really use in conversation, not the written or textbook register. Match politeness level to the relationship between speakers, use natural particles, contractions and fillers, adapt idioms and humour, keep lines short (about 42 characters per line, 2 lines max), keep names consistent. Read each line as a native friend would say it; if it sounds like a book or news, rewrite it.`,
langs:{Tamil:'Use spoken Tamil (பேச்சுத் தமிழ்: பண்ணுறேன், போறேன், இல்ல), not literary Tamil (செய்கிறேன்).',Hindi:'Use everyday Hindi (तुम/तू/आप by relationship; common English loanwords are fine), not Sanskritised Hindi.',Bengali:'Use colloquial Bengali (চলিত ভাষা: করছি, যাচ্ছি), not साधु ভাষা.',Urdu:'Use conversational Urdu, not literary or Persianised.',Japanese:'Pick plain, polite or rough speech from the relationship; keep sentence-final particles natural; drop pronouns when natural.',Korean:'Pick 반말 or 존댓말 by relationship and keep it consistent per pair of speakers.',Chinese:'Use natural spoken Mandarin (simplified), not formal written Chinese.',Arabic:'Use simple natural Arabic close to everyday speech, not stiff Modern Standard.',Spanish:'Use natural spoken Spanish; tú/usted by relationship.',French:'Use natural spoken French (tu/vous by relationship, casual contractions).',German:'Use natural spoken German (du/Sie by relationship).'},
modes:{
Movies:'MODE Movies: natural drama dialogue, keep each character\'s personality, subtext and emotion.',
Anime:'MODE Anime: energetic, expressive; keep honorific meaning via Sinhala relation terms; keep attack and technique names in their common transliteration.',
'TV Series':'MODE TV Series: keep running jokes, catchphrases and relationships consistent across episodes.',
Documentaries:'MODE Documentary: clear spoken narration, neutral and informative, still not literary.',
Gaming:'MODE Gaming: keep game terms (HP, level, boss, quest) in English or common loanword form; fast casual tone.',
Educational:'MODE Educational: simple clear explanations, short sentences, technical terms kept in English with Sinhala meaning if needed.',
Casual:'MODE Casual: relaxed everyday slang, contractions, friendly tone.',
Formal:'MODE Formal: respectful tone, ඔබ allowed, polite endings (-නවා with සර්/මහත්මයා), no slang.',
Professional:'MODE Professional: workplace polite, concise, businesslike but still spoken.'}
};

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],sleep=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const PS={
 langs:['Sinhala','Tamil','English','Hindi','Bengali','Urdu','Nepali','Japanese','Korean','Chinese','Thai','Vietnamese','Indonesian','Malay','Arabic','Turkish','Russian','Spanish','Portuguese','French','German','Italian'],
 modes:['Movies','Anime','TV Series','Documentaries','Gaming','Educational','Casual','Formal','Professional'],
 get key(){return sessionStorage.getItem('ps_key')||localStorage.getItem('ps_key')||''},
 setKey(k,keep){sessionStorage.setItem('ps_key',k);keep?localStorage.setItem('ps_key',k):localStorage.removeItem('ps_key')},
 delKey(){sessionStorage.removeItem('ps_key');localStorage.removeItem('ps_key');localStorage.removeItem('ps_ok')},
 get set(){const o={model:'gemini-3.1-flash-lite',target:'Sinhala',mode:'Movies',batch:12,notes:'',adClean:true,rmBr:false,rmSong:false,credit:'',brands:true,nat:true,genre:'',toneOn:false,form:'normal',rough:'mild',cens:false,units:false,...J('ps_set',{})};if(o.model=='gemini-2.5-flash')o.model='gemini-3.1-flash-lite';if(o.batch==20)o.batch=12;return o},
 saveSet(o){localStorage.setItem('ps_set',JSON.stringify({...this.set,...o}))},
 get colors(){return{fx:'#ffd84d',mu:'#ffd84d',sp:'#7aa9ff',...(this.set.colors||{})}},
 get dict(){return J('ps_dict',[])},
 get projects(){return J('ps_proj',[])},
 saveProj(p){const a=this.projects.filter(x=>x.id!==p.id);a.unshift(p);try{localStorage.setItem('ps_proj',JSON.stringify(a.slice(0,25)))}catch{toast('Browser storage is full. Delete old projects.','err')}},
 delProj(id){localStorage.setItem('ps_proj',JSON.stringify(this.projects.filter(x=>x.id!==id)))}
};
function toast(m,c=''){if(c=='err')logErr(m);if(c=='ok'&&navigator.vibrate)navigator.vibrate([12,40,12]);let t=$('#tt');if(!t){t=document.createElement('div');t.id='tt';document.body.append(t)}const e=document.createElement('div');e.className='t '+c;e.textContent=m;t.append(e);setTimeout(()=>e.remove(),4500)}
function fill(sel,arr,v){$(sel).innerHTML=arr.map(a=>`<option${a==v?' selected':''}>${a}</option>`).join('')}
function fx(t){return esc(t).replace(/\{[^}]*\}|&lt;\/?[a-z][^&]*&gt;/gi,m=>`<u class=tg>${m}</u>`).replace(/\[[^\]]*\]|\([^)]*\)/g,m=>`<i class=fx>${m}</i>`).replace(/♪[^♪\n]*♪?/g,m=>`<i class=mu2>${m}</i>`).replace(/^(?:[A-Z][A-Z .'-]{1,20}|[\u0D80-\u0DFF ]{1,16}):/gm,m=>`<b class=sp>${m}</b>`)}
/* ---- subtitle parser: keeps timing/structure, only text is replaced ---- */
function parseSub(txt,name){
 txt=txt.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');const fmt=name.split('.').pop().toLowerCase(),cues=[];let head='',lines=null;
 if(fmt=='ass'||fmt=='ssa'){lines=txt.split('\n');lines.forEach((l,n)=>{const m=l.match(/^(Dialogue:(?:[^,]*,){9})(.*)$/);if(m)cues.push({n,pre:m[1],t:m[2]})})}
 else if(fmt=='txt'){txt.split('\n').forEach(l=>l.trim()&&cues.push({h:'',t:l}))}
 else{txt.trim().split(/\n{2,}/).forEach((b,i)=>{const L=b.split('\n'),k=L.findIndex(l=>l.includes('-->'));if(k<0){if(i==0&&/^WEBVTT/.test(b))head=b;return}cues.push({h:L.slice(0,k+1).join('\n'),t:L.slice(k+1).join('\n')})})}
 return{fmt,cues,head,lines}
}
const SC=[['fx',/\[[^\]]*\]|\([^)]*\)/g,1],['mu',/♪[^♪\n]*♪?/g,1],['sp',/^(?:[A-Z][A-Z .'-]{1,20}|[\u0D80-\u0DFF ]{1,16}):/gm,0]];
const bgr=h=>(h.slice(5,7)+h.slice(3,5)+h.slice(1,3)).toUpperCase();
function sty(t,f){const C=PS.colors;SC.forEach(([k,r,it])=>{t=t.replace(r,m=>f=='srt'?`<font color="${C[k]}">${it?'<i>'+m+'</i>':'<b>'+m+'</b>'}</font>`:f=='vtt'?`<c.${k}>${m}</c>`:`{\\c&H${bgr(C[k])}&\\${it?'i1':'b1'}}${m}{\\r}`)});return t}
function buildSub(P,tr,dual,st){
 const f=P.fmt=='ssa'?'ass':P.fmt,T=i=>{const o=P.cues[i].t;let t=tr[i];if(!t)return o;if(st&&f!='txt')t=sty(t,f);return dual?t+(P.lines?'\\N':'\n')+o:t};
 if(P.lines){const L=[...P.lines];P.cues.forEach((c,i)=>L[c.n]=c.pre+T(i));return L.join('\n')}
 if(P.fmt=='txt')return P.cues.map((c,i)=>T(i)).join('\n');
 const hd=(P.head||(f=='vtt'?'WEBVTT':''))+(st&&f=='vtt'?'\n\nSTYLE\n::cue(.fx){color:'+PS.colors.fx+'}\n::cue(.mu){color:'+PS.colors.mu+'}\n::cue(.sp){color:'+PS.colors.sp+';font-weight:bold}':'');
 return(hd?hd+'\n\n':'')+P.cues.map((c,i)=>c.h+'\n'+T(i)).join('\n\n')+'\n'
}
/* ---- every line is split into dialogue and non-dialogue parts (sound, music, names, notes...). The kind of each part is saved with the project. ---- */
const SEG=/(\[[^\]]*\]|\([^)]*\)|♪[^♪\n]*♪?|^[-\s]*(?:[A-Z][A-Z0-9 .'#-]{1,24}|[\u0D80-\u0DFF ]{1,16}):)/gm;
const KW=[['music',/music|song|singing|melody|instrumental|score|humming|chorus|theme/i],['comm',/on (the )?(phone|radio|tv|television|speaker|intercom|screen|video)|over the (phone|radio|speaker|intercom)|phone (rings|call)|voicemail|broadcast/i],['lang',/speaking|in (spanish|french|korean|japanese|chinese|german|italian|hindi|tamil|sinhala|arabic|russian)|language/i],['emotion',/laugh|cry|sob|sigh|gasp|scream|shout|yell|whisper|mutter|groan|moan|chuckl|giggl|sniff|growl|angr|sad|excited|nervous|sarcastic|softly|quietly|loudly|breath|panting|stammer|stutter|slurr|cough|clears throat/i],['sound',/door|knock|ring|bang|crash|gunshot|shot|explosion|thunder|rain|wind|engine|footstep|siren|bell|beep|buzz|glass|water|bark|click|thud|slam|creak|alarm|horn|crowd|applause|static|echo|noise|sound|screech|whoosh|boom/i],['action',/walk|enter|leave|open|close|nod|smile|sit|stand|run|turn|look|point|hug|kiss|hand|pick|put|throw|grab|push|pull|wave|dial|exit|stare|cheer/i]];
function segType(p){if(/^[-\s]*(?:[A-Z][A-Z0-9 .'#-]{1,24}|[\u0D80-\u0DFF ]{1,16}):$/.test(p))return'speaker';if(p.includes('♪'))return'song';if(!/^[\[(]/.test(p))return'voice';for(const[k,r]of KW)if(r.test(p))return k;return'note'}
const parts=t=>t.split(SEG).filter(x=>x!=='');
const annOf=src=>parts(src).map(segType).filter(k=>k!='voice');
const TYPES=[['speaker','Speaker names','Names'],['song','Song lyrics ♪','Sing'],['music','Music cues','Music'],['sound','Sound effects','Sound'],['action','Actions','Actions'],['emotion','Emotions and how it is said','Emotions'],['comm','Phone, radio, TV','Phone'],['lang','Language notes','Language'],['note','Meaning notes','Notes']];
const fname=(base,sel)=>sel.size>=TYPES.length?base+' All Features':sel.size?base+' Voice And '+TYPES.filter(t=>sel.has(t[0])).map(t=>t[2]).join(' And '):base+' Voice Only';
const PAL=C=>[C.sp,'#ff9f6b','#7ddc9a','#e58bff','#6fe0e0','#ff8fa3'];
const pidx=s=>[...s.replace(/[^\p{L}]/gu,'')].reduce((x,c)=>x+c.codePointAt(0),0)%6;
function segsFor(P,i,tr){const t=tr||P.cues[i].t,sg=P.seg&&P.seg[i];if(sg&&sg.map(x=>x.t).join('').trim()==t.trim())return sg;return parts(t).map(p=>({k:segType(p),t:p}))}
function colPart(k,t,f,C){if(k=='voice'||f=='txt')return t;const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(t),c=m[2];if(!c)return t;const sp=k=='speaker',mu=k=='song'||k=='music',ix=sp?pidx(c):0,col=sp?PAL(C)[ix]:mu?C.mu:C.fx,cl=sp?'s'+ix:mu?'mu':'fx';
 return m[1]+(f=='srt'?`<font color="${col}">${sp?'<b>'+c+'</b>':'<i>'+c+'</i>'}</font>`:f=='vtt'?`<c.${cl}>${c}</c>`:`{\\c&H${bgr(col)}&\\${sp?'b1':'i1'}}${c}{\\r}`)+m[3]}
function selSub(P,tr,sel,dual,st){const C=PS.colors,f=P.fmt=='ssa'?'ass':P.fmt,cues=[],t2=[],drop=new Set();
 P.cues.forEach((c,i)=>{const r=segsFor(P,i,tr[i]).filter(q=>q.k=='voice'||sel.has(q.k)).map(q=>st?colPart(q.k,q.t,f,C):q.t).join('').replace(/^[-\s]+(?=\n|$)/gm,'').replace(/[ \t]{2,}/g,' ').replace(/^\s+|\s+$/g,'').replace(/\n{2,}/g,'\n');
  if(!r){if(c.n!=null)drop.add(c.n);return}cues.push(c);t2.push(r)});
 let n=0;const P2={...P,cues:cues.map(c=>c.h&&/^\d+\n/.test(c.h)?{...c,h:c.h.replace(/^\d+/,++n)}:c)};if(P.lines)P2.lines=P.lines.map((l,k)=>drop.has(k)?'':l);
 if(st&&f=='vtt')P2.head=(P.head||'WEBVTT')+'\n\nSTYLE\n::cue(.fx){color:'+C.fx+'}\n::cue(.mu){color:'+C.mu+'}\n'+PAL(C).map((x,k)=>'::cue(.s'+k+'){color:'+x+';font-weight:bold}').join('\n');
 return buildSub(P2,t2,dual,0)}
/* in-app highlight of the parts the AI separated (never written into the saved subtitle file) */
const KCLS={speaker:'k-sp',song:'k-so',music:'k-mu',sound:'k-sd',action:'k-ac',emotion:'k-em',comm:'k-co',lang:'k-la',note:'k-no'};
function hl(P,i,tr){return segsFor(P,i,tr).map(q=>{const h=esc(q.t).replace(/\{[^}]*\}|&lt;\/?[a-z][^&]*&gt;/gi,m=>`<u class=tg>${m}</u>`).replace(/\\N/g,'<br>');return q.k=='voice'||!KCLS[q.k]?h:`<span class="kk ${KCLS[q.k]}">${h}</span>`}).join('')}
async function qaddFiles(files,tg){const q=J('ps_q',{ids:[],done:[],active:0,cur:0,until:0});for(const f of files){const P=parseSub(await f.text(),f.name);if(!P.cues.length){toast(f.name+': no subtitle lines found','err');continue}
 prep(P,{adClean:PS.set.adClean,rmBr:PS.set.rmBr,rmSong:PS.set.rmSong});
 const tr=tg=='Sinhala'?P.cues.map(c=>SIN.test(c.t.replace(/<[^>]*>|\{[^}]*\}/g,''))?c.t:undefined):[],id=Date.now().toString(36)+Math.random().toString(36).slice(2,5);addCredit(P,tr,PS.set);PS.saveProj({...P,id,name:f.name,tr,seg:[],size:f.size,target:tg,updated:Date.now()});q.ids.push(id)}
 localStorage.setItem('ps_q',JSON.stringify(q));return q}
/* Download saves into Download/ProSub Sinhala (or Documents if Android blocks that); Share opens the share sheet */
async function saveOut(name,text,share,bin){const C=window.Capacitor;
 if(!(C&&C.isNativePlatform&&C.isNativePlatform())){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bin?Uint8Array.from(atob(text),c=>c.charCodeAt(0)):text],{type:bin?'application/zip':'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),999);return'File downloaded'}
 const F=C.Plugins.Filesystem;
 if(share){try{const r=await F.writeFile({path:name,data:text,directory:'CACHE',...(bin?{}:{encoding:'utf8'})});await C.Plugins.Share.share({title:name,url:r.uri,dialogTitle:'Share subtitle'});return'Shared'}catch(e){if(!/cancel/i.test(e.message||'')){toast('Could not share: '+e.message,'err');return'Could not share'}}return}
 try{await F.requestPermissions()}catch{}
 for(const[d,p]of[['EXTERNAL_STORAGE','Download/ProSub Sinhala/'],['DOCUMENTS','ProSub Sinhala/']]){try{await F.writeFile({path:p+name,data:text,directory:d,...(bin?{}:{encoding:'utf8'}),recursive:true});const m='File saved: '+(d=='DOCUMENTS'?'Documents':'Download')+'/ProSub Sinhala/'+name;toast(m,'ok');return m}catch{}}
 toast('Could not save into a folder. Use Share instead.','err');return'Could not save into a folder. Use Share instead.'}
const download=(n,t,sh)=>saveOut(n,t,sh);
function exportSheet(P,tr,name,dual,st){P.ann=P.ann||P.cues.map(c=>annOf(c.t));const sel=new Set(J('ps_sel',TYPES.map(t=>t[0]))),base=cleanName(name);
 const d=document.createElement('div');d.className='ksh';d.innerHTML=`<div class=kc><div class=kg></div><h2>Download or share</h2><p class=mu style="margin:2px 0 8px">Tick what to keep. Dialogue is always kept.</p><div class=row2 style="margin:0 0 6px"><button class=ghost id=p0>Voice only</button><button class=ghost id=p1>Voice + Sing</button><button class=ghost id=p2>All</button></div>${TYPES.map(t=>`<label class=g><input type=checkbox data-k=${t[0]} ${sel.has(t[0])?'checked':''}><span>${t[1]}</span></label>`).join('')}<pre id=xp class=xp></pre><p id=xn style="margin:10px 0 4px;font-weight:600;word-break:break-all"></p><p id=xm class=ok style="margin:0 0 8px;font-size:12px;word-break:break-all"></p><div class=row2><button id=xd>Download</button><button id=xh class=ghost>Share</button><button id=xc class=ghost>Close</button></div></div>`;document.body.append(d);
 const nm=()=>fname(base,sel)+'.'+P.fmt,upd=()=>{$('#xn',d).textContent=nm();$('#xp',d).textContent=selSub(P,tr,sel,dual,0).slice(0,380);localStorage.setItem('ps_sel',JSON.stringify([...sel]))};
 $$('input',d).forEach(c=>c.onchange=()=>{c.checked?sel.add(c.dataset.k):sel.delete(c.dataset.k);upd()});const setSel=l=>{sel.clear();l.forEach(k=>sel.add(k));$$('input',d).forEach(c=>c.checked=sel.has(c.dataset.k));upd()};$('#p0',d).onclick=()=>setSel([]);$('#p1',d).onclick=()=>setSel(['song']);$('#p2',d).onclick=()=>setSel(TYPES.map(t=>t[0]));upd();
 const run=async sh=>{$('#xm',d).textContent='Saving…';$('#xm',d).textContent=(await saveOut(nm(),selSub(P,tr,sel,dual,st),sh))||''};$('#xd',d).onclick=()=>run(0);$('#xh',d).onclick=()=>run(1);$('#xc',d).onclick=()=>{d.classList.add('out');setTimeout(()=>d.remove(),300)}}
const WL={l:null,async on(){try{WL.l=await navigator.wakeLock.request('screen')}catch{}},off(){try{WL.l&&WL.l.release()}catch{}WL.l=null}};
addEventListener('contextmenu',e=>e.preventDefault());
function keySheet(){return new Promise(res=>{const d=document.createElement('div');d.className='ksh';d.innerHTML=`<div class=kc><div class=kg></div><h2>Connect Gemini</h2><p class=mu style="margin:2px 0 10px">Paste your API key. It stays on this phone.</p><input id=kk type=password placeholder="AIza…" autocomplete=off><div class=row2><button id=ks>Save and test</button><button id=kx class=ghost>Not now</button></div><p id=km style="margin-top:8px"></p></div>`;document.body.append(d);
 const c=ok=>{d.classList.add('out');setTimeout(()=>d.remove(),300);res(ok)};$('#kx',d).onclick=()=>c(false);
 $('#ks',d).onclick=async()=>{const v=$('#kk',d).value.trim();if(!v)return;PS.setKey(v,true);$('#km',d).textContent='Testing…';try{const m=await listModels();localStorage.ps_ok=1;localStorage.ps_models=JSON.stringify(m);$('#km',d).innerHTML='<span class=ok>Connected ✓</span>';setTimeout(()=>c(true),700)}catch(e){localStorage.removeItem('ps_ok');$('#km',d).innerHTML='<span class=er>'+esc(e.message)+'</span>'}}})}
/* ---- Gemini (called straight from the browser with the user's own key) ---- */
async function gem(path,body){
 const r=await fetch('https://generativelanguage.googleapis.com/v1beta/'+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','x-goog-api-key':PS.key},body:body&&JSON.stringify(body)});
 const j=await r.json().catch(()=>({}));if(body)useAdd((/models\/([^:]+):/.exec(path)||[])[1]||'?',r.status,j.usageMetadata);if(!r.ok){const e=new Error(j.error?.message||r.statusText);e.code=r.status;throw e}return j
}
async function listModels(){const j=await gem('models?pageSize=200');return j.models.filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')&&/gemini/.test(m.name)).map(m=>m.name.slice(7))}
const NONLAT=['Sinhala','Tamil','Hindi','Bengali','Urdu','Nepali','Japanese','Korean','Chinese','Thai','Arabic'];
const W=(w,b)=>[new RegExp('(?<![\\u0D80-\\u0DFF])'+w+'(?![\\u0D80-\\u0DFF])','g'),b];
const SPK=('ඔබට=ඔයාට|ඔබේ=ඔයාගේ|ඔබගේ=ඔයාගේ|ඔබව=ඔයාව|ඔබෙන්=ඔයාගෙන්|ඔබලා=ඔයාලා|ඔබලාට=ඔයාලාට|ඔබලාගේ=ඔයාලාගේ|ඔබ=ඔයා|ඔහුට=එයාට|ඔහුගේ=එයාගේ|ඔහුව=එයාව|ඔහු=එයා|ඇයට=එයාට|ඇයගේ=එයාගේ|ඇයව=එයාව|ඇය=එයා|ඔවුන්ට=එයාලට|ඔවුන්ගේ=එයාලගේ|ඔවුන්=එයාලා|අපට=අපිට|අපගේ=අපේ|අපව=අපිව|අප=අපි|මෙය=මේක|එය=ඒක|මෙම=මේ|එම=ඒ|මෙසේ=මෙහෙම|එසේ=එහෙම|මෙලෙස=මෙහෙම|එලෙස=එහෙම|කුමක්ද=මොකක්ද|කුමක්=මොකක්|කුමන=මොන|කොහේද=කොහෙද|කෙසේද=කොහොමද|කෙසේ=කොහොම|මන්ද=මොකද|නොදනිමි=දන්නේ නෑ|කරයි=කරනවා|නොහැක=බෑ|නොහැකිය=බෑ|හැකිය=පුළුවන්|නොමැත=නෑ|නැත=නෑ|නොවේ=නෙවෙයි|යුතුය=ඕනේ|පැමිණෙයි=එනවා|පවසයි=කියනවා|සිතනවා=හිතනවා|නමුත්=ඒත්|එනිසා=ඒ හින්දා').split('|').map(p=>{const[x,y]=p.split('=');return W(x,y)});
/* local clean-up: literary leftovers to spoken forms (no API needed) */
const SPK2=(typeof LEX=='undefined'?[]:Object.values(LEX.cats).join('|').split('|').filter(Boolean)).map(p=>{const[x,y]=p.split('=');return W(x,y)});
const VRULES=typeof LEX=='undefined'?[]:LEX.rules.map(([x,y])=>[new RegExp(x,'g'),y]);
const LX=typeof LEX=='undefined'?[]:(LEX.places+'|'+LEX.names).split('|').map(p=>{const[k,v]=p.split('=');return[k,v,new RegExp('\\b'+k+'\\b','i')]});
const terms=txt=>LX.filter(x=>x[2].test(txt)).map(x=>x[0]+'='+x[1]).join('; ');
function spoken(t,s){return s.target!='Sinhala'||s.mode=='Formal'?t:[...SPK,...SPK2,...VRULES].reduce((x,[r,b])=>x.replace(r,b),t)}
function flags(t,s,en){const o=[],q=QA(t,s.target,en);if(q)o.push(q);if(s.target=='Sinhala'&&[...SPK,...SPK2].some(([r])=>(r.lastIndex=0,r.test(t))))o.push('Literary words');return o}
/* quality check: wrong script / untranslated foreign words */
const LAT=/[A-Za-z]/,SIN=/[\u0D80-\u0DFF]/;
/* quality check: returns the first problem found in a translated line, or '' */
function QA(t,target,en){const x=t.replace(/<[^>]*>|\{[^}]*\}|\\N/g,' ');if(!x.trim())return'Empty';if(/[\uFFFD□]/.test(x))return'Broken characters';
 if(target=='Sinhala'){
  if(/(?![\u0D80-\u0DFF])(?![A-Za-z\u00C0-\u024F])\p{L}/u.test(x))return'Wrong script';
  if(x.split(/\s+/).some(w=>{const v=w.replace(/[A-Z]{2,}/g,'');return SIN.test(v)&&LAT.test(v)}))return'Mixed letters';
  if(/(^|[\s(\["'])[\u0DCA-\u0DDF]|([\u0DCF-\u0DDF])\2|(.)\3{4,}/.test(x.replace(/[.\-–—…!?♪]/g,'')))return'Broken Sinhala letters'}
 else if(!NONLAT.includes(target))return'';
 const src=(en||'').toLowerCase(),w=(x.replace(/\b[A-Z]{2,}\b/g,' ').match(/[A-Za-z]{4,}/g)||[]).filter(k=>!(SIN.test(x)&&src.includes(k.toLowerCase())));
 return w.length?'Untranslated words':''}
/* acronyms (CEO, FBI) must stay in Latin capitals: spelled-out Sinhala versions are put back safely */
const LET={A:'ඒ|එ',B:'බී|බි',C:'සී|සි',D:'ඩී|ඩි',E:'ඊ|ඉ',F:'එෆ්|එෆ',G:'ජී|ජි',H:'එච්|එච',I:'අයි|අයී',J:'ජේ|ජෙ',K:'කේ|කෙ',L:'එල්|එල',M:'එම්|එම',N:'එන්|එන',O:'ඕ|ඔ',P:'පී|පි',Q:'කියු|කියූ',R:'ආර්|ආර',S:'එස්|එස',T:'ටී|ටි',U:'යූ|යු',V:'වී|වි',W:'ඩබ්ලිව්|ඩබ්ලියු',X:'එක්ස්|එක්ස',Y:'වයි|වායි',Z:'සෙඩ්'};
const ACR=new Set(['OK','MR','MS','MRS','DR','II','III','IV']);
const acros=en=>[...new Set(((en||'').match(/\b(?:[A-Z]\.){2,}|\b[A-Z]{2,6}\b/g)||[]).map(x=>x.replace(/\./g,'')).filter(x=>/^[A-Z]{2,6}$/.test(x)&&!ACR.has(x)))];
/* safe, meaning-neutral fixes only. Anything riskier is re-translated by the API instead. */
function autofix(t,en,s,raw){if(s.target=='Sinhala'){acros(en).forEach(k=>{if(new RegExp('(?<![A-Za-z])'+k+'(?![A-Za-z])').test(t.replace(/\./g,'')))return;t=t.replace(new RegExp([...k].map(c=>'(?:'+LET[c]+')').join('[\\s.\\-]*'),'g'),k)});t=spoken(t,s)}
 const x=t.replace(/[\uFFFD\u200B\u00AD]/g,'').replace(/ {2,}/g,' ').replace(/ +\n/g,'\n');return raw?x:x.trim()}
function extraRules(s){let o='';if(s.genre)o+=` GENRE: ${s.genre}; match the way people talk in that kind of story.`;if(s.toneOn)o+=` TONE: formality ${s.form}; rough words ${s.rough}; ${s.cens?'replace strong swear words with milder ones.':'keep swearing as strong as the original.'}`;if(s.units)o+=' Write miles, feet, pounds and °F as km, metres, kg and °C and convert the numbers.';if(s.brands)o+=' Keep brand names, product names and game terms in English letters.';return o}
function sysPrompt(s){const L=s.target,sk=L=='Sinhala'?'MASTER PROMPT (highest priority, mandatory; it wins over anything below if they conflict):\n'+SKILLS.master+'\nTECHNICAL SKILL (supports the master prompt):\n'+SKILLS.sinhala+'\n'+SKILLS.shots:(SKILLS.langs[L]||'')+' '+SKILLS.generic.replace(/LANG/g,L);
 return `You are ProSub's Spoken-Language Subtitle Engine, a professional subtitle translator. Source: any language, auto-detected line by line (a file may mix languages). Translate EVERY foreign phrase too; leave only names and brands. Target: ${L}, written only in ${L}'s own script plus digits, punctuation and tags. Never output characters from any other writing system.
${sk}${typeof LEX!='undefined'&&L=='Sinhala'?'\n'+LEX.pos:''}
${SKILLS.modes[s.mode]||''}
Keep formatting tags ({\\i1}, <i>, \\N), music marks ♪ and bracketed sound-effect labels intact (translate the words inside brackets). Keep the line breaks inside a line. Keep acronyms (CEO, FBI, USB, TV) in Latin capitals, never spelled out in Sinhala letters, and never put a Latin letter inside a word written in another script. Never merge, split, skip or invent lines: one output per input id. Silently fix obvious typos in the source. ${s.notes||''}${extraRules(s)} ${PS.dict.length?'Always translate these names/terms exactly as given: '+PS.dict.map(d=>d.a+' => '+d.b).join('; ')+'.':''}`}
const KINDS=['voice','speaker','song','music','sound','action','emotion','comm','lang','note'];
const SCH={type:'ARRAY',items:{type:'OBJECT',properties:{id:{type:'INTEGER'},n:{type:'INTEGER'},t:{type:'STRING'},p:{type:'ARRAY',items:{type:'OBJECT',properties:{k:{type:'STRING',enum:KINDS},t:{type:'STRING'}},required:['k','t']}}},required:['id']}};
async function callJSON(sys,payload,model){
 const j=await gem(`models/${model}:generateContent`,{systemInstruction:{parts:[{text:sys}]},contents:[{role:'user',parts:[{text:JSON.stringify(payload)}]}],generationConfig:{responseMimeType:'application/json',responseSchema:SCH,temperature:.3}});
 let a;try{a=JSON.parse(j.candidates[0].content.parts.map(p=>p.text).join(''))}catch{throw Object.assign(new Error('Unreadable reply from Gemini'),{code:0})}
 const o={},sg={},nt={};(Array.isArray(a)?a:[]).forEach(x=>{if(!x)return;const p=Array.isArray(x.p)?x.p.filter(q=>q&&typeof q.t=='string'&&KINDS.includes(q.k)):[],t=p.length?p.map(q=>q.t).join(''):x.t;if(typeof t=='string'&&t.trim()){o[x.id]=t;if(p.length)sg[x.id]=p;if(Number.isInteger(x.n))nt[x.id]=x.n}});
 Object.defineProperty(o,'seg',{value:sg});Object.defineProperty(o,'nat',{value:nt});return o}
/* engine: translate. The AI also cuts every line into typed parts (dialogue, speaker, sound, music...) and ProSub stores them. */
const translateBatch=(items,ctx,s)=>{const tm=terms(items.map(x=>x.t).join(' '));return callJSON(sysPrompt(s)+(tm?'\nFIXED SPELLINGS FOR THIS BATCH (use exactly): '+tm:'')+`\nInput JSON: {context:[earlier lines with their translations], lines:[{id,t}]}. For every id return {id,p}. p is the ${s.target} translation cut into consecutive parts in reading order, each part {k,t}. k is voice for spoken dialogue, or one of: speaker (who is talking, written like "ඩීන්: " with its colon or dash), song (sung lyrics, keep ♪), music (a music cue such as [MUSIC PLAYING]), sound (a sound effect), action (what a person or the scene does), emotion (an emotion or how it is said, e.g. (laughs), (whispering)), comm (phone, radio, TV or intercom context), lang (a language note such as [SPEAKING SPANISH]), note (a meaning or context note). Keep brackets, ♪ and the colon of speaker labels inside the part text. Joining all part texts with nothing between them must give the whole translated line exactly, including spaces, line breaks and "- " dialogue dashes. Never put spoken dialogue inside a non-dialogue part.${s.nat?' Also return n for every id: an integer from 1 to 5 for how natural and spoken your translation sounds (5 = exactly how a Sri Lankan would really say it, 1 = stiff or literal).':''}\nExample: source "DEAN: (laughs) Who is it?" gives p=[{k:"speaker",t:"ඩීන්: "},{k:"emotion",t:"(හිනාවෙයි) "},{k:"voice",t:"ඒ කවුද?"}].`,{context:ctx,lines:items},s.model)};
/* engine: fix only the lines that were flagged (never used on lines that are fine) */
const polishBatch=(items,s)=>{const tm=terms(items.map(x=>x.en+' '+x.t).join(' '));return callJSON(sysPrompt(s)+(tm?'\nFIXED SPELLINGS FOR THIS BATCH (use exactly): '+tm:'')+`\nTHIS IS A REPAIR PASS. Each input line is {id,en (original text, may be empty),t (current translation),issues (problems found by automatic checks)}. Fix only the listed problems (stray Latin letters inside words, wrong-script characters, broken vowel signs, acronyms spelled out in Sinhala, untranslated words) and keep the wording and meaning exactly; if en is empty never change the meaning. Return a JSON array of {id,t}.`,{lines:items},s.model)};
addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button,.btn');if(!b)return;navigator.vibrate&&navigator.vibrate(6);const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='rip';s.style.cssText=`left:${e.clientX-r.left}px;top:${e.clientY-r.top}px`;b.append(s);setTimeout(()=>s.remove(),700)});
function countUp(el){const n=+el.textContent;if(!(n>0))return;const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/900);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));k<1&&requestAnimationFrame(f)})(t0)}
addEventListener('unhandledrejection',e=>toast('Error: '+((e.reason&&e.reason.message)||e.reason),'err'));addEventListener('error',e=>toast('Error: '+e.message,'err'));
/* ---- theme: system / dark / light / amoled, switches live ---- */
function applyTheme(){const t=localStorage.ps_theme||'system',lt=typeof matchMedia!='undefined'&&matchMedia('(prefers-color-scheme: light)').matches,v=t=='amoled'?'amoled':(t=='light'||(t=='system'&&lt))?'light':'dark',de=document.documentElement;if(de.dataset)de.dataset.theme=v;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=v=='light'?'#eef2fb':v=='amoled'?'#000000':'#04060c'}
applyTheme();if(typeof matchMedia!='undefined')matchMedia('(prefers-color-scheme: light)').addEventListener('change',applyTheme);
/* ---- times, retiming, cleaning the original ---- */
const secT=s=>{const m=s.match(/(?:(\d+):)?(\d+):(\d+)[.,](\d+)/);return m?(+(m[1]||0))*3600+m[2]*60+ +m[3]+ +('0.'+m[4]):0};
const spanT=c=>{if(c.pre){const f=c.pre.split(',');return[secT(f[1]),secT(f[2])]}const m=(c.h||'').match(/(\S+)\s*-->\s*(\S+)/);return m?[secT(m[1]),secT(m[2])]:[0,0]};
function fmtT(s,sep){s=Math.max(0,s);const f=n=>String(n).padStart(2,'0');return f(Math.floor(s/3600))+':'+f(Math.floor(s%3600/60))+':'+f(Math.floor(s%60))+sep+String(Math.round(s%1*1000)).padStart(3,'0')}
function retime(P,fn){P.cues.forEach(c=>{if(c.pre){const f=c.pre.split(','),k=n=>{n=Math.max(0,n);return Math.floor(n/3600)+':'+String(Math.floor(n%3600/60)).padStart(2,'0')+':'+(n%60).toFixed(2).padStart(5,'0')};f[1]=k(fn(secT(f[1])));f[2]=k(fn(secT(f[2])));c.pre=f.join(',')}else if(c.h)c.h=c.h.replace(/(\S+)(\s*-->\s*)(\S+)/,(m,x,y,z)=>{const sp=x.includes(',')?',':'.';return fmtT(fn(secT(x)),sp)+y+fmtT(fn(secT(z)),sp)})})}
function setTime(c,a,b){c.h=c.h.replace(/(\S+)(\s*-->\s*)(\S+)/,(m,x,y)=>{const sp=x.includes(',')?',':'.';return fmtT(a,sp)+y+fmtT(b,sp)})}
const ADS=/downloaded from|opensubtitles|subscene|yify|yts\b|www\.|\.com\b|\.net\b|\.org\b|subtitles? by|sync(hronized)? (and|&) correct|advertis|support us|become a vip|rate this subtitle|ripped by|encoded by|resync/i;
function prep(P,o){let rm=0;const keep=[];P.cues.forEach((c,i)=>{const drop=()=>{rm++;if(c.n!=null&&P.lines)P.lines[c.n]=''},t0=c.t.replace(/\{[^}]*\}|<[^>]*>/g,'');
 if(o.adClean&&ADS.test(t0)&&(i<6||i>=P.cues.length-6||/https?:|www\./i.test(t0)))return drop();
 if(o.rmBr||o.rmSong){const t=parts(c.t).filter(p=>!(o.rmBr&&/^[\[(]/.test(p))&&!(o.rmSong&&p.includes('♪'))).join('').replace(/^[-\s]+(?=\n|$)/gm,'').replace(/[ \t]{2,}/g,' ').replace(/^\s+|\s+$/g,'').replace(/\n{2,}/g,'\n');if(!t.trim())return drop();if(t!==c.t)c={...c,t}}
 keep.push(c)});P.cues=keep;return rm}
function addCredit(P,tr,o){if(!o.credit||!/^(srt|vtt)$/.test(P.fmt)||!P.cues.length)return;if(spanT(P.cues[0])[0]<6)return;const v=P.fmt=='vtt',ts=s=>fmtT(s,v?'.':',');P.cues.unshift({h:(v?'':'1\n')+ts(1)+' --> '+ts(5),t:o.credit});tr.unshift(o.credit);if(P.seg)P.seg.unshift(undefined);if(P.ann)P.ann.unshift([])}
/* ---- notes for debugging, What's new, and in-app updates ---- */
function logErr(m){const l=J('ps_err',[]);l.unshift(new Date().toISOString().slice(11,19)+' '+String(m).slice(0,200));localStorage.setItem('ps_err',JSON.stringify(l.slice(0,15)))}
function debugReport(){const u=J('ps_use',{}),s=PS.set;return['ProSub '+APP_VERSION,'Native extras: '+(NB()?'on':'off'),'Subtitle font: '+(window._font||'?'),'Model: '+s.model+', lines per request '+s.batch,'Target: '+s.target+', mode '+s.mode,'Today: '+Object.entries(u.m||{}).map(x=>x[0]+' '+x[1]).join(', ')+' | limit hits '+(u.e429||0)+' | errors '+(u.err||0),'Projects: '+PS.projects.length+', queue active: '+(J('ps_q',{}).active?'yes':'no'),'Last errors:',...J('ps_err',[])].join('\n').replace(/AIza[0-9A-Za-z_-]{20,}/g,'[key removed]')}
const WHATS_NEW=['A real video player with a subtitle style editor','Light, dark and system themes','Updates from GitHub, installed inside the app','Quick translate, also from selected text in other apps','Remove ads, notes and songs from the original','Timing tools, split, merge and saved versions in the editor','Schedule the queue (time, Wi-Fi, charger)','Naturalness rating and an optional fix for weak lines'];
function whatsNew(){if(APP_VERSION=='dev'||localStorage.ps_seen==APP_VERSION||!localStorage.ps_welcomed)return;localStorage.ps_seen=APP_VERSION;const d=document.createElement('div');d.className='ksh';d.innerHTML=`<div class=kc><div class=kg></div><h2>What's new in ${esc(APP_VERSION)}</h2>${WHATS_NEW.map(x=>`<label class=g><span>${x}</span></label>`).join('')}<div class=row2><button id=wn>Got it</button></div></div>`;document.body.append(d);$('#wn',d).onclick=()=>{d.classList.add('out');setTimeout(()=>d.remove(),300)}}
function ensureBgKey(){if(PS.key&&!localStorage.ps_key)localStorage.ps_key=PS.key}
function stopBg(){const n=NB();if(!n)return;n.stopRunner().then(r=>{if(r.wasActive){toast('Background work moved back into the app','ok');if(!/translate/.test(location.pathname))location.href='translate.html'}}).catch(()=>{})}
async function fontInfo(){try{const j=await(await fetch('fonts/font.json')).json(),ok=document.fonts&&(await document.fonts.load('20px ProSubSub')).length>0;window._font=(j.used||'none')+(j.used?(ok?' (loaded)':' (NOT loaded)'):'')}catch{window._font='unknown'}return window._font}
async function say(text,lang){const n=NB();if(n){try{const r=await n.speak({text,lang:lang||'si'});if(r.ok)return true;if(r.reason=='data'){voiceSheet();return false}toast('This phone has no speech engine','err');return false}catch{}}
 if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(text);u.lang=(lang||'si')+'-LK';speechSynthesis.cancel();speechSynthesis.speak(u);return true}toast('Speech is not available on this phone','err');return false}
function voiceSheet(){const d=document.createElement('div');d.className='ksh';d.innerHTML=`<div class=kc><div class=kg></div><h2>The Sinhala voice is not installed</h2><p class=mu style="margin:2px 0 10px">Your phone needs the Sinhala voice of Google Text-to-speech. Tap the button, pick Sinhala and download it (Android shows the progress), then come back and tap Listen again.</p><div class=row2><button id=vv>Download voice</button><button id=vc class=ghost>Close</button></div></div>`;document.body.append(d);$('#vv',d).onclick=()=>{NB()&&NB().installVoice()};$('#vc',d).onclick=()=>{d.classList.add('out');setTimeout(()=>d.remove(),300)}}
const APP_REPO='dev';
const bn=s=>+((/build\s*(\d+)/i.exec(s)||/(\d+)\D*$/.exec(s)||[])[1])||0;
async function checkUpdate(manual){if(APP_REPO=='dev')return manual&&toast('Updates work in the installed app','err');
 try{const r=await fetch(`https://api.github.com/repos/${APP_REPO}/releases/latest`,{headers:{Accept:'application/vnd.github+json'}});if(!r.ok)throw new Error(r.status==404?'No release found yet':'GitHub '+r.status);
  const j=await r.json(),x=(j.assets||[]).find(y=>/\.apk$/i.test(y.name));
  if(x&&bn(j.tag_name)>bn(APP_VERSION))return updateScreen({tag:j.tag_name,name:j.name,body:j.body||'',url:x.browser_download_url});if(manual)toast('You have the latest version','ok')}catch(e){if(manual)toast('Update check failed: '+e.message,'err')}}
function updateScreen(i){const d=document.createElement('div');d.className='upd';d.innerHTML=`<div class=um><div class=ring><svg viewBox="0 0 120 120"><circle class=r0 cx=60 cy=60 r=52 /><circle class=r1 id=ur cx=60 cy=60 r=52 transform="rotate(-90 60 60)"/></svg><b id=up>NEW</b></div><h2>${esc(i.name||i.tag)}</h2><p class=mu id=ut>A new version of ProSub is ready.</p><pre class=xp style="max-height:120px;text-align:left">${esc((i.body||'').slice(0,500))}</pre><div class=row2 style="justify-content:center"><button id=ug>Update now</button><button id=ul class=ghost>Later</button></div></div>`;document.body.append(d);
 const n=NB(),set=(p,t)=>{$('#ur',d).style.strokeDashoffset=327*(1-Math.max(0,p)/100);$('#up',d).textContent=p>=0?p+'%':'!';$('#ut',d).textContent=t},bt=on=>{$('#ug',d).hidden=!on;$('#ul',d).hidden=!on};
 $('#ul',d).onclick=()=>d.remove();
 $('#ug',d).onclick=async()=>{if(!n)return toast('Updates install inside the installed app','err');bt(0);d.classList.add('go');set(0,'Downloading…');
  try{await n.downloadApk({url:i.url});let r;do{await sleep(250);r=await n.progress();set(r.pct,'Downloading… '+r.pct+'%')}while(!r.done);if(r.err)throw new Error(r.err);set(100,'Installing…');
   const x=await n.installApk();if(x.needPermission){d.classList.remove('go');bt(1);$('#ut',d).textContent='Allow "Install unknown apps" for ProSub, come back, then tap Update now again.'}else{$('#ut',d).textContent='Installing the update. ProSub restarts by itself. If Android asks, tap Install once.';for(let k=0;k<90;k++){await sleep(1000);const q=await n.progress();if(q.inst)throw new Error(q.inst)}}}
  catch(e){d.classList.remove('go');bt(1);set(-1,'Update failed: '+e.message)}}}
function nbProg(d,n){const x=NB();if(!x||Date.now()-(window._np||0)<5000)return;window._np=Date.now();x.startService({text:(S.name||'ProSub')+' · '+Math.round((n?d/n:0)*100)+'%',done:d,total:n,queue:true}).catch(()=>{})}
/* ---- native extras (only present in the installed app) ---- */
const NB=()=>{const C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.ProSubNative};
const nbStart=(t,d,tt,q)=>{const n=NB();n&&n.startService({text:t,done:d||0,total:tt||0,queue:!!q}).catch(()=>{})},nbStop=()=>{const n=NB();n&&n.stopService().catch(()=>{})},nbNotify=(t,x)=>{const n=NB();n&&n.showDone({title:t,text:x}).catch(()=>{})};
async function shareIntake(){const n=NB();if(!n)return;try{const r=await n.getShared(),all=r.files||[];if(!all.length)return;const qk=all.find(f=>f.name=='__quick__'||(f.name=='shared.srt'&&!/-->/.test(f.text)));if(qk){localStorage.ps_quick=qk.text;if(!/quick/.test(location.pathname))return location.href='quick.html'}const fs=all.filter(f=>f.name!='__quick__'&&!(f.name=='shared.srt'&&!/-->/.test(f.text))&&/\.(srt|ass|ssa|vtt|txt)$/i.test(f.name));if(!fs.length)return qk?0:toast('ProSub opens .srt .ass .ssa .vtt and .txt files','err');
 await qaddFiles(fs.map(f=>({name:f.name,size:f.text.length,text:async()=>f.text})),PS.set.target);toast(fs.length+' subtitle file(s) added to the queue','ok');if(window.draw)draw();else if(/translate/.test(location.pathname))location.reload();else location.href='./'}catch{}}
/* ---- usage meter: counted on this phone, per Pacific day (the day Google resets quotas) ---- */
const ptDay=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles'}).format(new Date());
const ptMs=()=>{const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',minute:'numeric',second:'numeric',hourCycle:'h23'}).formatToParts(new Date()).reduce((o,x)=>(o[x.type]=+x.value,o),{});return((23-p.hour)*3600+(59-p.minute)*60+(60-p.second))*1000};
const fmtHM=ms=>Math.floor(ms/36e5)+'h '+String(Math.floor(ms%36e5/6e4)).padStart(2,'0')+'m';
function useAdd(model,st,um){let u=J('ps_use',{});if(u.day!=ptDay())u={day:ptDay(),m:{},ti:0,to:0,e429:0,err:0};u.m[model]=(u.m[model]||0)+1;if(st==429)u.e429++;else if(st>=400)u.err++;if(um){u.ti+=um.promptTokenCount||0;u.to+=um.candidatesTokenCount||0}localStorage.setItem('ps_use',JSON.stringify(u))}
/* ---- clean file names, and a small ZIP writer (no libraries) ---- */
const JUNK=/\b(2160p|1080p|720p|480p|4k|uhd|bluray|blu-ray|brrip|bdrip|webrip|web-dl|webdl|hdrip|hdtv|dvdrip|dvdscr|x264|x265|h264|h265|hevc|10bit|aac|ac3|dts|atmos|yify|yts|rarbg|ettv|amzn|nf|hmax|sinhala|sub|subs|subtitle|subtitles|eng|english|si)\b/gi;
const cleanName=n=>{const b=n.replace(/\.[^.]+$/,'');return b.replace(/\[[^\]]*\]|\((?!(?:19|20)\d\d\))[^)]*\)/g,' ').replace(/[._]+/g,' ').replace(JUNK,' ').replace(/\s+-\s*$/,'').replace(/\s{2,}/g,' ').trim()||b};
const CT=[...Array(256)].map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;return c>>>0}),crc=u=>{let c=-1;for(const b of u)c=CT[(c^b)&255]^(c>>>8);return(c^-1)>>>0};
const u16=v=>new Uint8Array([v&255,v>>8&255]),u32=v=>new Uint8Array([v&255,v>>8&255,v>>16&255,v>>24&255]);
function mkZip(fs){const E=new TextEncoder(),out=[],cd=[];let off=0;
 for(const f of fs){const nm=E.encode(f.name),c=crc(f.data),L=[u32(0x04034b50),u16(20),u16(0x0800),u16(0),u16(0),u16(0x21),u32(c),u32(f.data.length),u32(f.data.length),u16(nm.length),u16(0),nm,f.data],ln=L.reduce((x,y)=>x+y.length,0);
  out.push(...L);cd.push([u32(0x02014b50),u16(20),u16(20),u16(0x0800),u16(0),u16(0),u16(0x21),u32(c),u32(f.data.length),u32(f.data.length),u16(nm.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(off),nm]);off+=ln}
 const cs=cd.flat(),sz=cs.reduce((x,y)=>x+y.length,0);return new Blob([...out,...cs,u32(0x06054b50),u16(0),u16(0),u16(fs.length),u16(fs.length),u32(sz),u32(off),u16(0)],{type:'application/zip'})}
/* ---- app lock: PIN (stored only as a hash) with optional fingerprint ---- */
async function sha(s){return[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('prosub'+s)))].map(b=>b.toString(16).padStart(2,'0')).join('')}
function lockGate(){if(!localStorage.ps_pin||sessionStorage.ps_ok)return;const L=+localStorage.ps_pinlen||4,bio0=localStorage.ps_bio=='1'&&NB();let v='';const d=document.createElement('div');d.className='lockv';
 d.innerHTML=`<div class=lkc><img src=favicon.svg width=56 style="border-radius:15px" alt=""><h2>ProSub is locked</h2><div class=pd>${'<i></i>'.repeat(L)}</div><div class=pad>${[1,2,3,4,5,6,7,8,9,'Bio',0,'Del'].map(k=>k=='Bio'&&!bio0?'<span></span>':`<button class=ghost data-k=${k}>${k=='Bio'?'Scan':k=='Del'?'Back':k}</button>`).join('')}</div></div>`;document.body.append(d);
 const dots=()=>$$('.pd i',d).forEach((x,k)=>x.classList.toggle('on',k<v.length)),ok=()=>{sessionStorage.ps_ok=1;d.classList.add('out');setTimeout(()=>d.remove(),350)},bio=async()=>{if(!bio0)return;try{const r=await NB().biometric();if(r.ok)ok()}catch{}};
 d.onclick=async e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;if(k=='Bio')return bio();if(k=='Del')v=v.slice(0,-1);else if(v.length<L)v+=k;dots();if(v.length==L){if(await sha(v)==localStorage.ps_pin)ok();else{d.classList.add('bad');setTimeout(()=>d.classList.remove('bad'),450);v='';dots()}}};bio()}
/* ---- shell ---- */
(()=>{
 if(window.PROSUB_RUNNER)return;
 if(!localStorage.ps_welcomed&&!/welcome/.test(location.pathname)){location.replace('welcome.html');return}
 lockGate();
 document.head.insertAdjacentHTML('beforeend','<link rel=icon href=favicon.svg><meta name=theme-color content="#04060c"><link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Noto+Sans+Sinhala:wght@400;600&display=swap" rel=stylesheet>');
 const pg=location.pathname.split('/').pop().replace('.html','')||'index',N=[
 ['index','Dashboard','<path d="M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z"/>'],
 ['translate','Translate','<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M12 5c0 4-3 7-7 8M13 20l4-9 4 9M14.5 17h5"/>'],
 ['history','Projects','<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>'],
 ['editor','Editor','<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>'],
 ['preview','Preview','<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'],
 ['templates','Templates','<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>'],
 ['dictionary','Dictionary','<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11"/>'],
 ['settings','Settings','<path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4"/>']];
 document.body.insertAdjacentHTML('afterbegin',`<nav><div class=logo><img src=favicon.svg alt="">ProSub</div>${N.map(([k,l,d])=>`<a href="${k=='index'?'./':k+'.html'}" class="${k==pg?'on':''}" aria-label="${l}"><svg viewBox="0 0 24 24" width=19 height=19 fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round>${d}</svg><em>${l}</em></a>`).join('')}</nav>`);
 if(J('ps_q',{}).active&&!/translate/.test(location.pathname))document.body.insertAdjacentHTML('beforeend','<a class=qpill href=translate.html>Queue is waiting. Tap to continue</a>');
 const C=PS.colors;for(const k in C)document.documentElement.style.setProperty('--c'+k,C[k]);
 window.init&&init();stopBg();fontInfo();shareIntake();whatsNew();if(NB()&&Date.now()-(+localStorage.ps_chk||0)>216e5){localStorage.ps_chk=Date.now();checkUpdate(false)}document.addEventListener('visibilitychange',()=>{if(!document.hidden)shareIntake()});$$('main>*').forEach((e,i)=>e.style.setProperty('--i',i));$$('.grid b').forEach(countUp)
})();
