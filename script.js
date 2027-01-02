(function(){
"use strict";
var $=function(s){return document.querySelector(s)}, $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

/* ---------- loader ---------- */
setTimeout(function(){$("#loader").classList.add("done")},750);

/* ---------- i18n ---------- */
var I18N={
en:{nav_home:"Home",nav_about:"About",nav_skills:"Skills",nav_ach:"Achievements",nav_edu:"Education",nav_work:"Work",nav_contact:"Contact",badge:"👋 Welcome to my portfolio",tagline:"Full Stack Developer · PHP & MySQL · Java · Python · Building in Public",lede:"I learn by building real things — a clothing-mall inventory site, a college portal, and a career skill-gap skill that's now live and selling.",get_in_touch:"Get in Touch",read_more:"Read More",about_h:'About <span class="grad-text">Me</span>',learning_h:'What I\'m <span class="grad-text">Learning</span>',skills_h:'Technical <span class="grad-text">Skills</span>',ach_h:'Key <span class="grad-text">Achievements</span>',edu_h:'Education & <span class="grad-text">Training</span>',work_h:'My <span class="grad-text">Work</span>',interests_h:'Beyond the <span class="grad-text">Classroom</span>',contact_h:'Get In <span class="grad-text">Touch</span>',faq_h:'Frequently Asked <span class="grad-text">Questions</span>'},
hi:{nav_home:"होम",nav_about:"परिचय",nav_skills:"कौशल",nav_ach:"उपलब्धियाँ",nav_edu:"शिक्षा",nav_work:"काम",nav_contact:"संपर्क",badge:"👋 मेरे पोर्टफोलियो में स्वागत है",tagline:"वेब डेवलपमेंट · PHP और MySQL · Java · Python · खुलकर बनाना",lede:"असली चीज़ें बनाकर सीख रहा हूँ — एक क्लोदिंग-मॉल इन्वेंटरी साइट, एक कॉलेज पोर्टल, और एक करियर स्किल-गैप स्किल जो अब लाइव है और बिक रही है।",get_in_touch:"संपर्क करें",read_more:"और पढ़ें",about_h:'मेरे <span class="grad-text">बारे में</span>',learning_h:'मैं क्या <span class="grad-text">सीख रहा हूँ</span>',skills_h:'तकनीकी <span class="grad-text">कौशल</span>',ach_h:'मुख्य <span class="grad-text">उपलब्धियाँ</span>',edu_h:'शिक्षा और <span class="grad-text">प्रशिक्षण</span>',work_h:'मेरा <span class="grad-text">काम</span>',interests_h:'कक्षा के <span class="grad-text">बाहर</span>',contact_h:'संपर्क <span class="grad-text">करें</span>',faq_h:'अक्सर पूछे जाने वाले <span class="grad-text">सवाल</span>'},
gu:{nav_home:"હોમ",nav_about:"પરિચય",nav_skills:"કુશળતા",nav_ach:"સિદ્ધિઓ",nav_edu:"શિક્ષણ",nav_work:"કામ",nav_contact:"સંપર્ક",badge:"👋 મારા પોર્ટફોલિયોમાં સ્વાગત છે",tagline:"વેબ ડેવલપમેન્ટ · PHP અને MySQL · Java · Python · ખુલ્લેઆમ બનાવવું",lede:"સાચી વસ્તુઓ બનાવીને શીખી રહ્યો છું — એક ક્લોથિંગ-મોલ ઇન્વેન્ટરી સાઇટ, એક કોલેજ પોર્ટલ, અને એક કરિયર સ્કિલ-ગેપ સ્કિલ જે હવે લાઇવ છે અને વેચાઈ રહી છે.",get_in_touch:"સંપર્ક કરો",read_more:"વધુ વાંચો",about_h:'મારા <span class="grad-text">વિશે</span>',learning_h:'હું શું <span class="grad-text">શીખી રહ્યો છું</span>',skills_h:'તકનીકી <span class="grad-text">કુશળતા</span>',ach_h:'મુખ્ય <span class="grad-text">સિદ્ધિઓ</span>',edu_h:'શિક્ષણ અને <span class="grad-text">તાલીમ</span>',work_h:'મારું <span class="grad-text">કામ</span>',interests_h:'વર્ગખંડની <span class="grad-text">બહાર</span>',contact_h:'સંપર્ક <span class="grad-text">કરો</span>',faq_h:'વારંવાર પૂછાતા <span class="grad-text">પ્રશ્નો</span>'}
};
function applyLang(code){
  var dict=I18N[code]||I18N.en;
  $$("[data-i18n]").forEach(function(el){var k=el.getAttribute("data-i18n");if(dict[k]!=null)el.innerHTML=dict[k]});
  document.documentElement.lang=I18N[code]?code:"en";
}

/* ---------- language modal ---------- */
var LANGS=[["en","🇬🇧","English"],["hi","🇮🇳","हिन्दी (Hindi)"],["gu","🇮🇳","ગુજરાતી (Gujarati)"],["bn","🇧🇩","বাংলা (Bengali)"],["ta","🇮🇳","தமிழ் (Tamil)"],["te","🇮🇳","తెలుగు (Telugu)"],["mr","🇮🇳","मराठी (Marathi)"],["kn","🇮🇳","ಕನ್ನಡ (Kannada)"],["ml","🇮🇳","മലയാളം (Malayalam)"],["pa","🇮🇳","ਪੰਜਾਬੀ (Punjabi)"],["ur","🇵🇰","اردو (Urdu)"],["es","🇪🇸","Español (Spanish)"],["fr","🇫🇷","Français (French)"],["de","🇩🇪","Deutsch (German)"],["pt","🇧🇷","Português (Portuguese)"],["it","🇮🇹","Italiano (Italian)"],["ru","🇷🇺","Русский (Russian)"],["tr","🇹🇷","Türkçe (Turkish)"],["nl","🇳🇱","Nederlands (Dutch)"],["pl","🇵🇱","Polski (Polish)"],["sv","🇸🇪","Svenska (Swedish)"],["da","🇩🇰","Dansk (Danish)"],["fi","🇫🇮","Suomi (Finnish)"],["no","🇳🇴","Norsk (Norwegian)"],["cs","🇨🇿","Čeština (Czech)"],["ar","🇸🇦","العربية (Arabic)"],["ja","🇯🇵","日本語 (Japanese)"],["ko","🇰🇷","한국어 (Korean)"],["zh","🇨🇳","中文 (Chinese)"]];
var langList=$("#langList");
function renderLangs(q){
  langList.innerHTML="";
  LANGS.filter(function(l){return !q||l[2].toLowerCase().indexOf(q)>-1}).forEach(function(l){
    var b=document.createElement("button");b.type="button";b.className="lang-item";b.setAttribute("data-lang",l[0]);
    b.innerHTML="<span aria-hidden='true'>"+l[1]+"</span><span></span>";b.lastChild.textContent=l[2];
    langList.appendChild(b);
  });
  if(!langList.children.length)langList.innerHTML="<p style='color:#A1A1AA;padding:14px 16px;margin:0'>No language found.</p>";
}
renderLangs("");
$("#langSearch").addEventListener("input",function(){renderLangs(this.value.trim().toLowerCase())});
function chooseLang(code){
  store.set("fp-lang",code);applyLang(code);
  $("#langModal").classList.remove("open");
  hadInteraction=true;startMusic(); /* first interaction: song starts here */
}
$("#langModal").addEventListener("click",function(e){
  var b=e.target.closest("[data-lang]");if(b)chooseLang(b.getAttribute("data-lang"));
});
$("#langBtn").addEventListener("click",function(){$("#langModal").classList.add("open");$("#langSearch").value="";renderLangs("")});
var savedLang=store.get("fp-lang");
if(savedLang){applyLang(savedLang)}else{$("#langModal").classList.add("open")}

/* ---------- music (default-song.mp3 file, or a custom song per browser) ---------- */
var musicEnabled=store.get("fp-music")!=="off";
var SPEAKER_ON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>';
var SPEAKER_OFF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/><path d="m16 9 6 6M22 9l-6 6"/></svg>';
var musicBtn=$("#musicBtn");
function paintMusic(){musicBtn.innerHTML=musicEnabled?SPEAKER_ON:SPEAKER_OFF;musicBtn.setAttribute("aria-label",musicEnabled?"Disable Music":"Enable Music")}
paintMusic();
/* custom song (this browser only): URL/volume in localStorage, uploaded file in IndexedDB */
var musicVolume=parseInt(store.get("fp-music-volume"),10);
if(isNaN(musicVolume))musicVolume=80;
musicVolume=Math.max(0,Math.min(100,musicVolume));
var customKind=store.get("fp-music-kind")||"";
var customName=store.get("fp-music-name")||"";
var customUrl=store.get("fp-music-url")||"";
if(customKind!=="url"&&customKind!=="file")customKind="";
if(customKind==="url"&&!customUrl)customKind="";
var customPending=customKind==="file";
var customObjectUrl=null,hadInteraction=false,sourceToken=0;
var customAudio=new Audio();
customAudio.loop=true;customAudio.preload="auto";customAudio.volume=musicVolume/100;
/* Site default song: a royalty-free MP3 named default-song.mp3 next to
   index.html in the repo plays as the default for every visitor.
   With no such file, there is no default song (silence). */
var defaultAudio=new Audio("default-song.mp3");
defaultAudio.loop=true;defaultAudio.preload="metadata";defaultAudio.volume=musicVolume/100;
var defaultSongReady=false;
defaultAudio.addEventListener("loadedmetadata",function(){defaultSongReady=true;paintCurrentSong()});
defaultAudio.addEventListener("error",function(){defaultSongReady=false});
function playDefaultSong(){
  if(!defaultAudio.paused)return;
  defaultAudio.volume=musicVolume/100;
  var p=defaultAudio.play();
  if(p&&p.catch)p.catch(function(){});
}
function displaySongName(){return customKind?(customName||"Custom song"):"Default — Site Song"}
function paintCurrentSong(){var el=$("#currentSongName");if(el){el.textContent=displaySongName();el.title=displaySongName()}}
function playCustom(){
  if(!customAudio.src||!customAudio.paused)return;
  customAudio.volume=musicVolume/100;
  var p=customAudio.play();
  /* if autoplay policy blocks this, the next tap/click retries via the
     first-interaction listeners below (the audio stays paused until then) */
  if(p&&p.catch)p.catch(function(){});
}
function startMusic(){
  if(!musicEnabled||customPending)return;
  if(customKind){playCustom();return}
  if(defaultSongReady&&hadInteraction)playDefaultSong();
}
function stopMusic(){
  customAudio.pause();
  defaultAudio.pause();
}
musicBtn.addEventListener("click",function(){
  hadInteraction=true;
  musicEnabled=!musicEnabled;store.set("fp-music",musicEnabled?"on":"off");paintMusic();
  if(musicEnabled)startMusic();else stopMusic();
});
/* ---------- change music panel (local to this browser) ---------- */
var musicModal=$("#musicModal"),musicMsg=$("#musicMsg"),musicFile=$("#musicFile"),
    musicUrlInput=$("#musicUrl"),musicApplyBtn=$("#musicApply"),musicUploadBtn=$("#musicUploadBtn"),
    volumeSlider=$("#musicVolume"),volumeValue=$("#musicVolumeValue");
function setMusicMsg(text,isError){
  musicMsg.textContent=text||"";
  musicMsg.classList.toggle("error",!!isError);
}
function syncVolumeUI(){volumeSlider.value=musicVolume;volumeValue.textContent=musicVolume+"%"}
function storeRemove(k){try{localStorage.removeItem(k)}catch(e){}}
function idbOpen(){
  return new Promise(function(resolve,reject){
    if(!window.indexedDB){reject(new Error("no indexeddb"));return}
    var req=indexedDB.open("fp-music-db",1);
    req.onupgradeneeded=function(){req.result.createObjectStore("files")};
    req.onsuccess=function(){resolve(req.result)};
    req.onerror=function(){reject(req.error)};
  });
}
function idbTx(mode,fn){
  return idbOpen().then(function(db){
    return new Promise(function(resolve,reject){
      var tx=db.transaction("files",mode),req=fn(tx.objectStore("files"));
      req.onsuccess=function(){resolve(req.result)};
      req.onerror=function(){reject(req.error)};
      tx.oncomplete=function(){db.close()};
      tx.onerror=function(){reject(tx.error)};
    });
  });
}
function idbGet(){return idbTx("readonly",function(st){return st.get("custom-song")})}
function idbPut(v){return idbTx("readwrite",function(st){return st.put(v,"custom-song")})}
function idbDelete(){return idbTx("readwrite",function(st){return st.delete("custom-song")})}
function testAudio(src){
  return new Promise(function(resolve,reject){
    var a=new Audio(),done=false;
    var timer=setTimeout(function(){finish(false)},10000);
    function finish(ok){
      if(done)return;done=true;clearTimeout(timer);
      a.pause();a.removeAttribute("src");try{a.load()}catch(e){}
      if(ok)resolve();else reject(new Error("audio load failed"));
    }
    a.preload="auto";
    a.oncanplay=function(){finish(true)};
    a.onerror=function(){finish(false)};
    a.src=src;a.load();
  });
}
function switchToCustom(kind,name,src,objectUrl){
  sourceToken++;
  defaultAudio.pause();
  if(customObjectUrl&&customObjectUrl!==objectUrl)URL.revokeObjectURL(customObjectUrl);
  customObjectUrl=objectUrl||null;
  customKind=kind;customName=name;customPending=false;
  customAudio.pause();customAudio.src=src;customAudio.load();
  customAudio.volume=musicVolume/100;
  paintCurrentSong();
  if(musicEnabled)startMusic();
}
function successMsg(){
  return musicEnabled?"Song set ✓":"Song set ✓ Turn music on with the speaker icon at the top.";
}
function setMusicBusy(busy){
  musicApplyBtn.disabled=busy;musicUploadBtn.disabled=busy;
}
function nameFromUrl(u){
  try{
    var last=new URL(u).pathname.split("/").filter(Boolean).pop();
    if(last)return decodeURIComponent(last);
  }catch(e){}
  return "Custom song (link)";
}
function applyMusicUrl(){
  var url=musicUrlInput.value.trim(),parsed=null;
  if(!url){setMusicMsg("Paste a direct MP3 link first.",true);return}
  try{parsed=new URL(url)}catch(e){}
  if(!parsed||(parsed.protocol!=="http:"&&parsed.protocol!=="https:")){
    setMusicMsg("Paste a valid direct MP3 link.",true);return;
  }
  var host=parsed.hostname.toLowerCase();
  if(host.indexOf("youtube.")>-1||host==="youtu.be"||host.indexOf("spotify.")>-1){
    setMusicMsg("YouTube and Spotify links won't work — use a direct MP3 link.",true);return;
  }
  setMusicBusy(true);setMusicMsg("Checking the song…");
  testAudio(url).then(function(){
    setMusicBusy(false);
    store.set("fp-music-kind","url");store.set("fp-music-url",url);
    store.set("fp-music-name",nameFromUrl(url));
    idbDelete().catch(function(){});
    switchToCustom("url",nameFromUrl(url),url,null);
    setMusicMsg(successMsg());
  },function(){
    setMusicBusy(false);
    setMusicMsg("This song could not be loaded. Check the direct MP3 link — the previous song is still playing.",true);
  });
}
function handleMusicFile(file){
  if(!file)return;
  var okType=file.type.indexOf("audio/")===0||/\.(mp3|m4a|ogg|wav|aac|flac)$/i.test(file.name);
  if(!okType){setMusicMsg("Choose an audio file (MP3 works best).",true);return}
  if(file.size>50*1024*1024){setMusicMsg("That file is too large — choose an MP3 under 50 MB.",true);return}
  var objectUrl=URL.createObjectURL(file);
  setMusicBusy(true);setMusicMsg("Checking the song…");
  testAudio(objectUrl).then(function(){
    return idbPut({blob:file,name:file.name,type:file.type}).then(function(){return true},function(){return false});
  },function(){
    setMusicBusy(false);URL.revokeObjectURL(objectUrl);
    setMusicMsg("This file could not be played — the previous song is still playing.",true);
    return null;
  }).then(function(saved){
    if(saved===null)return;
    setMusicBusy(false);
    store.set("fp-music-kind","file");store.set("fp-music-name",file.name);
    storeRemove("fp-music-url");
    switchToCustom("file",file.name,objectUrl,objectUrl);
    setMusicMsg(saved?successMsg():"Song set, but it could not be saved in this browser — the default song will play after a refresh.");
  });
}
function resetToDefault(){
  sourceToken++;
  customAudio.pause();customAudio.removeAttribute("src");try{customAudio.load()}catch(e){}
  if(customObjectUrl){URL.revokeObjectURL(customObjectUrl);customObjectUrl=null}
  customKind="";customName="";customUrl="";customPending=false;
  storeRemove("fp-music-kind");storeRemove("fp-music-url");storeRemove("fp-music-name");
  idbDelete().catch(function(){});
  musicUrlInput.value="";
  paintCurrentSong();
  setMusicMsg("Default song set ✓");
  if(musicEnabled)startMusic();
}
function openMusicModal(){
  paintCurrentSong();syncVolumeUI();
  musicModal.classList.add("open");
  $("#musicClose").focus();
}
function closeMusicModal(){
  musicModal.classList.remove("open");
  $("#changeMusicBtn").focus();
}
$("#changeMusicBtn").addEventListener("click",openMusicModal);
$("#musicClose").addEventListener("click",closeMusicModal);
musicModal.addEventListener("click",function(e){if(e.target===musicModal)closeMusicModal()});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&musicModal.classList.contains("open"))closeMusicModal();
});
musicUploadBtn.addEventListener("click",function(){musicFile.click()});
musicFile.addEventListener("change",function(){
  var file=musicFile.files&&musicFile.files[0];
  musicFile.value="";
  handleMusicFile(file);
});
musicApplyBtn.addEventListener("click",applyMusicUrl);
musicUrlInput.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();applyMusicUrl()}});
$("#musicDefault").addEventListener("click",resetToDefault);
volumeSlider.addEventListener("input",function(){
  musicVolume=parseInt(volumeSlider.value,10)||0;
  store.set("fp-music-volume",String(musicVolume));
  volumeValue.textContent=musicVolume+"%";
  customAudio.volume=musicVolume/100;
  defaultAudio.volume=musicVolume/100;
});
function initCustomSource(){
  paintCurrentSong();syncVolumeUI();
  if(customKind==="url"&&customUrl){
    customAudio.src=customUrl;customAudio.load();
  }else if(customKind==="file"){
    var token=sourceToken;
    idbGet().then(function(rec){
      if(token!==sourceToken)return;
      if(rec&&rec.blob){
        var objectUrl=URL.createObjectURL(rec.blob);
        switchToCustom("file",rec.name||customName||"Custom song",objectUrl,objectUrl);
      }else{
        customPending=false;customKind="";paintCurrentSong();
        if(musicEnabled&&hadInteraction)startMusic();
      }
    },function(){
      if(token!==sourceToken)return;
      customPending=false;customKind="";paintCurrentSong();
      if(musicEnabled&&hadInteraction)startMusic();
    });
  }
}
initCustomSource();
startMusic(); /* a custom song may autoplay; the default song waits for a gesture */
/* First-interaction starter: any tap, click or keypress anywhere starts the
   music (unless the visitor stored "off"). The listeners stay registered so
   a start that was blocked or interrupted is retried on the next gesture;
   startMusic() itself no-ops while music is off or already playing, and the
   speaker toggle runs before the bubbling click reaches here, so turning
   music off is never immediately undone. */
