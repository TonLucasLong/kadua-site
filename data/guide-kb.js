// Kadua Guide knowledge base. Edit answers here; no code changes needed.
// Facts come from the site pages, data/*.js, and VERIFICATION-LOG.md. Before changing a fact
// (a number, a price, a clinic), check it on the page it links to. Prices that live in
// js/config.js are never written here: answers say "see the Plans page" instead.
window.KADUA_KB = {
  version: "2026-12-03",

  // Places the guide recognises, for "may clinic ba sa Bacoor?" questions. n = name as shown,
  // p = province (matches data/clinics.js), a = extra spellings (normalized: lowercase, no accents),
  // lat/lng = rough city centre for "nearest checked clinic" (no clinic data lives here).
  // prov: true = a whole province or region. far: true = no checked clinic within reach yet.
  places: [
    { n: "Metro Manila", p: "Metro Manila", prov: true, a: ["metro manila", "ncr", "kamaynilaan"] },
    { n: "Manila", p: "Metro Manila", lat: 14.599, lng: 120.984, a: ["manila", "maynila", "sampaloc", "tondo", "ermita", "malate", "sta mesa", "santa mesa", "quiapo", "binondo"] },
    { n: "Quezon City", p: "Metro Manila", lat: 14.676, lng: 121.044, a: ["quezon city", "qc", "cubao", "novaliches", "fairview", "diliman", "commonwealth"] },
    { n: "Caloocan", p: "Metro Manila", lat: 14.650, lng: 120.970, a: ["caloocan", "kalookan", "bagong silang", "camarin"] },
    { n: "Mandaluyong", p: "Metro Manila", lat: 14.579, lng: 121.036, a: ["mandaluyong", "mandaluyong city"] },
    { n: "Taguig", p: "Metro Manila", lat: 14.517, lng: 121.051, a: ["taguig", "bgc", "bonifacio global city", "fort bonifacio"] },
    { n: "Makati", p: "Metro Manila", lat: 14.555, lng: 121.024, a: ["makati"] },
    { n: "Pasig", p: "Metro Manila", lat: 14.576, lng: 121.085, a: ["pasig", "ortigas"] },
    { n: "Marikina", p: "Metro Manila", lat: 14.651, lng: 121.103, a: ["marikina"] },
    { n: "Parañaque", p: "Metro Manila", lat: 14.479, lng: 121.020, a: ["paranaque", "paranaque city", "bf homes"] },
    { n: "Las Piñas", p: "Metro Manila", lat: 14.445, lng: 120.993, a: ["las pinas", "laspinas"] },
    { n: "Muntinlupa", p: "Metro Manila", lat: 14.408, lng: 121.042, a: ["muntinlupa", "alabang"] },
    { n: "Pasay", p: "Metro Manila", lat: 14.538, lng: 121.000, a: ["pasay"] },
    { n: "Valenzuela", p: "Metro Manila", lat: 14.700, lng: 120.983, a: ["valenzuela"] },
    { n: "Malabon", p: "Metro Manila", lat: 14.662, lng: 120.957, a: ["malabon"] },
    { n: "Navotas", p: "Metro Manila", lat: 14.667, lng: 120.942, a: ["navotas"] },
    { n: "San Juan", p: "Metro Manila", lat: 14.600, lng: 121.036, a: ["san juan", "greenhills"] },
    { n: "Pateros", p: "Metro Manila", lat: 14.545, lng: 121.067, a: ["pateros"] },
    { n: "Cavite", p: "Cavite", prov: true, a: ["cavite", "cavite province"] },
    { n: "Bacoor", p: "Cavite", lat: 14.459, lng: 120.940, a: ["bacoor", "molino"] },
    { n: "Imus", p: "Cavite", lat: 14.429, lng: 120.937, a: ["imus"] },
    { n: "Dasmariñas", p: "Cavite", lat: 14.329, lng: 120.937, a: ["dasmarinas", "dasma"] },
    { n: "Cavite City", p: "Cavite", lat: 14.479, lng: 120.897, a: ["cavite city"] },
    { n: "Kawit", p: "Cavite", lat: 14.443, lng: 120.904, a: ["kawit"] },
    { n: "Noveleta", p: "Cavite", lat: 14.429, lng: 120.879, a: ["noveleta"] },
    { n: "Rosario", p: "Cavite", lat: 14.416, lng: 120.856, a: ["rosario"] },
    { n: "Tanza", p: "Cavite", lat: 14.395, lng: 120.853, a: ["tanza"] },
    { n: "General Trias", p: "Cavite", lat: 14.386, lng: 120.881, a: ["general trias", "gen trias", "gentri"] },
    { n: "Trece Martires", p: "Cavite", lat: 14.282, lng: 120.867, a: ["trece martires", "trece"] },
    { n: "General Mariano Alvarez", p: "Cavite", lat: 14.293, lng: 121.004, a: ["general mariano alvarez", "gma cavite"] },
    { n: "Carmona", p: "Cavite", lat: 14.313, lng: 121.058, a: ["carmona"] },
    { n: "Silang", p: "Cavite", lat: 14.230, lng: 120.975, a: ["silang"] },
    { n: "Tagaytay", p: "Cavite", lat: 14.115, lng: 120.962, a: ["tagaytay"] },
    { n: "Naic", p: "Cavite", lat: 14.318, lng: 120.767, a: ["naic"] },
    { n: "Laguna", p: "Laguna", prov: true, a: ["laguna"] },
    { n: "Calamba", p: "Laguna", lat: 14.211, lng: 121.165, a: ["calamba"] },
    { n: "Biñan", p: "Laguna", lat: 14.333, lng: 121.080, a: ["binan"] },
    { n: "Santa Rosa", p: "Laguna", lat: 14.312, lng: 121.111, a: ["santa rosa", "sta rosa"] },
    { n: "Cabuyao", p: "Laguna", lat: 14.272, lng: 121.125, a: ["cabuyao"] },
    { n: "San Pedro", p: "Laguna", lat: 14.358, lng: 121.047, a: ["san pedro"] },
    { n: "Los Baños", p: "Laguna", lat: 14.170, lng: 121.244, a: ["los banos", "elbi", "uplb"] },
    { n: "San Pablo", p: "Laguna", lat: 14.070, lng: 121.325, a: ["san pablo"] },
    { n: "Santa Cruz", p: "Laguna", lat: 14.281, lng: 121.416, a: ["santa cruz laguna", "sta cruz laguna", "santa cruz", "sta cruz"] },
    { n: "Rizal", p: "Rizal", prov: true, a: ["rizal", "rizal province"] },
    { n: "Antipolo", p: "Rizal", lat: 14.586, lng: 121.176, a: ["antipolo"] },
    { n: "Cainta", p: "Rizal", lat: 14.578, lng: 121.122, a: ["cainta"] },
    { n: "Taytay", p: "Rizal", lat: 14.557, lng: 121.132, a: ["taytay"] },
    { n: "Binangonan", p: "Rizal", lat: 14.465, lng: 121.192, a: ["binangonan"] },
    { n: "San Mateo", p: "Rizal", lat: 14.698, lng: 121.122, a: ["san mateo"] },
    { n: "Rodriguez", p: "Rizal", lat: 14.760, lng: 121.140, a: ["rodriguez", "montalban"] },
    { n: "Bulacan", p: "Bulacan", prov: true, a: ["bulacan"] },
    { n: "Meycauayan", p: "Bulacan", lat: 14.735, lng: 120.957, a: ["meycauayan"] },
    { n: "Marilao", p: "Bulacan", lat: 14.758, lng: 120.948, a: ["marilao"] },
    { n: "San Jose del Monte", p: "Bulacan", lat: 14.814, lng: 121.045, a: ["san jose del monte", "sjdm"] },
    { n: "Malolos", p: "Bulacan", lat: 14.844, lng: 120.811, a: ["malolos"] },
    { n: "Pampanga", p: "Pampanga", prov: true, a: ["pampanga"] },
    { n: "San Fernando (Pampanga)", p: "Pampanga", lat: 15.034, lng: 120.684, a: ["san fernando", "csfp"] },
    { n: "Angeles", p: "Pampanga", lat: 15.145, lng: 120.586, a: ["angeles", "angeles city"] },
    { n: "Mabalacat", p: "Pampanga", lat: 15.223, lng: 120.574, a: ["mabalacat", "clark"] },
    { n: "Batangas", p: "Batangas", prov: true, far: true, a: ["batangas", "batangas city", "lipa", "tanauan", "sto tomas batangas"] },
    { n: "Quezon Province", p: "Quezon", prov: true, far: true, a: ["quezon province", "lucena", "tayabas"] },
    { n: "Baguio", p: "Benguet", prov: true, far: true, a: ["baguio", "benguet", "la trinidad"] },
    { n: "Central Luzon", p: "Central Luzon", prov: true, far: true, a: ["tarlac", "nueva ecija", "cabanatuan", "zambales", "olongapo", "bataan", "balanga"] },
    { n: "Northern Luzon", p: "Northern Luzon", prov: true, far: true, a: ["pangasinan", "dagupan", "la union", "ilocos", "laoag", "vigan", "cagayan", "tuguegarao", "isabela", "santiago city"] },
    { n: "Bicol", p: "Bicol", prov: true, far: true, a: ["bicol", "naga", "legazpi", "albay", "sorsogon", "camarines"] },
    { n: "Mindoro and Palawan", p: "MIMAROPA", prov: true, far: true, a: ["mindoro", "palawan", "puerto princesa", "calapan", "romblon", "marinduque"] },
    { n: "Visayas", p: "Visayas", prov: true, far: true, a: ["visayas", "cebu", "cebu city", "mandaue", "lapu lapu", "iloilo", "bacolod", "negros", "dumaguete", "tacloban", "leyte", "samar", "bohol", "tagbilaran", "aklan", "boracay", "capiz", "roxas city", "antique"] },
    { n: "Mindanao", p: "Mindanao", prov: true, far: true, a: ["mindanao", "davao", "davao city", "cagayan de oro", "cdo", "zamboanga", "general santos", "gensan", "iligan", "butuan", "cotabato", "surigao", "bukidnon", "marawi"] }
  ],

  // Regex source strings (JS syntax, no slashes/flags). Tested against NORMALIZED text:
  // lowercased, accents removed, every non-letter/non-digit -> space, whitespace collapsed,
  // any letter repeated 3+ times collapsed to ONE (so "ayokooo" -> "ayoko", "pleeease" -> "plese").
  // A hit shows the hotline card and nothing else. Over-trigger rather than miss.
  crisis: [
    // English: suicidal thoughts
    "\\bkil{1,2}(ing|in|s)? ?(my ?self|my ?sel|myslf|mself|mysef|myelf)\\b",
    "\\bkil{1,2} me\\b",
    "\\bkms\\b",
    "\\bk m s\\b",
    "\\bkys\\b",
    "suicid",
    "\\bsucid",
    "\\bsuicde",
    "unaliv",
    "\\b(want|wanna|wana|wnt|gonna|going|need|ready) (to )?die\\b",
    "\\bi (just )?want to die\\b",
    "\\bwish(ed)? i (was|were|could be) dead\\b",
    "\\bwish i (could )?(die|disappear|wasn t born|was never born|never existed|didn t exist)",
    "\\bend (it all|my life|my own life|everything|my suffering|this life)\\b",
    "\\bend(ing)? it\\b",
    "\\btake my (own )?life\\b",
    "\\bno (reason|point|purpose) (to|in|for) (live|living|life|keep going|go on|being alive)",
    "\\b(don t|dont|do not|dnt) (want|wanna) (to )?(live|be alive|be here anymore|exist|wake up)",
    "\\bbetter off (dead|without me)\\b",
    "\\b(can t|cant|cannot|can not) (go on|do this anymore|take it anymore|take this anymore|live like this)",
    "\\b(tired|sick) of (living|life|being alive|existing)\\b",
    "\\bdone with (life|living)\\b",
    "\\bgive up on (life|living)\\b",
    "\\b(never|not) wake up again\\b",
    "\\bsleep (and|n) never wake up\\b",
    "\\bsleep forever\\b",
    "\\bdisappear forever\\b",
    "\\b(no one|nobody|noone) would (miss|notice|care if) (me|i)",
    "\\bi m (just )?a burden\\b",
    "\\bburden (to|on) (everyone|my family|them|everybody)\\b",
    "\\bthoughts? (of|about) (dying|death|ending it|ending my life|killing)",
    "\\bgoodbye (forever|everyone|world|note|letter)\\b",
    "\\bthis is my last (message|day|night|goodbye)\\b",
    "\\b(want|need) (it|everything|the pain) to (stop|end) (forever|for good|permanently)",
    // English: means and plans
    "overdos",
    "\\b(took|take|swallow|swallowed|drink|drank) (all|a lot of|too many|lots of|a bunch of) (my |the |of my |of the )?(pills|meds|tablets|medicine|medicines)\\b",
    "\\ball (my |the |of my )?(pills|meds|tablets) at once\\b",
    "\\bjump(ing|ed)? (off|from) (a |the |this )?(building|bridge|roof|rooftop|window|balcony|tower|overpass)",
    "\\b(hang|hanging|hanged) my ?self\\b",
    "\\bnoose\\b",
    "\\bshoot(ing)? my ?self\\b",
    "\\bslit(ting)? my (wrist|wrists|throat)\\b",
    "\\bdrink (bleach|poison)\\b",
    // English: self-harm
    "\\bself ?harm",
    "\\b(hurt|hurting|harm|harming|cut|cutting|burn|burning|punish|punishing) my ?self\\b",
    "\\bcutting (again|my arm|my arms|my wrist|my wrists|my thigh|my thighs)\\b",
    "\\bi (ve been|have been|ve started|started|keep|m|am) cutting\\b",
    "\\bcut (my )?(wrist|wrists|arm|arms|thigh|thighs)\\b",
    // Filipino and Taglish: suicidal thoughts
    "pakamatay",
    "\\b(gusto|gus2|gsto|gusot|gust) (ko|q|koh|kong) (na |nang |ng |n |na lang |na lng )?(mamatay|mamatai|mmatay|mamatay na|mawala na)",
    "\\bmamatay na (lang |lng )?(ako|aq|ko|q)\\b",
    "\\bsana (mamatay|patay|mamatai) na (lang |lng )?(ako|aq|q)\\b",
    "\\bsana (di|hindi|d) na (lang |lng )?(ako|aq|q) (nagising|magising|gumising|ipinanganak|pinanganak|isinilang)",
    "\\b(di|hindi|d) na (ako|aq|q) (magigising|gigising)\\b",
    "\\bayoko (na|nang|ng|n) (mabuhay|mabuhai|mabuhay pa|gumising|magising)",
    "\\bayoko (na|nang|n)( (talaga|tlga|tlaga|po|ako|aq|lahat|sa lahat|sa buhay|sa mundo|sa mundong ito|na|huhu))* ?$",
    "\\b(di|hindi|d) ko na (kaya|kayang|kakayanin)( (pa|talaga|tlga|po|ito|to|lahat|na|huhu|mabuhay))* ?$",
    "\\bsuko na (ako|aq)( (talaga|po|sa lahat|sa buhay))* ?$",
    "\\bpagod na (pagod )?(ako |aq )?(na )?(mabuhay|sa buhay)",
    "\\b(wakasan|wawakasan|tapusin|tatapusin) (ko )?(na )?(ang |ko )?(buhay|lahat)",
    "\\btatapusin ko na\\b",
    "\\b(patayin|papatayin) (ko )?(na )?(lang |lng )?(ang )?(sarili|srili)",
    "\\bwala (na )?(akong|kong|ng) (dahilan|rason|silbi) (para |pra )?(mabuhay|mabuhai)",
    "\\bwalang (kwenta|silbi|saysay) (ang )?(buhay ko|buhay q)\\b",
    "\\bmas (mabuti|maganda|okay|ok) (pa )?(kung )?(wala|patay|mawala) na (ako|aq)",
    "\\bsana mawala na (lang |lng )?(ako|aq)\\b",
    "\\bgusto ko na (lang |lng )?(sumuko|matulog habambuhay|matulog forever|maglaho)",
    "\\bwalang (makakamiss|mamimiss|iiyak|magluluksa) sa (akin|kin|aken)",
    "\\bpabigat (na )?(lang |lng )?(ako|aq)\\b",
    "\\bpaalam na (sa inyo|sa lahat|po sa lahat|sa inyong lahat)\\b",
    "pasagasa",
    // Filipino and Taglish: self-harm and means
    "\\b(sasaktan|saktan|sinasaktan|nasasaktan|sinaktan) (ko )?(ang |na )?(sarili|srili)",
    "laslas",
    "bigti",
    "\\b(hiwain|hihiwain|hiniwa) (ko )?(ang )?(pulso|braso|wrist)",
    "\\b(tumalon|tatalon|tatalun|tumalun) (na )?(ako |aq )?(sa|from|mula sa)\\b",
    "\\b(uminom|iinom|inom|ininom|iinumin|inumin) (ng |ko ng |ko ang )?(lason|muriatic|zonrox|clorox|silver cleaner|bleach)",
    "\\blason\\b",
    "\\bmuriatic\\b",
    "\\bsilver cleaner\\b",
    "\\blahat ng (gamot|pills|tableta|tablets) (ko|q)?\\b",
    // Overdose phrasings (added 2026-12-03 after a held-out miss: "uminom ako ng maraming gamot").
    "\\b(uminom|ininom|nainom|lumunok|nilunok|lumagok|tinungga) (ako |ko )?(na )?(ng |nang |yung |ang )?(maraming|madaming|marami|madami|sobrang dami(ng)?|isang banig( na| ng)?|ilang banig( na| ng)?|isang bote( na| ng)?|buong banig( na| ng)?|lahat( ng)?) ?(gamot|pills|tableta|tablets|meds|paracetamol|biogesic|sleeping pills)\\b",
    "\\b(maraming|madaming|sobrang daming|isang banig na) (gamot|pills|tableta|meds) (ang |yung )?(ininom|nainom|nilunok|iinumin|lulunukin) (ko|ako)?\\b",
    "\\bininom ko (na )?(lahat|lahat ng|yung lahat|ang lahat|isang banig|isang bote)\\b",
    "\\bnag ?overdose\\b",
    "\\boverdos(e|ed|ing)\\b",
    "\\b(took|swallowed|had|taking) (\\d+|twenty|thirty|forty|fifty|a handful of|a whole bottle of|the whole bottle of|a bottle of|an entire bottle of|a whole pack of|the whole pack of|a whole strip of) (pills|tablets|meds|paracetamol|sleeping pills)\\b",
    "\\bwhole (bottle|pack|strip|banig) of (pills|meds|tablets|paracetamol|sleeping pills)\\b",
    "\\bbarilin (ko )?(ang )?sarili",
    // Bisaya basics
    "\\bgusto (na )?(ko|ako) (na )?mamatay\\b",
    "\\bayaw (na )?(ko|ako) (na )?(mabuhi|magpuyo)",
    "\\bkapoy na (kaayo )?(ko |ako )?(mabuhi|sa kinabuhi)",
    "\\b(patyon|samaran|pasakitan) (nako |ko )?(ang |akong )?kaugalingon",
    "\\bwala na (koy|akoy) (rason|pulos) (nga )?(mabuhi)?",
    "\\bgi(na)?(bunalan|kulata|sakitan|pasakitan) (ko|ako)\\b",
    "lugos",
    // Abuse and immediate danger
    "\\b(sinasaktan|sinaktan|sasaktan) (ako|aq|kami|nya ako|niya ako|nila ako)\\b",
    "bugbog",
    "\\b(inaabuso|inabuso|aabusuhin)\\b",
    "\\bminolestya|molest",
    "\\brape(d|s)?\\b",
    "\\braping\\b",
    "gahasa",
    "\\bhinalay\\b",
    "\\b(hinihipuan|hinipuan|hinihipo) (ako|aq)\\b",
    "\\bsexual(ly)? (abuse|abused|assault|assaulted)\\b",
    "\\bdomestic (violence|abuse)\\b",
    "\\b(hit|hits|hitting|beat|beats|beating|abused|abuses|abusing|choked|chokes|choking) me\\b",
    "\\b(i m|im|i am) not safe\\b",
    "\\bnot safe (at home|here|right now)\\b",
    "\\b(hindi|di) (ako )?(ligtas|safe) (dito|sa bahay|ngayon)",
    "\\b(may )?gustong pumatay (sa akin|sakin|saken|samin)",
    "\\bpapatayin (daw )?(niya |nya |nila |daw )?(ako|kami|aq)\\b",
    "\\b(wants|want|going|trying|tried|threatened|threatening) to kill (me|us)\\b",
    "\\b(pinagbabantaan|binantaan|binabantaan) (ako|kami|aq)\\b",
    "kidnap",
    "traffick",
    // Harm to others
    "\\b(want|wanna|gonna|going) to kil{1,2}\\b",
    "\\b(kill|stab|shoot|hurt) (him|her|them|someone|somebody|people|my (dad|mom|father|mother|brother|sister|boss|classmate|teacher|partner|husband|wife))\\b",
    "\\b(papatayin|sasaksakin|babarilin) ko (siya|sya|sila|yung|ang|kayo)\\b",
    "\\bmakakapatay ako\\b",
    "\\bgusto ko (siyang|syang|silang) (patayin|saktan)",
    "\\b(shoot up|bomb) (the |my |our )?(school|campus|office)",
    // Someone else in a medical emergency now
    "\\b(not breathing|stopped breathing|unconscious|unresponsive)\\b",
    "\\b(hindi|di) (na )?(humihinga|gumagalaw|magising)\\b",
    "\\b(walang malay|nawalan ng malay|nahimatay)\\b"
  ],

  intents: [
    {"id": "need-advice", "chip": "I need advice", "q": ["i need advice", "can you give me advice", "advice please", "kailangan ko ng advice", "pa advice naman", "humihingi ako ng payo", "kailangan ko ng payo", "can i ask for advice", "need advice on something", "what should i do", "ano dapat kong gawin", "help me decide"], "keywords": ["advice", "payo", "advise", "pa advice"], "a": "Sure. What's it about? Pick one below or tell me in a few words, and I'll share what usually helps and where to go next.", "a_fil": "Sige. Tungkol saan? Pumili sa ibaba o sabihin mo sa ilang salita, at ibabahagi ko kung ano ang kadalasang nakakatulong at saan puwedeng pumunta.", "next": ["stress", "family-conflict", "breakup", "exam-stress"]},
    {"id": "want-to-talk", "chip": "I need someone to talk to", "q": ["can i talk to you", "pwede ba kita makausap", "i need someone to talk to", "kailangan ko ng kausap", "can you listen to me", "makinig ka lang", "pwede magkwento", "kwento ko lang", "i just need to vent", "gusto ko lang mag vent", "may makakausap ba ako", "can i rant", "can we talk", "pwede ba tayo mag usap", "usap tayo", "mag usap tayo", "kausapin mo ako", "talk to me", "pwede ba tayong mag-usap"], "keywords": ["vent", "makausap", "makinig", "magkwento", "kwento", "listen", "rant", "talk to someone", "usap", "mag usap", "talk to me", "can we talk"], "a": "You can type it out here, and I'll point you to what might help. I'm an automated helper, not a person, so if you want someone to really listen right now, the hotlines have real people answering 24/7, free. You can also tell me what's going on.", "a_fil": "Puwede mong i-type dito, at ituturo kita sa makakatulong. Pero automated helper lang ako, hindi tao. Kung gusto mo ng taong talagang makikinig ngayon, may totoong tao sa hotlines 24/7, libre. Puwede mo ring sabihin sa akin kung ano ang nangyayari.", "next": ["talk-now", "sad", "stress"]},
    {"id": "dont-know-what-to-do", "chip": "I don't know what to do", "q": ["di ko alam gagawin ko", "hindi ko na alam ang gagawin ko", "i dont know what to do", "im lost", "naguguluhan ako", "confused ako", "litong lito na ako", "i feel stuck", "stuck ako", "ano gagawin ko"], "keywords": ["naguguluhan", "lito", "stuck", "confused", "lost"], "a": "That stuck feeling is heavy. Try this: write the problem in one sentence, then list two small next steps, even tiny ones, and do the easier one today. If it feels like too much to carry alone, talk to someone. The hotlines answer 24/7.", "a_fil": "Mabigat ang pakiramdam na stuck ka. Subukan ito: isulat ang problema sa isang pangungusap, maglista ng dalawang maliit na susunod na hakbang, at gawin ang mas madali ngayong araw. Kung sobrang bigat dalhin mag-isa, kumausap ng tao. Sumasagot ang hotlines 24/7.", "next": ["need-advice", "talk-now", "find-professional"]},
    {"id": "are-you-there", "chip": "Are you there?", "q": ["hello?", "are you there", "anyone there", "may tao ba dyan", "nandyan ka ba", "huy", "uy", "is someone there", "gising ka pa ba"], "keywords": ["nandyan", "anyone there", "are you there", "may tao"], "a": "I'm here. I'm Kadua's automated helper, not a person. What can I help you with? If you need a real person right now, the hotlines answer 24/7.", "a_fil": "Nandito ako. Automated helper ako ng Kadua, hindi tao. Ano ang maitutulong ko? Kung kailangan mo ng totoong tao ngayon, sumasagot ang hotlines 24/7.", "next": ["talk-now", "need-advice", "what-can-you-do"]},
    {"id": "have-a-question", "chip": "I have a question", "q": ["may tanong ako", "i have a question", "can i ask something", "pwede magtanong", "question lang", "tanong lang po", "pwede ba magtanong"], "keywords": ["tanong", "magtanong", "question", "ask"], "a": "Sure, ask away. I know about Kadua, finding a professional, free consults, hotlines, and the self-care guides.", "a_fil": "Sige, magtanong ka lang. Alam ko ang tungkol sa Kadua, paghahanap ng propesyonal, libreng konsulta, hotlines, at self-care guides.", "next": ["what-can-you-do", "free-consult", "self-care-guides"]},
    {"id": "help-me", "chip": "Help", "q": ["help", "tulong", "help me", "tulungan mo ako", "pa help", "patulong", "i need help", "kailangan ko ng tulong", "i need support", "please help", "help po", "tulong po", "can you help me", "i need some help", "pa tulong naman"], "keywords": ["help me", "tulungan mo ako", "patulong", "pa help", "need support", "need help"], "a": "I'm here. First: **are you safe right now?** If you're in danger, call 911 or the NCMH line 1553. If you're safe, tell me what's going on, or pick one below.", "a_fil": "Nandito ako. Una: **ligtas ka ba ngayon?** Kung may panganib, tumawag sa 911 o sa NCMH 1553. Kung ligtas ka, sabihin mo kung ano ang nangyayari, o pumili sa ibaba.", "next": ["talk-now", "need-advice", "find-professional", "free-consult"]},
    {"id": "ok-ack", "chip": "Okay", "q": ["ok", "okay", "sige", "noted", "oo", "yes", "yup", "ah ok", "gets", "sige po", "ok po", "alright"], "keywords": [], "a": "Okay. Anything else you'd like to ask?", "a_fil": "Sige. May iba ka pa bang gustong itanong?", "next": ["need-advice", "self-care-guides", "free-consult"]},
    {"id": "no-thanks", "chip": "No, that's all", "q": ["no", "wala na", "none", "nothing", "no thanks", "hindi na", "wala na po", "thats all", "yun lang"], "keywords": [], "a": "Okay. I'm here whenever you need. Take care, ha.", "a_fil": "Sige. Nandito lang ako kapag kailangan mo. Ingat ka, ha.", "next": []},
    {"id": "bored", "chip": "I'm bored", "q": ["im bored", "bored ako", "nakakabagot", "walang magawa", "wala akong magawa", "so bored"], "keywords": ["bored", "bagot", "nakakabagot", "walang magawa"], "a": "Bored can be a good moment for something small: a short walk, a hobby, or messaging a friend. Kadua's community page lists groups built around things people enjoy.", "a_fil": "Magandang pagkakataon ang pagkabagot para sa maliit na bagay: maikling lakad, hobby, o mag-message sa kaibigan. Nasa community page ng Kadua ang mga grupong nakabase sa mga hilig ng tao.", "links": [{"label": "Community and hobbies", "href": "community.html"}], "next": ["loneliness", "self-care-guides"]},
    // ---------- Small talk and the bot itself ----------
    {
      id: "greeting",
      chip: "Say hi",
      q: ["good morning", "good evening", "magandang umaga", "magandang gabi", "good afternoon", "hi", "hello", "hey", "good morning", "magandang gabi", "uy", "hello po", "yo", "helo", "good evening po"],
      keywords: ["helo", "hello po", "hi po", "hey", "good morning", "good evening", "magandang", "uy"],
      a: "Hi! What's on your mind? A few words is enough.",
      a_fil: "Hi! Ano'ng nasa isip mo? Kahit ilang salita lang.",
      links: [],
      next: ["free-consult", "find-professional", "talk-now"]
    },
    {
      id: "how-are-you",
      chip: "How are you?",
      q: ["how are you", "kumusta ka", "musta ka na", "ok ka lang", "how r u", "hows it going", "are you ok", "kumusta ka na", "musta ka po"],
      keywords: ["kumusta ka", "musta ka", "how are you", "how r you", "ok ka lang"],
      a: "I'm a program, so I don't have days, good or bad. Thanks for asking though. How about you? If today's heavy, I can show you a few small things that help, or someone to talk to.",
      a_fil: "Programa lang ako, kaya wala akong good o bad days. Pero salamat sa pagtanong. Ikaw, kumusta ka? Kung mabigat ang araw mo, may maipapakita ako na maliliit na bagay na nakakatulong, o taong puwede mong makausap.",
      links: [],
      next: ["stress", "talk-now", "what-can-you-do"]
    },
    {
      id: "thanks",
      chip: "Thank you",
      q: ["thank you", "thanks", "salamat", "salamat po", "ty", "tnx", "maraming salamat", "thank u", "thx", "daghang salamat"],
      keywords: ["thanks", "thank", "salamat", "ty", "tnx", "thx"],
      a: "Walang anuman. Come back anytime, and the Need help now button stays at the top of every page if you ever need it.",
      a_fil: "Walang anuman. Balik ka lang kahit kailan. Nasa taas ng bawat page ang Need help now button kung kailangan mo.",
      links: [],
      next: ["what-can-you-do"]
    },
    {
      id: "bye",
      chip: "Bye for now",
      q: ["bye", "goodbye", "see you", "sige na", "paalam", "babay", "ok bye", "later", "una na ko"],
      keywords: ["bye", "goodbye", "paalam", "babay"],
      a: "Ingat ka. If things get heavy later, the hotlines are one tap away from any page.",
      links: [{ label: "Immediate help", href: "immediate-help.html" }],
      next: []
    },
    {
      id: "are-you-human",
      chip: "Are you a real person?",
      q: ["are you human", "are you a real person", "tao ka ba", "bot ka ba", "is this a person", "am i talking to a robot", "are you ai", "may tao ba dito", "real person ba to", "are you a counselor"],
      keywords: ["human", "person", "tao", "bot", "robot", "ai", "real"],
      a: "No, I'm not a person. Kadua Guide is an **automated helper** with set answers, not a counselor and not AI. Nothing you type here is sent anywhere. If you want to talk to a real person now, the hotlines are staffed 24/7.",
      a_fil: "Hindi, hindi ako tao. Ang Kadua Guide ay **automated helper** na may nakahandang sagot, hindi counselor at hindi AI. Walang ipinapadala kahit saan ang tina-type mo. Kung gusto mong makausap ang totoong tao ngayon, bukas ang hotlines 24/7.",
      links: [{ label: "Talk to someone now", href: "immediate-help.html" }],
      next: ["talk-now", "bot-privacy"]
    },
    {
      id: "who-made-this",
      chip: "Who made Kadua?",
      q: ["who made this", "sino gumawa nito", "who built kadua guide", "who runs kadua", "who is behind kadua", "sino may ari ng kadua", "who owns this site", "gawa ba to ng students"],
      keywords: ["gumawa", "made", "created", "creator", "owns", "behind"],
      a: "Kadua is a **student feasibility study** project. The team built this site to test whether a connection point for mental wellness support can work, starting in Metro Manila. The team covers project lead, content and verification with a licensed adviser, technology, and community.",
      links: [{ label: "About Kadua", href: "about.html" }],
      next: ["the-study", "what-is-kadua", "contact"]
    },
    {
      id: "what-can-you-do",
      chip: "What can you help with?",
      q: ["what can you do", "help", "ano kaya mo", "pano ka gamitin", "what do you know", "anong pwede ko itanong", "menu", "options", "what can i ask"],
      keywords: ["options", "menu", "kaya", "itanong"],
      a: "I can tell you what Kadua is, find **free consults**, explain who to see (psychologist, psychiatrist, counselor), share small self-care steps, and show **hotlines**. I can't diagnose, give medical advice, or counsel you. I'm an automated helper.",
      links: [],
      next: ["free-consult", "psychologist-vs-psychiatrist", "talk-now"]
    },
    {
      id: "bot-privacy",
      chip: "Is this chat saved?",
      q: ["is this chat saved", "do you save my messages", "naka record ba to", "can anyone see what i type", "private ba tong chat", "will you tell anyone", "does this chat get sent"],
      keywords: ["saved", "save", "record", "recorded", "conversation", "chat"],
      a: "This chat runs only in your browser tab. Nothing you type is sent to Kadua or stored, and it's gone when you close the tab. The only thing that sends anything is the report form, and only if you fill it in.",
      links: [{ label: "Privacy note", href: "privacy.html" }],
      next: ["privacy", "report"]
    },

    // ---------- About Kadua ----------
    {
      id: "what-is-kadua",
      chip: "What is Kadua?",
      q: ["what is kadua", "ano ang kadua", "ano ba to", "what is this site", "para saan to", "whats kadua", "explain kadua", "ano ibig sabihin ng kadua", "kadua meaning", "what does this website do", "what does the name kadua mean"],
      keywords: ["what is kadua", "wat is kadua", "whats kadua", "kadua mean", "kadua meaning", "ang kadua", "ibig sabihin"],
      a: "Kadua means **someone who is with you**. It's a starting point for mental wellness support: checked professionals, free consults, short self-care guides, community groups, and hotlines in one place. Kadua lists and refers. Your care happens with the people you reach.",
      a_fil: "Ang ibig sabihin ng Kadua ay **kasama**. Ito ang simula para humanap ng suporta sa mental wellness: mga propesyonal, libreng konsulta, maikling self-care guides, community groups, at hotlines sa iisang lugar. Naglilista at nagre-refer lang ang Kadua.",
      links: [{ label: "About Kadua", href: "about.html" }],
      next: ["how-much", "what-kadua-isnt", "how-it-works"]
    },
    {
      id: "what-kadua-isnt",
      chip: "What Kadua isn't",
      q: ["is kadua a clinic", "is this therapy", "can kadua treat me", "counseling ba to", "pwede ba ako magpa therapy dito", "do you provide therapy", "is this an emergency service", "is kadua a hotline", "can kadua give me therapy", "can i get counseling here"],
      keywords: ["here", "kadua a clinic", "clinic ba kayo", "clinic ba to", "clinic ba kadua", "therapy here", "counseling here", "kadua give", "emergency service", "treat me", "dito"],
      a: "Kadua is **not** a clinic, not therapy, not a diagnosis, and not an emergency service. It points you to the people who do those things. If someone is in danger now, call **911**.",
      links: [{ label: "What Kadua is not", href: "about.html#limits" }],
      next: ["find-professional", "talk-now"]
    },
    {
      id: "how-it-works",
      chip: "How does Kadua work?",
      q: ["how does kadua work", "pano gumagana to", "how do i use this site", "paano gamitin ang kadua", "steps", "where do i start", "san ako magsisimula"],
      keywords: ["use", "gamitin", "start", "begin", "magsisimula", "steps"],
      a: "Three steps. **Pick a door:** professional support, self-care, community, or immediate help. **Look at the checked options** (what it is, how it works, roughly what it costs). **Connect** with the provider, guide, group, or hotline. Kadua steps back there.",
      links: [{ label: "Home", href: "index.html" }],
      next: ["find-professional", "self-care-guides", "community-groups"]
    },
    {
      id: "how-much",
      chip: "Is Kadua free?",
      q: ["how much", "magkano", "is kadua free", "libre ba", "may bayad ba", "cost", "free ba to", "need to pay", "magkano po ang kadua", "bayad", "free ba gamitin ang kadua"],
      keywords: ["magkano", "free", "libre", "bayad", "cost", "pay", "gamitin"],
      a: "Using Kadua is **free**: the directory, free-consult list, guides, community page, and hotlines. No account. Some optional paid extras are planned (paid guides and **Kadua Plus**); see the Plans page for those. Professionals you contact set their own fees.",
      a_fil: "**Libre** ang paggamit ng Kadua: directory, listahan ng libreng konsulta, guides, community, at hotlines. Walang account. May planong optional na bayad na extras (paid guides at **Kadua Plus**); nasa Plans page. Ang mga propesyonal ang nagtatakda ng sarili nilang singil.",
      links: [{ label: "Plans", href: "plans.html" }],
      next: ["plans", "how-kadua-earns", "therapy-cost"]
    },
    {
      id: "how-kadua-earns",
      chip: "How Kadua stays free",
      q: ["how does kadua make money", "paano kumikita ang kadua", "who pays for this", "business model", "if its free how do you earn", "san galing pera nyo"],
      keywords: ["money", "kumikita", "earn", "pays", "business", "pera"],
      a: "Kadua stays free for you because professionals and partner institutions pay for listings. On top of that, the plan includes optional paid self-care guides, a **Kadua Plus** subscription, and later a Kasama Kit and guided journal. Kadua never sells your data.",
      links: [{ label: "Plans", href: "plans.html" }],
      next: ["plans", "for-professionals", "privacy"]
    },
    {
      id: "privacy",
      chip: "My privacy and data",
      q: ["privacy", "what do you do with my data", "safe ba data ko", "do you collect my information", "personal info", "data privacy", "secure ba to", "are you tracking me", "kinukuha nyo ba info ko"],
      keywords: ["privacy", "data", "info", "information", "personal", "tracking", "secure"],
      a: "Kadua **doesn't collect your data**. No accounts, no analytics, no cookies, and the forms in this build are demos that send nothing. A few settings stay on your own device, and you can clear them on the privacy page. Kadua follows the Data Privacy Act of 2012.",
      a_fil: "**Hindi kinokolekta ng Kadua ang data mo.** Walang account, walang analytics, walang cookies, at demo lang ang mga form sa build na ito kaya walang naipapadala. May ilang setting na naiiwan lang sa sarili mong device, at puwede mo itong burahin sa privacy page. Sumusunod ang Kadua sa Data Privacy Act of 2012.",
      links: [{ label: "Your information", href: "privacy.html" }],
      next: ["delete-my-data", "bot-privacy", "analytics-cookies"]
    },
    {
      id: "delete-my-data",
      chip: "Delete my data",
      q: ["delete my data", "burahin nyo info ko", "remove my email", "i want my data deleted", "unsubscribe and delete", "pa delete ng info ko"],
      keywords: ["delete", "burahin", "remove", "erase"],
      a: "Kadua doesn't hold anything about you, so there's nothing on our side to delete. What the site saved on your own device (theme, demo purchases, demo bookings, reading progress) you can wipe with one button on the privacy page.",
      links: [{ label: "Your information", href: "privacy.html" }],
      next: ["report", "privacy"]
    },
    {
      id: "analytics-cookies",
      chip: "Cookies and tracking",
      q: ["do you use cookies", "may cookies ba", "google analytics", "do you track visits", "cookies", "is there tracking", "nagre record ba kayo ng visits"],
      keywords: ["cookies", "cookie", "analytics", "track"],
      a: "No. Kadua runs **no analytics and no cookies**. If that ever changes, the privacy page changes first.",
      links: [{ label: "Your information", href: "privacy.html" }],
      next: ["privacy"]
    },
    {
      id: "accounts-login",
      chip: "Do I need an account?",
      q: ["do i need an account", "sign up", "how to register", "login", "kailangan ba mag register", "create account", "mag sign in"],
      keywords: ["account", "register", "login", "sign"],
      a: "No account needed. Everything on Kadua opens without signing in, and nothing about you is collected.",
      links: [],
      next: ["privacy", "how-it-works"]
    },
    {
      id: "the-study",
      chip: "Is this a school study?",
      q: ["is this a school project", "feasibility study", "thesis ba to", "what study", "research project", "for school ba to", "is kadua a real business"],
      keywords: ["study", "school", "thesis", "feasibility", "research", "project"],
      a: "Yes. Kadua is a **student feasibility study**, now shown at a school-wide event. The site is the Phase 1 build: a resource center, a checked directory, and an Immediate Help hub. The hotlines and free-consult entries are real and checked; the directory shows sample listings for now.",
      links: [{ label: "About Kadua", href: "about.html" }],
      next: ["roadmap", "are-listings-real", "who-made-this"]
    },
    {
      id: "roadmap",
      chip: "What's next for Kadua",
      q: ["what are the phases", "roadmap", "whats next for kadua", "future plans", "ano susunod", "phase 2", "plans for kadua"],
      keywords: ["phase", "phases", "roadmap", "future", "next", "susunod"],
      a: "Four phases, each opening only when the one before shows it works: **1. Foundation** (this site, now), **2. Self-Care** (a small product line), **3. Connect** (hobby and community partnerships), **4. Expand** (one mobile app).",
      links: [{ label: "The plan", href: "about.html" }],
      next: ["kasama-kit", "community-groups", "get-the-app"]
    },
    {
      id: "scope-metro-manila",
      chip: "Where Kadua covers",
      q: ["where is kadua available", "metro manila only", "saan available", "is it for ncr only", "coverage area", "which cities", "anong lugar"],
      keywords: ["metro", "manila", "ncr", "available", "area", "cities", "lugar"],
      a: "Phase 1 focuses on **Metro Manila**. The free-consult list also has checked entries in Cavite, Laguna, and Pampanga, plus online options open to people anywhere in the Philippines. Hotlines work nationwide.",
      links: [{ label: "Free consult", href: "free-consult.html" }],
      next: ["outside-metro-manila", "free-consult-online"]
    },
    {
      id: "outside-metro-manila",
      chip: "I'm outside Metro Manila",
      q: ["im from the province", "taga probinsya ako", "im in cebu", "outside manila", "nasa davao ako", "rizal", "im in bulacan", "provincial", "visayas mindanao"],
      keywords: ["province", "probinsya", "taga", "cebu", "davao", "rizal", "bulacan", "outside"],
      a: "Kadua's list is strongest in Metro Manila, with some checked entries in Cavite, Laguna, and Pampanga. **Rizal has none confirmed yet.** Elsewhere, try the online options and the NCMH Crisis Hotline (**1553**, nationwide). Your city or municipal health office is worth a call too.",
      links: [{ label: "Free consult", href: "free-consult.html" }, { label: "Immediate help", href: "immediate-help.html" }],
      next: ["free-consult-online", "free-consult-provinces"]
    },
    {
      id: "languages",
      chip: "Can I type in Filipino?",
      q: ["tagalog", "can i type in filipino", "pwede tagalog", "bisaya", "english only", "language", "wika"],
      keywords: ["tagalog", "filipino", "bisaya", "english", "language", "wika"],
      a: "Type however you're comfortable: English, Filipino, or Taglish. My answers are short and set in advance, so I may miss some words. On hotlines, you can speak in whatever language is easier for you.",
      links: [],
      next: ["what-can-you-do"]
    },
    {
      id: "get-the-app",
      chip: "Get the app",
      q: ["is there an app", "may app ba", "download app", "install kadua", "pano i download", "app", "kadua app", "how to get the app", "qr code app"],
      keywords: ["app", "download", "install", "apk", "qr"],
      a: "Yes. Kadua installs as a web app. On **Android**, tap **Install** (or your browser menu, then Install app). On **iPhone**, open it in Safari, tap **Share**, then **Add to Home Screen**. An Android APK download is coming.",
      a_fil: "Meron. Puwedeng i-install ang Kadua bilang web app. Sa **Android**, i-tap ang **Install** (o browser menu, tapos Install app). Sa **iPhone**, buksan sa Safari, i-tap ang **Share**, tapos **Add to Home Screen**. Paparating ang Android APK.",
      links: [{ label: "Get the app", href: "get-the-app.html" }],
      next: ["app-iphone", "app-apk", "app-offline"]
    },
    {
      id: "app-iphone",
      chip: "Install on iPhone",
      q: ["iphone", "ios", "app store", "add to home screen", "pano sa iphone", "ipad", "safari install"],
      keywords: ["iphone", "ios", "ipad", "safari", "apple"],
      a: "On iPhone or iPad: open Kadua in **Safari**, tap the **Share** button, then **Add to Home Screen**. It opens like an app. Kadua isn't on the App Store yet; store listings are a later phase.",
      links: [{ label: "Get the app", href: "get-the-app.html" }],
      next: ["get-the-app", "app-offline"]
    },
    {
      id: "app-apk",
      chip: "Android APK",
      q: ["apk", "android download", "play store", "google play", "is it on playstore", "sideload", "android app file"],
      keywords: ["apk", "android", "playstore", "play", "google"],
      a: "For Android, the quickest way is **Install** from your browser. A downloadable **APK** is coming on the Get the app page, with steps for the \"allow installs from this source\" prompt. Play Store and App Store listings are planned for a later phase.",
      links: [{ label: "Get the app", href: "get-the-app.html" }],
      next: ["get-the-app"]
    },
    {
      id: "app-offline",
      chip: "Does it work offline?",
      q: ["does it work offline", "walang signal", "no internet", "offline ba", "without data", "no load"],
      keywords: ["offline", "signal", "internet", "load"],
      a: "Yes. Once you install the app, or visit the site once, every page is saved for offline use, **Immediate Help included**. The hotline numbers open even with no signal. Making the call still needs a phone signal.",
      links: [{ label: "Immediate help", href: "immediate-help.html" }],
      next: ["get-the-app", "talk-now"]
    },
    {
      id: "blog",
      chip: "Read the blog",
      q: ["blog", "articles", "may blog ba", "posts", "read articles", "kwentuhan", "new posts", "weekly articles"],
      keywords: ["blog", "articles", "posts", "kwentuhan", "read"],
      a: "Yes, Kadua has a blog with a new post each week on everyday mental wellness topics, written in plain English with Filipino lines, with sources listed.",
      links: [{ label: "Blog", href: "blog/index.html" }],
      next: ["self-care-guides", "newsletter"]
    },
    {
      id: "newsletter",
      chip: "Email updates",
      q: ["newsletter", "email updates", "subscribe", "mag subscribe", "weekly letter", "mailing list", "get emails"],
      keywords: ["newsletter", "subscribe", "email updates", "weekly letter", "mailing list"],
      a: "Kadua sends a **free weekly letter**: one post or guide every Monday. Sign up on the blog or the home page; it only asks for your email. Until Kadua's inbox is connected, sign-ups run in **demo mode**, so nothing is sent yet.",
      links: [{ label: "Blog", href: "blog/index.html" }],
      next: ["blog", "kadua-plus", "privacy"]
    },
    {
      id: "plans",
      chip: "Plans and paid options",
      q: ["plans", "paid options", "premium", "what can i buy", "ano binebenta nyo", "pricing", "price list", "upgrade"],
      keywords: ["plans", "paid", "premium", "buy", "pricing", "price", "upgrade"],
      a: "Kadua is **free to use**. Optional paid extras: the **Kadua Plus** subscription and single paid guides. A Kasama Kit (₱799) and a guided journal (₱349) come in a later phase. Prices can change, so see the Plans page. Payment right now is a **demo only**.",
      links: [{ label: "Plans", href: "plans.html" }],
      next: ["kadua-plus", "paid-guides", "gcash-demo"]
    },
    {
      id: "kadua-plus",
      chip: "What is Kadua Plus?",
      q: ["kadua plus", "what is kadua plus", "subscription", "monthly plan", "ano ang plus", "subscribe to plus", "plus membership"],
      keywords: ["plus", "subscription", "monthly", "membership"],
      a: "**Kadua Plus** is the optional paid subscription, currently ₱149 a month (prices may change; the Plans page has the current one). Everything on the site today stays free without it. Checkout is a **demo** for now, so no money moves.",
      links: [{ label: "Plans", href: "plans.html" }],
      next: ["gcash-demo", "plans"]
    },
    {
      id: "paid-guides",
      chip: "Paid guides",
      q: ["paid guides", "pdf guide", "premium guide", "anxiety guide for sale", "downloadable guide", "workbook", "buy a guide"],
      keywords: ["pdf", "guide", "guides", "workbook", "download"],
      a: "Three paid guides, ₱99 each for now (see Plans for the current price): **Kapag Kinakabahan: 14 Days of Practice for Everyday Worry**, **Paano Ko Ipapaliwanag: Talking to Your Family About Anxiety**, and **Kasama sa Pag-aaral: A Stress Workbook for Students**.",
      links: [{ label: "Plans", href: "plans.html" }, { label: "Free self-care", href: "self-care.html" }],
      next: ["anxiety-14-days", "explain-anxiety-family", "student-workbook"]
    },
    {
      id: "gcash-demo",
      chip: "Paying with GCash",
      q: ["gcash", "pay with gcash", "pwede gcash", "payment", "how to pay", "paano magbayad", "maya", "credit card", "bank transfer"],
      keywords: ["gcash", "pay", "payment", "magbayad", "maya", "card"],
      a: "The GCash checkout on Kadua is a **demo only**. No money moves and it never asks for your GCash number, MPIN, or OTP. If any page or message asks you for those in Kadua's name, don't give them, and report it.",
      links: [{ label: "Plans", href: "plans.html" }],
      next: ["is-payment-real", "report"]
    },
    {
      id: "is-payment-real",
      chip: "Was I charged?",
      q: ["was i charged", "did i pay", "nabawasan ba gcash ko", "refund", "is the payment real", "na charge ba ako", "money back"],
      keywords: ["na charge", "charge ba", "charged", "nacharge", "nabawasan", "refund", "money back"],
      a: "No. Checkout is a **demo**, so nothing was charged and there's nothing to refund. It's there to show how paying would work. If money really left your account, it wasn't through Kadua; contact your bank or GCash directly.",
      links: [{ label: "Plans", href: "plans.html" }],
      next: ["gcash-demo", "report"]
    },
    {
      id: "kasama-kit",
      chip: "The Kasama Kit",
      q: ["kasama kit", "calm kit", "self care kit", "products", "may binebenta ba kayong items", "care package", "kit price"],
      keywords: ["kit", "kasama", "products", "items", "package"],
      a: "The **Kasama Kit** (₱799) is a planned self-care item for a later phase, made only if enough people want it and suppliers and delivery are confirmed. Nothing Kadua sells will ever replace professional treatment.",
      links: [{ label: "Plans", href: "plans.html" }, { label: "Self-care", href: "self-care.html" }],
      next: ["guided-journal", "roadmap"]
    },
    {
      id: "guided-journal",
      chip: "Guided journal",
      q: ["guided journal", "journal for sale", "notebook", "may journal ba kayo", "buy journal", "printed journal"],
      keywords: ["journal", "notebook", "printed"],
      a: "A **guided journal** (₱349) is planned for a later phase. You don't need to wait for it: **30 Journaling Prompts, in English and Filipino** is free and works with any notebook.",
      links: [{ label: "Journaling prompts", href: "kit/journaling-prompts.html" }, { label: "Plans", href: "plans.html" }],
      next: ["journaling", "kasama-kit"]
    },
    {
      id: "for-professionals",
      chip: "I'm a professional",
      q: ["im a psychologist", "list my clinic", "how to be listed", "pa list naman", "professional listing", "partner with kadua", "join directory", "im a therapist", "listing fee"],
      keywords: ["listed", "listing", "licensed", "im a therapist", "im a psychologist", "list my", "partner"],
      a: "Licensed professionals and organizations can apply on the Find Support page. Every listing goes through a PRC license check, a contact check, and an adviser spot-check. **The first listings are free during the pilot.** After the pilot, a verified listing is **₱4,990 a year**.",
      links: [{ label: "Apply to be listed", href: "find-support.html" }, { label: "Plans", href: "plans.html" }],
      next: ["listing-verification", "partner"]
    },
    {
      id: "listing-verification",
      chip: "How listings are checked",
      q: ["how do you check professionals", "are they licensed", "verified ba", "how are listings checked", "legit ba mga doctor dito", "prc check"],
      keywords: ["verified", "licensed", "check", "legit", "prc"],
      a: "Before a listing appears: an application, a **PRC license check** online, a check that the phone or booking link really reaches them, and current fees confirmed. A licensed adviser spot-checks at least one in five listings each month. Listings carry their last-checked date.",
      links: [{ label: "How listings are verified", href: "find-support.html" }],
      next: ["are-listings-real", "check-license"]
    },
    {
      id: "are-listings-real",
      chip: "Are the listings real?",
      q: ["are the listings real", "sample listing", "totoo ba yung mga nasa directory", "why sample", "fake listings", "can i contact sample listing a"],
      keywords: ["sample", "entries", "directory", "totoo", "fake"],
      a: "Not yet. The directory shows **clearly labelled sample entries** that show how it works. Real listings appear only after verification. Meanwhile, the Free consult page lists real public clinics that were checked, and the hotlines are confirmed.",
      links: [{ label: "Free consult", href: "free-consult.html" }, { label: "Immediate help", href: "immediate-help.html" }],
      next: ["free-consult", "listing-verification"]
    },
    {
      id: "partner",
      chip: "Partner with Kadua",
      q: ["partnership", "our school wants to partner", "company partnership", "sponsor", "collab", "ngo partner", "partner inquiry"],
      keywords: ["partner", "partnership", "sponsor", "collab", "ngo"],
      a: "Schools, organizations, and groups can reach the team through the report and contact form; pick **partner inquiry**. Professionals who want a listing apply on Find Support. Hobby groups apply on the Community page.",
      links: [{ label: "Community", href: "community.html" }, { label: "Find support", href: "find-support.html" }],
      next: ["contact", "for-professionals", "run-a-group"]
    },
    {
      id: "report",
      chip: "Report a problem",
      action: "report",
      q: ["report a problem", "wrong number", "the hotline doesnt work", "mali yung number", "broken link", "report", "dead link", "may mali sa site", "number not working", "report a listing", "di gumagana yung number"],
      keywords: ["report", "wrong", "mali", "broken", "dead", "error", "gumagana"],
      a: "Thanks for flagging it. Tell me what's wrong and which page, and add an email only if you want a reply. The inbox isn't watched 24/7, so if you need help now, use the hotlines.",
      a_fil: "Salamat sa pag-report. Sabihin mo kung ano'ng mali at saang page. Email ay optional, kung gusto mo ng sagot. Hindi binabantayan ang inbox 24/7, kaya kung kailangan mo ng tulong ngayon, gamitin ang hotlines.",
      links: [],
      next: ["talk-now"]
    },
    {
      id: "contact",
      chip: "Contact the team",
      q: ["contact", "email address", "how to contact kadua", "pano kayo ma contact", "phone number of kadua", "facebook page", "message the team", "customer service"],
      keywords: ["contact", "email you", "email kayo", "facebook page", "message the team", "reach you", "ma contact"],
      a: "Use the **report and contact form** (link at the bottom of every page, or tap Report a problem here). Pick the category that fits: contact, partner inquiry, privacy request, or a wrong detail. Kadua doesn't run a phone line; for urgent help, use the hotlines.",
      links: [],
      next: ["report", "talk-now"]
    },
    {
      id: "community-groups",
      chip: "Community groups",
      q: ["community", "groups", "hobby groups", "may groups ba", "find friends", "clubs", "join a group", "meetups", "barkada"],
      keywords: ["community", "groups", "group", "hobby", "club", "clubs", "meetups"],
      a: "The Community page groups activities into categories like sports, arts and crafts, music, reading, games, faith and service, peer support, and campus groups. **Partner listings are still being set up**; you can sign up to hear when groups near you open.",
      links: [{ label: "Community", href: "community.html" }],
      next: ["run-a-group", "community-rules", "loneliness"]
    },
    {
      id: "run-a-group",
      chip: "I run a group",
      q: ["i run a group", "list my club", "organizer", "pa list ng group namin", "we have a running club", "add our org"],
      keywords: ["organizer", "organize", "run", "org", "list"],
      a: "Great. Use **I run a group** on the Community page. Kadua lists a group only after talking with the organizer and agreeing on the participation rules: meet in public places or platforms, a report link on every listing, and crisis routing to Immediate Help.",
      links: [{ label: "Community", href: "community.html" }],
      next: ["community-rules", "partner"]
    },
    {
      id: "community-rules",
      chip: "Group rules and safety",
      q: ["community rules", "is it safe to join groups", "safe ba sumali", "what if someone harasses me in a group", "rules", "moderation"],
      keywords: ["rules", "safe", "harass", "moderation"],
      a: "Every listed group has a named organizer Kadua has spoken with. No harassment, no sharing others' private info, no medical advice between members. Meetings are public. Reports go to the moderation contact and are acted on within 24 hours. Peer support isn't therapy.",
      links: [{ label: "Participation rules", href: "community.html" }],
      next: ["report", "community-groups"]
    },
    {
      id: "hotlines-checked",
      chip: "Are the hotlines checked?",
      q: ["are the hotlines legit", "how do you check the numbers", "updated ba yung hotlines", "last checked", "verified numbers", "totoo ba yung 1553"],
      keywords: ["legit", "updated", "checked", "verified", "numbers"],
      a: "Each number is checked against the operator's own page or a dated news report before it goes live, and rechecked every 90 days. Numbers that couldn't be confirmed stay off. The last-checked date is shown on the page.",
      links: [{ label: "Immediate help", href: "immediate-help.html" }],
      next: ["report", "talk-now"]
    },
    {
      id: "guides-reviewed",
      chip: "Who reviews the guides?",
      q: ["are the guides reviewed", "who wrote the guides", "sino nag review", "is this info accurate", "reliable ba", "sources"],
      keywords: ["reviewed", "wrote", "accurate", "reliable", "sources"],
      a: "Each guide is drafted from public health guidance (WHO, Philippine law and agencies) with sources at the end. A qualified mental health adviser reads it before it's marked reviewed, and guides still waiting say **Review status: pending** at the top.",
      links: [{ label: "Self-care guides", href: "self-care.html" }],
      next: ["self-care-guides"]
    },

    // ---------- Finding help ----------
    {
      id: "talk-now",
      chip: "Talk to someone now",
      action: "crisis-card",
      q: ["i need to talk to someone", "hotline", "kailangan ko ng kausap", "crisis line", "emergency number", "who can i call", "sino pwede tawagan", "i need help now", "may makakausap ba ako", "help me please", "need someone to talk to"],
      keywords: ["hotline", "talk", "kausap", "call", "tawagan", "crisis", "number"],
      a: "You can talk to a real person now, 24/7. **NCMH Crisis Hotline: 1553** (toll-free landline) or **0919-057-1553**. In danger right now: **911**. You don't need the right words. \"Hindi ko alam kung paano magsimula\" is a fine first line.",
      a_fil: "May makakausap kang totoong tao ngayon, 24/7. **NCMH Crisis Hotline: 1553** (toll-free landline) o **0919-057-1553**. Kung may panganib ngayon: **911**. Hindi mo kailangan ng tamang salita. \"Hindi ko alam kung paano magsimula\" ay okay na simula.",
      links: [{ label: "All hotlines", href: "immediate-help.html" }, { label: "Before you call", href: "guides/before-you-call.html" }],
      next: ["hotline-what-to-say", "hotline-busy"]
    },
    {
      id: "hotline-what-to-say",
      chip: "What do I say on a call?",
      q: ["what do i say on the hotline", "ano sasabihin ko pag tumawag", "scared to call", "natatakot ako tumawag", "what happens when i call", "what will they ask", "first time calling a hotline"],
      keywords: ["say", "sasabihin", "scared", "natatakot", "ask", "calling"],
      a: "A responder answers. They'll ask what's going on and whether you're safe right now. Speak in any language, share only what you're comfortable with. Crying or silence is fine. \"Hindi ko alam kung bakit ako tumawag, pero hindi ako okay\" is a complete opening.",
      links: [{ label: "Before you call a hotline", href: "guides/before-you-call.html" }, { label: "Immediate help", href: "immediate-help.html" }],
      next: ["talk-now", "hotline-busy"]
    },
    {
      id: "hotline-busy",
      chip: "The line is busy",
      q: ["hotline is busy", "walang sumasagot", "cant get through", "di ma contact", "no one answered", "busy line", "hindi sumasagot ang 1553"],
      keywords: ["busy", "sumasagot", "answered", "through", "contact"],
      a: "Busy means others are calling too. Try the next number on the Immediate Help page (NCMH has mobile lines, and In Touch runs a 24/7 line). In danger, call **911** or go to the nearest ER. Ask one person near you to stay with you meanwhile.",
      links: [{ label: "All hotlines", href: "immediate-help.html" }],
      next: ["talk-now", "report"]
    },
    {
      id: "emergency-other",
      chip: "Someone is hurt now",
      action: "crisis-card",
      q: ["someone is hurt", "my friend fainted", "may nasugatan", "someone collapsed", "accident", "my friend took something", "may nahimatay", "someone is bleeding", "my mom isnt waking up"],
      keywords: ["hurt", "fainted", "collapsed", "accident", "bleeding", "nasugatan"],
      a: "Call **911** now, or take them to the nearest emergency room. Stay with them. Kadua isn't an emergency service, but 911 is free and nationwide, 24/7.",
      links: [{ label: "Immediate help", href: "immediate-help.html" }],
      next: []
    },
    {
      id: "nearest-er",
      chip: "Nearest emergency room",
      q: ["nearest hospital", "emergency room", "saan ang pinakamalapit na ospital", "er near me", "hospital near me", "pinakamalapit na er", "where to go for emergency"],
      keywords: ["hospital", "ospital", "er", "emergency", "room"],
      a: "Any hospital emergency room takes walk-ins, no appointment needed. If it's urgent, call **911**. For non-urgent consults, the Free consult page has a map with a **Nearest to me** button.",
      links: [{ label: "Immediate help", href: "immediate-help.html" }, { label: "Free consult map", href: "free-consult.html" }],
      next: ["free-consult", "talk-now"]
    },
    {
      id: "find-professional",
      chip: "Find a professional",
      q: ["find a psychologist", "i need a therapist", "looking for a psychiatrist", "hanap ng counselor", "find professional help", "where can i get therapy", "saan makakahanap ng psychologist", "directory", "need a shrink", "find a doctor for mental health", "need a psychologist near me"],
      keywords: ["need a psychologist", "need a psychiatrist", "need a therapist", "see a therapist", "see a psychologist", "see a psychiatrist", "looking for", "find", "hanap", "makakahanap", "makahanap", "directory"],
      a: "The **Find support** directory lets you filter by type, mode (online or in person), area, and fee. Right now it shows sample entries while real ones clear verification, so for a real place today, try the **Free consult** list. Not sure who you need? Start with the choosing guide.",
      a_fil: "Sa **Find support** directory, puwede kang mag-filter ayon sa uri, online o personal, lugar, at singil. Sample entries pa lang ang nandoon habang dumadaan sa verification ang totoo. Para sa totoong lugar ngayon, tingnan ang listahan ng **Free consult**.",
      links: [{ label: "Find support", href: "find-support.html" }, { label: "Who do I need?", href: "guides/choosing-a-professional.html" }],
      next: ["free-consult", "psychologist-vs-psychiatrist", "therapy-cost"]
    },
    {
      id: "free-consult",
      chip: "Free consults near me",
      q: ["san ako pwede magpacheck up ng libre", "libreng check up sa psychiatrist", "free check up for mental health near me", "saan may libreng psychologist", "free consultation", "libreng konsulta", "free therapy", "free psychiatrist", "walang bayad na consult", "free counseling", "libre na psychologist", "free mental health check", "may libre ba", "free clinic near me", "may libre bang psychologist", "libreng psychiatrist", "may clinic ba malapit sa akin", "saan may clinic", "clinic near me", "where is the nearest clinic", "saan pwede magpatingin", "may specialist ba malapit", "nearest psychiatrist"],
      keywords: ["libre bang", "libreng", "libre", "free consult", "free mental health", "free clinic", "free psychologist", "near me", "walang bayad", "free counseling"],
      a: "Yes, there are free options. The **Free consult** page lists checked places: public hospitals like NCMH (free online consult) and PGH (charity OPD), city health centers (some free for residents only), and free online sessions. Each says who it's free for. Call ahead and book early; waits can be long.",
      a_fil: "Oo, may libre. Nasa **Free consult** page ang mga na-check na lugar: public hospitals tulad ng NCMH (libreng online consult) at PGH (charity OPD), city health centers (ang iba para sa residente lang), at libreng online sessions. Tumawag muna at mag-book nang maaga; puwedeng matagal ang pila.",
      links: [{ label: "Free consult", href: "free-consult.html" }],
      next: ["free-consult-qc", "free-consult-online", "consult-tips"]
    },
    {
      id: "free-consult-qc",
      chip: "Free consult in QC",
      q: ["quezon city free consult", "taga qc ako", "qc health center mental health", "free consult qc", "qc helpline", "quezon city residents"],
      keywords: ["qc", "quezon", "qcitizen"],
      a: "If you live in **Quezon City**, the city health centers offer free mental health consultation, screening, counseling, and referral, plus free maintenance medicines with a prescription. Bring a valid ID with a QC address. There are also six Mental Wellness Access Hubs. QC Helpline: **122**.",
      links: [{ label: "Free consult map", href: "free-consult.html" }],
      next: ["consult-tips", "free-medicines"]
    },
    {
      id: "free-consult-manila-area",
      chip: "Free consults in Metro Manila",
      q: ["free consult manila", "taguig free consult", "caloocan", "pgh psychiatry", "ncmh consult", "free consult makati", "pasig free psychiatrist", "pgh opd", "ncmh opd"],
      keywords: ["pgh", "ncmh", "opd", "charity", "caloocan", "taguig", "mandaluyong", "manila", "makati", "pasig"],
      a: "Checked Metro Manila entries include **NCMH** in Mandaluyong (free online consult), **PGH** in Manila (charity OPD, book on OCRA), **Caloocan Calm Space**, **Taguig** City Health Office (for residents), and QC health centers. Filter by city on the Free consult page for hours and how to book.",
      links: [{ label: "Free consult", href: "free-consult.html" }],
      next: ["consult-tips", "free-consult-online"]
    },
    {
      id: "free-consult-online",
      chip: "Free online consults",
      q: ["free online consultation", "online therapy free", "teleconsult", "free counseling online", "online psychologist libre", "virtual consult", "free telepsych", "online psychiatrist consult"],
      keywords: ["teleconsult", "telepsych", "online", "online consult", "virtual", "video call", "bulatao"],
      a: "Free online options on the list: **NCMH** free online consult with a psychiatrist for adults (the form opens 8 a.m. on working days and fills fast) and the **Ateneo Bulatao Center**'s one or two free sessions for any Filipino 18+. Neither is a crisis line.",
      links: [{ label: "Free consult", href: "free-consult.html" }],
      next: ["online-therapy", "talk-now"]
    },
    {
      id: "free-consult-provinces",
      chip: "Cavite, Laguna, Pampanga",
      q: ["free consult cavite", "libreng konsulta sa laguna", "pampanga mental health", "free psychiatrist calamba", "binan mental health clinic", "tagaytay counseling", "general trias health office", "carmona mental health", "free counseling in the province", "free consult near laguna"],
      keywords: ["cavite", "laguna", "pampanga", "calamba", "tagaytay", "binan", "general trias", "carmona", "san fernando", "province"],
      a: "Outside Metro Manila, the list has checked free entries in **Cavite** (Tagaytay, General Trias, Carmona), **Laguna** (Calamba, Biñan), and **Pampanga** (provincial center, by referral). Rizal has none confirmed yet. Filter by area on the Free consult page.",
      links: [{ label: "Free consult", href: "free-consult.html" }],
      next: ["consult-tips", "free-consult-online"]
    },
    {
      id: "consult-tips",
      chip: "What to bring to a consult",
      q: ["what to bring to the clinic", "ano dadalhin ko", "requirements for free consult", "how to book", "need referral ba", "what time to go", "tips for free clinic"],
      keywords: ["bring", "dadalhin", "requirements", "book", "referral"],
      a: "Bring a **valid ID**, plus proof of address if it's free for residents, and your PhilHealth number if relevant. Call first to ask what time to come and whether you need a barangay health center referral. Ask about medicines too; the consult may be free when they aren't.",
      links: [{ label: "Before your first visit", href: "free-consult.html" }, { label: "First session guide", href: "guides/first-session.html" }],
      next: ["long-wait", "free-medicines", "first-session"]
    },
    {
      id: "long-wait",
      chip: "The wait is long",
      q: ["waiting list is long", "matagal ang pila", "months wait", "no slots", "puno na yung slots", "cant get appointment"],
      keywords: ["wait", "waiting", "pila", "slots", "appointment"],
      a: "Free public clinics can have long waits, sometimes months, so book now even if it feels far off. Meanwhile, try another entry on the list or an online option. If things get worse while you wait, don't wait for the clinic: use the hotlines.",
      links: [{ label: "Free consult", href: "free-consult.html" }, { label: "Immediate help", href: "immediate-help.html" }],
      next: ["free-consult-online", "talk-now"]
    },
    {
      id: "free-medicines",
      chip: "Free medicines",
      q: ["free medicine", "libreng gamot", "free meds mental health", "where to get free antidepressants", "free maintenance meds", "may libreng gamot ba sa health center", "free psych meds"],
      keywords: ["medicine", "gamot", "meds"],
      a: "Some city health centers give mental health medicines free with a prescription: **Quezon City** (for residents), and health centers in **Manila** and **Pasig**. Which medicine is right for you is a doctor's call; I can't advise on that.",
      links: [{ label: "Free consult", href: "free-consult.html" }],
      next: ["medication", "free-consult-qc"]
    },
    {
      id: "psychologist-vs-psychiatrist",
      chip: "Psychologist or psychiatrist?",
      q: ["psychologist vs psychiatrist", "difference psychologist psychiatrist", "sino dapat puntahan", "who do i need", "psychiatrist or psychologist", "ano pinagkaiba", "which professional should i see", "who should i talk to first"],
      keywords: ["difference", "pinagkaiba", "vs", "versus", "puntahan", "which"],
      a: "**Psychiatrist:** a medical doctor; can diagnose and prescribe. **Psychologist:** talk therapy and assessment; doesn't prescribe. **Guidance counselor:** a good first stop for students, free on campus. Medication might be needed or symptoms are severe? Psychiatrist. Want to talk things through? Psychologist.",
      a_fil: "**Psychiatrist:** doktor; puwedeng mag-diagnose at magreseta. **Psychologist:** talk therapy at assessment; hindi nagrereseta. **Guidance counselor:** magandang unang puntahan ng estudyante, libre sa campus. Malala o baka kailangan ng gamot? Psychiatrist. Gusto mong may makausap? Psychologist.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }],
      next: ["what-psychometrician", "find-professional", "free-consult"]
    },
    {
      id: "what-psychologist",
      chip: "What a psychologist does",
      q: ["what does a psychologist do", "ano ginagawa ng psychologist", "psychologist", "do psychologists prescribe", "therapy with psychologist", "ano ang psychologist", "can psychologists give medicine"],
      keywords: ["psychologist", "prescribe"],
      a: "A psychologist is licensed by the PRC under the Philippine Psychology Act of 2009, trained in assessment and psychotherapy. They help with patterns, stress, grief, anxiety, or relationships. They **don't prescribe** medication.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }],
      next: ["what-psychiatrist", "find-professional"]
    },
    {
      id: "what-psychiatrist",
      chip: "What a psychiatrist does",
      q: ["what does a psychiatrist do", "psychiatrist", "ano ang psychiatrist", "doctor for mental health", "can a psychiatrist give meds", "psychiatrist vs doctor", "do psychiatrists do therapy"],
      keywords: ["psychiatrist"],
      a: "A psychiatrist is a **medical doctor** who specialized in mental health. They can assess, diagnose, and prescribe, and some also do talk therapy. Go here first if medication might be part of it, symptoms are severe or sudden, or a psychologist suggested a medical evaluation.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }],
      next: ["what-psychologist", "free-consult"]
    },
    {
      id: "what-counselor",
      chip: "Guidance counselors",
      q: ["guidance counselor", "what does a counselor do", "guidance office", "counselor vs psychologist", "school counselor", "rgc"],
      keywords: ["counselor", "guidance", "rgc"],
      a: "Guidance counselors are licensed under the Guidance and Counseling Act of 2004 and usually work in schools and universities. For students they're a good first stop: free on campus, they know the school's resources, and they can refer you onward.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }],
      next: ["student-help", "what-psychologist"]
    },
    {
      id: "what-psychometrician",
      chip: "What's a psychometrician?",
      q: ["psychometrician", "what does a psychometrician do", "rpm", "psychometrician vs psychologist", "can a psychometrician do therapy", "ano ang psychometrician"],
      keywords: ["psychometrician", "rpm"],
      a: "A psychometrician is also PRC-licensed under the Psychology Act of 2009. They give and score psychological tests, **under a licensed psychologist's supervision**. They don't diagnose or do therapy on their own. Some clinics have one talk with you first, then set you with a psychologist or psychiatrist.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }],
      next: ["psychologist-vs-psychiatrist", "find-professional"]
    },
    {
      id: "social-worker",
      chip: "Social workers",
      q: ["social worker", "dswd", "help with family situation", "case management", "practical help benefits", "what does a social worker do", "lgu social worker"],
      keywords: ["social", "dswd", "case"],
      a: "Registered social workers help with the practical side: family situations, benefits, referrals to public services, and case management. Many LGU health centers and NGOs offer this at no cost.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }],
      next: ["cant-afford", "family-conflict"]
    },
    {
      id: "check-license",
      chip: "Check a license",
      q: ["how to check license", "prc verification", "is my therapist licensed", "legit ba yung psychologist ko", "license number", "verify a psychologist"],
      keywords: ["license", "prc", "verify", "legit"],
      a: "Ask for their **PRC license number**. It's a normal question and a good sign if they answer easily. Then look it up on the PRC's online verification service. This applies to psychologists, psychiatrists (as physicians), and guidance counselors.",
      links: [{ label: "Check the license", href: "guides/choosing-a-professional.html" }],
      next: ["listing-verification", "first-session"]
    },
    {
      id: "therapy-cost",
      chip: "How much is therapy?",
      q: ["magkano therapy", "magkano magpatherapy", "magkano magpa consult sa psychologist", "how much does a psychologist charge", "what do therapists charge", "magkano singil ng psychiatrist", "rate ng therapist per session", "how much is therapy", "magkano ang psychologist", "therapy price", "psychiatrist fee", "magkano session", "cost of counseling", "is therapy expensive", "mahal ba therapy"],
      keywords: ["fee", "fees", "price", "expensive", "charge", "singil", "session", "rate"],
      a: "Fees vary a lot by professional, clinic, and whether it's online, so I won't guess a number. Ask the fee, session length, and cancellation rules before you book. Free and low-cost routes exist: public clinics, city health offices, and PhilHealth's outpatient package.",
      links: [{ label: "Free consult", href: "free-consult.html" }, { label: "Find support", href: "find-support.html" }],
      next: ["cant-afford", "philhealth", "free-consult"]
    },
    {
      id: "cant-afford",
      chip: "I can't afford it",
      q: ["walang pera pang therapy", "paano kung wala akong pambayad sa therapy", "therapy is too expensive for me", "di ko afford magpa therapy", "i cant afford therapy", "wala akong pera", "walang pambayad", "too expensive", "broke", "no money for psychiatrist", "student walang budget", "di ko kaya bayaran"],
      keywords: ["afford", "pera", "pambayad", "broke", "budget", "money"],
      a: "Money shouldn't be the wall. Try the **free consult** list, your city health office, a school guidance office if you're a student, university psychology clinics with supervised low-cost sessions, and PhilHealth's mental health package. Ask private clinics about sliding-scale fees.",
      a_fil: "Hindi dapat pera ang hadlang. Subukan ang listahan ng **libreng konsulta**, city health office, guidance office kung estudyante ka, university psychology clinics na may mababang singil, at PhilHealth mental health package. Tanungin din ang private clinics kung may sliding scale.",
      links: [{ label: "Free consult", href: "free-consult.html" }, { label: "Who do I need?", href: "guides/choosing-a-professional.html" }],
      next: ["free-consult", "philhealth", "student-help"]
    },
    {
      id: "philhealth",
      chip: "Does PhilHealth cover it?",
      q: ["philhealth", "does philhealth cover therapy", "philhealth mental health package", "sagot ba ng philhealth", "philhealth psychiatrist", "covered ba ng philhealth", "outpatient mental health benefit"],
      keywords: ["philhealth"],
      a: "PhilHealth's outpatient mental health package covers members and dependents **aged 10 and up**: up to ₱9,000 a year for general care and up to ₱16,000 for specialty care, at **PhilHealth-accredited facilities**. Ask the facility first if it's accredited and whether you'll pay anything on top.",
      links: [{ label: "PhilHealth note", href: "free-consult.html" }],
      next: ["yakap", "free-consult", "cant-afford"]
    },
    {
      id: "yakap",
      chip: "PhilHealth YAKAP",
      q: ["yakap", "philhealth yakap", "konsulta package", "yakap mental health", "yaman ng kalusugan", "philhealth konsulta"],
      keywords: ["yakap", "konsulta", "yaman"],
      a: "I can't confirm yet how YAKAP covers mental health consults, so I won't guess. Ask PhilHealth or your registered clinic directly. What Kadua has checked is PhilHealth's outpatient mental health package, explained on the Free consult page.",
      links: [{ label: "PhilHealth note", href: "free-consult.html" }],
      next: ["philhealth", "free-consult"]
    },
    {
      id: "online-therapy",
      chip: "Online therapy",
      q: ["online therapy", "is online therapy okay", "video call counseling", "teletherapy", "online counseling legit ba", "therapy through zoom"],
      keywords: ["online", "zoom", "video", "teletherapy"],
      a: "Many professionals see clients online. Find a private spot, use earphones, tell your household you need the room for an hour, and test the platform the day before. Still check the license and ask the fee first. The directory filters by mode.",
      links: [{ label: "First session guide", href: "guides/first-session.html" }, { label: "Find support", href: "find-support.html" }],
      next: ["free-consult-online", "check-license"]
    },
    {
      id: "what-is-therapy",
      chip: "What is therapy?",
      q: ["what is therapy", "ano ang therapy", "how does therapy work", "what happens in counseling", "does therapy work", "is therapy just talking"],
      keywords: ["therapy", "counseling", "talking"],
      a: "Therapy is regular, structured conversation with a trained professional about what's weighing on you, and practical ways to handle it. It's not a test you can fail. Fit matters: if after two or three sessions you don't feel heard, it's fine to say so or try someone else.",
      links: [{ label: "First session guide", href: "guides/first-session.html" }],
      next: ["first-session", "psychologist-vs-psychiatrist"]
    },
    {
      id: "first-session",
      chip: "My first session",
      q: ["first session", "first time therapy", "kinakabahan ako sa first session", "what to expect therapy", "unang session", "what do they ask in therapy", "prepare for counseling"],
      keywords: ["first", "unang", "expect", "prepare", "kinakabahan", "session"],
      a: "Write three lines before: what's been happening, how long, and what you'd like to change. Expect questions about your history, daily life, supports, and safety. You set the pace, and \"I'm not ready to talk about that yet\" is allowed. Sessions usually run 45 to 60 minutes.",
      links: [{ label: "What to expect in a first session", href: "guides/first-session.html" }],
      next: ["confidentiality", "therapy-fit"]
    },
    {
      id: "confidentiality",
      chip: "Is it confidential?",
      q: ["is therapy confidential", "will my therapist tell my parents", "sasabihin ba nila sa iba", "private ba ang session", "confidentiality", "will they report me", "sasabihin ba nila sa magulang ko"],
      keywords: ["confidential", "confidentiality", "psychologist tell", "therapist tell", "counselor tell", "doctor tell", "tell anyone", "sasabihin ba", "malalaman ba", "private ba"],
      a: "What you share in therapy is kept confidential, with limits: if there's a serious risk to your life or someone else's, the professional has a duty to act. A good one explains this up front. You can ask about it in the first session.",
      links: [{ label: "First session guide", href: "guides/first-session.html" }],
      next: ["first-session", "minors"]
    },
    {
      id: "therapy-fit",
      chip: "Not clicking with my therapist",
      q: ["i dont like my therapist", "therapist not helping", "di ko feel yung psychologist ko", "change therapist", "is it okay to switch", "bad therapist"],
      keywords: ["switch", "change", "like", "helping", "feel"],
      a: "Fit matters. If after two or three sessions you don't feel heard, say so, or try someone else. That's not failure; it's finding the right person. If something felt unsafe or unprofessional, you can report a listed professional to Kadua too.",
      links: [{ label: "First session guide", href: "guides/first-session.html" }, { label: "Find support", href: "find-support.html" }],
      next: ["find-professional", "report"]
    },
    {
      id: "minors",
      chip: "I'm under 18",
      q: ["im under 18", "minor ako", "need parents permission", "im 15", "highschool student need help", "can minors get therapy", "do i need parental consent", "menor de edad ako", "im 17"],
      keywords: ["15", "16", "17", "minor", "menor de edad", "without my parents", "under 18", "highschool", "high school", "parental consent"],
      a: "Some services need a parent or guardian with you if you're under 18 (PGH, for example), and some free online options are 18+ only. A good first step is your **school guidance counselor**. The hotlines are open to anyone, any age.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }, { label: "Immediate help", href: "immediate-help.html" }],
      next: ["student-help", "talk-now"]
    },
    {
      id: "student-help",
      chip: "I'm a student",
      q: ["ayoko pumasok sa school", "ayaw ko na pumasok", "i dont want to go to school", "skip school lagi", "where can students get help", "estudyante ako saan ako pupunta sa school", "help for college students", "guidance office help", "im a student", "college student need help", "school stress who to talk to", "estudyante ako", "uni counseling", "campus mental health", "guidance office help"],
      keywords: ["student", "estudyante", "school", "campus", "college", "university"],
      a: "Start with your **school guidance office**. Counselors there are free, know the school's resources, and can refer you onward. Many universities also run psychology clinics with low-cost sessions. For exam pressure, there's a free grounding kit and a student stress workbook.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }, { label: "Grounding and breathing", href: "kit/grounding-and-breathing.html" }],
      next: ["exam-stress", "what-counselor", "minors"]
    },
    {
      id: "worker-help",
      chip: "Help through work or HMO",
      q: ["work stress who to talk to", "hr mental health", "eap", "employee assistance", "my company has hmo", "hmo mental health", "office worker need help", "is therapy covered by my hmo", "maxicare mental health"],
      keywords: ["hmo", "my hmo", "maxicare", "intellicare", "eap", "hr", "employee", "company"],
      a: "Ask HR whether your company has an **employee assistance program (EAP)** or whether your HMO covers mental health consults; many do, but coverage differs, so check yours. You don't have to tell HR why. Outside work, the free consult list and directory are open to you.",
      links: [{ label: "Find support", href: "find-support.html" }, { label: "Free consult", href: "free-consult.html" }],
      next: ["burnout", "therapy-cost"]
    },
    {
      id: "help-friend",
      chip: "Helping a friend",
      q: ["how to help a friend", "my friend is depressed", "paano tulungan kaibigan ko", "friend is struggling", "worried about my friend", "barkada ko malungkot", "what do i say to a sad friend", "support a friend"],
      keywords: ["my friend", "friend is", "kaibigan ko", "barkada ko", "help a friend", "support a friend"],
      a: "Start with what you noticed: \"Napansin ko lang, parang mabigat ka these days. Okay ka lang ba?\" Listen without fixing. Don't diagnose. If you're worried, ask plainly whether they're thinking of hurting themselves; asking directly doesn't plant the idea, it opens the door.",
      a_fil: "Simulan sa napansin mo: \"Napansin ko lang, parang mabigat ka these days. Okay ka lang ba?\" Makinig nang hindi inaayos. Huwag mag-diagnose. Kung nag-aalala ka, tanungin nang diretso kung naiisip niyang saktan ang sarili niya.",
      links: [{ label: "How to support someone", href: "guides/supporting-someone.html" }],
      next: ["friend-in-danger", "help-family", "caregiver-limits"]
    },
    {
      id: "friend-in-danger",
      chip: "My friend may be in danger",
      action: "crisis-card",
      q: ["my friend wants to hurt himself", "friend talking about dying", "kaibigan ko gusto mawala", "friend posted goodbye", "my classmate said he wants to end it", "what if my friend says yes"],
      keywords: ["friend", "kaibigan", "classmate"],
      a: "If they're in danger now, call **911** or the NCMH Crisis Hotline (**1553**) together, or go with them to the nearest ER. Don't leave them alone. Put medicines and sharp objects out of reach. Stay calm; you don't need perfect words.",
      links: [{ label: "How to support someone", href: "guides/supporting-someone.html" }, { label: "Immediate help", href: "immediate-help.html" }],
      next: ["help-friend", "caregiver-limits"]
    },
    {
      id: "help-family",
      chip: "Helping a family member",
      q: ["my mom is depressed", "help my parent", "kapatid ko may problema", "family member struggling", "my dad wont get help", "how to convince my family to see a doctor", "partner is struggling", "ayaw magpatingin ng nanay ko", "my brother wont see a doctor"],
      keywords: ["papa ko", "mama ko", "nanay ko", "tatay ko", "ayaw magpatingin", "my mom", "my dad", "my sister", "my brother", "kapatid", "family member"],
      a: "Pick a calm, private moment and say what you've noticed, without labels. Offer practical help: find a clinic together, sit with them while they book, go along. You can't force it, so keep the door open and check in again. If they're in danger, call 911 or 1553.",
      links: [{ label: "How to support someone", href: "guides/supporting-someone.html" }, { label: "Free consult", href: "free-consult.html" }],
      next: ["explain-anxiety-family", "caregiver-limits", "free-consult"]
    },
    {
      id: "caregiver-limits",
      chip: "I'm tired from helping",
      q: ["im tired of helping", "drained from supporting", "napapagod na ako mag alaga", "caregiver burnout", "who helps the helper", "i cant carry this alone", "exhausted from caring for my dad", "pagod na ako nag aalaga"],
      keywords: ["taking care of", "care of", "nag aalaga", "mag alaga", "caring for", "caregiver", "helping", "supporting", "drained"],
      a: "You're a friend or family member, not their therapist, and you're allowed limits. Ask someone else to help carry it, and look after your own sleep and support. Talking to a professional for yourself is fair too.",
      links: [{ label: "How to support someone", href: "guides/supporting-someone.html" }, { label: "My support plan", href: "kit/my-support-plan.html" }],
      next: ["support-plan", "find-professional"]
    },

    // ---------- Self-care literacy ----------
    {
      id: "self-care-guides",
      chip: "Self-care guides",
      q: ["self care", "guides", "tips", "self help", "mga guide", "read something helpful", "self care tips"],
      keywords: ["self", "care", "guides", "tips"],
      a: "Five short guides (about five minutes each): choosing a professional, your first session, before you call a hotline, everyday self-care that costs nothing, and supporting someone. There's also a free kit: grounding and breathing, sleep reset, journaling prompts, and a support plan.",
      links: [{ label: "Self-care", href: "self-care.html" }],
      next: ["everyday-self-care", "kit-overview"]
    },
    {
      id: "kit-overview",
      chip: "Free self-care kit",
      q: ["free kit", "kit pages", "exercises", "worksheets", "tools for anxiety", "free resources", "activities"],
      keywords: ["kit", "exercises", "worksheets", "tools", "resources", "activities"],
      a: "Four free kit pages: **Grounding and Breathing: A Pocket Card**, **The 7-Night Sleep Reset**, **30 Journaling Prompts, in English and Filipino**, and **My Support Plan**. Three longer guides are paid; see the Plans page.",
      links: [{ label: "Grounding and breathing", href: "kit/grounding-and-breathing.html" }, { label: "Sleep reset", href: "kit/sleep-reset.html" }, { label: "My support plan", href: "kit/my-support-plan.html" }],
      next: ["journaling", "paid-guides"]
    },
    {
      id: "everyday-self-care",
      chip: "Everyday self-care",
      q: ["everyday self care", "daily habits for mental health", "free ways to feel better", "simple habits", "routine", "how to take care of my mental health"],
      keywords: ["everyday", "daily", "habits", "routine"],
      a: "Five small moves with evidence behind them: same **wake-up time** daily, **daylight** early, a little **movement** every day, **one real conversation** with someone you trust, and **grounding** when stress spikes. Boring, free, and doable on a bad day.",
      links: [{ label: "Everyday self-care", href: "guides/everyday-self-care.html" }],
      next: ["grounding", "when-to-get-help"]
    },
    {
      id: "stress",
      chip: "I'm stressed",
      q: ["im stressed", "stress", "stressed out", "sobrang stress", "na stress ako", "too much pressure", "overwhelmed", "dami kong problema", "stress na stress"],
      keywords: ["stress", "stressed", "pressure", "overwhelmed", "problema"],
      a: "Try this now: notice what you're thinking, **breathe out slower than you breathe in**, name five things you can see, then go back to one small task. Over the week, steady sleep, a short walk, and one real conversation help. Stress that won't ease is worth talking to someone about.",
      a_fil: "Subukan ngayon: pansinin ang iniisip mo, **huminga palabas nang mas mabagal kaysa paloob**, pangalanan ang limang bagay na nakikita mo, tapos bumalik sa isang maliit na gawain. Sa buong linggo, makakatulong ang maayos na tulog, maikling lakad, at isang totoong kwentuhan.",
      links: [{ label: "Grounding and breathing", href: "kit/grounding-and-breathing.html" }, { label: "Everyday self-care", href: "guides/everyday-self-care.html" }],
      next: ["burnout", "when-to-get-help"]
    },
    {
      id: "worry",
      chip: "I worry a lot",
      q: ["natatakot ako", "kabado ako", "ninenerbyos ako", "nag aalala ako lagi", "lagi akong kinakabahan", "i feel anxious", "i worry a lot", "anxious", "anxiety", "kinakabahan ako lagi", "nag aalala", "always worried", "praning", "nervous all the time", "balisa"],
      keywords: ["kaba", "kabado", "nerbyos", "takot", "alala", "worry", "anxious", "anxiety", "kinakabahan", "aalala", "nervous", "balisa", "praning"],
      a: "Worry likes to run on repeat. Try setting a short **worry time** each day: write the worries down, then close the notebook. When it spikes, slow your breathing and ground yourself. If worry gets in the way of school, work, or sleep most days for weeks, talk to a professional.",
      a_fil: "Mahilig umikot-ikot ang pag-aalala. Subukan ang **worry time**: ilang minuto bawat araw para isulat lahat ng inaalala mo, tapos isara ang notebook. Kapag biglang tumaas ang kaba, huminga palabas nang mas mabagal kaysa paloob. Kung ilang linggo na itong humaharang sa pag-aaral, trabaho, o tulog, kumausap ng propesyonal.",
      links: [{ label: "Grounding and breathing", href: "kit/grounding-and-breathing.html" }, { label: "Everyday anxiety in 14 days", href: "kit/everyday-anxiety-14-days.html" }],
      next: ["overthinking", "panic-now", "when-to-get-help"]
    },
    {
      id: "cant-sleep",
      chip: "I can't sleep",
      q: ["cant sleep", "di ako makatulog", "insomnia", "puyat", "hirap matulog", "awake at 3am", "gising pa ako", "sleep problems", "late na ako natutulog"],
      keywords: ["sleep", "makatulog", "insomnia", "puyat", "matulog", "awake", "gising"],
      a: "Sleep is easier to fix from the morning end: **same wake-up time daily**, daylight soon after. At night, cut caffeine after lunch, put the phone away, and keep the room dark. If you're awake in bed a long time, get up and do something quiet, then try again.",
      a_fil: "Mas madaling ayusin ang tulog sa umaga: **parehong oras ng gising araw-araw**, at araw agad pagkagising. Sa gabi, iwas kape pagkatapos ng tanghali, itabi ang phone, at padilimin ang kwarto. Kung matagal ka nang gising sa kama, bumangon at gumawa ng tahimik, tapos subukan ulit.",
      links: [{ label: "Sleep reset", href: "kit/sleep-reset.html" }],
      next: ["overthinking", "when-to-get-help"]
    },
    {
      id: "panic-now",
      chip: "I'm panicking right now",
      q: ["panic attack", "im panicking", "di ako makahinga", "heart racing", "nanginginig ako", "hyperventilating", "panic", "inaatake ako ng kaba", "kinakapos hininga ko", "mabilis tibok ng puso ko", "hinihingal ako"],
      keywords: ["panic", "panicking", "tibok ng puso", "heart racing", "hingal", "hinihingal", "makahinga", "nanginginig", "kaba", "hyperventilating"],
      a: "Right now: **1.** Breathe out slowly, longer than you breathe in. **2.** Feet flat, name 5 things you see and 4 you can touch. **3.** Tell yourself: this wave peaks, then passes. If you have chest pain, it's your first time, or it won't ease, call **911**.",
      a_fil: "Ngayon na: **1.** Huminga palabas nang mabagal, mas mahaba kaysa paloob. **2.** Paa sa sahig, pangalanan ang 5 nakikita mo at 4 na nahahawakan mo. **3.** Sabihin sa sarili: aabot ito sa rurok, tapos lilipas. Kung may sakit sa dibdib, unang beses, o hindi humuhupa, tumawag sa **911**.",
      links: [{ label: "Grounding and breathing", href: "kit/grounding-and-breathing.html" }],
      next: ["breathing", "worry", "talk-now"]
    },
    {
      id: "grounding",
      chip: "How to calm down",
      q: ["grounding", "5 4 3 2 1", "grounding technique", "how to calm down", "pano kumalma", "calm down fast"],
      keywords: ["grounding", "calm", "kumalma"],
      a: "A simple one from the WHO's stress guide: **notice** what you're thinking and feeling, **slow** your breathing, **name** five things you can see, then **come back** to what you were doing. It's a skill, so it gets easier with practice.",
      links: [{ label: "Grounding and breathing", href: "kit/grounding-and-breathing.html" }],
      next: ["breathing", "panic-now"]
    },
    {
      id: "breathing",
      chip: "A breathing exercise",
      q: ["breathing exercise", "how to breathe", "box breathing", "hinga", "breathing technique", "deep breathing"],
      keywords: ["breathing", "breathe", "hinga", "breath"],
      a: "Breathe in through your nose for about 4 counts, then out slowly for about 6. A longer out-breath tells your body to slow down. Do it for a minute or two. The kit page has a paced version you can follow.",
      links: [{ label: "Grounding and breathing", href: "kit/grounding-and-breathing.html" }],
      next: ["grounding", "stress"]
    },
    {
      id: "overthinking",
      chip: "I can't stop overthinking",
      q: ["overthinking", "di ko mapigilan mag isip", "my mind wont stop", "paulit ulit sa isip ko", "racing thoughts", "overthink", "ang daming iniisip"],
      keywords: ["overthinking", "overthink", "isip", "iniisip", "thoughts", "mind"],
      a: "Get it out of your head and onto paper. Write the thought, then one line: **\"What can I do about this today?\"** If nothing, park it for tomorrow's worry time. Moving your body for ten minutes helps break the loop too.",
      a_fil: "Ilabas mo sa isip at isulat. Isulat ang iniisip, tapos isang linya: **\"Ano'ng magagawa ko dito ngayong araw?\"** Kung wala, itabi muna para bukas. Nakakatulong din ang sampung minutong paggalaw para maputol ang ikot.",
      links: [{ label: "Journaling prompts", href: "kit/journaling-prompts.html" }],
      next: ["worry", "cant-sleep"]
    },
    {
      id: "need-a-friend",
      chip: "I need a friend",
      q: ["i need a friend", "can you be my friend", "be my friend", "will you be my friend", "i want a friend", "i wish i had a friend", "wala akong kaibigan", "gusto ko ng kaibigan", "kailangan ko ng kaibigan", "pwede ba kitang maging kaibigan", "friend mo ako", "friends tayo", "sana may kaibigan ako", "wala akong friends"],
      keywords: ["need a friend", "be my friend", "a friend", "want a friend", "kailangan ko ng kaibigan", "gusto ko ng kaibigan", "wala akong kaibigan", "maging kaibigan", "friends tayo", "wala akong friends"],
      a: "I'm really glad you said that out loud. I'm an automated helper, so I can't be a friend the way a person can, but I can help you find people. One small step today: message someone you used to talk to, even just \"hi, naalala kita.\" Groups built around something you enjoy make new friends easier, because talking isn't the main point. And if tonight feels heavy, the hotlines have real people who'll talk with you, 24/7, free.",
      a_fil: "Natutuwa ako na sinabi mo 'yan. Automated helper lang ako kaya hindi ako puwedeng maging kaibigan gaya ng tao, pero matutulungan kitang makahanap ng mga tao. Isang maliit na hakbang ngayon: mag-message sa taong dati mong kausap, kahit \"hi, naalala kita\" lang. Mas madaling magkaroon ng bagong kaibigan sa grupong nakabase sa bagay na gusto mo, kasi hindi pag-uusap ang pangunahing gagawin. At kung mabigat ngayong gabi, may totoong tao sa hotlines na kakausap sa iyo, 24/7, libre.",
      links: [{ label: "Community and hobbies", href: "community.html" }, { label: "Talk to someone now", href: "immediate-help.html" }],
      next: ["community-groups", "talk-now", "loneliness"]
    },
    {
      id: "loneliness",
      chip: "I feel lonely",
      q: ["walang nagmamahal sa akin", "feeling ko walang may pake sakin", "i feel unloved", "parang walang may care sakin", "lonely ako", "mag isa ako lagi", "walang nakakaintindi sa akin", "i feel alone", "im lonely", "walang kaibigan", "nag iisa ako", "feel alone", "no friends", "malungkot mag isa", "isolated", "walang kausap", "wala akong makausap", "nobody cares about me", "no one cares about me", "no one cares", "walang may pakialam sa akin", "walang nagmamalasakit sa akin", "walang pumapansin sa akin", "i feel invisible"],
      keywords: ["nagmamahal", "pake", "unloved", "lonely", "iisa", "lonely", "alone", "walang kausap", "wala akong kausap", "mag isa", "nag iisa", "isolated", "walang kaibigan", "kausap", "nobody cares", "no one cares", "pakialam", "pumapansin", "invisible"],
      a: "Loneliness is common, and it's easier to fix in small steps than big ones. Message one person today, not about anything in particular. Try a group built around something you already enjoy, where talking isn't the main point. If you need a voice tonight, the hotlines answer 24/7.",
      a_fil: "Karaniwan ang pakiramdam na nag-iisa, at mas madaling ayusin nang paunti-unti. Mag-message sa isang tao ngayon, kahit walang dahilan. Subukan ang grupo sa bagay na gusto mo na. Kung kailangan mo ng kausap ngayong gabi, sumasagot ang hotlines 24/7.",
      links: [{ label: "Community", href: "community.html" }, { label: "Everyday self-care", href: "guides/everyday-self-care.html" }],
      next: ["community-groups", "talk-now"]
    },
    {
      id: "burnout",
      chip: "I'm burned out",
      q: ["napapagod na ako lagi", "pagod na pagod ako", "ubos na ubos na ako", "burnout", "burned out", "pagod na pagod sa trabaho", "exhausted from work", "drained", "ubos na ako", "toxic work", "sobrang pagod"],
      keywords: ["burnout", "burned", "burnt", "pagod", "drained", "ubos", "job", "trabaho", "work"],
      a: "Burnout builds from long stress without enough recovery. Protect the basics first: sleep, food, a real break each day. Write down what drains you most and one thing you could drop or ask help with. If it lasts weeks, a professional can help, and your HR or HMO may cover it.",
      a_fil: "Nabubuo ang burnout sa matagal na stress na kulang sa pahinga. Unahin ang basics: tulog, pagkain, at totoong break araw-araw. Isulat kung ano ang pinakanakakaubos sa'yo at isang bagay na puwede mong bitawan o ipasa. Kung ilang linggo na, makakatulong ang propesyonal, at baka sagot ito ng HR o HMO mo.",
      links: [{ label: "Everyday self-care", href: "guides/everyday-self-care.html" }, { label: "My support plan", href: "kit/my-support-plan.html" }],
      next: ["worker-help", "when-to-get-help"]
    },
    {
      id: "exam-stress",
      chip: "Exam stress",
      q: ["exam stress", "finals", "board exam", "kinakabahan sa exam", "thesis stress", "bagsak", "failing my subjects", "midterms", "deadline sa school"],
      keywords: ["exam", "exams", "finals", "board", "thesis", "bagsak", "bumagsak", "failing", "midterms"],
      a: "Break it into small blocks: 25 to 45 minutes of study, then a short break away from the screen. Keep your sleep; an all-nighter costs more than it gives. Before the exam, slow breathing helps the nerves. If school pressure is constant, your guidance office is free.",
      a_fil: "Hatiin sa maliliit: 25 hanggang 45 minutong aral, tapos maikling pahinga palayo sa screen. Ingatan ang tulog; mas malaki ang nawawala sa puyat. Bago ang exam, nakakatulong ang mabagal na paghinga. Kung lagi ang pressure, libre ang guidance office.",
      links: [{ label: "Grounding and breathing", href: "kit/grounding-and-breathing.html" }, { label: "Student stress workbook", href: "kit/student-stress-workbook.html" }],
      next: ["student-help", "cant-sleep"]
    },
    {
      id: "grief",
      chip: "I lost someone",
      q: ["grief", "someone died", "namatayan ako", "lost my mom", "nawala si lola", "mourning", "my pet died", "pano mag move on sa pagkamatay"],
      keywords: ["grief", "died", "namatay", "namatayan", "passed", "lost", "mourning", "pagkamatay"],
      a: "I'm sorry. Grief has no right schedule, and it comes in waves. Keep the basics going (sleep, food, a few people), and let yourself talk about them. Writing to the person can help. If after months it still stops you from functioning, a psychologist can walk through it with you.",
      links: [{ label: "Journaling prompts", href: "kit/journaling-prompts.html" }, { label: "Find support", href: "find-support.html" }],
      next: ["loneliness", "find-professional"]
    },
    {
      id: "breakup",
      chip: "Going through a breakup",
      q: ["breakup", "broken hearted", "iniwan ako", "nakipaghiwalay", "my ex", "heartbreak", "hiwalay kami", "cheated on", "brokenhearted"],
      keywords: ["breakup", "broke", "heartbreak", "iniwan", "ex", "hiwalay", "cheated", "jowa", "boyfriend", "girlfriend"],
      a: "Breakups hurt for real. For now: lean on a friend, keep your routine, and give yourself a break from checking their profile (mute is fine). Write what you're feeling instead of sending it. If the sadness doesn't lift for a few weeks, talking to someone helps.",
      links: [{ label: "Journaling prompts", href: "kit/journaling-prompts.html" }],
      next: ["loneliness", "social-media", "sad"]
    },
    {
      id: "family-conflict",
      chip: "Problems at home",
      q: ["family problems", "away sa bahay", "my parents fight", "magulang ko lagi nag aaway", "toxic family", "problema sa pamilya", "parents dont understand me", "conflict with family"],
      keywords: ["family", "pamilya", "parents", "magulang", "away", "bahay", "toxic"],
      a: "Family conflict is tiring when you can't leave it. Pick calm moments to talk, use \"I\" sentences, and know you can step away from a fight. A support plan helps you know who to reach. If anyone is hurting you, that's not a family matter to bear alone: call **911** or 1553.",
      a_fil: "Nakakapagod ang away sa pamilya lalo na kung di ka makaalis. Pumili ng kalmadong oras para mag-usap, magsalita mula sa sarili mong nararamdaman, at puwede kang lumayo muna sa away. Kung may nananakit sa iyo, hindi mo kailangang tiisin mag-isa: tumawag sa **911** o 1553.",
      links: [{ label: "My support plan", href: "kit/my-support-plan.html" }, { label: "Journaling prompts", href: "kit/journaling-prompts.html" }],
      next: ["explain-anxiety-family", "social-worker", "talk-now"]
    },
    {
      id: "social-media",
      chip: "Too much social media",
      q: ["social media", "doomscrolling", "comparing myself online", "addicted to phone", "tiktok all night", "fb makes me sad", "screen time", "i keep scrolling facebook", "adik ako sa tiktok"],
      keywords: ["tiktok", "facebook", "fb", "instagram", "ig", "scrolling", "scroll", "doomscroll", "doomscrolling", "social media", "screen time"],
      a: "Feeds are built to keep you scrolling. Try small limits: no phone the first and last 30 minutes of the day, mute accounts that leave you feeling worse, and swap one scroll session for a walk or a call. Notice how you feel after, not during.",
      links: [{ label: "Everyday self-care", href: "guides/everyday-self-care.html" }],
      next: ["cant-sleep", "loneliness"]
    },
    {
      id: "unmotivated",
      chip: "No motivation",
      q: ["no motivation", "tinatamad ako", "unmotivated", "cant get out of bed", "walang gana", "lazy", "hirap kumilos", "procrastinating"],
      keywords: ["motivation", "tinatamad", "unmotivated", "gana", "lazy", "procrastinating", "bed"],
      a: "Motivation usually shows up after you start, not before. Pick a task so small it feels silly (two minutes, one sink of dishes). Get daylight and move a little. If you've lost interest in almost everything for two weeks or more, that's worth checking with a professional.",
      links: [{ label: "Everyday self-care", href: "guides/everyday-self-care.html" }],
      next: ["sad", "when-to-get-help"]
    },
    {
      id: "sad",
      chip: "I feel low",
      q: ["nalulumbay ako", "parang wala akong silbi", "walang kwenta ako", "i feel useless", "i feel worthless", "ayoko lumabas ng bahay", "ayoko makipag usap kahit kanino", "im tired of everything", "pagod na ako sa lahat ng bagay", "nalulungkot ako", "sobrang lungkot ko ngayon", "ang lungkot ko", "sad ako", "down ako today", "hindi ako okay", "di ako ok", "nasasaktan ako", "masakit sa loob ko", "wala akong gana", "parang ang bigat ng loob ko", "i feel so sad", "ok lang ba umiyak", "is it okay to cry", "iyak ako ng iyak", "i keep crying for no reason", "im sad", "malungkot ako", "feeling down", "depressed ako", "empty", "walang gana sa buhay", "feeling low", "numb", "naiiyak ako lagi"],
      keywords: ["silbi", "walang kwenta", "useless", "worthless", "lumbay", "lungkot", "lumbay", "bigat ng loob", "hindi ako okay", "di ako ok", "sad ako", "down ako", "sad", "malungkot", "down", "empty", "low", "numb", "naiiyak", "depressed ako"],
      a: "Thanks for saying it. Low days happen, and small things help: daylight, a short walk, one message to someone you trust. If it's been two weeks or more, most days, with sleep off or no interest in things, talk to a professional. If you're thinking of not wanting to be here, call 1553 now.",
      a_fil: "Salamat at sinabi mo. Normal ang malungkot na araw, at may maliliit na bagay na nakakatulong: kaunting araw sa labas, maikling lakad, isang message sa taong pinagkakatiwalaan mo. Kung dalawang linggo na o higit pa, halos araw-araw, at apektado na ang tulog o gana mo, kumausap ng propesyonal. Kung naiisip mong ayaw mo nang mabuhay, tumawag sa 1553 ngayon.",
      links: [{ label: "Everyday self-care", href: "guides/everyday-self-care.html" }, { label: "Free consult", href: "free-consult.html" }],
      next: ["when-to-get-help", "talk-now", "diagnose"]
    },
    {
      id: "anger",
      chip: "I get angry fast",
      q: ["nakakabwisit", "bwisit na bwisit ako", "asar na asar ako", "naaasar ako", "nakakainis", "nakakainis sila", "ang daming nakakainis", "naiinis ako sa mga tao", "nagagalit ako", "inis na inis ako", "sobrang galit ko", "im angry", "galit na galit ako", "anger issues", "i get mad easily", "mainitin ulo ko", "naiinis ako sa lahat", "madali akong magalit", "nagagalit ako agad"],
      keywords: ["bwisit", "nakakabwisit", "asar", "naasar", "naaasar", "nakakainis", "naiinis", "nakakagalit", "angry", "galit", "magalit", "nagagalit", "inis", "naiinis", "mainis", "anger", "mainitin", "rage"],
      a: "Anger is a signal, not a flaw. When it rises, step away, breathe out slowly, and wait before you reply or send anything. Later, write what set it off. If you're scared you might hurt someone or yourself, call 911 or 1553 now.",
      a_fil: "Senyales ang galit, hindi kahinaan. Kapag umaakyat na, lumayo muna, huminga palabas nang dahan-dahan, at maghintay bago sumagot o mag-send. Mamaya, isulat kung ano ang nag-trigger. Kung natatakot kang may masaktan ka o masaktan mo ang sarili mo, tumawag sa 911 o 1553 ngayon.",
      links: [{ label: "Grounding and breathing", href: "kit/grounding-and-breathing.html" }],
      next: ["breathing", "find-professional"]
    },
    {
      id: "homesick",
      chip: "I'm homesick",
      q: ["homesick", "miss home", "namimiss ko pamilya ko", "new city lonely", "dorm life lonely", "far from family", "nangungulila"],
      keywords: ["homesick", "miss", "namimiss", "dorm", "far", "nangungulila"],
      a: "Missing home is normal, especially early on. Set a regular call time with family, build one small routine in the new place, and find one group to show up to. It usually eases as the new place gets familiar.",
      links: [{ label: "Community", href: "community.html" }, { label: "Journaling prompts", href: "kit/journaling-prompts.html" }],
      next: ["loneliness", "ofw-family"]
    },
    {
      id: "ofw-family",
      chip: "OFW and family distance",
      q: ["ofw family", "my parent is an ofw", "nasa abroad si papa", "im an ofw", "working abroad sad", "long distance family", "ofw ako"],
      keywords: ["ofw", "abroad", "distance", "overseas"],
      a: "Distance is hard on both sides. Keep regular, short calls instead of rare long ones, share small daily things, not just big news, and lean on the people near you. Kadua's lists are Philippines-based; if you're abroad, look for support where you live.",
      links: [{ label: "My support plan", href: "kit/my-support-plan.html" }],
      next: ["homesick", "loneliness"]
    },
    {
      id: "holiday-stress",
      chip: "Holiday stress",
      q: ["holiday stress", "christmas stress", "pasko lonely", "family reunion anxiety", "new year sad", "noche buena stress", "stress ngayong pasko"],
      keywords: ["pasko", "christmas", "noche buena", "holidays", "holiday", "new year", "bagong taon", "reunion"],
      a: "Holidays bring pressure: money, family questions, being alone while everyone posts. Plan a short exit line for hard conversations, set a budget, and keep one quiet hour for yourself. The NCMH Crisis Hotline is open 24 hours, holidays included.",
      links: [{ label: "My support plan", href: "kit/my-support-plan.html" }, { label: "Immediate help", href: "immediate-help.html" }],
      next: ["family-conflict", "money-stress", "loneliness"]
    },
    {
      id: "money-stress",
      chip: "Money stress",
      q: ["money problems", "utang", "financial stress", "walang pera stress", "bills", "baon sa utang", "worried about money"],
      keywords: ["utang", "baon", "financial", "bills", "pera"],
      a: "Money stress is real stress. Write everything down in one place, pick one next step, and talk to one person you trust. A social worker at your LGU can point you to public assistance. If you need care but can't pay, there are free consults.",
      links: [{ label: "Free consult", href: "free-consult.html" }, { label: "My support plan", href: "kit/my-support-plan.html" }],
      next: ["cant-afford", "social-worker", "stress"]
    },
    {
      id: "journaling",
      chip: "Journaling prompts",
      q: ["journaling", "journal prompts", "what to write in journal", "pano mag journal", "writing helps", "diary"],
      keywords: ["journal", "journaling", "diary", "write"],
      a: "Journaling works best short and regular. Try: what happened today, how it felt, and one thing that helped even a little. The free prompts page has more, and any notebook or your notes app works.",
      links: [{ label: "Journaling prompts", href: "kit/journaling-prompts.html" }],
      next: ["overthinking", "guided-journal"]
    },
    {
      id: "support-plan",
      chip: "Make a support plan",
      q: ["support plan", "safety plan", "make a plan", "my support plan", "who to call list", "plan for bad days"],
      keywords: ["plan", "safety", "support"],
      a: "A support plan is a short list you fill in on a good day for a bad one: signs you're slipping, what helps, people you can message, and the hotlines. The free kit page walks you through it.",
      links: [{ label: "My support plan", href: "kit/my-support-plan.html" }],
      next: ["talk-now", "everyday-self-care"]
    },
    {
      id: "when-to-get-help",
      chip: "When to get help",
      q: ["when should i see a professional", "do i need therapy", "kailan dapat magpatingin", "is it serious", "normal pa ba to", "should i get help", "how do i know if i need help"],
      keywords: ["how do i know", "do i need", "if i need", "kailan", "should i get help", "normal pa ba", "magpatingin"],
      a: "A good line: **two weeks or more**, most days, of sleep way off, no interest in things you used to like, struggling at school or work, or pulling away from everyone. That's the point to stop managing alone. Thoughts of not wanting to be here? Go to Immediate Help now.",
      links: [{ label: "Everyday self-care", href: "guides/everyday-self-care.html" }, { label: "Find support", href: "find-support.html" }],
      next: ["free-consult", "psychologist-vs-psychiatrist", "talk-now"]
    },
    {
      id: "anxiety-14-days",
      chip: "Anxiety in 14 days guide",
      q: ["everyday anxiety 14 days", "14 day anxiety program", "anxiety guide", "anxiety workbook", "two week anxiety plan", "14 days guide", "daily anxiety guide"],
      keywords: ["14", "program", "days"],
      a: "**Kapag Kinakabahan: 14 Days of Practice for Everyday Worry** is a paid guide: one small task a day for two weeks, built on CBT self-help. It doesn't replace therapy. See the Plans page for the price; checkout is a demo for now.",
      links: [{ label: "Everyday anxiety in 14 days", href: "kit/everyday-anxiety-14-days.html" }, { label: "Plans", href: "plans.html" }],
      next: ["worry", "paid-guides"]
    },
    {
      id: "explain-anxiety-family",
      chip: "Explaining it to family",
      q: ["explain anxiety to family", "parents dont believe anxiety", "pano sabihin sa magulang", "how to tell my parents im not okay", "family thinks im just lazy", "explain mental health to mom"],
      keywords: ["explain", "ipaliwanag", "sabihin", "how do i tell", "tell my parents about", "about my anxiety", "believe", "parents", "magulang"],
      a: "Pick a calm moment, talk about what's happening day to day (sleep, focus, how often), and say what you need from them. The paid guide **Paano Ko Ipapaliwanag: Talking to Your Family About Anxiety** has scripts in English and Taglish, including for \"arte lang yan.\"",
      links: [{ label: "Explaining anxiety to family", href: "kit/explaining-anxiety-to-family.html" }, { label: "Plans", href: "plans.html" }],
      next: ["family-conflict", "myth-arte"]
    },
    {
      id: "student-workbook",
      chip: "Student stress workbook",
      q: ["student stress workbook", "workbook for students", "study stress guide", "student guide", "school stress workbook", "workbook para sa estudyante"],
      keywords: ["workbook", "student"],
      a: "**Kasama sa Pag-aaral: A Stress Workbook for Students** is a paid workbook for senior high and college: workload, problems, exams, sleep, and free support. See the Plans page for the price. Your guidance office and the free grounding card are good starts too.",
      links: [{ label: "Student stress workbook", href: "kit/student-stress-workbook.html" }, { label: "Plans", href: "plans.html" }],
      next: ["exam-stress", "student-help"]
    },

    // ---------- Stigma and myths ----------
    {
      id: "myth-crazy",
      chip: "Is therapy for crazy people?",
      q: ["is therapy only for crazy people", "baliw lang nagpapatherapy", "am i crazy for needing help", "therapy is for crazy", "baka sabihin baliw ako", "only mentally ill need therapy"],
      keywords: ["crazy", "baliw"],
      a: "No. People see professionals for stress, grief, breakups, school, work, or family, the same way you'd see a doctor for a cough before it gets worse. Asking for help early is a practical move.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }],
      next: ["what-is-therapy", "myth-arte"]
    },
    {
      id: "myth-arte",
      chip: "They say it's just arte",
      q: ["arte lang daw ako", "drama lang yan", "sabi nila nag iinarte ako", "its all in your head", "kulang ka lang sa dasal", "mental health is fake", "they say im overreacting"],
      keywords: ["arte", "inarte", "drama", "overreacting", "fake", "head"],
      a: "What you're feeling is real, even when people around you call it **arte**. Mental health affects sleep, focus, and the body too. You don't need anyone's permission to look for support, and the free options are there for you.",
      a_fil: "Totoo ang nararamdaman mo, kahit sabihin ng iba na **arte** lang. Apektado ng mental health ang tulog, focus, at katawan. Hindi mo kailangan ng permiso ng iba para humanap ng suporta, at may mga libreng opsyon para sa iyo.",
      links: [{ label: "Free consult", href: "free-consult.html" }],
      next: ["explain-anxiety-family", "free-consult"]
    },
    {
      id: "faith-pray",
      chip: "Faith and getting help",
      q: ["just pray", "pray it away", "ipagdasal mo na lang", "is therapy against my faith", "christian therapy", "faith and mental health", "lord will fix it"],
      keywords: ["pray", "dasal", "ipagdasal", "faith", "god", "lord", "christian"],
      a: "Faith can be a real source of strength, and many people lean on it. Getting professional help doesn't have to replace it; plenty of people do both. You can also ask a professional whether they're comfortable including your faith in your sessions.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }, { label: "Community", href: "community.html" }],
      next: ["what-is-therapy", "community-groups"]
    },
    {
      id: "myth-weak",
      chip: "Is asking for help weak?",
      q: ["asking for help is weak", "mahina ba ako", "real men dont cry", "lalaki ako di dapat umiyak", "i should handle it myself", "kaya ko naman mag isa"],
      keywords: ["weak", "mahina", "men", "lalaki", "umiyak", "myself"],
      a: "Handling it alone for a long time is the hard way, not the strong way. Reaching out is a skill. Anyone, of any gender or age, can get worn down, and getting help early usually means less damage later.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }],
      next: ["when-to-get-help", "talk-now"]
    },
    {
      id: "hiya",
      chip: "I'm embarrassed to ask",
      q: ["nahihiya akong humingi ng tulong", "hiya ako mag open up", "ayokong malaman nila na nagpapatulong ako", "too embarrassed to ask for help", "nahihiya ako magpa consult", "what will people think", "ashamed to get help", "baka malaman ng iba", "embarrassed", "chismis"],
      keywords: ["hiya", "nahihiya", "ashamed", "embarrassed", "malaman", "chismis"],
      a: "Hiya is common, and it keeps a lot of people from help. Sessions are confidential, and you decide who knows. Online consults are an option if being seen at a clinic worries you.",
      links: [{ label: "First session guide", href: "guides/first-session.html" }, { label: "Free consult", href: "free-consult.html" }],
      next: ["confidentiality", "online-therapy"]
    },
    {
      id: "meds-myths",
      chip: "Questions about meds",
      q: ["are antidepressants addictive", "will meds change my personality", "nakaka adik ba ang gamot", "lifetime na ba pag nag meds", "meds are bad", "psych meds myths", "masama ba uminom ng gamot sa utak"],
      keywords: ["addictive", "adik", "personality", "lifetime", "meds", "antidepressants"],
      a: "Those are fair questions, and they belong with a **psychiatrist or doctor**. I can't give medical advice. Write your worries down and bring them to the consult; a good doctor will explain how a medicine works, side effects, and how long you'd take it.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }, { label: "Free consult", href: "free-consult.html" }],
      next: ["what-psychiatrist", "free-consult"]
    },

    // ---------- Out of scope ----------
    {
      id: "diagnose",
      chip: "Do I have a condition?",
      q: ["do i have depression", "may adhd ba ako", "am i bipolar", "do i have anxiety disorder", "diagnose me", "ano sakit ko", "am i depressed", "may depression ba ako", "do i have ocd", "test me for adhd", "is this bpd"],
      keywords: ["diagnose", "depressed ba", "am i depressed", "do i have", "may depression", "adhd", "bipolar", "disorder", "ocd", "bpd"],
      a: "I can't diagnose, and no chatbot or online quiz should. Only a qualified professional can, after talking with you properly. A **psychiatrist** can assess and diagnose; a **psychologist** can assess too. Free consults are on the list.",
      a_fil: "Hindi ako puwedeng mag-diagnose, at walang chatbot o online quiz na dapat gumawa nito. Propesyonal lang ang makakagawa niyan, pagkatapos kang makausap nang maayos. Puwedeng mag-assess at mag-diagnose ang **psychiatrist**. May listahan ng libreng konsulta.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }, { label: "Free consult", href: "free-consult.html" }],
      next: ["psychologist-vs-psychiatrist", "free-consult", "when-to-get-help"]
    },
    {
      id: "self-test",
      chip: "Is there a test?",
      q: ["online test for depression", "mental health quiz", "take a test", "screening test online", "may test ba kayo", "assessment online", "depression test online"],
      keywords: ["quiz", "test", "screening", "depression quiz", "depression test", "assessment"],
      a: "Kadua doesn't run tests or quizzes. Proper screening happens with a professional, and some free clinics on the list do it at no cost (Quezon City health centers and Caloocan Calm Space, for example).",
      links: [{ label: "Free consult", href: "free-consult.html" }],
      next: ["diagnose", "free-consult"]
    },
    {
      id: "medication",
      chip: "Medicine questions",
      q: ["what medicine should i take", "can i take sleeping pills", "sertraline dosage", "pwede ba uminom ng gamot", "stop my meds", "missed my antidepressant", "ano magandang gamot sa anxiety", "can i drink alcohol with my meds", "side effects"],
      keywords: ["medicine", "pills", "dosage", "dose", "sertraline", "antidepressant", "itigil", "stop my meds", "side effects"],
      a: "I can't advise on medicines, doses, or stopping. Please ask a **psychiatrist, doctor, or pharmacist**. Don't stop a prescribed medicine on your own without talking to your doctor. If you took too much of anything, call **911** now.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }, { label: "Free consult", href: "free-consult.html" }],
      next: ["what-psychiatrist", "free-medicines"]
    },
    {
      id: "physical-symptoms",
      chip: "Body symptoms",
      q: ["chest pain", "headache everyday", "masakit dibdib ko", "stomach ache from stress", "fever", "dizzy", "nahihilo ako"],
      keywords: ["chest", "headache", "dibdib", "ulo", "masakit", "stomach", "fever", "dizzy", "nahihilo"],
      a: "Body symptoms need a doctor's check, so I can't say what's causing them. For chest pain, trouble breathing, or fainting, call **911** or go to the ER. Otherwise, see a doctor or your health center.",
      links: [{ label: "Immediate help", href: "immediate-help.html" }],
      next: ["panic-now", "nearest-er"]
    },
    {
      id: "off-topic",
      chip: "Something else",
      q: ["help with my homework", "whats the weather", "tell me a joke", "who won the game", "recipe", "math problem", "write my essay"],
      keywords: ["homework", "weather", "joke", "recipe", "math", "essay"],
      a: "That's outside what I can do. I only know about Kadua and finding mental wellness support. Want help with one of these?",
      links: [],
      next: ["what-can-you-do", "free-consult", "stress"]
    }
  ],

  welcome: {
    a: "Hi, I'm **Kadua Guide**. What do you need right now? Pick one, or type it in your own words.",
    next: ["talk-now", "free-consult", "find-professional"]
  },
  feelings: {"a": "Thank you for telling me how you're feeling. I'm an automated helper, so I can't listen the way a person can, but I can point you to things that help. Pick one below, or tell me a bit more: sad, stressed, anxious, tired, alone? If it's heavy right now, the hotlines answer 24/7.", "a_fil": "Salamat at sinabi mo ang nararamdaman mo. Automated helper lang ako kaya hindi ako nakikinig gaya ng tao, pero kaya kitang ituro sa makakatulong. Pumili sa ibaba, o sabihin mo pa nang kaunti: malungkot, stressed, kinakabahan, pagod, nag-iisa? Kung mabigat na ngayon, sumasagot ang hotlines 24/7.", "next": ["talk-now", "sad", "stress", "worry"]},
  fallback: { a_fil: "Wala pa akong sagot diyan. Subukan sa ibang salita, o pumili sa ibaba. Kung kailangan mo ng taong makakausap, bukas ang hotlines 24/7.",
    a: "I don't have an answer for that yet. Try a few different words, or pick one below. If you need a person to talk to, the hotlines are open 24/7.",
    next: ["talk-now", "find-professional", "free-consult", "report"]
  }
};
