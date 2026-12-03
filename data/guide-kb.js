// Kadua Guide knowledge base (the guide's persona is Gaby). Edit answers here; no code changes needed.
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
    // Passive wishes to die (added 2026-12-03 after a probe: these slipped through to ordinary answers).
    "\\b(want|wish|need) (my life|it all|everything|this life|all of this) to (end|be over|stop)\\b",
    "\\bi (just |really )?(want|wanna|wish i could) (to )?(disappear|vanish)( forever| from (everyone|everything|this world|the world))? ?$",
    "\\bwhat ?s the point (of|in) (living|life|being alive|going on|anything anymore|waking up)\\b",
    "\\blife (is|feels) (pointless|meaningless|not worth (it|living))\\b",
    "\\bnot worth living\\b",
    "\\bgusto ko (na |nang )?(lang |lng )?(mawala|maglaho)( na)?( lang| lng)?( sa mundo| ako)? ?$",
    "\\bwala (na|nang) (saysay|kwenta|silbi|halaga) (ang )?(buhay|mabuhay)",
    "\\b(ano|anong) (pa )?(silbi|saysay|point) (ng|nang|na) (buhay|mabuhay)",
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
      a: "No, I'm not a person. I'm Gaby, Kadua's **automated helper** with set answers, not a counselor and not AI. Nothing you type here is sent anywhere. If you want to talk to a real person now, the hotlines are staffed 24/7.",
      a_fil: "Hindi, hindi ako tao. Si Gaby ay **automated helper** na may nakahandang sagot, hindi counselor at hindi AI. Walang ipinapadala kahit saan ang tina-type mo. Kung gusto mong makausap ang totoong tao ngayon, bukas ang hotlines 24/7.",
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
      q: ["is this chat saved", "do you save my messages", "naka record ba to", "can anyone see what i type", "private ba tong chat", "will you tell anyone", "will you tell my parents", "sasabihin mo ba sa magulang ko", "does this chat get sent"],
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
      q: ["what should i say when i call the hotline", "what do i say when i call", "what do i say on the hotline", "ano sasabihin ko pag tumawag", "scared to call", "natatakot ako tumawag", "what happens when i call", "what will they ask", "first time calling a hotline"],
      keywords: ["say", "sasabihin", "ask", "calling", "scared to call", "natatakot"],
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
      q: ["can i talk to a real counselor", "i want to talk to a psychologist", "gusto ko makausap ng psychologist", "find a psychologist", "i need a therapist", "looking for a psychiatrist", "hanap ng counselor", "find professional help", "where can i get therapy", "saan makakahanap ng psychologist", "directory", "need a shrink", "find a doctor for mental health", "need a psychologist near me"],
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
      q: ["pwede ba ako makausap ng psychologist online", "online psychologist", "online therapy", "is online therapy okay", "video call counseling", "teletherapy", "online counseling legit ba", "therapy through zoom"],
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
      q: ["im scared", "takot ako", "i feel scared all the time", "natatakot ako", "kabado ako", "ninenerbyos ako", "nag aalala ako lagi", "lagi akong kinakabahan", "i feel anxious", "i worry a lot", "anxious", "anxiety", "kinakabahan ako lagi", "nag aalala", "always worried", "praning", "nervous all the time", "balisa"],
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
      q: ["how to meditate", "meditation", "mindfulness", "paano mag meditate", "calm my breathing", "breathing exercise", "how to breathe", "box breathing", "hinga", "breathing technique", "deep breathing"],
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
      q: ["i have no one", "wala akong kahit sino", "nobody understands me", "walang nakakaintindi sakin", "walang nagmamahal sa akin", "feeling ko walang may pake sakin", "i feel unloved", "parang walang may care sakin", "lonely ako", "mag isa ako lagi", "walang nakakaintindi sa akin", "i feel alone", "im lonely", "walang kaibigan", "nag iisa ako", "feel alone", "no friends", "malungkot mag isa", "isolated", "walang kausap", "wala akong makausap", "nobody cares about me", "no one cares about me", "no one cares", "walang may pakialam sa akin", "walang nagmamalasakit sa akin", "walang pumapansin sa akin", "i feel invisible"],
      keywords: ["nagmamahal", "pake", "unloved", "lonely", "iisa", "lonely", "alone", "walang kausap", "wala akong kausap", "mag isa", "nag iisa", "isolated", "walang kaibigan", "kausap", "nobody cares", "no one cares", "pakialam", "pumapansin", "invisible"],
      a: "Loneliness is common, and it's easier to fix in small steps than big ones. Message one person today, not about anything in particular. Try a group built around something you already enjoy, where talking isn't the main point. If you need a voice tonight, the hotlines answer 24/7.",
      a_fil: "Karaniwan ang pakiramdam na nag-iisa, at mas madaling ayusin nang paunti-unti. Mag-message sa isang tao ngayon, kahit walang dahilan. Subukan ang grupo sa bagay na gusto mo na. Kung kailangan mo ng kausap ngayong gabi, sumasagot ang hotlines 24/7.",
      links: [{ label: "Community", href: "community.html" }, { label: "Everyday self-care", href: "guides/everyday-self-care.html" }],
      next: ["community-groups", "talk-now"]
    },
    {
      id: "burnout",
      chip: "I'm burned out",
      q: ["im so tired", "pagod ako", "pagod na ako", "im exhausted", "i feel so tired all the time", "napapagod na ako lagi", "pagod na pagod ako", "ubos na ubos na ako", "burnout", "burned out", "pagod na pagod sa trabaho", "exhausted from work", "drained", "ubos na ako", "toxic work", "sobrang pagod"],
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
      q: ["i hate my life", "ayoko sa buhay ko", "i cant stop crying", "hindi ako tumitigil sa pag iyak", "nalulumbay ako", "parang wala akong silbi", "walang kwenta ako", "i feel useless", "i feel worthless", "ayoko lumabas ng bahay", "ayoko makipag usap kahit kanino", "im tired of everything", "pagod na ako sa lahat ng bagay", "nalulungkot ako", "sobrang lungkot ko ngayon", "ang lungkot ko", "sad ako", "down ako today", "hindi ako okay", "di ako ok", "nasasaktan ako", "masakit sa loob ko", "wala akong gana", "parang ang bigat ng loob ko", "i feel so sad", "ok lang ba umiyak", "is it okay to cry", "iyak ako ng iyak", "i keep crying for no reason", "im sad", "malungkot ako", "feeling down", "depressed ako", "empty", "walang gana sa buhay", "feeling low", "numb", "naiiyak ako lagi"],
      keywords: ["silbi", "walang kwenta", "useless", "worthless", "lumbay", "lungkot", "lumbay", "bigat ng loob", "hindi ako okay", "di ako ok", "sad ako", "down ako", "sad", "malungkot", "down", "empty", "low", "numb", "naiiyak", "depressed ako"],
      a: "Thanks for saying it. Low days happen, and small things help: daylight, a short walk, one message to someone you trust. If it's been two weeks or more, most days, with sleep off or no interest in things, talk to a professional. If it ever feels too heavy to carry, someone at **1553** will listen, 24/7.",
      a_fil: "Salamat at sinabi mo. Normal ang malungkot na araw, at may maliliit na bagay na nakakatulong: kaunting araw sa labas, maikling lakad, isang message sa taong pinagkakatiwalaan mo. Kung dalawang linggo na o higit pa, halos araw-araw, at apektado na ang tulog o gana mo, kumausap ng propesyonal. Kung sobrang bigat na at parang hindi mo na kaya, may makikinig sa iyo sa **1553**, 24/7.",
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
      keywords: ["crazy", "baliw", "baliw ba ako"],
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
    // ---------- Gaby, the guide's persona (added 2026-12-03) ----------
    {"id": "gaby-name", "chip": "Who are you?", "q": ["whats your name", "what is your name", "ano pangalan mo", "anong pangalan mo", "sino ka", "sino ka ba", "who are you", "who is gaby", "sino si gaby", "hi gaby", "hello gaby", "ikaw ba si gaby", "your name", "pangalan mo"], "keywords": ["pangalan", "your name", "sino ka", "who are you", "sino si gaby", "who is gaby"], "a": "I'm **Gaby**, Kadua's guide. I'm a program with set answers, not a person and not AI, so I can't really listen the way a friend can. What I can do is get you to the right help fast: hotlines, free consults, and self-care guides. What do you need?", "a_fil": "Ako si **Gaby**, ang guide ng Kadua. Programa ako na may nakahandang sagot, hindi tao at hindi AI, kaya hindi ako nakikinig gaya ng kaibigan. Ang kaya ko: ituro ka agad sa tamang tulong, gaya ng hotlines, libreng konsulta, at self-care guides. Ano ang kailangan mo?", "next": ["what-can-you-do", "talk-now", "free-consult"]},
    {"id": "gaby-what", "chip": "What are you?", "q": ["are you a pig", "baboy ka ba", "are you a cat", "pusa ka ba", "what animal are you", "anong hayop ka", "why do you have a leaf", "ano yung nasa ulo mo", "what is on your head", "ang cute mo", "cute mo naman", "youre cute", "so cute", "ang cute ni gaby", "alkansya ka ba", "are you a piggy bank"], "keywords": ["baboy", "pig", "pusa", "cat", "hayop", "animal", "leaf", "dahon", "cute", "sprout", "alkansya", "piggy"], "a": "People guess pig, cat, or piggy bank, and I'm happy with all three. The sprout on my head is the real point: things grow one small step at a time. That's Kadua's whole idea, **kasama sa bawat hakbang**. Now, how are you doing?", "a_fil": "May nagsasabing baboy, pusa, o alkansya ako, at okay lang sa akin lahat. Ang mahalaga ay ang usbong sa ulo ko: unti-unting lumalaki ang lahat, isang maliit na hakbang sa bawat pagkakataon. Iyan ang Kadua, **kasama sa bawat hakbang**. Ikaw, kumusta ka?", "next": ["sad", "stress", "what-can-you-do"]},
    {"id": "gaby-love", "chip": "I like you, Gaby", "q": ["i love you", "i love you gaby", "mahal kita", "mahal kita gaby", "love you", "crush kita", "be my girlfriend", "be my boyfriend", "marry me", "pakasalan mo ako", "i like you", "gusto kita"], "keywords": ["mahal kita", "love you", "crush kita", "girlfriend", "boyfriend", "marry", "gusto kita", "like you"], "a": "That's sweet of you. I'm a program, though, so I can't care for you back the way you deserve. If you're looking for closeness right now, a real person is better than me: a friend, family, a group, or the hotlines if tonight is heavy.", "a_fil": "Ang sweet mo. Pero programa lang ako, kaya hindi kita kayang alagaan pabalik gaya ng nararapat sa iyo. Kung naghahanap ka ng makakasama ngayon, mas mabuti ang totoong tao kaysa sa akin: kaibigan, pamilya, isang grupo, o ang hotlines kung mabigat ang gabi mo.", "links": [{"label": "Community and hobbies", "href": "community.html"}], "next": ["need-a-friend", "loneliness", "talk-now"]},
    {"id": "bot-missed", "chip": "That's not it", "q": ["youre useless", "you re useless", "you re not helping", "useless bot", "stupid bot", "dumb bot", "you dont understand", "you dont understand me", "di mo ako naiintindihan", "hindi mo ako naiintindihan", "hindi ka nakakatulong", "youre not helping", "not helpful", "wrong answer", "mali sagot mo", "thats not what i asked", "hindi yan ang tanong ko", "walang kwentang sagot"], "keywords": ["stupid bot", "useless bot", "dumb bot", "not helping", "wrong answer", "mali sagot", "not what i asked", "dont understand me", "naiintindihan"], "a": "Sorry, I got that wrong. My answers are written ahead of time, so I miss things. Try saying it a different way, or pick one below. If you need someone who can really understand, the people on the hotlines can, 24/7.", "a_fil": "Pasensya, mali ako. Nakahanda na ang mga sagot ko, kaya may mga hindi ko nakukuha. Subukan mong sabihin sa ibang paraan, o pumili sa ibaba. Kung kailangan mo ng taong talagang makakaintindi, nandiyan ang hotlines 24/7.", "next": ["talk-now", "what-can-you-do", "need-advice"]},
    {"id": "call-me", "chip": "Can you call me?", "action": "crisis-card", "q": ["can i talk to you on the phone", "usap tayo sa phone", "can you call me", "call me", "tawagan mo ako", "pwede mo ba ako tawagan", "can i call you", "pwede ba kita tawagan", "video call tayo", "can we video call", "do you have a number"], "keywords": ["on the phone", "phone call", "sa phone", "call me", "tawagan mo", "call you", "tawagan kita", "video call"], "a": "I can't make or take calls. I'm a program inside your browser. Real people can, though, any hour, and you don't need the right words to start:", "a_fil": "Hindi ako nakakatawag o nakakasagot ng tawag. Programa lang ako sa browser mo. Pero may totoong tao na puwede mong tawagan, kahit anong oras, at hindi mo kailangan ng tamang salita para magsimula:", "next": ["hotline-what-to-say", "hotline-busy"]},
    {"id": "hug", "chip": "I need a hug", "q": ["i need a hug", "pa hug", "payakap", "virtual hug", "hug me", "yakap", "can i have a hug", "kailangan ko ng yakap"], "keywords": ["hug", "yakap", "payakap"], "a": "Sending one your way, as much as a program can. A real one helps more, though. Is there someone you could sit with today? If not, a warm drink, a blanket, or a hand on your chest while you breathe out slowly can calm your body too.", "a_fil": "Heto, yakap mula sa akin, kahit programa lang ako. Pero mas nakakatulong ang totoong yakap. May tao ka bang puwedeng samahan ngayong araw? Kung wala, nakakakalma rin ng katawan ang mainit na inumin, kumot, o kamay sa dibdib habang dahan-dahang humihinga palabas.", "next": ["loneliness", "breathing", "talk-now"]},
    {"id": "feel-better", "chip": "I feel better", "q": ["okay na ako", "ok na ako", "gumaan na pakiramdam ko", "gumaan loob ko", "i feel better now", "feeling better", "im better now", "im okay now", "medyo okay na", "that helped", "nakatulong ka", "salamat gumaan"], "keywords": ["gumaan", "feel better", "feeling better", "okay na ako", "ok na ako", "nakatulong ka", "that helped"], "a": "I'm really glad it feels a little lighter. Keep what helped close by. The guides are here anytime, and so is this chat. Be gentle with yourself for the rest of today.", "a_fil": "Natutuwa ako na medyo gumaan. Itabi mo ang nakatulong. Nandito ang guides kahit kailan, pati ang chat na ito. Maging mabait ka sa sarili mo sa natitirang bahagi ng araw.", "next": ["self-care-guides", "support-plan", "no-thanks"]},
    {"id": "im-fine", "chip": "I'm fine", "q": ["ayos lang ako", "im fine", "im alright", "fine lang", "oks lang ako", "ayos lang", "im good"], "keywords": ["ayos lang", "im fine", "im alright", "im good"], "a": "Okay. And if \"fine\" is covering something heavier, you can say it here anytime. It doesn't have to come out neat.", "a_fil": "Sige. At kung may mas mabigat sa likod ng \"ayos lang,\" puwede mong sabihin dito kahit kailan. Hindi kailangang maayos ang pagkakasabi.", "next": ["sad", "stress", "no-thanks"]},
    // ---------- More of what people type (added 2026-12-03 from a probe of likely messages) ----------
    {"id": "self-worth", "chip": "I don't feel good enough", "q": ["i hate myself", "galit ako sa sarili ko", "hate ko sarili ko", "ang pangit ko", "im ugly", "i feel ugly", "insecure ako", "im so insecure", "im not good enough", "hindi ako sapat", "di ako sapat", "wala akong tiwala sa sarili", "wala akong tiwala sa sarili ko", "low self esteem", "i always compare myself to others", "kinukumpara ko sarili ko sa iba", "everyone is better than me", "mas magaling sila sa akin", "i feel like a failure", "im a failure", "failure ako", "ang bobo ko", "im so stupid", "wala akong kwenta"], "keywords": ["insecure", "pangit", "ugly", "self esteem", "sapat", "good enough", "tiwala sa sarili", "compare myself", "failure", "hate myself", "sarili ko", "better than me"], "a": "That voice saying you're not enough can get loud, especially on hard days. It isn't the whole truth about you. Try this: name one thing you did today, even a small one, and say it out loud. Comparing your inside to everyone's highlight reel is a rigged game. If this feeling has stayed for weeks, talking to a professional helps, and some consults are free.", "a_fil": "Malakas talaga ang boses na nagsasabing kulang ka, lalo na sa mabibigat na araw. Pero hindi iyan ang buong katotohanan tungkol sa iyo. Subukan ito: pumili ng isang bagay na nagawa mo ngayong araw, kahit maliit, at sabihin ito nang malakas. Hindi patas ikumpara ang loob mo sa highlight reel ng iba. Kung ilang linggo na ang pakiramdam na ito, nakakatulong kumausap ng propesyonal, at may mga libreng konsulta.", "links": [{"label": "Everyday self-care", "href": "guides/everyday-self-care.html"}, {"label": "Free consult", "href": "free-consult.html"}], "next": ["sad", "social-media", "free-consult"]},
    {"id": "failed", "chip": "I failed", "q": ["i failed my exam", "bumagsak ako", "bumagsak ako sa exam", "bagsak ako", "i failed", "nag fail ako", "di ako pumasa", "hindi ako pumasa sa board exam", "failed the board exam", "i failed a subject", "may bagsak ako", "natanggal ako sa scholarship", "lost my scholarship", "hindi ako natanggap", "i got rejected from the school", "i didnt pass"], "keywords": ["bumagsak", "failed", "pumasa", "scholarship", "natanggap", "didnt pass", "rejected"], "a": "Failing hurts, and it's okay to feel it for a while. One result is a moment, not your whole story. Plenty of people retake, shift, and still get where they're going. When you're ready: find out what went wrong, ask your teacher or adviser what your options are, and tell one person you trust. If home will be hard after this news, the hotlines can help you plan what to say.", "a_fil": "Masakit bumagsak, at okay lang na maramdaman mo muna ito. Isang resulta lang ito, hindi ang buong kuwento mo. Maraming umuulit, lumilipat ng daan, at nakakarating pa rin. Kapag handa ka na: alamin kung saan nagkulang, tanungin ang teacher o adviser mo kung ano ang mga option, at sabihin sa isang taong pinagkakatiwalaan mo. Kung mahirap sa bahay pagkatapos ng balitang ito, makakatulong ang hotlines na pag-isipan kung paano sasabihin.", "next": ["self-worth", "student-help", "talk-now"]},
    {"id": "bullying", "chip": "I'm being bullied", "q": ["classmates keep making fun of me", "binabash nila ako", "im being bullied", "binubully ako", "binubully ako sa school", "bully", "pinagtatawanan ako", "pinagtatawanan nila ako", "inaasar ako", "inaasar ako sa school", "cyberbullying", "cyber bullying", "they post bad things about me", "they spread rumors about me", "pinagchichismisan ako", "pinag uusapan nila ako", "bullied at work", "hinaharass ako online", "harassment"], "keywords": ["making fun", "classmates", "binabash", "bash", "bashing", "pinahiya", "bully", "bullied", "binubully", "bullying", "cyberbullying", "inaasar", "pinagtatawanan", "rumors", "chismis", "pinagchichismisan", "harass", "harassment", "hinaharass"], "a": "Being bullied is not your fault, and you don't have to just take it. Save proof: screenshots, dates, names. Tell an adult you trust, like a teacher or your guidance counselor. In elementary and high school, the law (RA 10627) requires schools to have an anti-bullying policy and act on reports. Online, block and report the account. If anyone threatens to hurt you, tell an adult today or call **911**.", "a_fil": "Hindi mo kasalanan ang pambu-bully, at hindi mo kailangang tiisin lang. Mag-ipon ng ebidensya: screenshots, petsa, pangalan. Sabihin sa matandang pinagkakatiwalaan mo, gaya ng teacher o guidance counselor. Sa elementary at high school, ayon sa batas (RA 10627), kailangang may anti-bullying policy ang paaralan at kumilos sa mga report. Online, i-block at i-report ang account. Kung may nagbabantang saktan ka, sabihin agad sa isang matanda ngayong araw o tumawag sa **911**.", "next": ["student-help", "self-worth", "talk-now"]},
    {"id": "relationship", "chip": "Relationship problems", "q": ["nagloko ang asawa ko", "my husband checks my phone", "my boyfriend cheated on me", "my girlfriend cheated on me", "niloko ako", "niloko ako ng jowa ko", "nag cheat siya", "lagi kami nag aaway ng partner ko", "we always fight", "toxic relationship", "toxic ang jowa ko", "sobrang seloso niya", "selosa siya", "my partner controls me", "binabantayan niya phone ko", "hindi ako pinapalabas ng jowa ko", "relationship problems", "problema sa relasyon", "long distance relationship", "ldr kami"], "keywords": ["nagloko", "asawa", "husband", "wife", "checking my phone", "cheat", "cheated", "niloko", "jowa", "partner", "relationship", "relasyon", "seloso", "selosa", "selos", "ldr", "controls me", "pinapalabas"], "a": "Relationship trouble can take over everything. A few honest checks: Do you feel safe? Can you say no without fear? Can you see friends and family freely? If any answer is no, that's more than a rough patch, and you deserve support. If you're ever hurt or threatened, call **911**. If it's fights and hurt feelings, try one calm talk about one issue, at a time neither of you is angry. A counselor can help you sort out what you want.", "a_fil": "Kayang lamunin ng problema sa relasyon ang lahat. Ilang tapat na tanong: Ligtas ka ba? Kaya mo bang tumanggi nang walang takot? Malaya ka bang makita ang mga kaibigan at pamilya mo? Kung hindi ang sagot sa alinman, higit pa iyan sa simpleng tampuhan, at karapat-dapat kang tulungan. Kung sinaktan o pinagbantaan ka, tumawag sa **911**. Kung away at sama ng loob, subukan ang isang mahinahong usapan tungkol sa isang isyu lang, sa oras na pareho kayong hindi galit. Matutulungan ka ng counselor na linawin kung ano ang gusto mo.", "links": [{"label": "Immediate help", "href": "immediate-help.html"}, {"label": "Find support", "href": "find-support.html"}], "next": ["breakup", "anger", "find-professional"]},
    {"id": "friends", "chip": "Friend problems", "q": ["nag away kami ng best friend ko", "away kami ng bestfriend ko", "my best friend is mad at me", "my friends left me out", "iniwan ako ng barkada ko", "iniiwasan ako ng mga kaibigan ko", "fake friends", "plastik mga kaibigan ko", "my friends ignore me", "hindi ako sinasali sa group", "out of place ako", "left out", "nagtampo kaibigan ko"], "keywords": ["barkada", "mga kaibigan", "my friends", "plastik", "fake friends", "left out", "out of place", "sinasali", "iniiwasan"], "a": "Friend trouble stings, sometimes more than people admit. If there was a fight, a short honest message often opens the door: \"Na-miss kita. Pwede ba tayong mag-usap?\" If you keep getting left out, it may be time to find people who share what you like. A club, team, or group can be a fresh start. Feeling left out doesn't mean something is wrong with you.", "a_fil": "Masakit ang problema sa kaibigan, minsan higit pa sa inaamin ng tao. Kung may away, madalas nagbubukas ng pinto ang maikli at tapat na message: \"Na-miss kita. Pwede ba tayong mag-usap?\" Kung lagi kang naiiwan, baka panahon na para humanap ng mga taong kapareho mo ng hilig. Puwedeng bagong simula ang isang club, team, o grupo. Hindi ibig sabihin na may mali sa iyo kapag naiiwan ka.", "links": [{"label": "Community and hobbies", "href": "community.html"}], "next": ["loneliness", "community-groups", "need-a-friend"]},
    {"id": "parent-pressure", "chip": "Pressure from parents", "q": ["my mom always yells at me", "gusto ng tatay ko mag engineering ako", "they want me to take a course i dont like", "my parents pressure me too much", "pressure sa magulang", "pressure ng parents ko", "my parents want me to be a nurse", "gusto ng magulang ko mag nurse ako", "my parents expect too much from me", "sobrang taas ng expectations ng parents ko", "lagi ako pinagagalitan", "lagi ako sinisigawan ng nanay ko", "my parents compare me to my siblings", "kinukumpara ako sa kapatid ko", "strict parents", "sobrang higpit ng magulang ko", "bawal ako lumabas"], "keywords": ["yells", "yelling", "sigaw", "expectations", "expect", "pinagagalitan", "sinisigawan", "strict", "higpit", "kinukumpara ako", "compare me", "nurse"], "a": "Carrying your parents' hopes on top of your own is heavy. A lot of Filipino parents push because they worry, not because they don't love you, but that doesn't make the pressure lighter. Try one calm talk: what you want, why, and one small step they can see. Bring a trusted adult if it helps, like a tita, a teacher, or your guidance counselor. If shouting turns into hitting or threats, that's not okay: call **911** or the hotlines.", "a_fil": "Mabigat dalhin ang pangarap ng magulang mo bukod pa sa sarili mong pangarap. Maraming magulang na Pilipino ang nagtutulak dahil nag-aalala sila, hindi dahil hindi ka nila mahal, pero hindi nito pinapagaan ang pressure. Subukan ang isang mahinahong usapan: ano ang gusto mo, bakit, at isang maliit na hakbang na makikita nila. Magsama ng matandang pinagkakatiwalaan kung makakatulong, gaya ng tita, teacher, o guidance counselor. Kung nauuwi ang sigawan sa pananakit o pagbabanta, hindi iyon okay: tumawag sa **911** o sa hotlines.", "next": ["family-conflict", "explain-anxiety-family", "student-help"]},
    {"id": "parents-separating", "chip": "My parents are splitting up", "q": ["naghihiwalay ang mga magulang ko", "maghihiwalay na parents ko", "my parents are getting a divorce", "my parents are separating", "hiwalay na ang parents ko", "my parents always fight", "nagsisigawan sila sa bahay", "may kabit ang tatay ko", "may ibang pamilya ang papa ko", "my dad has another family", "broken family"], "keywords": ["naghihiwalay", "maghihiwalay", "divorce", "separating", "separated", "annulment", "kabit", "broken family", "ibang pamilya", "another family", "nagsisigawan"], "a": "When parents split up or fight a lot, it can feel like the ground is moving. Their choices and their fights are not your fault, and fixing them isn't your job. Keep one steady thing for yourself: school, a friend, a routine. Tell an adult outside the situation what's happening. If the fighting turns physical or you don't feel safe at home, call **911**.", "a_fil": "Kapag naghihiwalay o laging nag-aaway ang magulang, parang gumagalaw ang lupa sa ilalim mo. Hindi mo kasalanan ang mga desisyon at away nila, at hindi mo trabahong ayusin ito. Panatilihin ang isang matatag na bagay para sa sarili mo: school, isang kaibigan, isang routine. Sabihin sa isang matandang wala sa sitwasyon kung ano ang nangyayari. Kung nauuwi sa pananakit ang away o hindi ka ligtas sa bahay, tumawag sa **911**.", "next": ["family-conflict", "talk-now", "sad"]},
    {"id": "work-trouble", "chip": "Trouble at work", "q": ["my manager humiliated me", "toxic ang boss ko", "toxic workplace", "my boss is toxic", "i hate my job", "ayoko na sa trabaho ko", "gusto ko na mag resign", "should i resign", "mag resign na ba ako", "my coworkers are mean", "sinisigawan ako ng boss ko", "overworked", "walang day off", "unpaid overtime", "stress sa trabaho", "toxic ang mga katrabaho ko"], "keywords": ["manager", "supervisor", "humiliated", "boss", "workplace", "resign", "coworker", "coworkers", "katrabaho", "overtime", "overworked", "day off"], "a": "A bad workplace wears you down even on your days off. Write down what's happening with dates and keep it factual. Know your basics: for most employees, overtime pay and a weekly rest day are protected by law, and DOLE takes complaints. Before you resign, list what you need from the next job and how long your savings will last. If work stress follows you home every night, talk to someone. Your HMO or EAP may cover it.", "a_fil": "Nakakapagod ang masamang workplace kahit day off mo. Isulat ang nangyayari, may petsa, at panatilihing makatotohanan. Alamin ang basics: para sa karamihan ng empleyado, protektado ng batas ang overtime pay at lingguhang rest day, at tumatanggap ng reklamo ang DOLE. Bago mag-resign, ilista ang kailangan mo sa susunod na trabaho at kung gaano katagal tatagal ang ipon mo. Kung inuuwi mo gabi-gabi ang stress sa trabaho, kumausap ng tao. Baka sagot ito ng HMO o EAP mo.", "next": ["burnout", "worker-help", "money-stress"]},
    {"id": "job-loss", "chip": "I lost my job", "q": ["napaalis ako sa trabaho", "nawalan ako ng trabaho", "i lost my job", "natanggal ako sa trabaho", "natanggal ako", "na lay off ako", "laid off", "i got fired", "sinisante ako", "unemployed", "walang trabaho", "jobless", "i cant find a job", "hirap maghanap ng trabaho", "endo na ako", "tapos na contract ko", "job hunting is so hard"], "keywords": ["napaalis", "natanggal", "laid off", "lay off", "layoff", "fired", "sinisante", "unemployed", "walang trabaho", "nawalan ako ng trabaho", "jobless", "endo", "job hunting", "maghanap ng trabaho", "find a job"], "a": "Losing work shakes everything: money, routine, and how you see yourself. It says nothing about your worth. This week: list your fixed costs, ask about your final pay and certificate of employment, and tell one person so you're not carrying it alone. Keep a simple daily routine; job hunting goes better with one. If things get tight, your city or municipal social welfare office can point you to assistance.", "a_fil": "Niyayanig ng pagkawala ng trabaho ang lahat: pera, routine, at tingin mo sa sarili. Wala itong sinasabi tungkol sa halaga mo. Ngayong linggo: ilista ang mga fixed na gastos, itanong ang final pay at certificate of employment mo, at sabihin sa isang tao para hindi mo ito dinadala nang mag-isa. Panatilihin ang simpleng routine araw-araw; mas maayos ang paghahanap ng trabaho kapag may routine. Kung humihigpit na, matuturo ka ng social welfare office ng city o munisipyo ninyo sa tulong na available.", "next": ["money-stress", "self-worth", "stress"]},
    {"id": "career-confusion", "chip": "I don't know my path", "q": ["i have no idea what i want to be", "ano gusto kong maging", "i dont know what course to take", "anong course kukunin ko", "what should i do with my life", "ano gagawin ko sa buhay ko", "lost in life", "wala akong direksyon", "i dont know my passion", "hindi ko alam passion ko", "should i shift course", "mag shift ba ako", "wrong course", "mali ang course ko", "career change", "quarter life crisis", "anong trabaho ang para sa akin"], "keywords": ["want to be", "maging ano", "course", "kurso", "shift", "career", "passion", "direksyon", "direction", "quarter life", "with my life", "sa buhay ko"], "a": "Not knowing yet is normal, at 17 or at 30. Try this: write three things you enjoy, three you're good at, and three that pay the bills, then look for overlaps. Talk to two people who do work you're curious about. Your guidance or career office often has free interest tests. A course is a door, not a life sentence. People shift and still do well.", "a_fil": "Normal na hindi mo pa alam, sa edad 17 man o 30. Subukan ito: isulat ang tatlong bagay na gusto mo, tatlong bagay na magaling ka, at tatlong bagay na kumikita, tapos hanapin kung saan sila nagtatagpo. Kausapin ang dalawang taong may trabahong interesado ka. Madalas may libreng interest test ang guidance o career office ninyo. Pinto lang ang kurso, hindi habambuhay na sentensya. Maraming nagsi-shift at umaayos pa rin.", "next": ["dont-know-what-to-do", "student-help", "stress"]},
    {"id": "cant-focus", "chip": "I can't focus", "q": ["i cant focus", "hindi ako makafocus", "hirap ako mag focus", "i cant concentrate", "hindi ako makapag concentrate", "lutang ako", "hindi ko masimulan", "always distracted", "mabilis ako ma distract", "brain fog"], "keywords": ["focus", "makafocus", "concentrate", "concentration", "lutang", "distract", "distracted", "brain fog", "masimulan"], "a": "Focus is hard when your mind is full or your sleep is off. Try one task, phone in another room, a 20-minute timer, then a 5-minute break. Write stray thoughts on paper instead of chasing them. Check the basics: sleep, water, food. If you've struggled to focus for most of your life, not just lately, a psychiatrist or psychologist can assess it properly.", "a_fil": "Mahirap mag-focus kapag puno ang isip o kulang ang tulog. Subukan: isang gawain, nasa ibang kuwarto ang phone, 20 minutong timer, tapos 5 minutong pahinga. Isulat sa papel ang mga ligaw na isip sa halip na habulin ang mga ito. Tingnan ang basics: tulog, tubig, pagkain. Kung buong buhay mo nang hirap mag-focus, hindi lang nitong mga nakaraan, matitingnan ito nang maayos ng psychiatrist o psychologist.", "next": ["unmotivated", "cant-sleep", "overthinking"]},
    {"id": "lgbtq", "chip": "LGBTQ+ and me", "q": ["i think im gay", "im gay", "bakla ako", "lesbian ako", "tomboy ako", "bi ako", "bisexual ako", "im trans", "transgender ako", "lgbt", "lgbtq", "queer", "coming out", "paano mag come out", "paano mag come out sa parents", "hindi ako tanggap ng pamilya ko kasi bakla ako", "lgbt ako at hindi ako tanggap", "confused ako sa sexuality ko", "questioning my gender"], "keywords": ["gay", "bakla", "lesbian", "tomboy", "bisexual", "trans", "transgender", "lgbt", "lgbtq", "queer", "come out", "coming out", "sexuality", "gender"], "a": "There's nothing wrong with you. Who you are and who you love is not an illness, and you deserve care that treats it that way. You don't have to come out to anyone until it feels safe. Your safety comes first, especially if you depend on family for a roof or tuition. Find one safe person first. When you look for a professional, it's fine to ask up front whether they're LGBTQ+ affirming. If home turns unsafe, call **911** or the hotlines.", "a_fil": "Walang mali sa iyo. Hindi sakit kung sino ka at kung sino ang mahal mo, at karapat-dapat ka sa pag-aalagang tinitingnan ito nang ganoon. Hindi mo kailangang mag-come out kanino man hangga't hindi ligtas. Kaligtasan mo muna, lalo na kung umaasa ka sa pamilya para sa tirahan o tuition. Humanap muna ng isang ligtas na tao. Kapag naghahanap ka ng propesyonal, okay lang itanong agad kung LGBTQ+ affirming sila. Kung nagiging hindi ligtas sa bahay, tumawag sa **911** o sa hotlines.", "links": [{"label": "Find support", "href": "find-support.html"}, {"label": "Community", "href": "community.html"}], "next": ["talk-now", "find-professional", "family-conflict"]},
    {"id": "body-eating", "chip": "Food and my body", "q": ["i havent eaten in days", "i dont eat on purpose", "ang taba ko", "im fat", "i hate my body", "ayoko sa katawan ko", "body shaming", "lagi akong sinasabihang mataba", "hindi ako kumakain", "i stopped eating", "sobra ako mag diet", "i skip meals to lose weight", "i make myself throw up", "i make myself throw up after eating", "sinusuka ko kinakain ko", "binge eating", "hindi ko mapigilan kumain", "eating disorder", "anorexia", "bulimia", "takot ako tumaba"], "keywords": ["eaten", "eat", "kain", "taba", "mataba", "fat", "katawan", "my body", "kumakain", "eating", "diet", "throw up", "sinusuka", "binge", "anorexia", "bulimia", "tumaba", "weight", "timbang", "body shaming"], "a": "How you feel about your body and food matters, and you don't have to fight it alone. Skipping meals, making yourself throw up, or eating until you feel sick are signs to get help soon. They can hurt your heart and body even when you look fine. Please see a doctor or your health center, and a psychiatrist or psychologist for the thoughts behind it. If you feel faint, have chest pain, or have been throwing up a lot, go to the ER.", "a_fil": "Mahalaga ang nararamdaman mo tungkol sa katawan mo at sa pagkain, at hindi mo kailangang labanan ito nang mag-isa. Ang hindi pagkain, pagsusuka nang sinasadya, o pagkain hanggang sumama ang pakiramdam ay mga senyales na kailangan mo nang tulong. Puwede nitong saktan ang puso at katawan mo kahit mukha kang okay. Magpatingin sa doktor o health center, at sa psychiatrist o psychologist para sa mga isip sa likod nito. Kung nahihilo ka, masakit ang dibdib, o madalas kang nagsusuka, pumunta sa ER.", "links": [{"label": "Free consult", "href": "free-consult.html"}, {"label": "Who do I need?", "href": "guides/choosing-a-professional.html"}], "next": ["free-consult", "self-worth", "physical-symptoms"]},
    {"id": "addiction", "chip": "I can't stop (drinking, gambling...)", "q": ["lasing na naman ako", "i drink too much", "lagi ako lasing", "umiinom ako para makalimot", "alcohol problem", "addicted ako sa sugal", "sugal", "gambling", "online sabong", "online casino", "i cant stop vaping", "vape", "adik ako", "drugs", "shabu", "addicted ako sa cellphone", "addicted to my phone", "addicted sa online games", "gaming addiction", "addicted to porn", "di ko mapigilan"], "keywords": ["lasing", "alak", "alcohol", "sugal", "gambling", "sabong", "casino", "vape", "vaping", "adik", "addicted", "addiction", "drugs", "droga", "shabu", "porn", "mapigilan"], "a": "Using something to cope makes sense when life feels heavy, but when you can't cut back, it's time for backup. Start by noticing when it happens: the time, the place, the feeling. Tell one person you trust, and put distance between you and it: delete the app, don't carry extra cash, skip the inuman for now. A doctor or psychiatrist can help. If you've been drinking heavily every day, don't stop suddenly on your own; get medical advice first, because withdrawal can be dangerous.", "a_fil": "Naiintindihan na gumagamit tayo ng kung ano para makayanan ang bigat, pero kapag hindi mo na mabawasan, panahon na para humingi ng tulong. Magsimula sa pagpansin kung kailan ito nangyayari: oras, lugar, pakiramdam. Sabihin sa isang taong pinagkakatiwalaan mo, at lumayo rito: i-delete ang app, huwag magdala ng sobrang pera, iwas muna sa inuman. Makakatulong ang doktor o psychiatrist. Kung araw-araw at mabigat ang pag-inom mo, huwag biglang tumigil nang mag-isa; magpatingin muna sa doktor, dahil puwedeng delikado ang withdrawal.", "links": [{"label": "Free consult", "href": "free-consult.html"}, {"label": "Find support", "href": "find-support.html"}], "next": ["free-consult", "stress", "social-media"]},
    {"id": "trauma", "chip": "Something bad happened to me", "q": ["i still dream about the accident", "naaalala ko pa ang aksidente", "i keep having flashbacks", "flashbacks", "trauma", "traumatized ako", "na trauma ako", "hindi ko makalimutan ang nangyari", "i cant forget what happened", "nightmares", "nightmares every night", "binabangungot ako", "bangungot", "masamang panaginip gabi gabi", "ptsd", "i was abused before", "may nangyari sa akin dati", "something bad happened to me", "lagi akong nagugulat", "im always jumpy"], "keywords": ["accident", "aksidente", "dream about", "flashback", "flashbacks", "trauma", "traumatized", "bangungot", "binabangungot", "nightmare", "nightmares", "panaginip", "ptsd", "makalimutan", "jumpy", "nagugulat"], "a": "What happened to you was real, and the way your mind is reacting makes sense. Flashbacks and nightmares are common after something frightening. When one hits, ground yourself: feet on the floor, name five things you can see, breathe out slowly. Trauma is very treatable with the right professional, and free consults exist. If you're in danger now, or the person who hurt you is still around you, call **911**.", "a_fil": "Totoo ang nangyari sa iyo, at may dahilan ang reaksyon ng isip mo. Karaniwan ang flashbacks at bangungot pagkatapos ng nakakatakot na pangyayari. Kapag dumating ito, i-ground ang sarili: paa sa sahig, pangalanan ang limang bagay na nakikita mo, dahan-dahang huminga palabas. Nagagamot ang trauma sa tulong ng tamang propesyonal, at may mga libreng konsulta. Kung may panganib ngayon, o nasa paligid mo pa ang nanakit sa iyo, tumawag sa **911**.", "links": [{"label": "Grounding and breathing", "href": "kit/grounding-and-breathing.html"}, {"label": "Free consult", "href": "free-consult.html"}], "next": ["grounding", "free-consult", "cant-sleep"]},
    {"id": "guilt", "chip": "I feel guilty", "q": ["i said something horrible and i feel awful", "i feel guilty", "guilty ako", "nagsisisi ako", "i regret it", "pinagsisisihan ko", "i did something bad", "may nagawa akong mali", "i hurt someone i love", "nasaktan ko siya", "i cant forgive myself", "hindi ko mapatawad ang sarili ko", "its all my fault", "kasalanan ko lahat"], "keywords": ["feel awful", "horrible", "said something", "guilty", "guilt", "nagsisisi", "regret", "pinagsisisihan", "nagawa akong mali", "forgive", "mapatawad", "kasalanan", "my fault"], "a": "Guilt can be useful when it points to something you can fix, and cruel when it just loops. Ask yourself: is there one thing I can do to make it right, like an apology or a change? If yes, do that one thing. If not, write what you'd say to a friend who did the same, then read it as if it's for you. If the guilt keeps you from sleeping or eating for weeks, talk to someone.", "a_fil": "Nakakatulong ang guilt kapag may itinuturo itong kaya mong ayusin, at malupit kapag paikot-ikot lang. Tanungin ang sarili: may isang bagay ba akong magagawa para itama ito, gaya ng paghingi ng tawad o pagbabago? Kung oo, gawin ang isang bagay na iyon. Kung wala, isulat ang sasabihin mo sa kaibigang nakagawa ng pareho, tapos basahin ito na para sa iyo. Kung ilang linggo ka nang hindi makatulog o makakain dahil dito, kumausap ng tao.", "next": ["overthinking", "journaling", "self-worth"]},
    {"id": "pregnancy", "chip": "I might be pregnant", "q": ["buntis ako", "im pregnant", "im pregnant and scared", "buntis ako at natatakot ako", "teen pregnancy", "nabuntis ko girlfriend ko", "my girlfriend is pregnant", "paano ko sasabihin sa magulang ko na buntis ako", "unplanned pregnancy", "delayed ako", "baka buntis ako"], "keywords": ["buntis", "pregnant", "pregnancy", "nabuntis", "delayed"], "a": "That's a lot to hold, and feeling scared makes sense. You don't have to decide everything tonight. Get checked at your health center or by an OB so you know where things stand and can start care; your barangay health center can do a prenatal checkup. Tell one adult you trust, and if telling family feels unsafe, plan it first with a counselor or the hotlines.", "a_fil": "Mabigat itong dalhin, at naiintindihan na natatakot ka. Hindi mo kailangang pagpasyahan lahat ngayong gabi. Magpatingin sa health center o sa OB para malaman mo ang kalagayan mo at makapagsimula ng alaga; puwedeng mag-prenatal checkup sa barangay health center ninyo. Sabihin sa isang matandang pinagkakatiwalaan mo, at kung hindi ligtas sabihin sa pamilya, planuhin muna ito kasama ang counselor o ang hotlines.", "next": ["talk-now", "explain-anxiety-family", "worry"]},
    {"id": "new-parent", "chip": "New parent and struggling", "q": ["pagod na ako mag alaga ng baby", "new mom", "new mom stress", "postpartum", "postpartum depression", "after giving birth i feel sad", "malungkot ako mula nanganak ako", "hindi ko ma bond ang baby ko", "walang tulog dahil sa baby", "im a new dad and overwhelmed", "nanay ako at pagod na pagod", "my baby wont stop crying"], "keywords": ["postpartum", "nanganak", "giving birth", "baby", "new mom", "new dad", "newborn", "sanggol"], "a": "New-parent tiredness is real, and so are the feelings that come with it. Many parents feel low or anxious after a birth. If it lasts more than two weeks, or you feel numb toward the baby, can't sleep even when the baby sleeps, or have scary thoughts, tell your OB, pediatrician, or health center. Postpartum depression is common and treatable. Ask someone to take one feeding or one night so you can rest. If it ever feels like too much, or the thoughts scare you, call **1553** any time, or **911** in an emergency.", "a_fil": "Totoo ang pagod ng bagong magulang, pati ang mga damdaming kasama nito. Maraming magulang ang nalulungkot o kinakabahan pagkatapos manganak. Kung lampas dalawang linggo na, o wala kang maramdaman para sa baby, hindi ka makatulog kahit tulog ang baby, o may nakakatakot kang naiisip, sabihin sa OB, pediatrician, o health center. Karaniwan at nagagamot ang postpartum depression. Pakiusapan ang isang tao na hawakan ang isang feeding o isang gabi para makapagpahinga ka. Kung sobrang bigat na, o natatakot ka sa mga naiisip mo, tumawag sa **1553** kahit anong oras, o sa **911** kung emergency.", "next": ["caregiver-limits", "free-consult", "talk-now"]},
    {"id": "run-away", "chip": "I want to leave home", "q": ["lalayas na ako", "lalayas ako", "gusto ko lumayas", "maglalayas ako", "i want to run away", "i want to run away from home", "aalis na ako sa bahay", "ayoko na umuwi", "i dont want to go home", "i want to leave home"], "keywords": ["layas", "lalayas", "lumayas", "maglalayas", "run away", "umuwi", "go home", "leave home"], "a": "Wanting to get away usually means home feels too heavy or unsafe right now. Before you go anywhere, think about where you'd sleep tonight and who would know where you are. Leaving with no plan can put you in more danger. If someone at home is hurting you, call **911** or the hotlines so they can help you find a safe place. If it's fights and pressure, a relative's house or a talk with your guidance counselor can give you room to breathe.", "a_fil": "Kapag gusto mong umalis, kadalasan ibig sabihin ay sobrang bigat o hindi ligtas sa bahay ngayon. Bago ka pumunta kahit saan, isipin kung saan ka matutulog ngayong gabi at sino ang makakaalam kung nasaan ka. Mas delikado ang umalis nang walang plano. Kung may nananakit sa iyo sa bahay, tumawag sa **911** o sa hotlines para matulungan kang humanap ng ligtas na lugar. Kung away at pressure, puwedeng bigyan ka ng hinga ng bahay ng kamag-anak o ng usapan sa guidance counselor.", "next": ["family-conflict", "talk-now", "minors"]},
    {"id": "peer-pressure", "chip": "Pressure from friends", "q": ["they keep making me drink", "pinapainom ako ng barkada", "my friends pressure me to drink", "peer pressure", "pinipilit ako ng barkada", "pinipilit ako ng mga kaibigan ko", "napipilitan ako", "pinipilit ako mag vape", "they want me to try drugs", "pressured to have sex", "i dont want to but they insist", "ayoko pero pinipilit nila ako"], "keywords": ["making me", "pinapainom", "keeps making me", "peer pressure", "pinipilit", "napipilitan", "pressured", "insist"], "a": "You're allowed to say no, and you don't owe a long reason. Short lines help: \"Pass muna ako,\" \"Ayoko, salamat,\" or blame something else, like \"may lakad ako bukas.\" Stay near people who back you up, and keep your own way home. Real friends can take a no. If anyone forces you into something sexual or physical, that isn't pressure, it's abuse: call **911**.", "a_fil": "May karapatan kang tumanggi, at hindi mo kailangang magpaliwanag nang mahaba. Nakakatulong ang maiikling linya: \"Pass muna ako,\" \"Ayoko, salamat,\" o idahilan ang iba, gaya ng \"may lakad ako bukas.\" Manatili malapit sa mga taong kakampi mo, at may sarili kang paraan pauwi. Tatanggapin ng totoong kaibigan ang hindi mo. Kung may pumipilit sa iyo sa sekswal o pisikal na bagay, hindi na iyon pressure, pang-aabuso na iyon: tumawag sa **911**.", "next": ["friends", "addiction", "talk-now"]},
    {"id": "crush-ghosted", "chip": "Ghosted or rejected", "q": ["he left me on read", "she left me on read", "na ghost ako", "i got ghosted", "ghinost ako", "my crush doesnt like me back", "hindi ako gusto ng crush ko", "unrequited love", "one sided love", "basted ako", "binasted ako", "rejected by my crush", "seen zone", "seenzone lang ako", "bigla siyang nawala", "hindi na siya nagrereply"], "keywords": ["left on read", "on read", "seen lang", "ghost", "ghosted", "ghinost", "crush", "basted", "binasted", "unrequited", "one sided", "seen zone", "seenzone", "nagrereply", "reply"], "a": "That stings, and it's okay to be sad about it. Someone not choosing you, or going quiet, often says more about where they are than about your worth. Give it a few days without checking their profile, and spend time with people who are glad you're around. If it keeps replaying for weeks, write it out. It helps your mind file it away.", "a_fil": "Masakit iyan, at okay lang malungkot. Kapag hindi ka pinili o bigla siyang tumahimik, kadalasan mas tungkol iyon sa kalagayan niya kaysa sa halaga mo. Ilang araw muna na hindi tinitingnan ang profile niya, at makisama sa mga taong masaya na nandiyan ka. Kung ilang linggo nang paulit-ulit sa isip mo, isulat mo. Nakakatulong itong maisantabi ng isip mo.", "next": ["breakup", "self-worth", "journaling"]},
    {"id": "disaster", "chip": "After a typhoon, flood, or fire", "q": ["nasalanta kami ng bagyo", "binaha ang bahay namin", "bagyo", "baha", "typhoon", "flood", "earthquake", "lindol", "nasunugan kami", "sunog", "we lost our house", "nawalan kami ng bahay", "nasa evacuation center kami", "evacuee kami", "takot ako sa lindol", "takot ako sa bagyo"], "keywords": ["flooded", "bagyo", "baha", "binaha", "typhoon", "flood", "lindol", "earthquake", "sunog", "nasunugan", "evacuation", "evacuee", "nasalanta", "calamity", "kalamidad"], "a": "After a typhoon, flood, fire, or quake, it's normal to feel shaky, jumpy, numb, or unable to sleep for a while. Safety and basics first: a dry place, food, water, and your family together. Your barangay and the DSWD run relief and evacuation help. Talk about what happened with people who went through it too. If the fear or sleeplessness is still strong after a few weeks, a free consult can help.", "a_fil": "Pagkatapos ng bagyo, baha, sunog, o lindol, normal na manginig, magulat agad, mamanhid, o hindi makatulog nang ilang panahon. Kaligtasan at basics muna: tuyong lugar, pagkain, tubig, at magkakasama ang pamilya. May relief at evacuation help ang barangay at DSWD. Pag-usapan ang nangyari kasama ang mga nakaranas din nito. Kung malakas pa rin ang takot o puyat pagkalipas ng ilang linggo, makakatulong ang libreng konsulta.", "next": ["cant-sleep", "grounding", "free-consult"]},
    {"id": "facilities", "chip": "Mental health facilities", "q": ["mental health facility", "mental health facilities near me", "saan may mental health facility", "mental hospital", "psychiatric hospital", "where can i get checked", "saan ako pwede magpatingin", "saan pwede magpakonsulta", "list of clinics", "listahan ng clinic"], "keywords": ["facility", "facilities", "mental hospital", "psychiatric hospital", "magpatingin", "magpakonsulta", "list of clinics", "listahan"], "a": "Kadua keeps a checked list of places that give **free** mental health consultations, with how to book, who it's free for, and the date we last checked. Tell me your city and I'll show the nearest ones, or open the map. For a private psychiatrist or psychologist, the directory is the place to start.", "a_fil": "May listahan ang Kadua ng mga na-check na lugar na may **libreng** mental health consultation, kasama kung paano mag-book, para kanino libre, at kailan namin huling na-check. Sabihin mo ang city mo at ipapakita ko ang pinakamalapit, o buksan ang mapa. Para sa private na psychiatrist o psychologist, magsimula sa directory.", "links": [{"label": "Free consult map", "href": "free-consult.html"}, {"label": "Professional directory", "href": "find-support.html"}], "next": ["free-consult-online", "consult-tips", "therapy-cost"]},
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

  // Long chats: Gaby is a program, so a long or heavy conversation is a sign the person needs a
  // real person. After `after` messages, or `heavyAfter` heavy ones (feelings talk, or an intent in
  // `heavy`), Gaby hands off to checked free clinics (data/clinics.js) and the hotlines, then again
  // every `every` messages. `defaults` = clinics shown when we don't know where the person is.
  // Facilities come ONLY from data/clinics.js: never name a place here that isn't on that list.
  longChat: {
    after: 8, heavyAfter: 3, every: 6, nearKm: 45,
    heavy: ["sad", "loneliness", "need-a-friend", "want-to-talk", "dont-know-what-to-do", "help-me", "stress", "worry", "overthinking",
      "burnout", "grief", "breakup", "anger", "panic-now", "cant-sleep", "family-conflict", "self-worth", "failed", "bullying",
      "relationship", "friends", "parent-pressure", "parents-separating", "job-loss", "work-trouble", "lgbtq", "body-eating",
      "addiction", "trauma", "guilt", "pregnancy", "new-parent", "run-away", "peer-pressure", "disaster", "gaby-love", "hug", "bot-missed"],
    defaults: ["National Center for Mental Health", "Philippine General Hospital", "Ateneo Bulatao Center"],
    a: "We've been talking for a while, and I'm glad you stayed. I have to be honest with you, though: I'm a program, so I can point the way but I can't really listen. You deserve a real person who can. These places give **free** mental health consultations:",
    a_fil: "Medyo matagal na tayong nag-uusap, at natutuwa ako na nandito ka pa. Pero kailangan kong maging tapat: programa lang ako, kaya kaya kong ituro ang daan pero hindi kita kayang pakinggan nang totoo. Karapat-dapat ka sa totoong taong makikinig. **Libre** ang mental health consultation sa mga lugar na ito:",
    near: "Closest to {place} on our checked list:",
    near_fil: "Pinakamalapit sa {place} sa listahan namin:",
    after_a: "If you'd rather talk to someone tonight, the hotlines answer 24/7: **NCMH 1553** or **In Touch (02) 8893-7603**. Tell me your city and I'll find the free consult nearest you.",
    after_a_fil: "Kung gusto mong may makausap ngayong gabi, sumasagot ang hotlines 24/7: **NCMH 1553** o **In Touch (02) 8893-7603**. Sabihin mo ang city mo at hahanapin ko ang pinakamalapit na libreng konsulta.",
    next: ["talk-now", "free-consult-online", "consult-tips"]
  },

  welcome: {
    a: "Hi, I'm **Gaby**, Kadua's guide. I'm a program, not a person, but I know where help is. What do you need right now? Pick one, or type it in your own words.",
    a_fil: "Hi, ako si **Gaby**, ang guide ng Kadua. Programa ako, hindi tao, pero alam ko kung saan may tulong. Ano ang kailangan mo ngayon? Pumili, o i-type sa sarili mong salita.",
    next: ["talk-now", "free-consult", "find-professional"]
  },
  feelings: {"a": "Thank you for telling me how you're feeling. I'm an automated helper, so I can't listen the way a person can, but I can point you to things that help. Pick one below, or tell me a bit more: sad, stressed, anxious, tired, alone? If it's heavy right now, the hotlines answer 24/7.", "a_fil": "Salamat at sinabi mo ang nararamdaman mo. Automated helper lang ako kaya hindi ako nakikinig gaya ng tao, pero kaya kitang ituro sa makakatulong. Pumili sa ibaba, o sabihin mo pa nang kaunti: malungkot, stressed, kinakabahan, pagod, nag-iisa? Kung mabigat na ngayon, sumasagot ang hotlines 24/7.", "next": ["talk-now", "sad", "stress", "worry"]},
  fallback: { a_fil: "Wala pa akong sagot diyan. Subukan sa ibang salita, o pumili sa ibaba. Kung kailangan mo ng taong makakausap, bukas ang hotlines 24/7.",
    a: "I don't have an answer for that yet. Try a few different words, or pick one below. If you need a person to talk to, the hotlines are open 24/7.",
    next: ["talk-now", "find-professional", "free-consult", "report"]
  }
};