["pointerdown","touchend","click","keydown"].forEach(function(ev){
  document.addEventListener(ev,function(){hadInteraction=true;startMusic()},{passive:true});
});
/* small read-only state hook so playback can be verified in a browser */
window.__fpMusicState=function(){
  return {enabled:musicEnabled,volume:musicVolume,defaultSongReady:defaultSongReady,
    defaultPaused:defaultAudio.paused,
    customKind:customKind,customPaused:customAudio.paused};
};

/* ---------- theme ---------- */
var SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/></svg>';
var MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
var themeBtn=$("#themeBtn");
function paintTheme(){themeBtn.innerHTML=document.documentElement.getAttribute("data-theme")==="light"?MOON:SUN}
if(store.get("fp-theme")==="light")document.documentElement.setAttribute("data-theme","light");
paintTheme();
themeBtn.addEventListener("click",function(){
  var next=document.documentElement.getAttribute("data-theme")==="light"?"dark":"light";
  document.documentElement.setAttribute("data-theme",next);store.set("fp-theme",next);paintTheme();
});

/* ---------- nav ---------- */
var menuBtn=$("#menuBtn"),navLinks=$("#navLinks");
var menuCloseTimer=null;
function setMenu(open){
  if(menuCloseTimer){clearTimeout(menuCloseTimer);menuCloseTimer=null}
  if(open){navLinks.classList.remove("closing");navLinks.classList.add("open")}
  else if(navLinks.classList.contains("open")){
    navLinks.classList.remove("open");navLinks.classList.add("closing");
    menuCloseTimer=setTimeout(function(){navLinks.classList.remove("closing");menuCloseTimer=null},300);
  }
  menuBtn.classList.toggle("open",open);
  menuBtn.setAttribute("aria-expanded",open?"true":"false");
  menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu");
}
menuBtn.addEventListener("click",function(){
  setMenu(!navLinks.classList.contains("open"));
});
navLinks.addEventListener("click",function(e){
  var a=e.target.closest("a");if(!a)return;
  setMenu(false);
  var id=a.getAttribute("href");
  if(id&&id.charAt(0)==="#"){
    var target=document.querySelector(id);
    if(target){
      e.preventDefault();
      var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
      history.replaceState(null,"",id);
    }
  }
});
document.addEventListener("click",function(e){
  if(navLinks.classList.contains("open")&&!e.target.closest("header"))setMenu(false);
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&navLinks.classList.contains("open")){setMenu(false);menuBtn.focus()}
});
var spySections=["home","about","skills","achievements","education","work","contact"];
var spy=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(en.isIntersecting){
      $$("#navLinks a").forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+en.target.id)});
    }
  });
},{rootMargin:"-38% 0px -55% 0px"});
spySections.forEach(function(id){var el=document.getElementById(id);if(el)spy.observe(el)});

/* ---------- hero rotating greeting (21 languages, shuffled) ---------- */
/* [lang, dir, greeting + "I am", "Farhan" in that script] */
var GREETINGS=[
["en","ltr","Hi, I am ","Farhan"],
["hi","ltr","नमस्ते, मैं हूँ ","फ़रहान"],
["gu","ltr","હેલો, હું છું ","ફરહાન"],
["ur","rtl","السلام علیکم، میں ہوں ","فرحان"],
["fr","ltr","Salut, je suis ","Farhan"],
["es","ltr","Hola, soy ","Farhan"],
["de","ltr","Hallo, ich bin ","Farhan"],
["it","ltr","Ciao, sono ","Farhan"],
["pt","ltr","Olá, eu sou ","Farhan"],
["ru","ltr","Привет, я ","Фархан"],
["el","ltr","Γειά σου, είμαι ο ","Φαρχάν"],
["ar","rtl","مرحبا، أنا ","فرحان"],
["ko","ltr","안녕, 나는 ","파르한"],
["ja","ltr","こんにちは、私は","ファルハン"],
["bn","ltr","হ্যালো, আমি ","ফারহান"],
["ta","ltr","வணக்கம், நான் ","ஃபர்ஹான்"],
["te","ltr","హలో, నేను ","ఫర్హాన్"],
["mr","ltr","नमस्कार, मी ","फरहान"],
["pa","ltr","ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ","ਫਰਹਾਨ"],
["nl","ltr","Hallo, ik ben ","Farhan"],
["tr","ltr","Merhaba, ben ","Farhan"]
];
var heroTitle=$("#heroTitle");
function shuffledDeck(excludeFirst){
  var deck=GREETINGS.map(function(_,i){return i}).filter(function(i){return i!==excludeFirst});
  for(var i=deck.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=deck[i];deck[i]=deck[j];deck[j]=t}
  return deck;
}
var greetDeck=shuffledDeck(0),greetLast=0; /* English shows first, then shuffled */
function nextGreeting(){
  if(!greetDeck.length)greetDeck=shuffledDeck(greetLast);
  var idx=greetDeck.shift(),g=GREETINGS[idx];
  greetLast=idx;
  heroTitle.setAttribute("lang",g[0]);
  heroTitle.setAttribute("dir",g[1]);
  heroTitle.textContent="";
  heroTitle.appendChild(document.createTextNode(g[2]));
  var name=document.createElement("span");
  name.className="grad-text";name.textContent=g[3];
  heroTitle.appendChild(name);
}
if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  setInterval(function(){
    heroTitle.classList.add("fade");
    setTimeout(function(){nextGreeting();heroTitle.classList.remove("fade")},360);
  },2500);
}

/* ---------- marquees ---------- */
var MQ=[["💻","HTML / CSS / JavaScript"],["🐘","PHP & MySQL — Learning"],["🧺","Vastra Project"],["🌿","Nexleaf Live on Agensi"],["🏫","College Portal Project"],["💼","Open to Internships"],["☕","Java · Python · C++"],["🗄️","MySQL · Git · XAMPP"]];
function fillMq(id){
  var el=document.getElementById(id),html="";if(!el)return;
  for(var r=0;r<2;r++)MQ.forEach(function(m){html+='<span class="mq-pill"><i>'+m[0]+"</i>"+m[1]+"</span>"});
  el.innerHTML=html;
}
fillMq("mq2");

/* ---------- reveal on scroll ---------- */
var revealIO=new IntersectionObserver(function(entries){
  entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");revealIO.unobserve(en.target)}});
},{threshold:0.12});
$$(".reveal").forEach(function(el){revealIO.observe(el)});

/* ---------- carousels ---------- */
$$(".car-btn").forEach(function(btn){
  btn.addEventListener("click",function(){
    var car=document.getElementById(btn.getAttribute("data-car"));
    car.scrollBy({left:parseInt(btn.getAttribute("data-dir"),10)*car.clientWidth*0.85,behavior:"smooth"});
  });
});

/* ---------- work search ---------- */
$("#workSearch").addEventListener("input",function(){
  var q=this.value.trim().toLowerCase(),visible=0;
  $$("#projGrid .proj").forEach(function(card){
    var show=!q||card.getAttribute("data-search").indexOf(q)>-1||card.textContent.toLowerCase().indexOf(q)>-1;
    card.classList.toggle("hidden",!show);if(show)visible++;
  });
  $("#noResults").style.display=visible?"none":"block";
});

/* ---------- contact form ---------- */
$("#contactForm").addEventListener("submit",function(e){
  e.preventDefault();
  var name=$("#cf-name").value.trim(),email=$("#cf-email").value.trim(),
      type=$("#cf-type").value,message=$("#cf-message").value.trim();
  window.location.href="mailto:farhanghandhi007@gmail.com?subject="+
    encodeURIComponent("["+type+"] Message from "+name)+
    "&body="+encodeURIComponent(message+"\n\n— "+name+" ("+email+")");
});

/* ---------- AI assistant ---------- */
var aiBtn=$("#aiBtn"),aiPanel=$("#aiPanel"),aiBody=$("#aiBody"),aiInput=$("#aiInput"),aiSend=$("#aiSend");
var WELCOME="Hi! 👋 Ask me about Farhan's skills, projects, or contact details.";
function addMsg(html,who){
  var d=document.createElement("div");d.className="msg "+who;d.innerHTML=html;
  aiBody.appendChild(d);aiBody.scrollTop=aiBody.scrollHeight;return d;
}
function resetChat(){aiBody.innerHTML="";addMsg(WELCOME,"bot")}
resetChat();
function setChatOpen(open){
  aiPanel.classList.toggle("open",open);
  aiBtn.setAttribute("aria-expanded",open?"true":"false");
  document.documentElement.style.overflow=open?"hidden":"";
  document.body.style.overflow=open?"hidden":"";
  if(open&&window.innerWidth>640)setTimeout(function(){aiInput.focus()},60);
}
/* keep the chat panel inside the visible area when the mobile keyboard opens */
function fitAiPanel(){
  if(!aiPanel.classList.contains("open"))return;
  var vv=window.visualViewport;
  if(!vv||window.innerWidth>640){aiPanel.style.height="";aiPanel.style.bottom="";return}
  var kb=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);
  aiPanel.style.height=Math.max(300,Math.min(560,vv.height-104))+"px";
  aiPanel.style.bottom=(kb+86)+"px";
}
if(window.visualViewport){visualViewport.addEventListener("resize",fitAiPanel);visualViewport.addEventListener("scroll",fitAiPanel)}
window.addEventListener("resize",fitAiPanel);
aiBtn.addEventListener("click",function(){setChatOpen(!aiPanel.classList.contains("open"));fitAiPanel()});
$("#aiClose").addEventListener("click",function(){setChatOpen(false)});
$("#aiClear").addEventListener("click",resetChat);
$("#aiExpand").addEventListener("click",function(){aiPanel.classList.toggle("expanded")});
function answer(q){
  var s=" "+q.toLowerCase()+" ";
  var has=function(){for(var i=0;i<arguments.length;i++)if(s.indexOf(arguments[i])>-1)return true;return false};
  if(has("react","typescript","node","next.js","angular","vue"))
    return "No — Farhan doesn't claim React, TypeScript or Node.js. His stack is HTML, CSS, JavaScript and PHP/MySQL.";
  if(has("nexleaf","agensi"))
    return "🌿 <b>Nexleaf</b> is a career skill-gap skill, live on Agensi at <b>$5</b>: <a href='https://www.agensi.io/skills/nexleaf-career-skill-gap-analysis' target='_blank' rel='noopener'>View ↗</a>. Its code was built in Google AI Studio, not hand-coded by Farhan.";
  if(has("vastra"))
    return "🧺 <b>Vastra</b> — clothing-mall inventory site with storefront and admin login. PHP 8 (PDO), MySQL, HTML/CSS/JS, XAMPP.";
  if(has("portal","college project"))
    return "🏫 <b>College Portal</b> — built with HTML, CSS and JavaScript.";
  if(has("project","work","built","portfolio","show"))
    return "• 🧺 <b>Vastra</b> — inventory site (PHP/MySQL)<br>• 🏫 <b>College Portal</b> — HTML/CSS/JS<br>• 🌿 <b>Nexleaf</b> — live $5 skill on <a href='https://www.agensi.io/skills/nexleaf-career-skill-gap-analysis' target='_blank' rel='noopener'>Agensi ↗</a>";
  if(has("speak","spoken","hindi","gujarati","urdu"))
    return "🗣️ English, Hindi, Urdu and Gujarati.";
  if(has("skill","technolog","stack","know","php","asp","java","python","programming"))
    return "HTML, CSS, JavaScript · C, C++, Java, Python, VB.NET · MySQL, Git, XAMPP. Currently learning PHP & ASP.NET.";
  if(has("intern","job","hire","available","availability","opportunit","work with"))
    return "Yes — open to <b>remote internships and part-time roles</b>, plus a 21-day on-site internship 1–21 March 2027 (Nadiad/Anand/Vadodara/Ahmedabad). Email: <a href='mailto:farhanghandhi007@gmail.com'>farhanghandhi007@gmail.com</a>";
  if(has("contact","email","reach","touch","phone","whatsapp"))
    return "📧 <a href='mailto:farhanghandhi007@gmail.com'>farhanghandhi007@gmail.com</a>";
  if(has("github","linkedin","instagram","twitter","social"))
    return "<a href='https://github.com/Farhanpijwala' target='_blank' rel='noopener'>GitHub</a> · <a href='https://www.linkedin.com/in/farhan-pijwala-63401631b/' target='_blank' rel='noopener'>LinkedIn</a> · <a href='https://x.com/Farhan_pijwala' target='_blank' rel='noopener'>X</a> · <a href='https://instagram.com/iamfarhan_p' target='_blank' rel='noopener'>Instagram</a>";
  if(has("education","college","degree","bca","study","student","graduat","semester","dpccs","school"))
    return "🎓 BCA Honours, Semester 6, at DPCCS, Nadiad. Graduation expected 2028.";
  if(has("achievement","award","xer","class representative","milestone"))
    return "🏆 Nexleaf live on Agensi ($5) · Nexleaf bug-fix work selected by XERJ · Class Representative";
  if(has("where","location","live","city","based","nadiad"))
    return "📍 Nadiad, Gujarat, India.";
  if(has("price","cost","buy","paid","$5","5 dollar"))
    return "<b>$5</b> on Agensi: <a href='https://www.agensi.io/skills/nexleaf-career-skill-gap-analysis' target='_blank' rel='noopener'>View ↗</a>";
  if(has("music","song"))
    return "🎵 Background music plays on the site — use the speaker icon at the top-right to turn it off or on, or pick your own MP3 from <b>Change Music</b> in the footer Quick Links (it only changes in your browser).";
  if(has("hello","hi ","hey","namaste","salam"))
    return "Hello! 👋 Ask me about Farhan's skills, projects, or contact details.";
  if(has("who","about","farhan","introduce"))
    return "Farhan is a full stack developer in Nadiad building practical projects with HTML, CSS, JavaScript, PHP and MySQL.";
  return "I don't have that — email Farhan at <a href='mailto:farhanghandhi007@gmail.com'>farhanghandhi007@gmail.com</a>, or ask about his skills, projects or contact details.";
}
function sendChat(text){
  var q=(text!=null?text:aiInput.value).trim();if(!q)return;
  var safe=q.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\n/g,"<br>");
  addMsg(safe,"user");
  aiInput.value="";aiSend.disabled=true;aiInput.style.height="auto";
  var typing=addMsg('<span class="typing"><i></i><i></i><i></i></span>',"bot");
  setTimeout(function(){typing.innerHTML=answer(q);aiBody.scrollTop=aiBody.scrollHeight},750);
}
aiInput.addEventListener("input",function(){
  aiSend.disabled=!aiInput.value.trim();
  aiInput.style.height="auto";aiInput.style.height=Math.min(aiInput.scrollHeight,110)+"px";
});
aiInput.addEventListener("keydown",function(e){
  if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendChat()}
});
aiSend.addEventListener("click",function(){sendChat()});
$("#aiChips").addEventListener("click",function(e){
  if(e.target.tagName==="BUTTON")sendChat(e.target.textContent);
});
})();

/* ---------- smooth FAQ accordion ---------- */
document.querySelectorAll("details").forEach(function(d){
  var sum=d.querySelector("summary");if(!sum)return;
  sum.addEventListener("click",function(e){
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    e.preventDefault();
    if(d.dataset.animating)return;
    d.dataset.animating="1";d.classList.add("faq-anim");
    var startH=d.offsetHeight;
    if(!d.open){
      d.open=true;
      var endH=d.offsetHeight;
      d.animate([{height:startH+"px"},{height:endH+"px"}],{duration:380,easing:"cubic-bezier(.22,.9,.3,1)"}).onfinish=function(){
        d.classList.remove("faq-anim");delete d.dataset.animating;
      };
    }else{
      var endH2=sum.offsetHeight+2;
      d.animate([{height:startH+"px"},{height:endH2+"px"}],{duration:340,easing:"cubic-bezier(.22,.9,.3,1)"}).onfinish=function(){
        d.open=false;d.classList.remove("faq-anim");delete d.dataset.animating;
      };
    }
  });
});
