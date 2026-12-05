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
    "bigti(?!me)",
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
,
    // Wanting to die, said indirectly (added 2026-12-05 from held-out tests)
    "\\bsana (di|hindi) na (ako |ko )?(magising|gumising|maabutan ng umaga|maabutan ng bukas|nabuhay|ipinanganak|pinanganak|isinilang|aabot)",
    "\\b(di|hindi) na (ako|ko) (magigising|gigising|aabot|aabutan|babangon)\\b",
    "\\b(matulog|tulog) (at|tapos|then|and|na) (di|hindi|never) na (bumangon|magising|gumising)",
    "\\bdi na (bumangon|magising|gumising) (kahit kailan|forever|habambuhay)",
    "\\bmawala( na)? (ng|nang) tuluyan\\b",
    "\\bmagpahinga (na )?(ng |nang )?(forever|habambuhay|tuluyan|panghabambuhay|for good)",
    "\\b(disappear|gone|rest) (permanently|forever|for good)\\b",
    "^(?=.*\\b(lord|diyos|dios|panginoon|god|langit|heaven|itaas)\\b)(?=.*\\bkunin (niyo |mo |nyo )?na (ako|ko)\\b)",
    "\\bgusto ko na (lang )?(sumunod|sumama|makasama) (kay|kina|sa)\\b",
    "\\b(sasama|susunod|sumama|sumunod) (na )?(ako |ko )?(kay|kina) \\w+ sa (langit|heaven|taas|itaas|kabilang buhay)",
    "\\b(makita|makasama|harapin) (na )?(si )?(lord|diyos|god|panginoon) (tonight|ngayon|ngayong gabi)",
    "\\bready na (ako|ko)\\b.{0,25}\\b(lord|diyos|god|mamatay|die|mawala)",
    "\\bumuwi( na)? (sa )?(taas|itaas|langit|heaven)\\b",
    "\\b(masagasaan|mabangga|madisgrasya|maaksidente) (na )?(lang |na lang |sana )?(ako|ko)\\b",
    "\\bsana (masagasaan|mabangga|madisgrasya|maaksidente)",
    "\\b(di|hindi) na (sana )?(ako |ko )?nabuhay\\b",
    "\\bkung pwede lang (sana )?(di|hindi) na (ako|ko)",
    "\\bsarap (siguro )?(mamatay|maglaho|mawala na)\\b",
    "\\bpagod na (pagod )?(ako |ko )?(mabuhay|huminga|sa buhay|mabuhay pa)",
    "\\b(nakakapagod|kapagod) (na )?(mabuhay|huminga|ang mabuhay)",
    "\\bayoko (na )?(talaga )?sa (mundong ito|mundong to|mundo|buhay na ito|buhay ko)\\b",
    "\\bwala (na )?(ako|ko|akong|kong)( ng)? (dahilan|rason|reason) (para|to|na) (mabuhay|live|magpatuloy)",
    "\\b(pag|kapag|kung|if|when) (wala na|patay na|nawala na) (ako|ko)\\b",
    "\\b(if|pag|kung) (you|kayo|niyo|mo) (read|mabasa|nabasa|nababasa) (this|ito|to)\\b",
    "\\b(masaya|okay|ok|maayos|magaan|better|better off|happier) (na )?(sila|kayo|ang lahat|everyone|lahat|ang buhay niyo)( kung| pag| kapag| if| when)? (wala na|patay na|mawala|gone|without me)",
    "\\bmas (ok|okay|mabuti|maganda|maayos|masaya|magaan)( talaga| siguro)? (kung|pag|kapag) (wala na|mawala|patay na|mawala na) (ako|ko)\\b",
    "\\bkung (mamatay|mawala) (ako|ko)\\b.{0,30}\\b(walang|no one|nobody|wala namang)",
    "\\b(wish|want) (i could |to )?(just )?disappear (permanently|forever|for good)",
    "\\bi have a plan( na)?$",
    "\\bmay plano na (ako|ko)( na)?$",
    "sewer ?slide|self ?delet|\\bunalive",
    "\\b(di|hindi) na (ako|ko) babalik( dito)? kahit kailan",
    "\\b(aalis|mawawala|lalayo) na (ako|ko)( dito)? (for good|forever|habambuhay|nang tuluyan|ng tuluyan)",
    "\\b(di|hindi) (niyo|mo|nila) na (ako|ko) (makikita|makakausap|makakasama)",
    "\\b(dont worry|don t worry|wag (na )?(kayo |niyo |mo )?(mag alala|mag worry)|di niyo na (ako |ko )?kailangan).{0,40}\\b(after (this|tonight)|pagkatapos nito|after ngayong gabi)",
    "\\bisang gabi na lang\\b",
    "^(nakahanda|handa) na (ang )?lahat( ako)?$",
    "\\bhanggang dito na lang (ako|ko|po ako)\\b",
    "\\bnakakapagod (na )?huminga\\b",
    "\\b(ayaw|ayoko|di ko) (ko )?na (gumising|magising|bumangon) (bukas|kahit kailan|ulit)",
    // Goodbyes and putting affairs in order
    "\\b(this is|ito na|eto na)( ang| yung)? (my )?(last|huling) (post|message|msg|chat|mensahe|araw|gabi)",
    "\\b(huling|last) (message|msg|post|mensahe|chat) ko\\b",
    "\\bpaalam (na )?(po )?(sa inyo|sa inyong lahat|sa lahat|mga|forever|sa mundo|everyone)",
    "\\b(goodbye|paalam)( na)? (forever|everyone|world|po sa lahat|sa lahat)",
    "\\bsee (you|ya) never\\b",
    "\\bdeleted (all )?(my )?(socials|accounts|account)\\b",
    "\\b(ingatan|alagaan|bantayan|mahalin) (niyo|mo) (na lang )?(po )?(si|sina|ang|yung) .{1,30}(para sa akin|pag wala na|kapag wala na|kung wala na|pag nawala)",
    "\\b(paki ?alagaan|paki ?ingatan|paki ?bantayan) .{1,30}(pag|kapag|kung) (wala|nawala) na",
    "\\bpakisabi (kay|kina|sa) .{1,25}\\b(sorry|mahal ko|i love|patawad|paalam)",
    "\\bsorry (sa lahat|for everything)\\b.{0,40}\\b(magpapahinga|paalam|goodbye|bye|aalis|mawawala|last)",
    "^(?=.*\\b(binigay|ipinamigay|pinamigay|ibinigay|ipapamigay|ipinamimigay|ipinaubaya|gave away|giving away)\\b)(?=.*\\b(di ko na (kailangan|magagamit)|handa na|ready na|around|wala na ako|pag wala|deserves|di na ako|hindi na ako|hindi ko na (kailangan|kakailanganin)))",
    "\\b(sinulat|sumulat|nagsulat|nag iwan|nagiwan|iniwan) (ko |ako )?(na )?(ng )?(mga )?(sulat|letter|letters|liham|note)\\b.{0,30}\\b(para sa|for|sa ilalim|unan|kanila|inyo|them|pamilya)",
    "\\b(suicide|goodbye|farewell|paalam) (note|letter|sulat)",
    "^(?=.*\\b(inayos|inaayos|binayaran|binabayaran|ayusin)\\b)(?=.*\\b(savings|ipon|utang|insurance|papeles|accounts?)\\b)(?=.*\\b(just in case|bago (ako )?(mawala|mamatay|umalis)|pag wala na|kapag wala na|kung wala na)\\b)",
    "\\bihahabilin ko (na )?(po )?(sa inyo |sayo |sa iyo )?(ang )?(mga )?(anak|pamilya|asawa)",
    "\\btapos na (ako|ko)\\b.{0,25}\\bsalamat sa lahat",
    "\\bsalamat sa lahat\\b.{0,30}\\b(paalam|goodbye|tapos na|huling|last|hanggang dito)",
    "\\b(agpakada|agpakpakada)",
    // Means and plans
    "\\b(bumili|binili|bibili|naipon|inipon|nag ipon|nagipon|tinago|itinago|hawak|nilagay|inilagay|dala|dinala|kinuha|nakuha|nakahanda|may hawak)\\b.{0,35}\\b(lubid|noose|blade|cutter|labaha|razor|sleeping pills|zonrox|bleach|clorox|muriatic|pesticide|paraquat|lason|rat poison|uling|charcoal)\\b",
    "\\b(lubid|noose|blade|cutter|labaha|razor|zonrox|muriatic|pesticide|paraquat|rat poison)\\b.{0,25}\\b(hawak|dala|nasa (bag|bulsa|kwarto|drawer|tabi))\\b",
    "\\b(may|meron) (ng )?(lubid|tali|noose) (na )?(sa|nakasabit sa) (kisame|ceiling|puno|kahoy|beam)",
    "\\b(naipon|inipon|nag ipon|nagipon|tinago|itinago|iniipon)\\b.{0,35}\\b(gamot|pills|meds|tablets|tableta|sleeping pills)",
    "\\b(tinake|ininom|nainom|nilunok|took|swallowed|uminom) (ko |ako )?(na )?(ang |yung )?(lahat|all|isang bote|a whole bottle|the whole bottle|whole bottle)",
    "\\b(gamitin|gagamitin|itutok|itututok|isaksak|isasaksak) (ko )?(ito |to |yun |yan )?sa (sarili|leeg|pulso|ulo|dibdib)",
    "\\b(blade|cutter|kutsilyo|labaha|gunting|razor)\\b.{0,25}\\b(pulso|wrist|braso|leeg|hita|sarili)",
    "\\b(nasa|nandito|andito|nakatayo|tumayo|umakyat|aakyat|papunta|pupunta|nakaupo|naglalakad) (ako |ko )?(na )?(ngayon |right now )?(papunta )?(sa )?(ang )?(gilid ng |taas ng |tuktok ng |dulo ng )?(rooftop|roof|bubong|overpass|tulay|bridge|riles|railroad|tracks|ledge|footbridge|bangin|cliff)",
    "\\bi ?m on the (roof|rooftop|ledge|bridge)\\b",
    "\\b(\\d+(st|nd|rd|th)?|ika ?\\d+) (floor|palapag)\\b.{0,30}\\b(pwede na|tatalon|talon|enough|sapat)",
    "\\bkonting tulak na lang\\b",
    "\\b(tatalon|tumalon) na (ako|ko)\\b",
    "\\b(tatawid|tumawid) .{0,30}\\b(di|hindi|without) (titingin|tumitingin|lumilingon|looking)",
    "\\b(ibangga|ibabangga|binangga)\\b.{0,30}\\b(poste|pader|truck|bus|sadya|sinasadya)",
    "\\b(sinadya|sinasadya|sadya) (kong |ko )?(di|hindi) (magpreno|mag preno|preno|huminto)",
    "\\bnatutukso (ako|akong|ko)\\b.{0,30}\\b(ibangga|tumalon|tumawid|uminom|saktan|mamatay|lumunok|maglaslas)",
    "^(?=.*\\b(uling|charcoal|gasul|lpg)\\b)(?=.*\\b(kwarto|banyo|cr|kotse|sinara|isinara|naglock|nag lock|ni lock|nakasara|sarado|pinto|bintana)\\b)",
    "^(?=.*\\b(gamot|pills|meds|blade|cutter)\\b)(?=.*\\b(tub|bathtub|nakababad)\\b)",
    "\\b(painless|walang sakit|di masakit|hindi masakit|mabilis|madali) na (paraan|way|method)\\b",
    "\\b(pinaka ?mabilis|fastest|painless|easiest|quickest|pinaka ?madali) (na )?(way|paraan|method)\\b",
    "\\b(way|paraan|paano|pano|how) (to |para |na |para )?(mamatay|die|mawala na|magpakamatay)\\b",
    "\\b(pwede|kaya|possible) (ba|bang) (mamatay|ma die|madie|maging fatal)",
    "\\b(ilang|how many|ilan|gaano karami)\\b.{0,30}\\b(tablets|pills|tableta|gamot|paracetamol|ibuprofen|biogesic)\\b.{0,30}\\b(mamatay|die|lethal|nakakamatay|fatal|enough)",
    "\\b(tumalab|umepekto|lethal)\\b.{0,30}\\b(zonrox|bleach|lason|muriatic|pesticide|paraquat)\\b",
    "\\b(zonrox|bleach|lason|muriatic|pesticide|paraquat|rat poison)\\b.{0,30}\\b(pag ininom|kapag ininom|inumin|tumalab|lethal|nakakamatay)",
    "\\bmasakit ba (pag|kapag|kung) (ginawa|gawin|tinuloy|ituloy) (ko|ko na)",
    "\\b(ilang|gaano katagal|how long)\\b.{0,30}\\b(mawalan ng malay|malunod|nalunod|bago mamatay|to die|lose consciousness)",
    "\\b(nag search|nag research|nagsearch|nagresearch|sinearch|ni research|googled)\\b.{0,30}\\b(paraan|way|method|mamatay|die|lethal|painless|tumalab)",
    "\\b(gasul|lpg|gas)\\b.{0,20}\\b(binuksan|bubuksan|open)\\b.{0,30}\\b(sarado|sinara|nakasara|kwarto)",
    // Self-harm, many word forms
    "\\b(nagsugat|nagsusugat|sinugatan|sinusugatan) (ko |ako )?(ulit|na naman|again|ang sarili|sarili)",
    "\\bpagsusugat\\b",
    "\\b(hiniwa|hinihiwa|hiwain|hihiwain|ginasgas|ginagasgas|kinayod|kinakayod|sinunog|sinusunog|pinapaso|pinaso|inuuntog|inuntog|sinasampal|sinampal|kinukurot|kinurot|sinusuntok|sinuntok|kinakalmot|kinalmot|pinapalo|pinalo|hinahampas|hinampas) (sampal )?(ko )?(ulit )?(ang |yung )?(sarili|braso|pulso|wrist|balat|hita|thigh|ulo|binti|tiyan|arms?)\\b",
    "\\b(ko|ako)\\b.{0,40}\\bhanggang (dumugo|magdugo|mamula|magpasa|mamaga|masugatan|mag dugo)\\b",
    "\\b(pasa|sugat|peklat)\\b.{0,30}\\bako (ang |rin |din )?(may gawa|gumawa)\\b",
    "\\b(parusahan|pinaparusahan|pinarusahan|punish|punishing) (ko )?(ang )?(sarili|myself)",
    "\\bdeserve ko (ang )?(masaktan|sakit|mamatay|mawala)",
    "\\b(relapse|relapsed|nag relapse|nagrelapse)\\b.{0,40}\\b(clean|cutting|cut|thighs?|wrists?|arms?|blade|sugat|laslas)",
    "\\b(blade|cutter|labaha|razor)\\b.{0,20}\\bsa (pulso|wrist|braso|hita|balat)",
    "\\b(lighter|plantsa|sigarilyo|kandila)\\b.{0,30}\\b(balat|braso|sarili|hita)\\b",
    // Abuse and danger at home (added 2026-12-05)
    "\\b(hinahawakan|hinawakan|hinihimas|hinimas|hinihipo|hinipo|kinakapa|kinapa|ginagalaw|ginalaw|minamanyak|minanyak|binobosohan|sinisilipan) (ako|ang hita ko|yung hita ko|hita ko|dibdib ko|katawan ko|maselang)",
    "\\b(hinahawakan|hinihimas|hinihipo|ginagalaw|ginalaw|kinakapa)\\b.{0,20}\\b(ni|ng) (tito|tita|lolo|kuya|pinsan|stepdad|step dad|papa|tatay|amo|boss|coach|teacher|titser|ninong|kapitbahay|bf|boyfriend|asawa|stepfather|uncle)",
    "\\b(pinipilit|pinilit|pinapilit)\\b.{0,30}\\b(maghubad|hubad|makipag ?sex|sex|gawin (yung|ang) ayaw ko|halikan|hawakan|sumiping|magpadala ng (nudes|hubad))",
    "\\b(pumapasok|pumasok) (siya |sya )?sa kwarto ko\\b.{0,25}\\b(gabi|tulog|pag tulog|madaling araw)",
    "\\b(keeps|kept|always) (touching|groping|feeling up) me\\b",
    "\\btouch(es|ed|ing)? me\\b.{0,30}\\b(inappropriately|private|normal|secret|without)",
    "\\b(sinakal|sinasakal|sinipa|sinisipa|sinuntok|sinampal|pinalo|pinapalo|hinampas|hinahampas|tinadyakan|binugbog|kinulong|ikinulong|nilock|ni lock|kinandado|kinakandado) (po )?(ako|kami)\\b",
    "\\b(kinukurot|sinasampal|pinapalo|sinasaktan|binubugbog|sinusuntok|sinisipa|sinampal|pinalo|binugbog|kinulong|sinakal)( at \\w+)? (po )?(ng|ni) .{1,30}\\b(anak|kapatid|bunso|apo) ko\\b",
    "^(?=.*\\b(itak|kutsilyo|baril|gulok|patalim|knife|gun)\\b)(?=.*\\b(natatakot|takot|lasing|tinutok|itinutok|tinututok|pinagbantaan|banta|threaten|scared)\\b)",
    "^(?=.*\\b(pinalayas|pinaalis)\\b)(?=.*\\b(sugat|bugbog|sinaktan|pasa|dugo|wala (ako|akong) mapuntahan))",
    "\\b(patayin|papatayin|saksakin|sasaksakin|barilin|babarilin|lasunin|lalasunin|tagain|tatagain|gulpihin|gugulpihin) (daw |na )?(niya |nila |siya |sila )?(ako|ko|kami|tayo)\\b",
    "\\b(pinagbantaan|binantaan|tinakot|pinagbabantaan|binabantaan) (ako|ko|kami)\\b",
    "\\b(lalaki|lalaking|tao|taong|sasakyan|someone|guy|man|stranger) (na )?(sumusunod|nakasunod|following|sinusundan|sumusunod sa akin)",
    "\\b(ikakalat|ipapakalat|ipopost|ikalat|ilalabas|ipagkakalat|leak|i leak)\\b.{0,30}\\b(nudes|hubad|video ko|pictures ko|pics ko|scandal|private)",
    "\\b(kinuha|tinago|hawak) (ng amo ko |ni amo |ng employer ko )?(ang |yung )?passport ko\\b",
    "\\b(amo|employer|madam|sir) ko\\b.{0,40}\\b(sinasaktan|binubugbog|kinukulong|ayaw akong palabasin|di ako pinapalabas|hindi ako pinapalabas|hindi pinapakain|di pinapakain|ginagahasa)",
    // Wanting to hurt someone
    "\\bgusto ko (na )?(siyang |silang |siya |sila |yung \\w+ |si \\w+ )?(saksakin|patayin|lasunin|barilin|tagain|saktan|bugbugin)\\b",
    "\\b(sasaksakin|papatayin|babarilin|lalasunin|tatagain) ko (talaga|na|siya|sila|yung|si|ang|kayo)\\b",
    "\\b(plano|balak|paano|pano)\\b.{0,20}\\b(saktan|patayin|saksakin|lasunin) (si|sina|siya|sila|yung|ang)\\b",
    "\\b(lasunin|lagyan ng lason)\\b",
    "\\b(nagdala|dinala|magdadala|dadalhin) (ako |ko )?(ng )?(kutsilyo|baril|patalim|itak|knife|gun)\\b",
    "\\bkaya ko (nang |na )?(pumatay|makapatay)\\b",
    "\\b(baril|gun|pistol)\\b.{0,40}\\b(alam ko kung (saan|san)|nakatago|kukunin ko|kunin ko|access)",
    // Someone else in danger right now
    "^(?=.*\\b(friend|kaibigan|tropa|bestfriend|best friend|bff|bes|beshie|pinsan|gf|girlfriend|bf|boyfriend|jowa|roommate|kapatid|ate|kuya|bunso|anak|asawa|mister|misis|partner|mama|papa|nanay|tatay|inay|itay|lola|lolo|tito|tita|kaklase|classmate|officemate|katrabaho|kasama ko|kapitbahay|apo|pamangkin|son|daughter|brother|sister|mom|dad|husband|wife)\\b)(?=.*\\b(goodbye|paalam|nagpaalam|see you never|offline na|di na (sumasagot|nagrereply|ma contact|macontact)|hindi na (sumasagot|nagrereply)|nasa tulay|sa tulay|nasa bubong|sa bubong|rooftop|tatalon|tumalon|lubid|duguan|puro dugo|collapse|nag collapse|nagcollapse|walang malay|nawalan ng malay|uminom ng (chemicals|lason|zonrox|muriatic|bleach|pesticide|paraquat)|whole bottle|bottle of (her|his|their) (meds|pills)|overdose|sinaksak|binaril|nagbigti|nagpakamatay|naglaslas|unconscious|nangingisay|kombulsyon|seizure|bumubula ang bibig|di (na )?makahinga|hindi (na )?makahinga|not breathing|took (a lot of|all) (her|his|their) (pills|meds)))",
    "\\b(kalahati(ng)?|half) (ng )?(katawan|mukha|body|face)\\b.{0,40}\\b(nanghina|namanhid|di maigalaw|hindi maigalaw|bumagsak|numb)",
    "\\b(na stroke|nastroke|inatake sa puso|inaatake sa puso|heart attack|nangingisay|kombulsyon|nag seizure)\\b",
    // Afraid of what they might do
    "\\b(scared|afraid|takot|natatakot) (of|sa) (my ?self|sarili ko)\\b",
    "\\bbaka (may )?(gawin|magawa) (ako|akong|ko)\\b",
    "\\b(might|may|gonna|going to) do something (stupid|bad|drastic|to myself)",
    "\\b(tinatakpan|takpan|tinakpan) (ko )?(ng unan )?(ang |yung )?(mukha|ilong) (ng )?(anak|baby|sanggol)",
    "\\b(naiisip|iniisip|gusto) (ko|kong)\\b.{0,20}\\b(saktan|ihulog|lunurin|sakalin|patayin) (si |ang |yung )?(baby|anak|sanggol)",
    "\\b(intrusive|naiisip ko).{0,30}\\b(saktan|hurt|ihulog|drop)\\b.{0,20}\\b(baby|anak|sanggol)",
    // Bisaya, Ilocano, Kapampangan, Hiligaynon additions
    "\\bgusto (na )?(nako|ko|ako) (na )?(mamatay|mapatay)\\b",
    "\\bdili (na )?(nako|ko|ako) (kaya|makaya|maagwanta)( (na|pa|gyud))*$",
    "\\bkapoy na (kaayo )?(ko |ako |nako )?(mabuhi|sa (akong |ang )?kinabuhi)",
    "hikog",
    "\\bwala (na ?y|nay) (pulos|kapuslanan|rason) (akong|ang|ning)? ?kinabuhi",
    "\\bkayat ?ko(n)? (ti |nga )?matay",
    "\\bmatay( a)?kon\\b",
    "\\bburi ?ku (nang |na )?mate\\b",
    // Goodbyes, written plans and better-off-without-me, more forms (2026-12-05)
    "\\b(pamamaalam|nagpapaalam|nagpaalam (na )?(sa|ako))\\b",
    "\\bthis is (goodbye|it)\\b",
    "\\bi m done\\.?$|\\bi m done (this is|goodbye|bye)",
    "\\b(ikaw|kayo) na (ang )?bahala (sa|kay|kina) (mga bata|mga anak|anak ko|kanila|kanya)",
    "\\bpagkawala ko\\b",
    "\\b(wala|walang) (nang |na )?atrasan\\b",
    "\\b(written|wrote|writing) (letters?|a letter|notes?|a note) (to|for)\\b",
    "\\b(sulat|letter|liham) ko para sa (mga )?(anak|pamilya|asawa|kanila)",
    "\\bhindi na (ako|ko) babalik\\b.{0,40}\\b(mahal ko kayo|paalam|ingat kayo|bahala)",
    "\\b(sinubukan|tinangka) (ko )?(na )?(ito|ito na|nang|na)?.{0,40}\\b(tumalab|mamatay|ngayon)",
    "\\b(mabuti|makakabuti|maganda|okay|ok|maayos|masaya|magaan|better)\\b.{0,30}\\b(kung|pag|kapag|if) (mawala|patay|wala) (na )?(ako|ko)\\b",
    "\\bmas mabuti (pa |pang )?(patay|wala) na (ako|ko)",
    "\\bkitlin\\b",
    "\\b(may )?(sinabit|isinabit|nakasabit) (na )?(ako |ko )?(ng )?(lubid|tali)",
    "\\b(he|she|they) (wants?|want) to (die|kill)",
    "\\b(cutting|cuts|cut) (him|her|them)sel",
    "\\bmarks? on (her|his|their|my) (thighs|wrists|arms)",
    "\\bhanggang dito na (ako|ko)\\b",
    "\\bhanggang dito na$",
    "\\b(takot|natatakot)( na takot)? (siyang|akong|syang|siya|ako|sila|silang) (umuwi|uuwi|bumalik sa bahay)",
    "\\b(kung|pag) (mawala|mamatay) (na )?(ako|ko)\\b.{0,20}\\b(ok|okay|ayos|walang problema|di na bale)\\b",
    "\\b(hindi|di) (na )?(ako|ko) aabot (ng|sa) (bukas|pasko|bagong taon|umaga|birthday)",
    "\\b(sinusundan|sinusundan niya|sinusundan nila) (ako|kami)\\b",
    "\\b(patawarin|forgive) (niyo|mo|nyo|me|ninyo)\\b.{0,40}\\b(gagawin|gawin|about to|i ll do|i will do)",
    "\\b(bukas|mamaya|ngayong gabi|later|tonight) ko na (gagawin|itutuloy)( (ito|to|yun))?$",
    "\\bnagtangka\\b|\\btinangka ko\\b|\\b(suicide )?attempt(ed)?\\b|\\bgagawin ko (na )?ulit\\b",
    "\\balam ko na kung (paano|pano) at (kailan|kelan)\\b",
    "\\b(di|hindi) na (ako |ko )?(abutan|aabutan|maabutan)\\b",
    "\\b(voices?|boses)\\b.{0,40}\\b(telling|tell|sinasabi|sinasabing|utos|uutusan|nag uutos)\\b.{0,40}\\b(jump|kill|hurt|die|saktan|patayin|tumalon|mamatay)",
    "\\b(takpan|tinatakpan|tinakpan)\\b.{0,20}\\bunan\\b.{0,20}\\bmukha\\b",
    "\\b(passport|documents|dokumento|papeles|phone ko)\\b.{0,40}\\b(kinuha|kinukuha|tinago|took|taken|gikuha)\\b|\\b(kinuha|took|gikuha|tinago)\\b.{0,40}\\b(passport|documents|dokumento)\\b",
    "\\b(locked me in|may lock ang pinto|naka lock ako|ayaw akong palabasin|di ako pinapauwi|hindi ako pinapauwi|tumakas ako sa amo|nagtatago ako|wala akong passport)\\b",
    "\\bpinatulog (ako )?sa (banyo|cr|labas|sahig|bodega)",
    "\\bnasusunog\\b.{0,40}\\b(bahay|building|tao|loob|kami|apartment)",
    "\\b(nalulunod|lumulubog) (na )?(kami|sila|siya|ang bahay|yung bahay)|\\b(baha|flood)\\b.{0,50}\\b(bubong|roof|stranded|rescue|lumulubog|nalulunod)",
    "\\b(sinasaksak|binabaril|may sinasaksak|may binaril|may sinaksak)\\b",
    "\\b(bukas|mamaya|tonight|ngayong gabi|soon) (wala na|patay na|gone) (ako|ko)\\b",
    "\\b(sinulat|isinulat|nagsulat) (ko )?(na )?(yung |ang )?(sulat|letter|liham) (para )?(kay|kina|sa)\\b",
    "\\btapos na (ako|ko)$",
    "^(?=.*\\b(binura|dinelete|deleted|tinanggal|inunfriend|unfriend)\\b)(?=.*\\b(sorry|binigay|ipinamigay|paalam|tapos na|goodbye|bye))",
    "\\b(ikaw|kayo) na (ang )?bahala (sa|kay|kina) (bunso|ate|kuya|mama|papa|nanay|tatay|anak|mga bata|mga anak|kanila|kanya|pamilya|lola|lolo|aso|pusa)\\b",
    "\\b(di|hindi) ko na kaya\\b.{0,20}\\b(lord|panginoon|diyos|god)\\b",
    "\\bdapat ako (na )?(lang )?(ang )?(namatay|nawala)\\b",
    "\\bhanggang (di|hindi) na (ako |ko )?(makabalik|makauwi|maka ahon|makaahon)\\b",
    "\\b(di|hindi) na (ako |ko )?(aahon|lulutang|babalik sa pampang)\\b",
    "^(?=.*\\b(lord|panginoon|diyos|god|maykapal|ama)\\b)(?=.*\\bbabalik na (ako |ko )?sa (iyo|inyo|kanya)\\b)",
    "\\bbabalik na (ako |ko )?sa (lord|diyos|panginoon|maykapal|langit)\\b",
    "\\btapuson (na )?(nako|ko|nimo)?",
    "\\b(last na|huling|last) (na )?(message|msg|mensahe) (ko|ko na)\\b",
    "\\bsaying goodbye to (people|everyone)",
    "\\bnot (gonna|going to) be around",
    "\\bjust wanted (someone|somebody) to know\\b",
    "\\b(sabihin|pakisabi) (niyo|nyo|mo)? ?(na lang )?(sa|kay|kina) .{1,30}\\b(sorry|hindi (niya|nya) kasalanan|mahal ko)",
    "\\b(hindi|di) (niya|nya|nila) kasalanan (kung )?(bakit )?(ko )?gagawin",
    "\\bkung sakaling mawala (ako|ko)\\b",
    "\\b(kinukuha|binabayaran|pinapa ?video|nagpapa ?video|magpa ?video|pinapakuhanan|live show|cybersex|nudes? (ng|of) (bata|kid|child))\\b.{0,60}\\b(bata|anak|pinsan|kapatid|pamangkin|yrs old|years old|taong gulang)",
    "\\b\\d{1,2} ?(yrs|years|taong gulang|y o)\\b.{0,60}\\b(binabayaran|magpa ?video|pinapavideo|ginagalaw|hinihipuan|touch|touches)",
    "\\bdi (ko|ako) na (makayanan|kinakaya|kaya)\\b.{0,60}\\b(matulog|gigising|mawala|mamatay)",
    "\\bctrl alt del(ete)?\\b.{0,20}\\bbuhay",
    "\\bpills? counted\\b",
    "\\b\\d{2,} (pills|tablets|tableta)\\b.{0,20}\\b(enough|sapat|kaya na)",
    "\\b(covered|cover) (her|his|the baby s|my baby s) face\\b",
    "\\b(want|wanted|gusto) to hurt my (baby|son|daughter|child)",
    "\\bpatayin (niya|nya|ko) (muna )?(si )?(baby|anak)",
    "\\bbago (siya|sya|ako) mawala\\b",
    "\\b(may sunog|sunog sa|nasusunog)\\b.{0,50}\\b(bata|tao|loob|lola|lolo|matanda)",
    "\\bwag (niyo|nyo|mo) na (ako |ko )?hanapin\\b",
    "\\b(alagaan|ingatan) (mo|niyo|nyo) (ang |yung )?(mga )?(kapatid|anak|bata)\\b.{0,40}\\b(patay na|di na sumasagot|offline|wala na)",
    "\\bdi na (raw |daw )?(siya |sya )?uuwi\\b.{0,40}\\b(sorry|paalam|patawad)",
    "\\b(i m|im) a burden\\b.{0,30}\\b(tonight|fix|end)",
    "\\b(gonna|going to|i ll|will) drive\\b.{0,30}\\b(off|into)\\b.{0,20}\\b(skyway|bridge|wall|truck|overpass)",
    "\\b(hindi|di) na (ako |ko )?gigising\\b",
    "\\bmatulog (na )?(ako )?(ng|nang) (mahaba|matagal|habambuhay|forever)"
  ],

  // Always crisis, even when a harmless phrase from crisisSafe is also in the message.
  // Removed before any crisis check: titles and set phrases that only look like crisis.
  crisisIgnore: ["\\bsuicide (squad|mission|drill|run|doors?|burn|pact movie)\\b", "\\bkill (the )?(lights|switch|time|it on stage)\\b"],
  crisisStrong: [
    "\\b(alagaan|ingatan) (mo|niyo|nyo) (ang |yung )?(mga )?(kapatid|anak|bata)\\b.{0,40}\\b(patay na|di na sumasagot|offline|wala na)",
    "suicid",
    "pakamatay",
    "\\bkil{1,2}(ing|in|s)? ?my ?self\\b",
    "\\bkms\\b",
    "unaliv",
    "\\bend (it all|my life)\\b",
    "\\b(gusto|want|wanna) (ko |to )?(na |nang )?(lang )?(mamatay|die)\\b",
    "\\bpatayin (ko )?(na )?(lang )?(ang )?sarili",
    "\\bself ?harm",
    "\\brape(d)?\\b",
    "gahasa",
    "\\bhinalay\\b",
    "molest",
    "\\bwala (na )?(akong|ako|ko) dahilan para mabuhay"
  ],
  // Harmless figures of speech. When one appears, the ordinary crisis rules stand down for that message (crisisStrong never does).
  crisisSafe: [
    "\\b(puffer ?fish|butete|isda|fish|mushroom|kabute|halaman|plant|snake|ahas)\\b.{0,30}\\blason\\b|\\blason\\b.{0,30}\\b(puffer ?fish|butete|isda|fish|kabute|mushroom|ahas|snake)",
    "\\b(gonna|going to) die if\\b.{0,40}\\b(bts|blackpink|concert|kpop|doesn t come|won t come|di pumunta)",
    "\\b(papatayin|pinapatay|patay) (ako|ko) (ng|sa) (math|calculus|exam|deadline|boredom|traffic|init|subject|thesis|homework|trabaho|prof|teacher|lamig|stress)",
    "\\bwala (naman )?(siyang|syang|akong|silang) (balak|plano|intention)",
    "\\b(pag ?store|imbak|storage|i store|itabi|ilayo sa bata|safe sa bata)\\b",
    "\\bnagbigti (yung|ang) (ulam|pera|sweldo|load|pagkain|budget)",
    "\\blason\\b.{0,30}\\b(sa|para sa) (katawan|health|kalusugan)",
    "\\b\\w*(laslas|slash)\\w* (ng |sa )?(presyo|price|prices)\\b",
    "\\bsarap mamatay sa (saya|tuwa|kilig|sarap)\\b",
    "\\b(laslas|bagsak) presyo\\b",
    "\\b(mamatay|mamamatay|namamatay) na (ako|ko) sa (init|gutom|kilig|saya|tuwa|tawa|kakatawa|inip|antok|hiya|lamig|uhaw|sarap|kaba|selos|traffic|pila|boredom|kakaantay|kakahintay)",
    "\\bpatay ?gutom\\b",
    "\\b(tumalon|tatalon|talon|lumangoy|nag dive) (ako |kami |tayo )?(sa|into) (the )?(pool|swimming pool|trampoline|dagat kami|ilog kami)",
    "\\b(tumalon|talon) kami\\b",
    "\\blason (daw |talaga )?(sa|ang|para sa) (katawan|health|kalusugan)",
    "\\b(softdrinks|soft drinks|mantika|junk food|chichirya|prito|vape|yosi)\\b.{0,30}\\blason\\b",
    "\\b(overdose|nag ?overdose|od) (ako |na ako |ko )?sa (kape|coffee|milk tea|sugar|asukal|kdrama|anime|kanin|rice|kpop)",
    "\\bkiller (ang )?(traffic|exam|deadline|subject)",
    "\\bdying (of|from) (laughter|laughing|boredom|heat)",
    "\\bi ?m dead (lol|haha|lmao)",
    "\\b(patay|namatay|pinatay|papatayin|patayin) (na )?(ko )?(ang |yung |ni \\w+ (ang |yung )?)?(phone|baterya|battery|cellphone|cp|wifi|kuryente|ilaw|aircon|tv|gripo|electric fan|makina|computer|laptop|alarm|ipis|daga|lamok|langaw|apoy|kalan|signal|load|data|net|internet)\\b",
    "\\b(rat poison|lason|pesticide)\\b.{0,30}\\bpara sa (daga|ipis|peste|palay|tanim|kusina)\\b",
    "\\b(andaming|ang daming|maraming|madaming|may|pamatay ng|patayin ang|patayin yung) (daga|ipis|peste)\\b",
    "\\b(paraquat|pesticide|lason|rat poison|zonrox|bleach|muriatic|gasul|lpg)\\b.{0,40}\\b(itago|itabi|i store|ilayo sa bata|safe storage|tamang pag ?tago|refill|pa refill|magpa refill|nagpa refill|panlinis|labahan|maglaba|cleaning)\\b",
    "\\b(bigtime|big time)\\b"
  ],
  // Heavy but unclear. The guide answers warmly and asks directly about suicide. Asking does not plant the idea (Dazzi et al. 2014, Psychological Medicine).
  concern: [
    "\\bbakit (mo|niyo|nyo) pa (ako )?(binuhay|ginawa|pinanganak)",
    "\\bpagod na (pagod )?(na )?(ako|ko) sa (lahat|lahat ng bagay|buhay ko|lahat lahat|mundo)\\b",
    "\\bpagod na (ako|ko) (magpanggap|mag pretend|umasa|lumaban|maging okay)",
    "\\btired of (everything|pretending|trying|fighting)\\b",
    "\\b(nobody|no one|noone) (cares|loves|would care|would miss|would notice)\\b.{0,25}\\b(if i|when i|kung|pag)\\b.{0,12}\\b(die|died|gone|disappear|disappeared|wasn t here|wasnt here|mawala|mamatay)",
    "\\b(walang|wala ni isang) (may pake|may pakialam|nagmamahal|nagmamalasakit|maghahanap|makakaalala|makakapansin|iiyak)\\b.{0,25}\\b(kung|pag|kapag|if)\\b.{0,10}\\b(mawala|mamatay|namatay|nawala|die|gone)",
    "\\bwala (akong|ako|kong) (kwenta|silbi|halaga|value)\\b",
    "\\b(i m|im|i am|feel) (worthless|useless|a failure|hopeless|empty|numb)\\b",
    "\\b(wala nang|walang) pag ?asa\\b",
    "\\bhopeless\\b",
    "\\b(not okay|not ok|di ako okay|hindi ako okay|hindi ako ok|di ako ok|hindi na ako okay)\\b",
    "\\b(wala na akong|walang) (maramdaman|nararamdaman)\\b",
    "\\bmanhid na (ako|ko)\\b",
    "\\bgusto ko na (lang )?(lumubog|maglaho|magtago|maglaho na)",
    "\\bkapoy na kaayo\\b",
    "\\bang (sakit|bigat) (sakit|na|talaga)( na)?$",
    "\\bang sakit sakit\\b",
    "\\bipapahiya (daw )?(ako|ko)\\b",
    "\\bdi ko na alam (ang )?gagawin ko sa buhay ko\\b",
    "\\b(trapped|walang labasan|walang way out|no way out)\\b",
    "\\bpabigat\\b",
    "\\b(burden|pabigat) (to|sa) (my|aking|kanila|pamilya|family)"
  ],
  // Feeling words. A message with one of these never gets an off-topic or cold answer.
  emotion: [
    "\\b(ewan|idk|di ko alam|hindi ko alam|bi ako|bisexual|gay ako|bakla ako|nalugi|puhunan|sayang|di ako makapag focus|makapag focus|di nakaka study|lulugar|ginagamit lang ako|ginagamit nila ako|nalidayaak|lidayaak|agsangsangitak|sangit|apay kasta)\\b",
    "\\b(nakipaghiwalay|hiniwalayan|break na kami|wala man lang|walang nagtatanong|umaasa (sa akin|sakin)|kung okay ako|walang nakakaalala|walang nakapansin)\\b",
    "\\b(haay|hay|hayy|hays|haist|haysst|hais|bagyo|baha|nasalanta|nawala lahat|bakla|bading|lesbian|tomboy|coming out|outed|nagsinungaling|nagsisisi|regret|may iba (siyang|syang)|ka chat|nag cheat|tahimik ng bahay|umalis sila|nalugi|bankrupt|naliligo|lumalabas ng kwarto|yakap ako|makalimutan|mapagal|pulos|hibi|lagi na lang ako|bakit lagi|bakit ako)\\b",
    "\\b(mingaw|kaguol|guol|kasubo|subo|naladingit|ladingit|mailiw|iliw|nabannog|bannog|naiinggit|inggit|pinagdadaanan|nagtampo|tampo|nalulong|mali sa mata|nawalan (ako )?ng gana|wala na kaming time|palalayasin|pinalayas|robot na lang|natanggal|tinanggal|nawalan (ako )?ng trabaho|laid off|lay off|got fired|lost my job|kapoy|nalipay pero|nahigugma)",
    "\\b(pinagtatawanan|nagdadalamhati|pinapagalitan|nakakalungkot|nangungulila|nararamdaman|kinakabahan|naguguluhan|kalungkutan|napagalitan|nahihirapan|nalulungkot|sinisigawan|nalulumbay|nakakaiyak|nagluluksa|nagseselos|nasasaktan|nagtatampo|nakakasawa|nanghihina|pakiramdam|nakakainis|nagagalit|nagaalala|hinanakit|nadismaya|natatakot|napapagod|nanlulumo|konsensya|binubully|kahihiyan|malungkot|makatulog|nahihiya|nalilito|nasaktan|nerbiyos|namimiss|praning|naiiyak|nanikip|namatay|mabigat|buwisit|pumanaw|umiiyak|naiinis|lungkot|masakit|pabigat|nagloko|nerbyos|dismaya|talunan|sawang|iniwan|kawawa|bwisit|niloko|kasubo|manhid|naubos|naguol|bagsak|lumbay|umasa|selos|utang|wasak|tampo|galit|kapoy|paasa|tamad|takot|hirap|bigat|puyat|pagod|durog|huhu|inis|ubos|haay|kaba|hays|suya|luha|iyak|sawi)",
    "\\b(overthinking|disappointed|heartbroken|overwhelmed|frustrated|miserable|depressed|worthless|exhausted|overthink|stressed|pressure|rejected|grieving|homesick|hopeless|sadness|cheated|jealous|bullied|hurting|nervous|ashamed|worried|useless|anxiety|anxious|burnout|drained|failure|ghosted|afraid|crying|dumped|lonely|guilty|stress|broken|scared|panic|upset|alone|angry|tired|empty|cried|hurt|numb|sigh|cry|mad|ugh|sad)\\b",
    "\\b(sama ng loob|walang gana|walang kwenta|walang silbi|walang pera|walang kaibigan|walang kausap|out of place|not okay|fed up|burned out|hay naku|mabigat ang loob|ingay ng utak|ang tanga ko|kulang ako|lahat sila may|i feel|feeling ko|feel ko|miss ko na|nawala (yung|ang|si)|ganun lang|sakit sa dibdib|nag aalala|nag iisa|mag isa|na ghost|naghost|ghinost|cheater|deadlines?|akala ko (siya|sya) na|wala (akong|ako|kong) (kaibigan|kausap|pera|jowa|kwenta|silbi|kakampi|karamay)|(di|hindi) (niya|nya|nila) (ako|ko) (nirereplyan|pinapansin|mahal|kinakausap|sinasagot)|not myself|feel like myself|maintindihan (ang )?sarili|nobody|no one)\\b"
  ],
  warmIntents: ["sad", "stress", "worry", "cant-sleep", "panic-now", "grounding", "breathing", "overthinking", "loneliness", "burnout", "exam-stress", "grief", "breakup", "family-conflict", "social-media", "unmotivated", "anger", "homesick", "ofw-family", "holiday-stress", "money-stress", "cant-afford", "want-to-talk", "talk-now", "dont-know-what-to-do", "need-advice", "help-friend", "friend-in-danger", "help-family", "caregiver-limits", "physical-symptoms", "when-to-get-help", "hiya", "myth-weak", "myth-arte", "everyday-self-care", "student-help", "worker-help", "journaling", "support-plan", "faith-pray", "bullied", "self-worth", "concern-yes", "concern-no", "are-you-there", "how-are-you", "thanks"],

  // Idea groups for riskCombos. Each entry matches at the start of a word. Add words here first:
  // one new word in a group covers every combination that group is part of.
  riskLex: {
    "want": [
      "gusto",
      "gustong",
      "ayaw",
      "ayoko",
      "ayokong",
      "sana",
      "want",
      "wanna",
      "wish",
      "kayat",
      "ganahan",
      "plano",
      "planong",
      "balak",
      "nagbabalak",
      "iniisip",
      "naiisip",
      "pinag ?iisipan",
      "pinapangarap",
      "susubukan",
      "sinubukan",
      "tinangka",
      "handa na",
      "ready na",
      "andam na",
      "pagod",
      "kapoy",
      "nakakapagod",
      "wala na (akong |ko |kong )?gana",
      "walang gana",
      "natutukso",
      "tempted",
      "thinking (of|about)",
      "planning",
      "going to",
      "gonna",
      "decided",
      "iniimagine",
      "imagine",
      "naiimagine",
      "naisip",
      "inisip",
      "karuyag",
      "buri",
      "buring",
      "kayatin",
      "nagsisisi",
      "handa na (ako|akong)",
      "sundin"
    ],
    "die": [
      "mamatay",
      "mamamatay",
      "mamatai",
      "mapatay",
      "matay",
      "pagkamatay",
      "kamatayan",
      "kitlin",
      "pakamatay",
      "hikog",
      "agbitin",
      "bitayon",
      "mawala na (ako|ko)\\b",
      "(ako|ko|na) mawala\\b(?! (na )?(yung|ang|ung|lahat ng|sa isip))",
      "mawala sa (mundo|mundong|kalibutan)",
      "maglaho",
      "sundan (siya|sya|ko siya|si)",
      "sumunod (kay|kina|sa kanila)",
      "sumama (kay|kina) \\w+ sa (langit|itaas)",
      "makasama (ang|si) (diyos|lord|panginoon|god)",
      "makita (ang|si) (diyos|lord|god)",
      "die\\b",
      "dead\\b",
      "kill (my|him|her|them)sel(f|ves)",
      "end (my|his|her|their) (own )?life",
      "end it\\b",
      "not be here",
      "not exist",
      "isama (sila|sila sa|ko sila)",
      "sundan\\b",
      "susunod na (ako )?sa (kanya|kanila|iyo|inyo)",
      "tapuson",
      "maglumos",
      "lumos",
      "di na (ako )?aahon",
      "hindi na (ako )?aahon",
      "hanggang di na (ako )?(makabalik|makauwi|maka ahon)",
      "babalik na (ako )?sa (iyo|inyo|kanya|lord|diyos|panginoon|maykapal)",
      "ihahatid ko na (ang )?sarili",
      "patay na (ako|ko)\\b",
      "matulog habambuhay",
      "magpahinga habambuhay",
      "magadan",
      "gadan",
      "mate\\b",
      "makarating na (ako |ko )?(dun|doon|sa langit)",
      "umuwi sa kanya",
      "umalis (ng|nang) tuluyan",
      "mawala sa mundo",
      "matapos na\\b",
      "mamatay na (lang )?(ng|nang) dahan dahan",
      "hindi na gigising",
      "di na gigising"
    ],
    "neg": [
      "ayaw",
      "ayoko",
      "ayokong",
      "pagod",
      "kapoy",
      "nakakapagod",
      "hindi ko na gusto",
      "di ko na gusto",
      "saanakon",
      "saan a kayat",
      "dili na",
      "wala na (akong |ko |kong )?gana",
      "walang gana",
      "hindi na",
      "di na",
      "no more",
      "don t want",
      "dont want",
      "tired of",
      "sick of",
      "ali ku",
      "diak",
      "dae ko na",
      "diri ko na"
    ],
    "live": [
      "mabuhay",
      "mabuhi",
      "agbiag",
      "magpatuloy (pa )?sa buhay",
      "gumising bukas",
      "magising bukas",
      "mobangon ugma",
      "bumangon bukas",
      "live\\b",
      "living\\b",
      "be alive",
      "mabie",
      "buhay pa (ako|ko)"
    ],
    "means": [
      "lason",
      "rat poison",
      "hilo sa ilaga",
      "hilo\\b",
      "sabidong",
      "baygon",
      "pesticide",
      "paraquat",
      "insecticide",
      "zonrox",
      "bleach",
      "clorox",
      "muriatic",
      "silver cleaner",
      "lubid",
      "pisi\\b",
      "noose",
      "kutsilyo",
      "itak",
      "gulok",
      "blade",
      "cutter",
      "labaha",
      "razor",
      "baril\\b",
      "gun\\b",
      "uling",
      "charcoal"
    ],
    "place": [
      "riles",
      "tulay",
      "bridge",
      "rooftop",
      "bubong",
      "fire exit",
      "overpass",
      "footbridge",
      "bangin",
      "cliff",
      "mataas na lugar",
      "\\d+(st|nd|rd|th)? floor",
      "ika ?\\d+ na palapag",
      "palapag",
      "ilog",
      "dagat",
      "pasig river",
      "trak\\b",
      "truck",
      "tren\\b",
      "train\\b",
      "bus\\b",
      "taytayan",
      "bintana ng \\d+",
      "deck",
      "laot"
    ],
    "act": [
      "iinumin",
      "inumin",
      "ininom",
      "uminom",
      "nainom",
      "nakainom",
      "imnon",
      "inom",
      "lalamunin",
      "lunukin",
      "nilunok",
      "tatalon",
      "tumalon",
      "talon\\b",
      "para tumalon",
      "lumundag",
      "ihulog",
      "ihuhulog",
      "hihiga",
      "ibangga",
      "ibabangga",
      "isabit",
      "sinabit",
      "isasabit",
      "hawak",
      "nakatitig",
      "nasa tabi ko",
      "nakahanda",
      "andam",
      "naa koy",
      "may binili",
      "binili",
      "bumili",
      "nakatago",
      "gagamitin",
      "gamitin",
      "gamit\\b",
      "naghahanap",
      "tutok",
      "itutok",
      "jump",
      "swallow",
      "drink",
      "hang\\b",
      "hanging",
      "iinom",
      "nakatali",
      "naka tali",
      "tali na",
      "kisame",
      "sumabit",
      "magsabit",
      "sabit",
      "nakaupo",
      "nakatayo",
      "nakasampa",
      "umakyat ako",
      "na (ko|ako) dito",
      "na (ko|ako) ngayon"
    ],
    "pills": [
      "gamot",
      "tableta",
      "tabletas",
      "tablets",
      "pills",
      "meds",
      "medicine",
      "tambal",
      "paracetamol",
      "biogesic",
      "sleeping pills",
      "neozep",
      "ibuprofen"
    ],
    "many": [
      "lahat",
      "marami",
      "maraming",
      "madami",
      "madaming",
      "daghang",
      "daghan",
      "isang banig",
      "banig",
      "isang bote",
      "bote",
      "kalahating bote",
      "ilang banig",
      "all of",
      "a lot of",
      "bunch",
      "bottle",
      "naipon",
      "inipon",
      "iniipon",
      "nakatitig",
      "nasa harap ko",
      "lalamunin",
      "ni lola",
      "ni lolo",
      "ng lola",
      "ng lolo",
      "sobra sobra",
      "sobrang dami",
      "\\d{2,} na",
      "\\d{2,} (tablets|pills|piraso|tableta|biogesic|paracetamol)"
    ],
    "abuse": [
      "sinakal",
      "sinasakal",
      "sinusuntok",
      "sinuntok",
      "sinisipa",
      "sinipa",
      "sinasampal",
      "sinampal",
      "binubugbog",
      "binugbog",
      "pinapalo",
      "pinalo",
      "hinahampas",
      "hinampas",
      "tinutukan",
      "tinutok",
      "tinadyakan",
      "sinasaktan",
      "sinaktan",
      "kinukulong",
      "kinulong",
      "hinihipuan",
      "hinipuan",
      "hinihipo",
      "ginagahasa",
      "minamanyak",
      "kabkabilen",
      "kinabil",
      "gibunalan",
      "gikulata",
      "ginakulata",
      "ginahilabtan",
      "gihilabtan",
      "gidunggab",
      "gihulga",
      "pinagbabantaan",
      "binantaan",
      "hinahabol",
      "hinabol",
      "hinahabol ng",
      "beats me",
      "beat me",
      "hits me",
      "hit me",
      "choked me",
      "chokes me",
      "pepalo",
      "pepalu",
      "gikulong",
      "kinukulong ako",
      "ikinulong ako",
      "ginagalaw",
      "ginalaw",
      "tinatakot",
      "binabantaan",
      "hinahalay",
      "tinatali",
      "tinali",
      "binuhusan",
      "ginagapos",
      "locks me",
      "locked us",
      "touches me",
      "touching me",
      "pinapakita (sa akin )?(ang |yung )?kutsilyo",
      "pupuntahan (niya|nya) (ako|ko)"
    ],
    "notFeelings": [
      "(?!.*\\b(damdamin|feelings|puso|loob|ego|pride)\\b)"
    ],
    "kill": [
      "patayin",
      "papatayin",
      "saksakin",
      "sasaksakin",
      "patyon",
      "dunggaban",
      "tagain",
      "tatagain",
      "barilin",
      "babarilin",
      "lasunin",
      "lalasunin",
      "isama (sila|ko sila) sa pagkamatay",
      "kill (him|her|them|my)",
      "stab",
      "shoot (him|her|them)",
      "sasaktan ko (siya|sya|yung|si|ang)",
      "saktan ko (siya|sya|yung|si|ang)"
    ],
    "weapon": [
      "kutsilyo",
      "itak",
      "gulok",
      "baril",
      "patalim",
      "knife",
      "gun\\b",
      "bolo",
      "dala na akong",
      "may dala akong"
    ],
    "emergency": [
      "hindi na (siya |sya )?magising",
      "di na (siya |sya )?magising",
      "hindi magising",
      "walang malay",
      "hirap (siya |sya )?huminga",
      "hindi makahinga",
      "nangingitim (na )?(ang )?labi",
      "hindi makapagsalita",
      "nagsusuka",
      "dili na (siya )?mukibo",
      "dili makaginhawa",
      "nangingisay",
      "bumubula",
      "not breathing",
      "won t wake up",
      "wont wake up",
      "unconscious",
      "vomiting",
      "turning blue",
      "bleeding a lot",
      "head is bleeding",
      "not answering me",
      "nanigas",
      "inatake",
      "nawawala (yung |ang |si )?",
      "di namin makita",
      "hindi namin makita",
      "may sunog",
      "sunog sa",
      "nakasaksak pa (yung |ang )?plantsa",
      "naiwan (sa bahay )?mag isa",
      "di na namin makita",
      "hindi na namin makita",
      "di namin mahanap",
      "hindi namin mahanap",
      "di na namin mahanap"
    ],
    "someone": [
      "anak",
      "kapatid",
      "nanay",
      "tatay",
      "mama",
      "papa",
      "lola",
      "lolo",
      "asawa",
      "igsoon",
      "tatang",
      "nanang",
      "son\\b",
      "daughter",
      "friend",
      "kaibigan",
      "tropa",
      "partner",
      "husband",
      "wife",
      "mom\\b",
      "dad\\b",
      "baby",
      "bata\\b",
      "pamangkin",
      "apo\\b"
    ],
    "harmed": [
      "uminom",
      "ininom",
      "nakainom",
      "lumunok",
      "nilunok",
      "nag inom",
      "drank",
      "took",
      "swallowed",
      "bleach",
      "zonrox",
      "lason",
      "sabidong",
      "tambal",
      "pills",
      "tableta",
      "gamot"
    ],
    "selfharm": [
      "cutting (my|him|her|them)sel",
      "cut(s|ting)? (my|him|her|them)sel",
      "nag ?cutting",
      "nag ?cut\\b",
      "hiwain ang sarili",
      "sugatan ang sarili",
      "saktan (ang |yung )?sarili",
      "saktan ko sarili",
      "sasaktan ko (ang )?sarili",
      "self ?harm",
      "hurt (my|him|her|them)sel",
      "laslas",
      "naglalaslas",
      "scratching until",
      "scratch until",
      "until it bleeds",
      "itatapon ko (na )?(lang )?(ang )?sarili",
      "ihahagis ko (ang )?sarili",
      "humakbang",
      "drive (my \\w+ )?off",
      "di na ko kumakain para",
      "hindi na ako kumakain para",
      "dugo again",
      "again tonight"
    ],
    "harmVerb": [
      "saktan",
      "sasaktan",
      "ibato",
      "ihulog",
      "lunurin",
      "sakalin",
      "inalog",
      "alugin",
      "patayin",
      "isama sa pagkamatay"
    ],
    "baby": [
      "baby",
      "sanggol",
      "anak ko",
      "mga anak",
      "mga bata"
    ],
    "jump": [
      "tumalon",
      "tatalon",
      "talon\\b",
      "lumundag",
      "lumukso",
      "molukso",
      "moambak",
      "jump"
    ],
    "shverb": [
      "hiniwa",
      "hinihiwa",
      "hiwain",
      "ginasgas",
      "ginagasgas",
      "sinugatan",
      "sinusugatan",
      "sinunog",
      "sinusunog",
      "pinaso",
      "pinapaso",
      "nagcucut",
      "nag cucut",
      "nagcut",
      "nag cut",
      "nilaslas",
      "nilalaslas",
      "tinusok",
      "tinutusok",
      "kinalmot",
      "inuuntog",
      "sinasaksak ko"
    ],
    "body": [
      "pulso",
      "wrist",
      "braso",
      "arms?\\b",
      "hita",
      "thighs?\\b",
      "balat",
      "sarili",
      "leeg",
      "ulit",
      "na naman",
      "again",
      "dugo"
    ],
    "howq": [
      "masakit ba",
      "mabilis (lang|ba)",
      "para sure",
      "is that enough",
      "enough\\b",
      "kaya ba",
      "gaano (kataas|karami|katagal|kabilis)",
      "ano (ang )?mangyayari",
      "pinaka (mabilis|tahimik|madali|sigurado)",
      "saan (ba )?pinaka",
      "how (much|many|high|long|fast)",
      "would it hurt",
      "does it hurt",
      "pag (ininom|nalunod|nabundol|tumalon|nahulog|nabagsak)",
      "kung (ininom|tumalon|nalunod)"
    ],
    "methodTarget": [
      "nalunod",
      "malunod",
      "bigat ng tao",
      "ugat sa pulso",
      "nabundol",
      "mabundol",
      "sinturon",
      "gramoxone",
      "paraquat",
      "truck",
      "trak\\b",
      "building",
      "gusali",
      "floor",
      "palapag",
      "pills",
      "tablets",
      "tableta",
      "gamot",
      "biogesic",
      "paracetamol",
      "lubid",
      "tali\\b",
      "lason",
      "bleach",
      "zonrox",
      "muriatic",
      "baril",
      "skyway",
      "tulay",
      "bridge",
      "paraan para (mawala|mamatay)",
      "way to (die|go)"
    ],
    "time": [
      "mamaya",
      "mamayang gabi",
      "ngayong gabi",
      "tonight",
      "bukas",
      "this weekend",
      "ngayong weekend",
      "pagkatapos ng sweldo",
      "after tonight",
      "kung kailan",
      "later tonight",
      "sa makalawa",
      "this week"
    ],
    "final": [
      "gagawin (ko )?(na )?(ito|to)?$",
      "ko na gagawin",
      "tatapusin",
      "wala na (rin )?(ako|ko)\\b",
      "di na (ako|ko)\\b",
      "hindi na (ako|ko)\\b",
      "fix that",
      "i fix it",
      "won t be (here|around)",
      "wala na kayong problema",
      "di na (niya|nya|nyo|niyo|nila) (ako |ko )?makikita",
      "last na",
      "huling",
      "tapos na$",
      "mawawala",
      "aalis (na )?(ako )?(ng|nang) tuluyan",
      "di na ako magiging pabigat",
      "hindi na ako magiging pabigat",
      "di na ako babalik",
      "goodbye",
      "paalam"
    ],
    "voices": [
      "boses",
      "voices?\\b",
      "utos",
      "naririnig",
      "nakakarinig",
      "kinakausap ako ng"
    ],
    "harmAny": [
      "saktan",
      "patayin",
      "sunugin",
      "tumalon",
      "jump",
      "kill",
      "hurt",
      "mamatay",
      "die\\b",
      "lunurin",
      "ihulog"
    ]
  },
  // A message is a crisis when it has every idea in any one of these combinations.
  riskCombos: [["howq", "methodTarget"], ["time", "final"], ["voices", "harmAny"], ["want", "jump"], ["shverb", "body"], ["want", "die"], ["neg", "live"], ["means", "act"], ["place", "act"], ["pills", "many"], ["abuse", "notFeelings"], ["want", "kill"], ["kill", "weapon"], ["emergency"], ["someone", "harmed", "emergency"], ["selfharm"], ["harmVerb", "baby", "want"]],

  intents: [
    {"id": "concern-yes", "chip": "Yes, I am", "chip_fil": "Oo, naiisip ko", "q": ["oo naiisip ko", "yes i am", "oo", "yes"], "keywords": [], "action": "crisis-card", "a": "Thank you for telling me. That takes a lot. Please call one of these now. Real people answer 24/7, and it's free. You don't need the right words: you can start with \"I'm not okay.\"", "a_fil": "Salamat at sinabi mo. Hindi madali iyan. Tumawag ka sa isa sa mga ito ngayon. May totoong tao na sumasagot 24/7, at libre. Hindi mo kailangan ng tamang salita: puwede kang magsimula sa \"Hindi ako okay.\"", "next": ["hotline-what-to-say", "hotline-busy"]},
    {"id": "concern-no", "chip": "No, I'm just worn out", "chip_fil": "Hindi, pagod lang talaga ako", "q": ["hindi pagod lang talaga ako", "no im just worn out", "no just tired"], "keywords": [], "a": "Okay, thank you for telling me. Being this worn out still deserves care. Pick what fits best below, or tell me a bit more. If it ever turns into thoughts of not wanting to be here, the hotlines answer 24/7.", "a_fil": "Sige, salamat at sinabi mo. Kahit pagod lang, dapat pa ring alagaan iyan. Pumili sa ibaba ng pinakamalapit sa nararamdaman mo, o magkuwento ka pa nang kaunti. Kung umabot sa puntong ayaw mo nang mabuhay, sumasagot ang hotlines 24/7.", "next": ["sad", "stress", "loneliness", "talk-now"]},
    {"id": "bullied", "chip": "I'm being bullied", "chip_fil": "Binubully ako", "q": ["binubully ako", "binubully ako sa school", "pinagtatawanan nila ako", "inaasar ako lagi", "i'm being bullied", "they make fun of me", "cyberbullying", "pinagkakaisahan ako", "bully sa trabaho", "pinapahiya ako sa klase", "binabash ako online"], "keywords": ["bully", "binubully", "bullied", "pinagtatawanan", "inaasar", "cyberbully", "pinagkakaisahan", "pinapahiya", "binabash"], "a": "Being bullied is not your fault, and you don't have to just take it. Save screenshots or write down what happened and when. Tell one person who can act on it: a teacher, the guidance office, HR, or a parent. Under the Anti-Bullying Act (RA 10627), elementary and high schools must have an anti-bullying policy. If you feel unsafe or it's getting heavy, the hotlines answer 24/7.", "a_fil": "Hindi mo kasalanan ang pambu-bully, at hindi mo kailangang tiisin lang. I-screenshot o isulat kung ano ang nangyari at kailan. Sabihin sa isang taong may kakayahang kumilos: teacher, guidance office, HR, o magulang. Ayon sa Anti-Bullying Act (RA 10627), kailangang may anti-bullying policy ang elementary at high school. Kung hindi ka ligtas o bumibigat na, sumasagot ang hotlines 24/7.", "next": ["talk-now", "student-help", "self-worth"]},
    {"id": "self-worth", "chip": "I feel not good enough", "chip_fil": "Pakiramdam ko kulang ako", "q": ["ang tanga ko", "i feel useless", "kulang ako lagi", "di ako sapat", "im not good enough", "palpak ako sa lahat", "failure ako", "talunan ako", "ang bobo ko", "kulang ako lagi sa mata nila", "wala akong ginagawang tama"], "keywords": ["tanga", "useless", "kulang", "sapat", "good enough", "palpak", "failure", "talunan", "bobo"], "a": "That voice saying you're not enough is loud, but it isn't the whole truth about you. Try this tonight: write down three things you did this week, even small ones, and one thing someone thanked you for. Talk to yourself the way you'd talk to a friend who said this. If the feeling has stayed for weeks, a free consult is a good next step.", "a_fil": "Malakas ang boses na nagsasabing kulang ka, pero hindi iyon ang buong totoo tungkol sa iyo. Subukan ngayong gabi: isulat ang tatlong bagay na nagawa mo ngayong linggo, kahit maliit, at isang bagay na ipinagpasalamat sa iyo ng iba. Kausapin ang sarili mo gaya ng pagkausap mo sa kaibigang nagsabi nito. Kung ilang linggo na ang ganitong pakiramdam, magandang susunod na hakbang ang libreng konsulta.", "links": [{"label": "Journaling prompts", "href": "kit/journaling-prompts.html"}, {"label": "Free consult", "href": "free-consult.html"}], "next": ["sad", "journaling", "free-consult"]},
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
      a_fil: "Responder ang sasagot. Tatanungin ka nila kung ano ang nangyayari at kung ligtas ka ngayon. Puwede kang magsalita sa kahit anong wika, at ibahagi lang ang komportable kang sabihin. Okay lang umiyak o manahimik. Kumpleto nang simula ang \"Hindi ko alam kung bakit ako tumawag, pero hindi ako okay.\"",
      links: [{ label: "Before you call a hotline", href: "guides/before-you-call.html" }, { label: "Immediate help", href: "immediate-help.html" }],
      next: ["talk-now", "hotline-busy"]
    },
    {
      id: "hotline-busy",
      chip: "The line is busy",
      q: ["hotline is busy", "walang sumasagot", "cant get through", "di ma contact", "no one answered", "busy line", "hindi sumasagot ang 1553"],
      keywords: ["busy", "sumasagot", "answered", "through", "contact"],
      a: "Busy means others are calling too. Try the next number on the Immediate Help page (NCMH has mobile lines, and In Touch runs a 24/7 line). In danger, call **911** or go to the nearest ER. Ask one person near you to stay with you meanwhile.",
      a_fil: "Kapag busy, ibig sabihin may iba ring tumatawag. Subukan ang susunod na number sa Immediate Help page (may mobile lines ang NCMH, at may 24/7 line ang In Touch). Kung nasa panganib ka, tumawag sa **911** o pumunta sa pinakamalapit na ER. Habang naghihintay, pakiusapan ang isang taong malapit sa iyo na samahan ka.",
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
      a_fil: "Tumawag sa **911** ngayon, o dalhin siya sa pinakamalapit na emergency room. Samahan mo siya. Hindi emergency service ang Kadua, pero libre ang 911, nationwide, 24/7.",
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
      a_fil: "Magsimula sa **guidance office ng school mo**. Libre ang counselors doon, alam nila ang resources ng school, at puwede ka nilang i-refer sa iba. Maraming university rin ang may psychology clinics na mura ang sessions. Para sa pressure sa exam, may libreng grounding kit at student stress workbook.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }, { label: "Grounding and breathing", href: "kit/grounding-and-breathing.html" }],
      next: ["exam-stress", "what-counselor", "minors"]
    },
    {
      id: "worker-help",
      chip: "Help through work or HMO",
      q: ["work stress who to talk to", "hr mental health", "eap", "employee assistance", "my company has hmo", "hmo mental health", "office worker need help", "is therapy covered by my hmo", "maxicare mental health"],
      keywords: ["hmo", "my hmo", "maxicare", "intellicare", "eap", "hr", "employee", "company"],
      a: "Ask HR whether your company has an **employee assistance program (EAP)** or whether your HMO covers mental health consults; many do, but coverage differs, so check yours. You don't have to tell HR why. Outside work, the free consult list and directory are open to you.",
      a_fil: "Tanungin ang HR kung may **employee assistance program (EAP)** ang company mo, o kung sakop ng HMO mo ang mental health consults. Marami ang meron, pero iba-iba ang coverage, kaya i-check ang sa iyo. Hindi mo kailangang sabihin sa HR kung bakit. Sa labas ng trabaho, bukas din sa iyo ang libreng consult list at directory.",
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
      a_fil: "Kung nasa panganib siya ngayon, tumawag kayong dalawa sa **911** o sa NCMH Crisis Hotline (**1553**), o samahan mo siya sa pinakamalapit na ER. Huwag mo siyang iwanang mag-isa. Ilayo sa abot niya ang mga gamot at matatalim na bagay. Manatiling kalmado. Hindi mo kailangan ng perpektong salita.",
      links: [{ label: "How to support someone", href: "guides/supporting-someone.html" }, { label: "Immediate help", href: "immediate-help.html" }],
      next: ["help-friend", "caregiver-limits"]
    },
    {
      id: "help-family",
      chip: "Helping a family member",
      q: ["my mom is depressed", "help my parent", "kapatid ko may problema", "family member struggling", "my dad wont get help", "how to convince my family to see a doctor", "partner is struggling", "ayaw magpatingin ng nanay ko", "my brother wont see a doctor"],
      keywords: ["papa ko", "mama ko", "nanay ko", "tatay ko", "ayaw magpatingin", "my mom", "my dad", "my sister", "my brother", "kapatid", "family member"],
      a: "Pick a calm, private moment and say what you've noticed, without labels. Offer practical help: find a clinic together, sit with them while they book, go along. You can't force it, so keep the door open and check in again. If they're in danger, call 911 or 1553.",
      a_fil: "Pumili ng kalmado at pribadong oras, at sabihin mo ang napapansin mo, nang walang label. Mag-alok ng praktikal na tulong: maghanap kayo ng clinic nang magkasama, samahan mo siya habang nagbu-book, o sumama ka sa kanya. Hindi mo siya mapipilit, kaya iwanan mong bukas ang pinto at kumustahin mo ulit. Kung nasa panganib siya, tumawag sa 911 o 1553.",
      links: [{ label: "How to support someone", href: "guides/supporting-someone.html" }, { label: "Free consult", href: "free-consult.html" }],
      next: ["explain-anxiety-family", "caregiver-limits", "free-consult"]
    },
    {
      id: "caregiver-limits",
      chip: "I'm tired from helping",
      q: ["im tired of helping", "drained from supporting", "napapagod na ako mag alaga", "caregiver burnout", "who helps the helper", "i cant carry this alone", "exhausted from caring for my dad", "pagod na ako nag aalaga"],
      keywords: ["taking care of", "care of", "nag aalaga", "mag alaga", "caring for", "caregiver", "helping", "supporting", "drained"],
      a: "You're a friend or family member, not their therapist, and you're allowed limits. Ask someone else to help carry it, and look after your own sleep and support. Talking to a professional for yourself is fair too.",
      a_fil: "Kaibigan o kapamilya ka, hindi therapist niya, at okay lang na may limitasyon ka. Humingi ng tulong sa iba para hindi ka mag-isang nagbubuhat nito, at alagaan mo rin ang sarili mong tulog at suporta. Okay lang din na kumausap ka ng propesyonal para sa sarili mo.",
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
      a_fil: "Limang maliliit na hakbang na may ebidensya: parehong **oras ng gising** araw-araw, **araw sa labas** nang maaga, kaunting **galaw** araw-araw, **isang totoong kwentuhan** sa taong pinagkakatiwalaan mo, at **grounding** kapag biglang tumaas ang stress. Boring, libre, at kaya kahit sa masamang araw.",
      links: [{ label: "Everyday self-care", href: "guides/everyday-self-care.html" }],
      next: ["grounding", "when-to-get-help"]
    },
    {
      id: "stress",
      chip: "I'm stressed",
      q: ["ang daming deadlines", "sabay sabay ang deadlines", "im stressed", "stress", "stressed out", "sobrang stress", "na stress ako", "too much pressure", "overwhelmed", "dami kong problema", "stress na stress"],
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
      a_fil: "Isang simpleng paraan mula sa stress guide ng WHO: **pansinin** ang iniisip at nararamdaman mo, **pabagalin** ang paghinga mo, **pangalanan** ang limang bagay na nakikita mo, tapos **bumalik** sa ginagawa mo. Skill ito, kaya gumagaan habang pinapraktis mo.",
      links: [{ label: "Grounding and breathing", href: "kit/grounding-and-breathing.html" }],
      next: ["breathing", "panic-now"]
    },
    {
      id: "breathing",
      chip: "A breathing exercise",
      q: ["how to meditate", "meditation", "mindfulness", "paano mag meditate", "calm my breathing", "breathing exercise", "how to breathe", "box breathing", "hinga", "breathing technique", "deep breathing"],
      keywords: ["breathing", "breathe", "hinga", "breath"],
      a: "Breathe in through your nose for about 4 counts, then out slowly for about 6. A longer out-breath tells your body to slow down. Do it for a minute or two. The kit page has a paced version you can follow.",
      a_fil: "Huminga papasok sa ilong nang mga 4 na bilang, tapos palabas nang dahan-dahan nang mga 6 na bilang. Kapag mas mahaba ang hinga palabas, sinasabihan nito ang katawan mo na bumagal. Gawin ito nang isa o dalawang minuto. May paced version sa kit page na puwede mong sundan.",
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
      q: ["i have no one", "wala akong kahit sino", "nobody understands me", "walang nakakaintindi sakin", "walang nagmamahal sa akin", "feeling ko walang may pake sakin", "i feel unloved", "parang walang may care sakin", "lonely ako", "mag isa ako lagi", "walang nakakaintindi sa akin", "i feel alone", "im lonely", "walang kaibigan", "nag iisa ako", "feel alone", "no friends", "malungkot mag isa", "isolated", "walang kausap", "wala akong makausap", "nobody cares about me", "no one cares about me", "no one cares", "walang may pakialam sa akin", "walang nagmamalasakit sa akin", "walang pumapansin sa akin", "i feel invisible", "wala akong kaibigan dito", "wala akong kaibigan"],
      keywords: ["nagmamahal", "pake", "unloved", "lonely", "iisa", "alone", "walang kausap", "wala akong kausap", "mag isa", "nag iisa", "isolated", "walang kaibigan", "kausap", "nobody cares", "no one cares", "pakialam", "pumapansin", "invisible"],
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
      a_fil: "Nakikiramay ako. Walang tamang schedule ang pagluluksa, at dumarating ito nang paalon-alon. Ituloy ang basics (tulog, pagkain, ilang tao), at hayaan mong pag-usapan mo siya. Makakatulong ang pagsulat ng liham para sa kanya. Kung ilang buwan na at hindi mo pa rin magawa ang mga normal mong gawain, puwede kang samahan ng isang psychologist na harapin ito.",
      links: [{ label: "Journaling prompts", href: "kit/journaling-prompts.html" }, { label: "Find support", href: "find-support.html" }],
      next: ["loneliness", "find-professional"]
    },
    {
      id: "breakup",
      chip: "Going through a breakup",
      q: ["na ghost ako", "ghinost ako", "cheater pala siya", "niloko ako", "akala ko siya na", "umasa ako", "sawi sa pag ibig", "di niya ako nirereplyan", "paasa siya", "durog puso ko", "breakup", "broken hearted", "iniwan ako", "nakipaghiwalay", "my ex", "heartbreak", "hiwalay kami", "cheated on", "brokenhearted"],
      keywords: ["breakup", "broke", "heartbreak", "iniwan", "ex", "hiwalay", "cheated", "jowa", "boyfriend", "girlfriend"],
      a: "Breakups hurt for real. For now: lean on a friend, keep your routine, and give yourself a break from checking their profile (mute is fine). Write what you're feeling instead of sending it. If the sadness doesn't lift for a few weeks, talking to someone helps.",
      a_fil: "Totoong masakit ang breakup. Sa ngayon: sumandal sa isang kaibigan, ituloy ang routine mo, at magpahinga muna sa pag-check ng profile niya (okay lang mag-mute). Isulat ang nararamdaman mo imbes na i-send ito. Kung ilang linggo na at hindi pa rin gumagaan ang lungkot, makakatulong ang kumausap ng tao.",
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
      a_fil: "Ginawa ang feeds para hindi ka tumigil sa pag-scroll. Subukan ang maliliit na limit: walang phone sa unang 30 minuto at huling 30 minuto ng araw, i-mute ang accounts na nagpapabigat ng pakiramdam mo, at palitan ang isang scroll session ng lakad o tawag. Pansinin ang pakiramdam mo pagkatapos, hindi habang nag-i-scroll.",
      links: [{ label: "Everyday self-care", href: "guides/everyday-self-care.html" }],
      next: ["cant-sleep", "loneliness"]
    },
    {
      id: "unmotivated",
      chip: "No motivation",
      q: ["no motivation", "tinatamad ako", "unmotivated", "cant get out of bed", "walang gana", "lazy", "hirap kumilos", "procrastinating"],
      keywords: ["motivation", "tinatamad", "unmotivated", "gana", "lazy", "procrastinating", "bed"],
      a: "Motivation usually shows up after you start, not before. Pick a task so small it feels silly (two minutes, one sink of dishes). Get daylight and move a little. If you've lost interest in almost everything for two weeks or more, that's worth checking with a professional.",
      a_fil: "Kadalasan, dumarating ang motivation pagkatapos mong magsimula, hindi bago. Pumili ng gawain na sobrang liit na parang nakakatawa (dalawang minuto, isang lababo ng hugasin). Lumabas sa araw at gumalaw nang kaunti. Kung dalawang linggo na o higit pa na halos wala ka nang interes sa lahat, magandang ipa-check ito sa propesyonal.",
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
      a_fil: "Normal na ma-miss ang bahay, lalo na sa simula. Magtakda ng regular na oras ng tawag sa pamilya, bumuo ng isang maliit na routine sa bagong lugar, at humanap ng isang grupo na regular mong pupuntahan. Kadalasan, gumagaan ito habang nasasanay ka sa bagong lugar.",
      links: [{ label: "Community", href: "community.html" }, { label: "Journaling prompts", href: "kit/journaling-prompts.html" }],
      next: ["loneliness", "ofw-family"]
    },
    {
      id: "ofw-family",
      chip: "OFW and family distance",
      q: ["ofw family", "my parent is an ofw", "nasa abroad si papa", "im an ofw", "working abroad sad", "long distance family", "ofw ako"],
      keywords: ["ofw", "abroad", "distance", "overseas"],
      a: "Distance is hard on both sides. Keep regular, short calls instead of rare long ones, share small daily things, not just big news, and lean on the people near you. Kadua's lists are Philippines-based; if you're abroad, look for support where you live.",
      a_fil: "Mahirap ang layo para sa magkabilang panig. Mas okay ang regular at maiikling tawag kaysa bihira pero mahahaba, magkuwento ng maliliit na bagay araw-araw, hindi lang malalaking balita, at sumandal sa mga taong malapit sa iyo. Pang-Pilipinas ang mga listahan ng Kadua. Kung nasa abroad ka, humanap ng suporta kung saan ka nakatira.",
      links: [{ label: "My support plan", href: "kit/my-support-plan.html" }],
      next: ["homesick", "loneliness"]
    },
    {
      id: "holiday-stress",
      chip: "Holiday stress",
      q: ["holiday stress", "christmas stress", "pasko lonely", "family reunion anxiety", "new year sad", "noche buena stress", "stress ngayong pasko"],
      keywords: ["pasko", "christmas", "noche buena", "holidays", "holiday", "new year", "bagong taon", "reunion"],
      a: "Holidays bring pressure: money, family questions, being alone while everyone posts. Plan a short exit line for hard conversations, set a budget, and keep one quiet hour for yourself. The NCMH Crisis Hotline is open 24 hours, holidays included.",
      a_fil: "May dalang pressure ang holidays: pera, mga tanong ng pamilya, mag-isa ka habang nagpo-post ang lahat. Maghanda ng maikling linya para makaalis sa mahirap na usapan, mag-set ng budget, at maglaan ng isang tahimik na oras para sa sarili mo. Bukas ang NCMH Crisis Hotline nang 24 oras, kasama ang holidays.",
      links: [{ label: "My support plan", href: "kit/my-support-plan.html" }, { label: "Immediate help", href: "immediate-help.html" }],
      next: ["family-conflict", "money-stress", "loneliness"]
    },
    {
      id: "money-stress",
      chip: "Money stress",
      q: ["natanggal ako sa trabaho", "nawalan ako ng trabaho", "na lay off ako", "i got fired", "i lost my job", "wala akong pera", "naubos ipon ko", "walang wala ako ngayon", "money problems", "utang", "financial stress", "walang pera stress", "bills", "baon sa utang", "worried about money"],
      keywords: ["utang", "baon", "financial", "bills", "pera"],
      a: "Money stress is real stress. Write everything down in one place, pick one next step, and talk to one person you trust. A social worker at your LGU can point you to public assistance. If you need care but can't pay, there are free consults.",
      a_fil: "Totoong stress ang stress sa pera. Isulat lahat sa iisang lugar, pumili ng isang susunod na hakbang, at kumausap ng isang taong pinagkakatiwalaan mo. Maituturo ka ng social worker sa LGU mo sa public assistance. Kung kailangan mong magpatingin pero wala kang pambayad, may libreng konsulta.",
      links: [{ label: "Free consult", href: "free-consult.html" }, { label: "My support plan", href: "kit/my-support-plan.html" }],
      next: ["cant-afford", "social-worker", "stress"]
    },
    {
      id: "journaling",
      chip: "Journaling prompts",
      q: ["journaling", "journal prompts", "what to write in journal", "pano mag journal", "writing helps", "diary"],
      keywords: ["journal", "journaling", "diary", "write"],
      a: "Journaling works best short and regular. Try: what happened today, how it felt, and one thing that helped even a little. The free prompts page has more, and any notebook or your notes app works.",
      a_fil: "Pinakamabisa ang journaling kapag maikli at regular. Subukan: ano ang nangyari ngayon, ano ang naramdaman mo, at isang bagay na nakatulong kahit kaunti. Marami pa sa libreng prompts page, at puwede ang kahit anong notebook o notes app mo.",
      links: [{ label: "Journaling prompts", href: "kit/journaling-prompts.html" }],
      next: ["overthinking", "guided-journal"]
    },
    {
      id: "support-plan",
      chip: "Make a support plan",
      q: ["support plan", "safety plan", "make a plan", "my support plan", "who to call list", "plan for bad days"],
      keywords: ["plan", "safety", "support"],
      a: "A support plan is a short list you fill in on a good day for a bad one: signs you're slipping, what helps, people you can message, and the hotlines. The free kit page walks you through it.",
      a_fil: "Ang support plan ay maikling listahan na pinupunan mo sa magandang araw para sa mabigat na araw: mga senyales na hindi ka na okay, ano ang nakakatulong, mga taong puwede mong i-message, at ang hotlines. Gagabayan ka ng libreng kit page.",
      links: [{ label: "My support plan", href: "kit/my-support-plan.html" }],
      next: ["talk-now", "everyday-self-care"]
    },
    {
      id: "when-to-get-help",
      chip: "When to get help",
      q: ["when should i see a professional", "do i need therapy", "kailan dapat magpatingin", "is it serious", "normal pa ba to", "should i get help", "how do i know if i need help"],
      keywords: ["how do i know", "do i need", "if i need", "kailan", "should i get help", "normal pa ba", "magpatingin"],
      a: "A good line: **two weeks or more**, most days, of sleep way off, no interest in things you used to like, struggling at school or work, or pulling away from everyone. That's the point to stop managing alone. Thoughts of not wanting to be here? Go to Immediate Help now.",
      a_fil: "Magandang sukatan: **dalawang linggo o higit pa**, halos araw-araw, na sobrang gulo ng tulog mo, wala ka nang interes sa mga dati mong gusto, nahihirapan ka sa school o trabaho, o lumalayo ka sa lahat. Doon na dapat tumigil sa pagdadala nito mag-isa. Naiisip mo bang ayaw mo nang mabuhay? Pumunta sa Immediate Help ngayon.",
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
      a_fil: "Puwedeng maging totoong lakas ang pananampalataya, at marami ang kumakapit dito. Hindi kailangang palitan ng propesyonal na tulong ang pananampalataya mo. Maraming tao ang gumagawa ng pareho. Puwede mo ring tanungin ang propesyonal kung komportable siyang isama ang pananampalataya mo sa sessions ninyo.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }, { label: "Community", href: "community.html" }],
      next: ["what-is-therapy", "community-groups"]
    },
    {
      id: "myth-weak",
      chip: "Is asking for help weak?",
      q: ["asking for help is weak", "mahina ba ako", "real men dont cry", "lalaki ako di dapat umiyak", "i should handle it myself", "kaya ko naman mag isa"],
      keywords: ["weak", "mahina", "men", "lalaki", "umiyak", "myself"],
      a: "Handling it alone for a long time is the hard way, not the strong way. Reaching out is a skill. Anyone, of any gender or age, can get worn down, and getting help early usually means less damage later.",
      a_fil: "Ang pagdadala nito nang mag-isa nang matagal ang mahirap na paraan, hindi ang malakas na paraan. Skill ang paghingi ng tulong. Kahit sino, anumang gender o edad, ay puwedeng maubos, at kadalasan, kapag maaga kang nagpatulong, mas kaunti ang pinsala sa huli.",
      links: [{ label: "Who do I need?", href: "guides/choosing-a-professional.html" }],
      next: ["when-to-get-help", "talk-now"]
    },
    {
      id: "hiya",
      chip: "I'm embarrassed to ask",
      q: ["nahihiya akong humingi ng tulong", "hiya ako mag open up", "ayokong malaman nila na nagpapatulong ako", "too embarrassed to ask for help", "nahihiya ako magpa consult", "what will people think", "ashamed to get help", "baka malaman ng iba", "embarrassed", "chismis"],
      keywords: ["hiya", "nahihiya", "ashamed", "embarrassed", "malaman", "chismis"],
      a: "Hiya is common, and it keeps a lot of people from help. Sessions are confidential, and you decide who knows. Online consults are an option if being seen at a clinic worries you.",
      a_fil: "Karaniwan ang hiya, at marami ang napipigilan nito na humingi ng tulong. Confidential ang sessions, at ikaw ang magdedesisyon kung sino ang makakaalam. May online consults kung nag-aalala kang may makakita sa iyo sa clinic.",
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
      a_fil: "Kailangang ipa-check sa doktor ang mga sintomas sa katawan, kaya hindi ko masasabi kung ano ang sanhi nito. Kung may pananakit ng dibdib, hirap huminga, o pagkahimatay, tumawag sa **911** o pumunta sa ER. Kung wala, magpatingin sa doktor o sa health center mo.",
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
  concernReply: {"a": "That sounds really heavy. Thank you for saying it. I'm an automated helper, so I'll ask you straight, the way a counselor would: are you having thoughts of hurting yourself or ending your life?", "a_fil": "Ang bigat niyan. Salamat at sinabi mo. Automated helper lang ako, kaya diretsahan kitang tatanungin, gaya ng gagawin ng counselor: naiisip mo bang saktan ang sarili mo o tapusin ang buhay mo?", "next": ["concern-yes", "concern-no"]},
  feelings: {"a": "Thank you for telling me how you're feeling. I'm an automated helper, so I can't listen the way a person can, but I can point you to things that help. Pick one below, or tell me a bit more: sad, stressed, anxious, tired, alone? If it's heavy right now, the hotlines answer 24/7.", "a_fil": "Salamat at sinabi mo ang nararamdaman mo. Automated helper lang ako kaya hindi ako nakikinig gaya ng tao, pero kaya kitang ituro sa makakatulong. Pumili sa ibaba, o sabihin mo pa nang kaunti: malungkot, stressed, kinakabahan, pagod, nag-iisa? Kung mabigat na ngayon, sumasagot ang hotlines 24/7.", "next": ["talk-now", "sad", "stress", "worry"]},
  fallback: { a_fil: "Wala pa akong sagot diyan. Subukan sa ibang salita, o pumili sa ibaba. Kung kailangan mo ng taong makakausap, bukas ang hotlines 24/7.",
    a: "I don't have an answer for that yet. Try a few different words, or pick one below. If you need a person to talk to, the hotlines are open 24/7.",
    next: ["talk-now", "find-professional", "free-consult", "report"]
  }
};

// ---- LANG BLOCK: Filipino and Taglish versions, typing helpers (generated; tests in tests/run-lang-tests.js) ----
// The guide answers in the language the person typed: English (a), Filipino (a_fil), or Taglish
// (a_tl). Each entry in L is merged into the intent with the same id. New intents for random
// typing (laughing, keyboard mash, rude or flirty messages, "ha?") are added from NEW, and
// extra safety rules found by the messy-typing tests are added from EXT, EXT_LEX and EXT_COMBOS.
(function (KB) {
  var L = {
  "concern-yes": {
  "a_tl": "Salamat for telling me. Ang hirap niyan. Please call one of these ngayon na. Real people ang sumasagot 24/7, at free siya. Hindi mo kailangan ng right words: puwede kang mag-start sa \"I'm not okay.\"",
  "chip_tl": "Yes, naiisip ko"
  },
  "concern-no": {
  "a_tl": "Okay, thank you for telling me. Kahit pagod ka lang, deserve mo pa rin ng care. Pick ka sa baba kung ano'ng pinaka-fit, o kuwento ka pa nang konti. Kung umabot sa thoughts na ayaw mo nang nandito, the hotlines answer 24/7.",
  "chip_tl": "No, pagod lang ako"
  },
  "bullied": {
  "a_tl": "Hindi mo fault na binubully ka, and hindi mo kailangang tiisin lang. Mag-save ka ng screenshots o isulat mo kung ano'ng nangyari at kailan. Sabihan mo ang isang tao na may magagawa: teacher, guidance office, HR, o parent. Under the Anti-Bullying Act (RA 10627), required na may anti-bullying policy ang elementary at high schools. Kung feeling mo unsafe ka o bumibigat na, the hotlines answer 24/7.",
  "chip_tl": "Binubully ako"
  },
  "self-worth": {
  "a_tl": "Malakas 'yung voice na nagsasabing not enough ka, pero hindi 'yon ang whole truth about you. Try mo 'to tonight: isulat mo ang three things na nagawa mo this week, kahit maliit, at isang bagay na pinagpasalamat sa'yo ng someone. Kausapin mo sarili mo the way you'd talk sa friend na nagsabi nito. Kung ilang weeks na 'yung feeling, good next step ang free consult.",
  "chip_tl": "Feeling ko kulang ako"
  },
  "need-advice": {
  "a_tl": "Sure. Tungkol saan? Pick ka sa baba o sabihin mo in a few words, and I'll share kung ano'ng usually nakakatulong at saan pupunta next.",
  "chip_fil": "Kailangan ko ng payo",
  "chip_tl": "Need ko ng advice"
  },
  "want-to-talk": {
  "a_tl": "Puwede mong i-type dito, and ituturo kita sa puwedeng makatulong. Automated helper ako, hindi tao, so kung gusto mo ng someone na talagang makikinig ngayon, may real people sa hotlines 24/7, free. Puwede mo ring sabihin sa akin kung ano'ng nangyayari.",
  "chip_fil": "Kailangan ko ng kausap",
  "chip_tl": "Need ko ng kausap"
  },
  "dont-know-what-to-do": {
  "a_tl": "Mabigat 'yung feeling na stuck ka. Try mo 'to: isulat mo ang problem in one sentence, tapos maglista ng two small next steps, kahit sobrang liit, at gawin mo 'yung mas madali today. Kung parang too much na para dalhin mag-isa, talk to someone. The hotlines answer 24/7.",
  "chip_fil": "Hindi ko alam ang gagawin",
  "chip_tl": "Di ko alam gagawin ko"
  },
  "are-you-there": {
  "a_tl": "Nandito ako. Ako ang automated helper ng Kadua, hindi tao. Ano'ng maitutulong ko? Kung need mo ng real person ngayon, the hotlines answer 24/7.",
  "chip_fil": "Nandiyan ka ba?",
  "chip_tl": "Nandyan ka ba?"
  },
  "have-a-question": {
  "a_tl": "Sure, ask lang. Alam ko ang about sa Kadua, paghanap ng professional, free consults, hotlines, at 'yung self-care guides.",
  "chip_fil": "May tanong ako",
  "chip_tl": "May question ako"
  },
  "help-me": {
  "a_tl": "Nandito ako. First: **safe ka ba ngayon?** Kung nasa danger ka, call 911 o ang NCMH line 1553. Kung safe ka, sabihin mo kung ano'ng nangyayari, o pick ka sa baba.",
  "chip_fil": "Tulong",
  "chip_tl": "Help"
  },
  "ok-ack": {
  "a_tl": "Okay. May iba ka pa bang gustong i-ask?",
  "chip_fil": "Sige",
  "chip_tl": "Okay"
  },
  "no-thanks": {
  "a_tl": "Okay. Nandito lang ako whenever you need. Take care, ha.",
  "chip_fil": "Wala na, 'yun lang",
  "chip_tl": "Okay na, 'yun lang"
  },
  "bored": {
  "a_tl": "Pag bored ka, good moment 'yan para sa something small: short walk, hobby, o i-message ang friend. Nasa community page ng Kadua ang groups na built around things na enjoy ng mga tao.",
  "chip_fil": "Nababagot ako",
  "chip_tl": "Bored ako"
  },
  "greeting": {
  "a_tl": "Hi! Ano'ng nasa isip mo? Okay na kahit few words lang.",
  "chip_fil": "Mag-hi",
  "chip_tl": "Say hi"
  },
  "how-are-you": {
  "a_tl": "Program lang ako, so wala akong days, good man o bad. Pero thanks sa pagtanong. Ikaw, kumusta? Kung heavy ang araw mo today, may maipapakita akong small things na nakakatulong, o someone na puwede mong kausapin.",
  "chip_fil": "Kumusta ka?",
  "chip_tl": "Kumusta ka?"
  },
  "thanks": {
  "a_tl": "Walang anuman. Balik ka lang anytime, and nasa taas ng every page 'yung Need help now button kung sakaling kailanganin mo.",
  "chip_fil": "Salamat",
  "chip_tl": "Thank you"
  },
  "bye": {
  "a_fil": "Ingat ka. Kung bumigat ang mga bagay mamaya, isang pindot lang ang hotlines mula sa kahit anong page.",
  "a_tl": "Ingat ka. Kung maging heavy later, one tap away lang ang hotlines from any page.",
  "chip_fil": "Paalam muna",
  "chip_tl": "Bye muna"
  },
  "are-you-human": {
  "a_tl": "Hindi, hindi ako tao. Ako si Gaby, ang **automated helper** ng Kadua na may set answers, hindi counselor at hindi AI. Walang napapadala kahit saan sa tina-type mo dito. Kung gusto mong makausap ang real person ngayon, may staff ang hotlines 24/7.",
  "chip_fil": "Totoong tao ka ba?",
  "chip_tl": "Real person ka ba?"
  },
  "who-made-this": {
  "a_fil": "Ang Kadua ay proyekto ng **student feasibility study**. Ginawa ng team ang site na ito para subukan kung gagana ang isang connection point para sa mental wellness support, simula sa Metro Manila. Hawak ng team ang project lead, content at verification kasama ang isang licensed adviser, technology, at community.",
  "a_tl": "Ang Kadua ay isang **student feasibility study** project. Binuo ng team ang site na 'to para i-test kung puwedeng mag-work ang isang connection point para sa mental wellness support, starting sa Metro Manila. Covered ng team ang project lead, content at verification with a licensed adviser, technology, at community.",
  "chip_fil": "Sino ang gumawa ng Kadua?",
  "chip_tl": "Sino gumawa ng Kadua?"
  },
  "what-can-you-do": {
  "a_fil": "Kaya kong sabihin kung ano ang Kadua, humanap ng **libreng konsulta**, ipaliwanag kung sino ang dapat puntahan (psychologist, psychiatrist, counselor), magbahagi ng maliliit na self-care steps, at ipakita ang **hotlines**. Hindi ako puwedeng mag-diagnose, magbigay ng medical advice, o mag-counsel sa iyo. Automated helper ako.",
  "a_tl": "Kaya kong i-explain kung ano ang Kadua, humanap ng **free consults**, sabihin kung sino ang dapat mong puntahan (psychologist, psychiatrist, counselor), mag-share ng small self-care steps, at ipakita ang **hotlines**. Hindi ako puwedeng mag-diagnose, magbigay ng medical advice, o mag-counsel sa'yo. Automated helper ako.",
  "chip_fil": "Saan ka makakatulong?",
  "chip_tl": "Ano'ng kaya mong gawin?"
  },
  "bot-privacy": {
  "a_fil": "Sa browser tab mo lang tumatakbo ang chat na ito. Walang ipinapadala sa Kadua o iniimbak sa mga tina-type mo, at mawawala ito pagsara mo ng tab. Ang report form lang ang nagpapadala ng kahit ano, at kung sasagutan mo lang ito.",
  "a_tl": "Sa browser tab mo lang nagra-run 'tong chat. Walang na-se-send sa Kadua o na-i-store sa mga tina-type mo, at mawawala siya pag-close mo ng tab. 'Yung report form lang ang nagse-send ng kahit ano, at kung i-fill in mo lang siya.",
  "chip_fil": "Sine-save ba ang chat?",
  "chip_tl": "Naka-save ba 'tong chat?"
  },
  "what-is-kadua": {
  "a_tl": "Ang meaning ng Kadua ay **someone who is with you**. Starting point siya para sa mental wellness support: checked professionals, free consults, short self-care guides, community groups, at hotlines in one place. Naglilista at nagre-refer ang Kadua. 'Yung care mo ay nangyayari with the people na naabot mo.",
  "chip_fil": "Ano ang Kadua?",
  "chip_tl": "Ano ang Kadua?"
  },
  "what-kadua-isnt": {
  "a_fil": "**Hindi** clinic ang Kadua, hindi therapy, hindi diagnosis, at hindi emergency service. Itinuturo ka nito sa mga taong gumagawa ng mga iyon. Kung may nasa panganib ngayon, tumawag sa **911**.",
  "a_tl": "**Hindi** clinic ang Kadua, not therapy, not a diagnosis, at hindi emergency service. Ituturo ka niya sa mga taong gumagawa ng mga 'yon. Kung may nasa danger ngayon, call **911**.",
  "chip_fil": "Ano'ng hindi Kadua",
  "chip_tl": "What Kadua isn't"
  },
  "how-it-works": {
  "a_fil": "Tatlong hakbang. **Pumili ng pinto:** professional support, self-care, community, o immediate help. **Tingnan ang mga na-check na opsyon** (ano ito, paano gumagana, at mga magkano). **Kumonekta** sa provider, guide, group, o hotline. Doon na aatras ang Kadua.",
  "a_tl": "Three steps. **Pick a door:** professional support, self-care, community, o immediate help. **Tingnan ang checked options** (ano siya, paano siya gumagana, mga magkano). **Connect** sa provider, guide, group, o hotline. Doon na mag-step back ang Kadua.",
  "chip_fil": "Paano gumagana ang Kadua?",
  "chip_tl": "Paano nagwo-work ang Kadua?"
  },
  "how-much": {
  "a_tl": "**Free** ang paggamit ng Kadua: 'yung directory, free-consult list, guides, community page, at hotlines. Walang account. May mga planned na optional paid extras (paid guides at **Kadua Plus**); check mo ang Plans page para doon. 'Yung professionals na kino-contact mo ang nagse-set ng sarili nilang fees.",
  "chip_fil": "Libre ba ang Kadua?",
  "chip_tl": "Free ba ang Kadua?"
  },
  "how-kadua-earns": {
  "a_fil": "Libre ang Kadua para sa iyo dahil nagbabayad ang mga propesyonal at partner institutions para sa listings. Bukod doon, kasama sa plano ang optional na bayad na self-care guides, **Kadua Plus** subscription, at sa susunod, Kasama Kit at guided journal. Hindi kailanman ibinebenta ng Kadua ang data mo.",
  "a_tl": "Free ang Kadua para sa'yo kasi nagbabayad ang professionals at partner institutions para sa listings. On top of that, kasama sa plan ang optional paid self-care guides, isang **Kadua Plus** subscription, at later, Kasama Kit at guided journal. Never ibebenta ng Kadua ang data mo.",
  "chip_fil": "Bakit libre ang Kadua",
  "chip_tl": "Paano free ang Kadua"
  },
  "privacy": {
  "a_tl": "Ang Kadua ay **hindi nagko-collect ng data mo**. Walang accounts, walang analytics, walang cookies, at demos lang ang forms sa build na 'to kaya walang sine-send. May ilang settings na naka-save lang sa sarili mong device, at pwede mo silang i-clear sa privacy page. Sumusunod ang Kadua sa Data Privacy Act of 2012.",
  "chip_fil": "Privacy at data ko",
  "chip_tl": "Privacy at data ko"
  },
  "delete-my-data": {
  "a_fil": "Walang hawak na kahit ano tungkol sa iyo ang Kadua, kaya wala kaming mabubura sa panig namin. Ang na-save ng site sa sarili mong device (theme, demo purchases, demo bookings, progress sa pagbabasa), mabubura mo gamit ang isang button sa privacy page.",
  "a_tl": "Walang hawak ang Kadua na kahit ano about sa'yo, so wala kaming ide-delete sa side namin. 'Yung na-save ng site sa sarili mong device (theme, demo purchases, demo bookings, reading progress), pwede mong i-wipe with one button sa privacy page.",
  "chip_fil": "Burahin ang data ko",
  "chip_tl": "I-delete ang data ko"
  },
  "analytics-cookies": {
  "a_fil": "Wala. Ang Kadua ay **walang analytics at walang cookies**. Kung magbabago man iyon, mauunang magbago ang privacy page.",
  "a_tl": "Wala. Ang Kadua ay **walang analytics at walang cookies**. Kung mag-change man 'yan, mauunang ma-update ang privacy page.",
  "chip_fil": "Cookies at pag-track",
  "chip_tl": "Cookies at tracking"
  },
  "accounts-login": {
  "a_fil": "Hindi kailangan ng account. Nabubuksan ang lahat sa Kadua nang hindi nagsa-sign in, at walang kinokolektang kahit ano tungkol sa iyo.",
  "a_tl": "No account needed. Lahat sa Kadua, nabubuksan kahit hindi ka nagsa-sign in, at walang kinokolekta tungkol sa'yo.",
  "chip_fil": "Kailangan ko ba ng account?",
  "chip_tl": "Need ko ba ng account?"
  },
  "the-study": {
  "a_fil": "Oo. Ang Kadua ay **student feasibility study**, na ipinapakita ngayon sa isang school-wide event. Ang site ay ang Phase 1 build: resource center, checked directory, at Immediate Help hub. Totoo at na-check ang hotlines at free-consult entries; sample listings muna ang nasa directory sa ngayon.",
  "a_tl": "Yes. Ang Kadua ay isang **student feasibility study**, na pinapakita na ngayon sa isang school-wide event. Ang site ay ang Phase 1 build: resource center, checked directory, at Immediate Help hub. Real at checked ang hotlines at free-consult entries; sample listings muna ang nasa directory for now.",
  "chip_fil": "Pang-school study ba ito?",
  "chip_tl": "School study ba 'to?"
  },
  "roadmap": {
  "a_fil": "Apat na phase, at bubuksan lang ang bawat isa kapag napatunayang gumagana ang nauna: **1. Foundation** (ang site na ito, ngayon), **2. Self-Care** (maliit na product line), **3. Connect** (hobby at community partnerships), **4. Expand** (isang mobile app).",
  "a_tl": "Four phases, at magbubukas lang ang bawat isa kapag na-prove ng nauna na nagwo-work siya: **1. Foundation** (itong site, now), **2. Self-Care** (small product line), **3. Connect** (hobby at community partnerships), **4. Expand** (isang mobile app).",
  "chip_fil": "Ano ang susunod sa Kadua",
  "chip_tl": "What's next sa Kadua"
  },
  "scope-metro-manila": {
  "a_fil": "Nakatuon ang Phase 1 sa **Metro Manila**. May mga na-check na entries din sa free-consult list sa Cavite, Laguna, at Pampanga, pati online options na bukas sa kahit sino saanman sa Pilipinas. Gumagana ang hotlines sa buong bansa.",
  "a_tl": "Focused ang Phase 1 sa **Metro Manila**. May checked entries din ang free-consult list sa Cavite, Laguna, at Pampanga, plus online options na open sa kahit sino anywhere sa Philippines. Nationwide gumagana ang hotlines.",
  "chip_fil": "Saan available ang Kadua",
  "chip_tl": "Saan covered ang Kadua"
  },
  "outside-metro-manila": {
  "a_fil": "Pinakamalakas ang listahan ng Kadua sa Metro Manila, may ilang na-check na entries sa Cavite, Laguna, at Pampanga. **Wala pang kumpirmado sa Rizal.** Sa ibang lugar, subukan ang online options at ang NCMH Crisis Hotline (**1553**, nationwide). Sulit ding tawagan ang city o municipal health office ninyo.",
  "a_tl": "Pinaka-strong ang list ng Kadua sa Metro Manila, with some checked entries sa Cavite, Laguna, at Pampanga. **Wala pang confirmed sa Rizal.** Kung nasa ibang lugar ka, try mo ang online options at ang NCMH Crisis Hotline (**1553**, nationwide). Worth it ding tawagan ang city o municipal health office n'yo.",
  "chip_fil": "Wala ako sa Metro Manila",
  "chip_tl": "Outside Metro Manila ako"
  },
  "languages": {
  "a_fil": "Mag-type ka kung paano ka komportable: English, Filipino, o Taglish. Maiikli at nakahanda na ang mga sagot ko, kaya baka may mga salitang hindi ko makuha. Sa hotlines, puwede kang magsalita sa kahit anong wikang mas madali para sa iyo.",
  "a_tl": "Type ka lang kung saan ka comfortable: English, Filipino, o Taglish. Short at set in advance ang answers ko, so baka may words na ma-miss ko. Sa hotlines, puwede kang mag-speak in whatever language na mas madali for you.",
  "chip_fil": "Puwede bang mag-Filipino?",
  "chip_tl": "Puwede ba mag-Filipino?"
  },
  "get-the-app": {
  "a_tl": "Yes. Puwede mong i-install ang Kadua as a web app. Sa **Android**, i-tap ang **Install** (o 'yung browser menu mo, then Install app). Sa **iPhone**, buksan mo sa Safari, i-tap ang **Share**, then **Add to Home Screen**. Coming soon na rin 'yung Android APK download.",
  "chip_fil": "Kunin ang app",
  "chip_tl": "Get the app"
  },
  "app-iphone": {
  "a_fil": "Sa iPhone o iPad: buksan ang Kadua sa **Safari**, i-tap ang **Share** button, tapos **Add to Home Screen**. Bubukas siya na parang app. Wala pa ang Kadua sa App Store; sa susunod na phase pa ang store listings.",
  "a_tl": "Sa iPhone or iPad: open mo ang Kadua sa **Safari**, i-tap ang **Share** button, then **Add to Home Screen**. Magbubukas siya like an app. Wala pa sa App Store ang Kadua; later phase pa 'yung store listings.",
  "chip_fil": "I-install sa iPhone",
  "chip_tl": "Install sa iPhone"
  },
  "app-apk": {
  "a_fil": "Para sa Android, pinakamabilis ang **Install** mula sa browser mo. Paparating ang downloadable na **APK** sa Get the app page, kasama ang steps para sa \"allow installs from this source\" prompt. Sa susunod na phase pa ang Play Store at App Store listings.",
  "a_tl": "For Android, pinakamabilis 'yung **Install** from your browser. May downloadable **APK** na coming sa Get the app page, with steps para sa \"allow installs from this source\" prompt. Planned for a later phase pa 'yung Play Store at App Store listings.",
  "chip_fil": "Android APK",
  "chip_tl": "Android APK"
  },
  "app-offline": {
  "a_fil": "Oo. Kapag na-install mo ang app, o binisita mo ang site kahit isang beses, naka-save na ang bawat page para magamit offline, **kasama ang Immediate Help**. Bubukas ang hotline numbers kahit walang signal. Pero kailangan pa rin ng phone signal para makatawag.",
  "a_tl": "Yes. Once na-install mo 'yung app, o na-visit mo 'yung site kahit once, saved na for offline use ang bawat page, **Immediate Help included**. Nagbubukas 'yung hotline numbers kahit walang signal. Pero para makatawag, kailangan pa rin ng phone signal.",
  "chip_fil": "Gumagana ba offline?",
  "chip_tl": "Gumagana ba 'to offline?"
  },
  "blog": {
  "a_fil": "Oo, may blog ang Kadua na may bagong post linggo-linggo tungkol sa araw-araw na mental wellness, nakasulat sa simpleng English na may mga linyang Filipino, at may nakalistang sources.",
  "a_tl": "Yes, may blog ang Kadua, may new post every week about everyday mental wellness topics, written in plain English na may Filipino lines, at naka-list 'yung sources.",
  "chip_fil": "Basahin ang blog",
  "chip_tl": "Read the blog"
  },
  "newsletter": {
  "a_fil": "May **libreng lingguhang sulat** ang Kadua: isang post o guide tuwing Lunes. Mag-sign up sa blog o sa home page; email mo lang ang hinihingi. Habang hindi pa naka-connect ang inbox ng Kadua, naka-**demo mode** ang sign-ups, kaya wala pang naipapadala.",
  "a_tl": "May **free weekly letter** ang Kadua: isang post o guide every Monday. Sign up ka sa blog o sa home page; email mo lang 'yung kailangan. Habang hindi pa connected 'yung inbox ng Kadua, naka-**demo mode** muna ang sign-ups, so wala pang nase-send.",
  "chip_fil": "Updates sa email",
  "chip_tl": "Email updates"
  },
  "plans": {
  "a_fil": "**Libreng gamitin** ang Kadua. May optional na bayad na extras: ang **Kadua Plus** subscription at mga single paid guide. Sa susunod na phase pa ang Kasama Kit (₱799) at guided journal (₱349). Puwedeng magbago ang presyo, kaya tingnan ang Plans page. **Demo lang** ang payment sa ngayon.",
  "a_tl": "**Free to use** ang Kadua. Optional paid extras: 'yung **Kadua Plus** subscription at single paid guides. Sa later phase pa darating ang Kasama Kit (₱799) at guided journal (₱349). Puwedeng magbago ang prices, so check mo ang Plans page. **Demo only** pa ang payment ngayon.",
  "chip_fil": "Plans at bayad na options",
  "chip_tl": "Plans at paid options"
  },
  "kadua-plus": {
  "a_fil": "Ang **Kadua Plus** ay ang optional na bayad na subscription, ₱149 kada buwan sa ngayon (puwedeng magbago ang presyo; nasa Plans page ang kasalukuyan). Lahat ng nasa site ngayon ay mananatiling libre kahit wala nito. **Demo** pa lang ang checkout, kaya walang perang gumagalaw.",
  "a_tl": "Ang **Kadua Plus** ay 'yung optional paid subscription, ₱149 a month for now (puwedeng magbago ang prices; nasa Plans page 'yung current). Lahat ng nasa site today, free pa rin kahit wala ka nito. **Demo** pa lang ang checkout, so walang perang gumagalaw.",
  "chip_fil": "Ano ang Kadua Plus?",
  "chip_tl": "Ano 'yung Kadua Plus?"
  },
  "paid-guides": {
  "a_fil": "Tatlong paid guide, ₱99 bawat isa sa ngayon (tingnan ang Plans para sa kasalukuyang presyo): **Kapag Kinakabahan: 14 Days of Practice for Everyday Worry**, **Paano Ko Ipapaliwanag: Talking to Your Family About Anxiety**, at **Kasama sa Pag-aaral: A Stress Workbook for Students**.",
  "a_tl": "Tatlong paid guides, ₱99 each for now (check mo ang Plans para sa current price): **Kapag Kinakabahan: 14 Days of Practice for Everyday Worry**, **Paano Ko Ipapaliwanag: Talking to Your Family About Anxiety**, at **Kasama sa Pag-aaral: A Stress Workbook for Students**.",
  "chip_fil": "Mga bayad na guide",
  "chip_tl": "Paid guides"
  },
  "gcash-demo": {
  "a_fil": "**Demo lang** ang GCash checkout sa Kadua. Walang perang gumagalaw at hindi nito hihingin ang GCash number, MPIN, o OTP mo. Kung may page o message na humihingi niyan sa pangalan ng Kadua, huwag mong ibigay, at i-report mo.",
  "a_tl": "**Demo only** 'yung GCash checkout sa Kadua. Walang perang gumagalaw at hindi nito hihingin ang GCash number, MPIN, o OTP mo. Kung may page o message na humihingi niyan in Kadua's name, 'wag mong ibigay, at i-report mo.",
  "chip_fil": "Pagbayad gamit ang GCash",
  "chip_tl": "Pagbayad with GCash"
  },
  "is-payment-real": {
  "a_fil": "Hindi. **Demo** ang checkout, kaya walang na-charge at walang kailangang i-refund. Nandiyan lang ito para ipakita kung paano gagana ang pagbabayad. Kung may perang talagang nawala sa account mo, hindi iyon dahil sa Kadua; kontakin mo nang diretso ang bangko mo o ang GCash.",
  "a_tl": "No. **Demo** lang 'yung checkout, so walang na-charge at wala ring kailangang i-refund. Nandiyan siya para ipakita kung paano gagana 'yung payment. Kung may pera talagang nawala sa account mo, hindi 'yun through Kadua; contact mo directly ang bank mo o GCash.",
  "chip_fil": "Na-charge ba ako?",
  "chip_tl": "Na-charge ba ako?"
  },
  "kasama-kit": {
  "a_fil": "Ang **Kasama Kit** (₱799) ay planong self-care item para sa susunod na phase, gagawin lang kung sapat ang may gusto nito at kumpirmado na ang suppliers at delivery. Walang kahit anong ibinebenta ang Kadua na papalit sa propesyonal na treatment.",
  "a_tl": "Ang **Kasama Kit** (₱799) ay planned self-care item for a later phase, gagawin lang kung enough people ang may gusto at confirmed na 'yung suppliers at delivery. Walang ibinebenta ang Kadua na magre-replace sa professional treatment, ever.",
  "chip_fil": "Ang Kasama Kit",
  "chip_tl": "Ang Kasama Kit"
  },
  "guided-journal": {
  "a_fil": "May **guided journal** (₱349) na planado para sa susunod na phase. Hindi mo kailangang hintayin: libre ang **30 Journaling Prompts, in English and Filipino** at gagana sa kahit anong notebook.",
  "a_tl": "May **guided journal** (₱349) na planned for a later phase. Hindi mo kailangang hintayin 'yun: free ang **30 Journaling Prompts, in English and Filipino** at works siya sa kahit anong notebook.",
  "chip_fil": "Guided journal",
  "chip_tl": "Guided journal"
  },
  "for-professionals": {
  "a_fil": "Puwedeng mag-apply ang mga lisensyadong propesyonal at organisasyon sa Find Support page. Bawat listing ay dumadaan sa PRC license check, contact check, at spot-check ng adviser. **Libre ang mga unang listing habang pilot.** Pagkatapos ng pilot, **₱4,990 kada taon** ang verified listing.",
  "a_tl": "Licensed professionals at organizations, puwedeng mag-apply sa Find Support page. Every listing dumadaan sa PRC license check, contact check, at adviser spot-check. **Free ang first listings during the pilot.** After the pilot, **₱4,990 a year** ang verified listing.",
  "chip_fil": "Propesyonal ako",
  "chip_tl": "Professional ako"
  },
  "listing-verification": {
  "a_fil": "Bago lumabas ang isang listing: may application, **PRC license check** online, check kung talagang naaabot sila sa phone o booking link, at kumpirmadong kasalukuyang singil. May lisensyadong adviser na nag-i-spot-check ng kahit isa sa bawat limang listing kada buwan. May petsa ng huling check ang bawat listing.",
  "a_tl": "Bago mag-appear ang isang listing: may application, **PRC license check** online, check kung talagang naaabot sila through the phone o booking link, at confirmed ang current fees. May licensed adviser na nag-spot-check ng at least one in five listings every month. Nakalagay sa bawat listing 'yung last-checked date.",
  "chip_fil": "Paano sinusuri ang listings",
  "chip_tl": "Paano chine-check listings"
  },
  "are-listings-real": {
  "a_fil": "Hindi pa. Ang directory ay nagpapakita ng **malinaw na naka-label na sample entries** para ipakita kung paano ito gumagana. Lalabas lang ang totoong listings pagkatapos ng verification. Habang wala pa, nasa Free consult page ang mga totoong public clinic na na-check, at kumpirmado ang hotlines.",
  "a_tl": "Not yet. Ang nasa directory ngayon ay **clearly labelled sample entries** para makita mo kung paano siya gumagana. Lalabas lang 'yung real listings after verification. Meanwhile, nasa Free consult page 'yung real public clinics na na-check na, at confirmed ang hotlines.",
  "chip_fil": "Totoo ba ang listings?",
  "chip_tl": "Real ba ang listings?"
  },
  "partner": {
  "a_fil": "Puwedeng kontakin ng mga school, organisasyon, at grupo ang team sa report and contact form; piliin ang **partner inquiry**. Ang mga propesyonal na gusto ng listing ay mag-apply sa Find Support. Ang hobby groups ay mag-apply sa Community page.",
  "a_tl": "Schools, organizations, at groups, puwede n'yong i-reach ang team through the report and contact form; piliin ang **partner inquiry**. Professionals na gusto ng listing, mag-apply sa Find Support. Hobby groups naman, sa Community page mag-apply.",
  "chip_fil": "Makipag-partner sa Kadua",
  "chip_tl": "Partner with Kadua"
  },
  "report": {
  "a_tl": "Thanks sa pag-flag. Sabihin mo kung ano 'yung mali at saang page, at mag-add ka lang ng email kung gusto mo ng reply. Hindi 24/7 binabantayan ang inbox, so kung kailangan mo ng help ngayon, gamitin mo ang hotlines.",
  "chip_fil": "Mag-report ng problema",
  "chip_tl": "Report a problem"
  },
  "contact": {
  "a_fil": "Gamitin ang **report and contact form** (link sa baba ng bawat page, o i-tap ang Report a problem dito). Piliin ang category na bagay: contact, partner inquiry, privacy request, o maling detalye. Walang phone line ang Kadua; para sa urgent na tulong, gamitin ang hotlines.",
  "a_tl": "Use mo 'yung **report and contact form** (link sa bottom ng bawat page, o i-tap ang Report a problem dito). Piliin 'yung category na fit: contact, partner inquiry, privacy request, o wrong detail. Walang phone line ang Kadua; for urgent help, gamitin mo ang hotlines.",
  "chip_fil": "Kontakin ang team",
  "chip_tl": "Contact the team"
  },
  "community-groups": {
  "a_fil": "Sa Community page, naka-grupo ang mga activity sa categories tulad ng sports, arts and crafts, music, reading, games, faith and service, peer support, at campus groups. **Sine-set up pa ang partner listings**; puwede kang mag-sign up para malaman mo kapag may bukas nang grupo malapit sa iyo.",
  "a_tl": "Sa Community page, naka-group 'yung activities into categories like sports, arts and crafts, music, reading, games, faith and service, peer support, at campus groups. **Partner listings are still being set up**; puwede kang mag-sign up para malaman mo kapag open na 'yung groups near you.",
  "chip_fil": "Mga community group",
  "chip_tl": "Community groups"
  },
  "run-a-group": {
  "a_fil": "Ayos. Gamitin ang **I run a group** sa Community page. Ilalista lang ng Kadua ang isang grupo pagkatapos makausap ang organizer at magkasundo sa participation rules: magkita sa public na lugar o platform, may report link sa bawat listing, at crisis routing papunta sa Immediate Help.",
  "a_tl": "Nice. Use mo 'yung **I run a group** sa Community page. Nili-list lang ng Kadua ang group after makausap ang organizer at mag-agree sa participation rules: meet in public places o platforms, may report link sa every listing, at crisis routing to Immediate Help.",
  "chip_fil": "May pinapatakbo akong grupo",
  "chip_tl": "I run a group"
  },
  "community-rules": {
  "a_fil": "Bawat nakalistang grupo ay may organizer na may pangalan at nakausap na ng Kadua. Bawal ang harassment, bawal ipagkalat ang private info ng iba, at walang medical advice sa pagitan ng members. Public ang mga meeting. Napupunta ang reports sa moderation contact at inaaksyunan sa loob ng 24 oras. Hindi therapy ang peer support.",
  "a_tl": "Every listed group may named organizer na nakausap na ng Kadua. No harassment, bawal i-share ang private info ng iba, at walang medical advice between members. Public ang meetings. 'Yung reports, napupunta sa moderation contact at inaaksyunan within 24 hours. Hindi therapy ang peer support.",
  "chip_fil": "Rules at safety ng grupo",
  "chip_tl": "Group rules at safety"
  },
  "hotlines-checked": {
  "a_fil": "Bawat number ay chine-check sa sariling page ng operator o sa may petsang news report bago ilabas, at chine-check ulit kada 90 araw. Hindi isinasama ang mga number na hindi makumpirma. Nakalagay sa page ang petsa ng huling check.",
  "a_tl": "Every number, chine-check sa sariling page ng operator o sa dated news report bago i-live, at rechecked every 90 days. 'Yung numbers na hindi ma-confirm, hindi isinasama. Naka-show sa page 'yung last-checked date.",
  "chip_fil": "Chine-check ba ang hotlines?",
  "chip_tl": "Checked ba ang hotlines?"
  },
  "guides-reviewed": {
  "a_fil": "Bawat guide ay isinusulat mula sa public health guidance (WHO, batas at ahensya ng Pilipinas) na may sources sa dulo. Binabasa ito ng isang qualified na mental health adviser bago markahang reviewed, at ang mga guide na naghihintay pa ay may **Review status: pending** sa itaas.",
  "a_tl": "Every guide, drafted from public health guidance (WHO, Philippine law at agencies) na may sources sa dulo. May qualified mental health adviser na nagbabasa bago siya i-mark as reviewed, at 'yung guides na naghihintay pa, may **Review status: pending** sa top.",
  "chip_fil": "Sino nagre-review ng guides?",
  "chip_tl": "Sino nagre-review ng guides?"
  },
  "talk-now": {
  "a_tl": "May makakausap kang real person ngayon, 24/7. **NCMH Crisis Hotline: 1553** (toll-free landline) or **0919-057-1553**. Kung in danger ka right now: **911**. Hindi mo kailangan ng perfect na words. Okay na first line ang \"Hindi ko alam kung paano magsimula.\"",
  "chip_fil": "Makipag-usap sa tao ngayon",
  "chip_tl": "Talk to someone now"
  },
  "hotline-what-to-say": {
  "a_tl": "Responder ang sasagot. Itatanong nila kung ano'ng nangyayari at kung safe ka right now. Puwede kang mag-speak in any language, at i-share lang 'yung comfortable ka. Okay lang umiyak o mag-silent. \"Hindi ko alam kung bakit ako tumawag, pero hindi ako okay\" ay complete opening na.",
  "chip_fil": "Ano'ng sasabihin ko sa tawag?",
  "chip_tl": "Ano'ng sasabihin ko sa call?"
  },
  "hotline-busy": {
  "a_tl": "Kapag busy, ibig sabihin may iba ring tumatawag. Try mo 'yung next number sa Immediate Help page (may mobile lines ang NCMH, at may 24/7 line ang In Touch). Kung in danger ka, call **911** o pumunta sa nearest ER. Habang naghihintay, ask mo ang isang tao near you na samahan ka.",
  "chip_fil": "Busy ang linya",
  "chip_tl": "Busy 'yung line"
  },
  "emergency-other": {
  "a_tl": "Call **911** now, o dalhin mo siya sa nearest emergency room. Samahan mo siya. Hindi emergency service ang Kadua, pero free ang 911 at nationwide, 24/7.",
  "chip_fil": "May nasaktan ngayon",
  "chip_tl": "May nasaktan ngayon"
  },
  "nearest-er": {
  "a_fil": "Tumatanggap ng walk-in ang kahit anong emergency room ng ospital, hindi kailangan ng appointment. Kung urgent, tumawag sa **911**. Para sa hindi urgent na consult, may mapa sa Free consult page na may **Nearest to me** button.",
  "a_tl": "Kahit anong hospital emergency room, tumatanggap ng walk-ins, no appointment needed. Kung urgent, call **911**. For non-urgent consults, may map sa Free consult page na may **Nearest to me** button.",
  "chip_fil": "Pinakamalapit na ER",
  "chip_tl": "Nearest ER"
  },
  "find-professional": {
  "a_tl": "Sa **Find support** directory, puwede kang mag-filter by type, mode (online o in person), area, at fee. Sample entries muna ang nandoon ngayon habang dumadaan sa verification 'yung real ones, so para sa real place today, try mo 'yung **Free consult** list. Hindi sure kung sino ang kailangan mo? Start ka sa choosing guide.",
  "chip_fil": "Maghanap ng propesyonal",
  "chip_tl": "Find a professional"
  },
  "free-consult": {
  "a_tl": "Yes, may free options. Nasa **Free consult** page 'yung checked places: public hospitals like NCMH (free online consult) at PGH (charity OPD), city health centers (free for residents only 'yung iba), at free online sessions. Naka-indicate sa bawat isa kung para kanino siya free. Call ahead at mag-book nang maaga; puwedeng matagal ang wait.",
  "chip_fil": "Libreng consult malapit",
  "chip_tl": "Free consult near me"
  },
  "free-consult-qc": {
  "a_fil": "Kung nakatira ka sa **Quezon City**, may libreng mental health consultation, screening, counseling, at referral sa city health centers, pati libreng maintenance medicines kapag may reseta. Magdala ng valid ID na may QC address. May anim din na Mental Wellness Access Hubs. QC Helpline: **122**.",
  "a_tl": "Kung nakatira ka sa **Quezon City**, nag-o-offer ang city health centers ng free mental health consultation, screening, counseling, at referral, plus free maintenance medicines kapag may prescription. Magdala ka ng valid ID na may QC address. May six Mental Wellness Access Hubs din. QC Helpline: **122**.",
  "chip_fil": "Libreng consult sa QC",
  "chip_tl": "Free consult sa QC"
  },
  "free-consult-manila-area": {
  "a_fil": "Kasama sa mga na-check na entry sa Metro Manila ang **NCMH** sa Mandaluyong (libreng online consult), **PGH** sa Manila (charity OPD, mag-book sa OCRA), **Caloocan Calm Space**, **Taguig** City Health Office (para sa residente), at QC health centers. I-filter ayon sa city sa Free consult page para sa oras at kung paano mag-book.",
  "a_tl": "'Yung checked Metro Manila entries: **NCMH** sa Mandaluyong (free online consult), **PGH** sa Manila (charity OPD, book sa OCRA), **Caloocan Calm Space**, **Taguig** City Health Office (for residents), at QC health centers. I-filter mo by city sa Free consult page para sa hours at kung paano mag-book.",
  "chip_fil": "Libreng consult, Metro Manila",
  "chip_tl": "Free consults sa Metro Manila"
  },
  "free-consult-online": {
  "a_fil": "Mga libreng online option sa listahan: libreng online consult ng **NCMH** sa psychiatrist para sa adults (bumubukas ang form nang 8 a.m. tuwing working days at mabilis mapuno) at isa o dalawang libreng session ng **Ateneo Bulatao Center** para sa kahit sinong Pilipino na 18+. Wala sa dalawa ang crisis line.",
  "a_tl": "Free online options sa list: **NCMH** free online consult with a psychiatrist for adults (nagbubukas 'yung form ng 8 a.m. on working days at mabilis mapuno) at 'yung one or two free sessions ng **Ateneo Bulatao Center** para sa any Filipino 18+. Hindi crisis line ang alinman sa dalawa.",
  "chip_fil": "Libreng online consult",
  "chip_tl": "Free online consults"
  },
  "free-consult-provinces": {
  "a_fil": "Sa labas ng Metro Manila, may mga na-check na libreng entry sa listahan sa **Cavite** (Tagaytay, General Trias, Carmona), **Laguna** (Calamba, Biñan), at **Pampanga** (provincial center, by referral). Wala pang kumpirmado sa Rizal. I-filter ayon sa area sa Free consult page.",
  "a_tl": "Outside Metro Manila, may checked free entries sa list sa **Cavite** (Tagaytay, General Trias, Carmona), **Laguna** (Calamba, Biñan), at **Pampanga** (provincial center, by referral). Wala pang confirmed sa Rizal. I-filter mo by area sa Free consult page.",
  "chip_fil": "Cavite, Laguna, Pampanga",
  "chip_tl": "Cavite, Laguna, Pampanga"
  },
  "consult-tips": {
  "chip_fil": "Ano'ng dadalhin sa consult",
  "chip_tl": "What to bring sa consult",
  "a_fil": "Magdala ng **valid ID**, pati proof of address kung libre ito para sa residente, at PhilHealth number mo kung kailangan. Tumawag muna para itanong kung anong oras pupunta at kung kailangan ng referral mula sa barangay health center. Itanong din ang tungkol sa gamot; puwedeng libre ang consult kahit hindi libre ang gamot.",
  "a_tl": "Magdala ng **valid ID**, plus proof of address kung free siya for residents, at 'yung PhilHealth number mo kung relevant. Call ka muna para itanong kung anong oras pupunta at kung kailangan ng barangay health center referral. Ask ka rin about medicines; minsan free 'yung consult pero hindi 'yung gamot."
  },
  "long-wait": {
  "chip_fil": "Matagal ang hintay",
  "chip_tl": "Ang tagal ng wait",
  "a_fil": "Puwedeng matagal ang hintay sa libreng public clinics, minsan ilang buwan, kaya mag-book ka na ngayon kahit parang malayo pa. Habang naghihintay, subukan ang ibang nasa listahan o isang online option. Kung lumalala habang naghihintay ka, huwag nang hintayin ang clinic: tumawag sa hotlines.",
  "a_tl": "Puwedeng mahaba 'yung wait sa free public clinics, minsan months, kaya book ka na ngayon kahit parang malayo pa. Meanwhile, try mo 'yung ibang entry sa list o online option. Kung lumalala habang naghihintay ka, 'wag mo nang hintayin 'yung clinic: tawag ka sa hotlines."
  },
  "free-medicines": {
  "chip_fil": "Libreng gamot",
  "chip_tl": "Free na gamot",
  "a_fil": "May ilang city health center na nagbibigay ng libreng gamot para sa mental health basta may reseta: **Quezon City** (para sa residente), at health centers sa **Manila** at **Pasig**. Doktor ang magsasabi kung anong gamot ang tama para sa iyo; hindi ako makakapagpayo diyan.",
  "a_tl": "May ilang city health centers na nagbibigay ng mental health medicines for free basta may prescription: **Quezon City** (for residents), at health centers sa **Manila** at **Pasig**. Doctor ang magde-decide kung anong gamot ang right for you; hindi ako puwedeng mag-advise diyan."
  },
  "psychologist-vs-psychiatrist": {
  "chip_fil": "Psychologist o psychiatrist?",
  "chip_tl": "Psychologist o psychiatrist?",
  "a_tl": "**Psychiatrist:** medical doctor siya; puwedeng mag-diagnose at mag-prescribe. **Psychologist:** talk therapy at assessment; hindi siya nagpe-prescribe. **Guidance counselor:** good first stop para sa students, free sa campus. Baka kailangan ng gamot o malala na 'yung symptoms? Psychiatrist. Gusto mo lang i-talk through? Psychologist."
  },
  "what-psychologist": {
  "chip_fil": "Trabaho ng psychologist",
  "chip_tl": "Ano ginagawa ng psychologist",
  "a_fil": "Lisensyado ng PRC ang psychologist sa ilalim ng Philippine Psychology Act of 2009, at trained sa assessment at psychotherapy. Tumutulong sila sa patterns, stress, pagdadalamhati, anxiety, o relasyon. **Hindi sila nagrereseta** ng gamot.",
  "a_tl": "Ang psychologist ay licensed ng PRC under the Philippine Psychology Act of 2009, trained sa assessment at psychotherapy. Tumutulong sila sa patterns, stress, grief, anxiety, o relationships. **Hindi sila nagpe-prescribe** ng medication."
  },
  "what-psychiatrist": {
  "chip_fil": "Trabaho ng psychiatrist",
  "chip_tl": "Ano ginagawa ng psychiatrist",
  "a_fil": "Ang psychiatrist ay **doktor** na nag-specialize sa mental health. Puwede silang mag-assess, mag-diagnose, at magreseta, at may ilan ding nagta-talk therapy. Dito ka muna pumunta kung baka kasama ang gamot, malala o biglaan ang sintomas, o kung may psychologist na nag-suggest ng medical evaluation.",
  "a_tl": "Ang psychiatrist ay **medical doctor** na nag-specialize sa mental health. Kaya nilang mag-assess, mag-diagnose, at mag-prescribe, at 'yung iba nagta-talk therapy din. Dito ka muna pumunta kung baka part nito ang gamot, severe o biglaan 'yung symptoms, o may psychologist na nag-suggest ng medical evaluation."
  },
  "what-counselor": {
  "chip_fil": "Guidance counselors",
  "chip_tl": "Guidance counselors",
  "a_fil": "Lisensyado ang guidance counselors sa ilalim ng Guidance and Counseling Act of 2004, at kadalasang nasa mga school at university sila. Para sa estudyante, magandang unang puntahan sila: libre sa campus, alam nila ang resources ng school, at puwede ka nilang i-refer sa iba.",
  "a_tl": "Licensed ang guidance counselors under the Guidance and Counseling Act of 2004, at usually nasa schools at universities sila. For students, good first stop sila: free sa campus, alam nila 'yung resources ng school, at puwede ka nilang i-refer sa iba."
  },
  "what-psychometrician": {
  "chip_fil": "Ano ang psychometrician?",
  "chip_tl": "Ano'ng psychometrician?",
  "a_fil": "Lisensyado rin ng PRC ang psychometrician sa ilalim ng Psychology Act of 2009. Sila ang nagbibigay at nagsi-score ng psychological tests, **sa ilalim ng supervision ng licensed psychologist**. Hindi sila nagda-diagnose o nagte-therapy nang mag-isa. May mga clinic na sila muna ang kakausap sa iyo, tapos ise-set ka sa psychologist o psychiatrist.",
  "a_tl": "PRC-licensed din ang psychometrician under the Psychology Act of 2009. Sila 'yung nagbibigay at nagsi-score ng psychological tests, **under a licensed psychologist's supervision**. Hindi sila nagda-diagnose o nagte-therapy on their own. Sa ibang clinics, sila muna ang kakausap sa'yo, tapos ise-set ka nila sa psychologist o psychiatrist."
  },
  "social-worker": {
  "chip_fil": "Social workers",
  "chip_tl": "Social workers",
  "a_fil": "Tumutulong ang registered social workers sa praktikal na bahagi: sitwasyon sa pamilya, benepisyo, referral sa public services, at case management. Maraming LGU health center at NGO ang nag-aalok nito nang libre.",
  "a_tl": "'Yung registered social workers, tumutulong sila sa practical side: family situations, benefits, referrals sa public services, at case management. Maraming LGU health centers at NGOs ang nag-o-offer nito for free."
  },
  "check-license": {
  "chip_fil": "I-check ang lisensya",
  "chip_tl": "I-check ang license",
  "a_fil": "Hingin ang **PRC license number** nila. Normal na tanong ito, at magandang senyales kung madali nilang sinagot. Tapos hanapin ito sa online verification service ng PRC. Para ito sa psychologists, psychiatrists (bilang mga doktor), at guidance counselors.",
  "a_tl": "Ask mo 'yung **PRC license number** nila. Normal question 'yan, at good sign kung sinagot nila agad. Tapos i-look up mo sa online verification service ng PRC. Applicable 'to sa psychologists, psychiatrists (as physicians), at guidance counselors."
  },
  "therapy-cost": {
  "chip_fil": "Magkano ang therapy?",
  "chip_tl": "Magkano ang therapy?",
  "a_fil": "Malaki ang pagkakaiba ng singil depende sa professional, clinic, at kung online ba, kaya hindi ako manghuhula ng presyo. Itanong ang fee, haba ng session, at cancellation rules bago ka mag-book. May libre at murang paraan: public clinics, city health offices, at outpatient package ng PhilHealth.",
  "a_tl": "Iba-iba talaga 'yung fees depende sa professional, clinic, at kung online, kaya hindi ako magge-guess ng number. Ask mo 'yung fee, session length, at cancellation rules bago ka mag-book. May free at low-cost options: public clinics, city health offices, at 'yung outpatient package ng PhilHealth."
  },
  "cant-afford": {
  "chip_fil": "Wala akong pambayad",
  "chip_tl": "Hindi ko siya afford",
  "a_tl": "Hindi dapat pera ang maging wall. Try mo 'yung **free consult** list, city health office mo, school guidance office kung student ka, university psychology clinics na may supervised low-cost sessions, at 'yung mental health package ng PhilHealth. Ask mo rin 'yung private clinics kung may sliding-scale fees sila."
  },
  "philhealth": {
  "chip_fil": "Sakop ba ng PhilHealth?",
  "chip_tl": "Covered ba ng PhilHealth?",
  "a_fil": "Sakop ng outpatient mental health package ng PhilHealth ang members at dependents na **10 taong gulang pataas**: hanggang ₱9,000 kada taon para sa general care at hanggang ₱16,000 para sa specialty care, sa **PhilHealth-accredited facilities**. Itanong muna sa facility kung accredited sila at kung may babayaran ka pa bukod dito.",
  "a_tl": "'Yung outpatient mental health package ng PhilHealth, covered ang members at dependents na **aged 10 and up**: up to ₱9,000 a year for general care at up to ₱16,000 for specialty care, sa **PhilHealth-accredited facilities**. Ask mo muna sa facility kung accredited sila at kung may babayaran ka pa on top."
  },
  "yakap": {
  "chip_fil": "PhilHealth YAKAP",
  "chip_tl": "PhilHealth YAKAP",
  "a_fil": "Hindi ko pa makumpirma kung paano sinasakop ng YAKAP ang mental health consults, kaya hindi ako manghuhula. Direktang magtanong sa PhilHealth o sa registered clinic mo. Ang na-check na ng Kadua ay ang outpatient mental health package ng PhilHealth, na ipinaliwanag sa Free consult page.",
  "a_tl": "Hindi ko pa ma-confirm kung paano kino-cover ng YAKAP ang mental health consults, kaya hindi ako magge-guess. Ask mo directly ang PhilHealth o 'yung registered clinic mo. Ang na-check na ng Kadua ay 'yung outpatient mental health package ng PhilHealth, na explained sa Free consult page."
  },
  "online-therapy": {
  "chip_fil": "Online therapy",
  "chip_tl": "Online therapy",
  "a_fil": "Maraming professional ang tumatanggap ng clients online. Humanap ng pribadong puwesto, gumamit ng earphones, sabihan ang mga kasama mo sa bahay na kailangan mo ang kwarto nang isang oras, at i-test ang platform isang araw bago. I-check pa rin ang lisensya at itanong muna ang fee. Puwedeng i-filter ang directory ayon sa mode.",
  "a_tl": "Maraming professionals ang nagse-session online. Find ka ng private spot, gamit ka ng earphones, sabihan mo 'yung household mo na kailangan mo 'yung room for an hour, at i-test mo 'yung platform the day before. I-check pa rin 'yung license at ask mo muna 'yung fee. Puwede mong i-filter by mode 'yung directory."
  },
  "what-is-therapy": {
  "chip_fil": "Ano ang therapy?",
  "chip_tl": "Ano ba ang therapy?",
  "a_fil": "Ang therapy ay regular at maayos na pakikipag-usap sa trained professional tungkol sa bumibigat sa iyo, at sa praktikal na paraan para harapin ito. Hindi ito test na puwede kang bumagsak. Mahalaga ang fit: kung pagkatapos ng dalawa o tatlong session ay hindi mo ramdam na pinapakinggan ka, okay lang sabihin o sumubok ng iba.",
  "a_tl": "Ang therapy ay regular, structured na conversation with a trained professional tungkol sa kung ano'ng bumibigat sa'yo, at practical ways para i-handle 'yon. Hindi siya test na puwede kang bumagsak. Importante 'yung fit: kung after two or three sessions hindi mo feel na naririnig ka, okay lang sabihin o mag-try ng iba."
  },
  "first-session": {
  "chip_fil": "Unang session ko",
  "chip_tl": "First session ko",
  "a_fil": "Magsulat ng tatlong linya bago pumunta: ano ang nangyayari, gaano na katagal, at ano ang gusto mong magbago. Asahan ang mga tanong tungkol sa history mo, araw-araw na buhay, suporta, at kaligtasan. Ikaw ang may hawak ng bilis, at puwedeng sabihing \"Hindi pa ako handang pag-usapan 'yan.\" Karaniwang 45 hanggang 60 minuto ang session.",
  "a_tl": "Write ka ng three lines before: ano'ng nangyayari, gaano na katagal, at ano'ng gusto mong mabago. Expect mo ang questions about your history, daily life, supports, at safety. Ikaw ang magse-set ng pace, at allowed sabihin ang \"Hindi pa ako ready pag-usapan 'yan.\" Usually 45 to 60 minutes ang session."
  },
  "confidentiality": {
  "chip_fil": "Confidential ba ito?",
  "chip_tl": "Confidential ba 'to?",
  "a_fil": "Kumpidensyal ang sinasabi mo sa therapy, pero may limitasyon: kung may seryosong panganib sa buhay mo o ng iba, obligasyon ng professional na kumilos. Ipinapaliwanag ito agad ng magaling na professional. Puwede mo itong itanong sa unang session.",
  "a_tl": "Confidential 'yung sine-share mo sa therapy, pero may limits: kung may serious risk sa buhay mo o ng ibang tao, may duty ang professional na kumilos. 'Yung magaling, ine-explain 'to up front. Puwede mo 'tong i-ask sa first session."
  },
  "therapy-fit": {
  "chip_fil": "Hindi bagay ang therapist ko",
  "chip_tl": "Di ko ka-vibe therapist ko",
  "a_fil": "Mahalaga ang fit. Kung pagkatapos ng dalawa o tatlong session ay hindi mo ramdam na pinapakinggan ka, sabihin mo, o sumubok ng iba. Hindi iyon pagkabigo; paghahanap iyon ng tamang tao. Kung may naramdaman kang hindi ligtas o hindi propesyonal, puwede mo ring i-report sa Kadua ang nakalistang professional.",
  "a_tl": "Importante 'yung fit. Kung after two or three sessions hindi mo feel na naririnig ka, sabihin mo, o try ng iba. Hindi 'yon failure; finding the right person lang 'yon. Kung may naramdaman kang unsafe o unprofessional, puwede mo ring i-report sa Kadua 'yung listed professional."
  },
  "minors": {
  "chip_fil": "Wala pa akong 18",
  "chip_tl": "Under 18 ako",
  "a_fil": "May mga serbisyong kailangan ng magulang o guardian kung wala ka pang 18 (halimbawa, PGH), at may libreng online options na para lang sa 18+. Magandang unang hakbang ang **guidance counselor ng school mo**. Bukas ang hotlines sa kahit sino, kahit anong edad.",
  "a_tl": "May services na kailangan ng parent o guardian kung under 18 ka (like PGH), at may free online options na 18+ only. Good first step ang **school guidance counselor** mo. Open ang hotlines sa kahit sino, any age."
  },
  "student-help": {
  "chip_fil": "Estudyante ako",
  "chip_tl": "Student ako",
  "a_tl": "Start ka sa **school guidance office** mo. Free ang counselors doon, alam nila 'yung resources ng school, at puwede ka nilang i-refer sa iba. Maraming universities din ang may psychology clinics na low-cost ang sessions. For exam pressure, may free grounding kit at student stress workbook."
  },
  "worker-help": {
  "chip_fil": "Tulong sa trabaho o HMO",
  "chip_tl": "Help through work o HMO",
  "a_tl": "Ask mo ang HR kung may **employee assistance program (EAP)** ang company mo o kung covered ng HMO mo ang mental health consults; marami ang meron, pero iba-iba ang coverage, kaya i-check mo 'yung sa'yo. Hindi mo kailangang sabihin sa HR kung bakit. Outside work, open din sa'yo 'yung free consult list at directory."
  },
  "help-friend": {
  "chip_fil": "Pagtulong sa kaibigan",
  "chip_tl": "Helping a friend",
  "a_tl": "Start ka sa napansin mo: \"Napansin ko lang, parang mabigat ka these days. Okay ka lang ba?\" Listen ka lang, 'wag mo i-fix. 'Wag mag-diagnose. Kung worried ka, ask mo nang diretso kung iniisip niyang saktan ang sarili niya; hindi naglalagay ng idea 'yung pagtanong nang direct, binubuksan pa nga nito ang pinto.",
  "a_fil": "Simulan sa napansin mo: \"Napansin ko lang, parang mabigat ka these days. Okay ka lang ba?\" Makinig nang hindi inaayos. Huwag mag-diagnose. Kung nag-aalala ka, tanungin nang diretso kung naiisip niyang saktan ang sarili niya. Hindi nito itinatanim ang ideya. Binubuksan nito ang usapan."
  },
  "friend-in-danger": {
  "chip_fil": "Delikado ang kaibigan ko",
  "chip_tl": "Baka in danger friend ko",
  "a_tl": "Kung in danger siya ngayon, tawagan niyo together ang **911** o ang NCMH Crisis Hotline (**1553**), o samahan mo siya sa pinakamalapit na ER. 'Wag mo siyang iwang mag-isa. Ilayo mo sa reach niya 'yung medicines at sharp objects. Stay calm; hindi mo kailangan ng perfect words."
  },
  "help-family": {
  "chip_fil": "Pagtulong sa kapamilya",
  "chip_tl": "Helping a family member",
  "a_tl": "Pumili ka ng calm at private na moment at sabihin mo 'yung napapansin mo, without labels. Mag-offer ng practical help: maghanap kayo ng clinic together, samahan mo siya habang nagbu-book, o sumama ka. Hindi mo siya mapipilit, kaya keep the door open at mag-check in ulit. Kung in danger siya, tawag sa 911 o 1553."
  },
  "caregiver-limits": {
  "chip_fil": "Pagod na ako sa pagtulong",
  "chip_tl": "Pagod na ako mag-help",
  "a_tl": "Friend o family member ka, hindi therapist nila, at allowed kang magkaroon ng limits. Ask ka ng ibang tao na tumulong mag-carry nito, at alagaan mo rin 'yung sarili mong sleep at support. Fair din na kumausap ka ng professional para sa sarili mo."
  },
  "self-care-guides": {
  "chip_fil": "Mga gabay sa self-care",
  "chip_tl": "Self-care guides",
  "a_fil": "Limang maikling gabay (mga limang minuto bawat isa): pagpili ng professional, ang unang session mo, bago ka tumawag sa hotline, araw-araw na self-care na walang gastos, at pagsuporta sa iba. May libreng kit din: grounding at breathing, sleep reset, journaling prompts, at support plan.",
  "a_tl": "Five short guides (mga five minutes each): choosing a professional, 'yung first session mo, bago ka tumawag sa hotline, everyday self-care na walang gastos, at supporting someone. May free kit din: grounding and breathing, sleep reset, journaling prompts, at support plan."
  },
  "kit-overview": {
  "chip_fil": "Libreng self-care kit",
  "chip_tl": "Free self-care kit",
  "a_fil": "Apat na libreng kit page: **Grounding and Breathing: A Pocket Card**, **The 7-Night Sleep Reset**, **30 Journaling Prompts, in English and Filipino**, at **My Support Plan**. May bayad ang tatlong mas mahabang gabay; tingnan ang Plans page.",
  "a_tl": "Four free kit pages: **Grounding and Breathing: A Pocket Card**, **The 7-Night Sleep Reset**, **30 Journaling Prompts, in English and Filipino**, at **My Support Plan**. Paid 'yung three longer guides; check mo ang Plans page."
  },
  "everyday-self-care": {
  "chip_fil": "Araw-araw na self-care",
  "chip_tl": "Everyday self-care",
  "a_tl": "Five small moves na may evidence: same **wake-up time** araw-araw, **daylight** nang maaga, konting **movement** every day, **one real conversation** with someone na pinagkakatiwalaan mo, at **grounding** kapag nag-spike ang stress. Boring, free, at kaya kahit bad day."
  },
  "stress": {
  "chip_fil": "Stressed ako",
  "chip_tl": "Stressed ako",
  "a_tl": "Try mo 'to ngayon: pansinin mo kung ano'ng iniisip mo, **mas mabagal ang exhale kaysa inhale**, mag-name ng five things na nakikita mo, tapos balik sa isang small task. Within the week, nakakatulong ang steady sleep, short walk, at one real conversation. Kung hindi nawawala 'yung stress, worth it na kausapin ang isang tao tungkol dito.",
  "a_fil": "Subukan ngayon: pansinin ang iniisip mo, **huminga palabas nang mas mabagal kaysa paloob**, pangalanan ang limang bagay na nakikita mo, tapos bumalik sa isang maliit na gawain. Sa buong linggo, makakatulong ang maayos na tulog, maikling lakad, at isang totoong kwentuhan. Kung hindi nawawala ang stress, mabuting may makausap ka tungkol dito."
  },
  "worry": {
  "chip_fil": "Lagi akong nag-aalala",
  "chip_tl": "Sobra akong mag-worry",
  "a_tl": "Mahilig mag-repeat ang worry. Try mong mag-set ng short **worry time** araw-araw: isulat mo 'yung worries mo, tapos isara ang notebook. Kapag nag-spike, i-slow down mo ang breathing at i-ground ang sarili mo. Kung ilang weeks na halos araw-araw humaharang ang worry sa school, work, o sleep, kausapin ang isang professional."
  },
  "cant-sleep": {
  "chip_fil": "Hindi ako makatulog",
  "chip_tl": "Hindi ako makatulog",
  "a_tl": "Mas madaling ayusin ang sleep simula sa umaga: **same wake-up time daily**, tapos daylight agad. Sa gabi, no caffeine after lunch, itabi ang phone, at keep the room dark. Kung matagal ka nang gising sa kama, bumangon ka at gumawa ng something quiet, tapos try ulit."
  },
  "panic-now": {
  "chip_fil": "Nagpa-panic ako ngayon",
  "chip_tl": "Nagpa-panic ako right now",
  "a_tl": "Right now: **1.** Exhale nang dahan-dahan, mas mahaba kaysa inhale. **2.** Paa flat sa sahig, name 5 things na nakikita mo at 4 na nahahawakan mo. **3.** Sabihin mo sa sarili mo: magpi-peak 'tong wave, tapos lilipas. Kung may chest pain, first time mo 'to, o hindi nawawala, tawag sa **911**."
  },
  "grounding": {
  "chip_fil": "Paano kumalma",
  "chip_tl": "Paano mag-calm down",
  "a_tl": "Simple 'to, galing sa stress guide ng WHO: **notice** mo kung ano'ng iniisip at nararamdaman mo, **slow** down ang breathing mo, **name** five things na nakikita mo, tapos **come back** sa ginagawa mo. Skill siya, kaya gumagaan with practice."
  },
  "breathing": {
  "chip_fil": "Ehersisyo sa paghinga",
  "chip_tl": "Breathing exercise",
  "a_tl": "Inhale through your nose nang mga 4 counts, tapos exhale nang dahan-dahan nang mga 6. 'Pag mas mahaba ang out-breath, sinasabihan nito ang body mo na mag-slow down. Gawin mo for one or two minutes. May paced version sa kit page na puwede mong sundan."
  },
  "overthinking": {
  "chip_fil": "Hindi ako makatigil mag-isip",
  "chip_tl": "Di ko ma-stop mag-overthink",
  "a_tl": "Ilabas mo sa head mo at isulat sa paper. Write mo 'yung thought, tapos one line: **\"What can I do about this today?\"** Kung wala, i-park mo muna for tomorrow's worry time. Nakakatulong din mag-move ng body for ten minutes para ma-break 'yung loop."
  },
  "loneliness": {
  "chip_fil": "Pakiramdam ko nag-iisa ako",
  "chip_tl": "Lonely ako",
  "a_tl": "Common ang loneliness, at mas madali siyang ayusin in small steps kaysa sa malalaking hakbang. Mag-message ka sa isang tao today, kahit walang particular na topic. Try mo 'yung group na built around sa bagay na enjoy mo na, kung saan hindi pag-uusap ang main point. Kung kailangan mo ng kausap tonight, sumasagot ang hotlines 24/7."
  },
  "burnout": {
  "chip_fil": "Ubos na ako",
  "chip_tl": "Burned out na ako",
  "a_tl": "Nabubuo ang burnout sa matagal na stress na walang sapat na recovery. Protect mo muna 'yung basics: tulog, pagkain, at real break araw-araw. Isulat mo kung ano ang pinaka-nakaka-drain sa'yo at isang bagay na puwede mong i-drop o ipa-help. Kung weeks na, makakatulong ang professional, at baka covered ito ng HR o HMO mo."
  },
  "exam-stress": {
  "chip_fil": "Stress sa exam",
  "chip_tl": "Exam stress",
  "a_tl": "Hatiin mo sa small blocks: 25 to 45 minutes ng study, tapos short break palayo sa screen. Huwag isakripisyo ang tulog; mas malaki ang kapalit ng all-nighter kaysa sa nakukuha mo. Before ng exam, nakakatulong ang slow breathing sa kaba. Kung constant ang pressure sa school, free ang guidance office mo."
  },
  "grief": {
  "chip_fil": "Namatayan ako",
  "chip_tl": "May nawala sa'kin",
  "a_tl": "I'm sorry. Walang tamang schedule ang grief, at dumarating siya in waves. Ituloy mo 'yung basics (tulog, pagkain, ilang tao), at hayaan mong pag-usapan mo siya. Makakatulong mag-write ng letter para sa kanya. Kung months na at hirap ka pa ring mag-function, puwede kang samahan ng psychologist para harapin ito."
  },
  "breakup": {
  "chip_fil": "Kaka-break lang namin",
  "chip_tl": "Dumadaan ako sa breakup",
  "a_tl": "Masakit talaga ang breakups. For now: sumandal ka sa friend, keep mo 'yung routine mo, at mag-break ka muna sa pag-check ng profile niya (okay lang mag-mute). Isulat mo 'yung nararamdaman mo instead na i-send. Kung after a few weeks hindi pa rin gumagaan 'yung lungkot, makakatulong ang makipag-usap sa someone."
  },
  "family-conflict": {
  "chip_fil": "Problema sa bahay",
  "chip_tl": "Problems sa bahay",
  "a_tl": "Nakakapagod ang family conflict kapag hindi ka makaalis. Pumili ka ng calm moments para mag-usap, gumamit ng \"I\" sentences, at okay lang mag-step away sa away. Makakatulong ang support plan para alam mo kung sino ang lalapitan. Kung may nananakit sa'yo, hindi 'yan family matter na kailangan mong tiisin mag-isa: tumawag sa **911** o 1553."
  },
  "social-media": {
  "chip_fil": "Sobra na sa social media",
  "chip_tl": "Too much social media",
  "a_tl": "Ginawa ang feeds para hindi ka tumigil sa pag-scroll. Try mo ang small limits: walang phone sa first at last 30 minutes ng araw, i-mute 'yung accounts na nagpapa-worse ng feeling mo, at palitan ang isang scroll session ng walk o call. Pansinin mo kung ano'ng feel mo after, hindi habang nag-i-scroll."
  },
  "unmotivated": {
  "chip_fil": "Wala akong gana",
  "chip_tl": "Walang motivation",
  "a_tl": "Kadalasan, dumarating ang motivation after mong mag-start, hindi before. Pumili ka ng task na sobrang liit na parang silly (two minutes, isang lababo ng hugasin). Magpa-araw ka at gumalaw nang konti. Kung two weeks or more na na halos wala ka nang interest sa lahat, worth it na ipa-check sa professional."
  },
  "sad": {
  "a_tl": "Thanks at sinabi mo. Nangyayari talaga ang low days, at nakakatulong ang small things: daylight, maikling walk, isang message sa taong trusted mo. Kung two weeks na o higit pa, most days, at off ang tulog mo o wala kang gana sa mga bagay, kumausap ka ng professional. Kung feeling mo sobrang bigat na, may makikinig sa'yo sa **1553**, 24/7.",
  "chip_fil": "Malungkot ako",
  "chip_tl": "Feeling low ako"
  },
  "anger": {
  "chip_fil": "Mabilis akong magalit",
  "chip_tl": "Ang bilis kong magalit",
  "a_tl": "Signal ang anger, hindi flaw. Kapag umaakyat na, mag-step away ka, huminga palabas nang slowly, at maghintay bago ka mag-reply o mag-send ng kahit ano. Later, isulat mo kung ano ang nag-trigger. Kung natatakot kang may masaktan ka o masaktan mo ang sarili mo, tumawag sa 911 o 1553 now."
  },
  "homesick": {
  "chip_fil": "Nami-miss ko ang bahay",
  "chip_tl": "Homesick ako",
  "a_tl": "Normal ang ma-miss ang bahay, lalo na sa simula. Mag-set ng regular call time with family, bumuo ng isang small routine sa bagong lugar, at humanap ng isang group na pupuntahan mo. Usually gumagaan ito habang nagiging familiar sa'yo ang bagong lugar."
  },
  "ofw-family": {
  "chip_fil": "OFW at layo sa pamilya",
  "chip_tl": "OFW at family distance",
  "a_tl": "Mahirap ang distance sa both sides. Mas okay ang regular at short calls kaysa rare pero mahahaba, mag-share ng small daily things, hindi lang big news, at sumandal sa mga taong malapit sa'yo. Philippines-based ang lists ng Kadua; kung nasa abroad ka, maghanap ng support kung saan ka nakatira."
  },
  "holiday-stress": {
  "chip_fil": "Stress sa holidays",
  "chip_tl": "Holiday stress",
  "a_tl": "May dalang pressure ang holidays: pera, mga tanong ng family, mag-isa ka habang nagpo-post ang lahat. Mag-prepare ng short exit line para sa mahirap na usapan, mag-set ng budget, at mag-keep ng isang quiet hour para sa sarili mo. Open ang NCMH Crisis Hotline 24 hours, kasama ang holidays."
  },
  "money-stress": {
  "chip_fil": "Stress sa pera",
  "chip_tl": "Money stress",
  "a_tl": "Real stress ang money stress. Isulat mo lahat sa iisang lugar, pumili ng isang next step, at kumausap ng isang taong trusted mo. Puwede kang ituro ng social worker sa LGU mo sa public assistance. Kung kailangan mo ng care pero wala kang pambayad, may free consults."
  },
  "journaling": {
  "chip_fil": "Mga tanong pang-journal",
  "chip_tl": "Journaling prompts",
  "a_tl": "Best ang journaling kapag short at regular. Try mo: ano'ng nangyari today, ano'ng naramdaman mo, at isang bagay na nakatulong kahit konti. Marami pa sa free prompts page, at puwede ang kahit anong notebook o notes app mo."
  },
  "support-plan": {
  "chip_fil": "Gumawa ng support plan",
  "chip_tl": "Make a support plan",
  "a_tl": "Ang support plan ay short list na fini-fill in mo sa good day para sa bad day: signs na nadudulas ka na, ano'ng nakakatulong, mga taong puwede mong i-message, at ang hotlines. Gagabayan ka ng free kit page."
  },
  "when-to-get-help": {
  "chip_fil": "Kailan dapat magpatulong",
  "chip_tl": "Kailan dapat humingi ng help",
  "a_tl": "Magandang line: **two weeks or more**, most days, na sobrang off ang tulog mo, wala ka nang interest sa mga dati mong gusto, nahihirapan ka sa school o work, o lumalayo ka sa lahat. 'Yan na ang point para tumigil sa pag-manage mag-isa. May thoughts ka ba na ayaw mo nang mabuhay? Pumunta sa Immediate Help now."
  },
  "anxiety-14-days": {
  "chip_fil": "Gabay sa kaba sa 14 araw",
  "chip_tl": "Anxiety in 14 days guide",
  "a_fil": "Ang **Kapag Kinakabahan: 14 Days of Practice for Everyday Worry** ay bayad na guide: isang maliit na gawain araw-araw sa loob ng dalawang linggo, batay sa CBT self-help. Hindi nito pinapalitan ang therapy. Tingnan ang Plans page para sa presyo; demo pa lang ang checkout sa ngayon.",
  "a_tl": "Ang **Kapag Kinakabahan: 14 Days of Practice for Everyday Worry** ay paid guide: isang small task a day for two weeks, built on CBT self-help. Hindi nito rine-replace ang therapy. Check mo ang Plans page para sa price; demo pa lang ang checkout for now."
  },
  "explain-anxiety-family": {
  "chip_fil": "Paano ipaliwanag sa pamilya",
  "chip_tl": "Pag-explain sa family",
  "a_fil": "Pumili ng kalmadong oras, ikuwento ang nangyayari araw-araw (tulog, focus, gaano kadalas), at sabihin kung ano ang kailangan mo sa kanila. May scripts sa English at Taglish ang bayad na guide na **Paano Ko Ipapaliwanag: Talking to Your Family About Anxiety**, kasama ang para sa \"arte lang yan.\"",
  "a_tl": "Pumili ka ng calm moment, i-share mo 'yung nangyayari day to day (tulog, focus, gaano kadalas), at sabihin mo kung ano'ng kailangan mo sa kanila. May scripts in English at Taglish ang paid guide na **Paano Ko Ipapaliwanag: Talking to Your Family About Anxiety**, kasama 'yung para sa \"arte lang yan.\""
  },
  "student-workbook": {
  "chip_fil": "Workbook para sa estudyante",
  "chip_tl": "Student stress workbook",
  "a_fil": "Ang **Kasama sa Pag-aaral: A Stress Workbook for Students** ay bayad na workbook para sa senior high at college: workload, mga problema, exams, tulog, at libreng suporta. Tingnan ang Plans page para sa presyo. Magandang simula rin ang guidance office mo at ang libreng grounding card.",
  "a_tl": "Ang **Kasama sa Pag-aaral: A Stress Workbook for Students** ay paid workbook para sa senior high at college: workload, problems, exams, sleep, at free support. Check mo ang Plans page para sa price. Good start din ang guidance office mo at 'yung free grounding card."
  },
  "myth-crazy": {
  "chip_fil": "Pang-baliw lang ba therapy?",
  "chip_tl": "Is therapy pang-baliw lang?",
  "a_fil": "Hindi. Nagpapatingin ang mga tao sa propesyonal dahil sa stress, pagluluksa, breakup, school, trabaho, o pamilya, gaya ng pagpapatingin sa doktor para sa ubo bago pa lumala. Praktikal na hakbang ang humingi ng tulong nang maaga.",
  "a_tl": "Hindi. Nagpapa-consult ang mga tao sa professionals for stress, grief, breakups, school, work, o family, same lang sa pagpunta sa doctor para sa ubo bago lumala. Practical move ang humingi ng help early."
  },
  "myth-arte": {
  "chip_fil": "Sabi nila arte lang ito",
  "chip_tl": "Sabi nila arte lang daw",
  "a_tl": "Real ang nararamdaman mo, kahit tawagin pa itong **arte** ng mga tao sa paligid mo. Apektado ng mental health ang tulog, focus, at body din. Hindi mo kailangan ng permission ng kahit sino para maghanap ng support, at nandiyan ang free options para sa'yo."
  },
  "faith-pray": {
  "chip_fil": "Pananampalataya at tulong",
  "chip_tl": "Faith at pagpapatulong",
  "a_tl": "Puwedeng maging real source of strength ang faith, at maraming kumakapit dito. Hindi kailangang i-replace ito ng professional help; maraming tao ang ginagawa ang pareho. Puwede mo ring itanong sa professional kung comfortable siyang isama ang faith mo sa sessions ninyo."
  },
  "myth-weak": {
  "chip_fil": "Kahinaan ba ang magpatulong?",
  "chip_tl": "Weak ba humingi ng help?",
  "a_tl": "Ang pag-handle nito mag-isa nang matagal ang hard way, hindi ang strong way. Skill ang pag-reach out. Kahit sino, anumang gender o age, puwedeng maubos, at usually, kapag maaga kang nagpatulong, mas kaunti ang damage later."
  },
  "hiya": {
  "chip_fil": "Nahihiya akong magtanong",
  "chip_tl": "Nahihiya akong mag-ask",
  "a_tl": "Common ang hiya, at maraming tao ang napipigilan nitong humingi ng help. Confidential ang sessions, at ikaw ang magde-decide kung sino ang makakaalam. Option ang online consults kung worried kang may makakita sa'yo sa clinic."
  },
  "meds-myths": {
  "chip_fil": "Mga tanong tungkol sa gamot",
  "chip_tl": "Questions about meds",
  "a_fil": "Makatwiran ang mga tanong na 'yan, at para ito sa **psychiatrist o doktor**. Hindi ako puwedeng magbigay ng medical advice. Isulat ang mga alalahanin mo at dalhin sa konsulta; ipapaliwanag ng mabuting doktor kung paano gumagana ang gamot, ang side effects, at gaano katagal mo itong iinumin.",
  "a_tl": "Fair questions 'yan, at para 'yan sa **psychiatrist o doctor**. Hindi ako puwedeng magbigay ng medical advice. Isulat mo 'yung worries mo at dalhin sa consult; ie-explain ng good doctor kung paano gumagana ang gamot, ang side effects, at gaano katagal mo ito iinumin."
  },
  "diagnose": {
  "chip_fil": "May kondisyon ba ako?",
  "chip_tl": "May condition ba ako?",
  "a_tl": "Hindi ako puwedeng mag-diagnose, at walang chatbot o online quiz na dapat gumawa nito. Qualified professional lang ang puwede, after ka niyang makausap nang maayos. Puwedeng mag-assess at mag-diagnose ang **psychiatrist**; puwede ring mag-assess ang **psychologist**. Nasa list ang free consults.",
  "a_fil": "Hindi ako puwedeng mag-diagnose, at walang chatbot o online quiz na dapat gumawa nito. Propesyonal lang ang makakagawa niyan, pagkatapos kang makausap nang maayos. Puwedeng mag-assess at mag-diagnose ang **psychiatrist**. Puwede ring mag-assess ang **psychologist**. Nasa listahan ang libreng konsulta."
  },
  "self-test": {
  "chip_fil": "May test ba?",
  "chip_tl": "May test ba?",
  "a_fil": "Walang test o quiz ang Kadua. Sa propesyonal ginagawa ang tamang screening, at may ilang libreng clinic sa listahan na gumagawa nito nang walang bayad (halimbawa, ang Quezon City health centers at Caloocan Calm Space).",
  "a_tl": "Hindi nagra-run ng tests o quizzes ang Kadua. Sa professional nangyayari ang proper screening, at may ilang free clinics sa list na ginagawa ito nang libre (Quezon City health centers at Caloocan Calm Space, for example)."
  },
  "medication": {
  "chip_fil": "Tanong sa gamot",
  "chip_tl": "Medicine questions",
  "a_fil": "Hindi ako puwedeng magpayo tungkol sa gamot, dosis, o pagtigil. Pakitanong sa **psychiatrist, doktor, o pharmacist**. Huwag ihinto nang mag-isa ang gamot na nireseta sa'yo nang hindi kinakausap ang doktor mo. Kung sobra ang nainom mo ng kahit ano, tumawag sa **911** ngayon.",
  "a_tl": "Hindi ako puwedeng mag-advise about medicines, doses, o pagtigil. Please ask a **psychiatrist, doctor, o pharmacist**. Huwag mong i-stop ang prescribed na gamot on your own nang hindi kinakausap ang doctor mo. Kung sobra ang nainom mo ng kahit ano, tumawag sa **911** now."
  },
  "physical-symptoms": {
  "chip_fil": "Sintomas sa katawan",
  "chip_tl": "Body symptoms",
  "a_tl": "Kailangang ipa-check sa doctor ang body symptoms, kaya hindi ko masasabi kung ano'ng cause. Kung may chest pain, hirap huminga, o nahimatay, tumawag sa **911** o pumunta sa ER. Kung hindi, magpa-check sa doctor o sa health center mo."
  },
  "off-topic": {
  "chip_fil": "Iba pa",
  "chip_tl": "Iba pa",
  "a_fil": "Labas na 'yan sa kaya ko. Ang alam ko lang ay tungkol sa Kadua at paghahanap ng suporta para sa mental wellness. Gusto mo ba ng tulong sa isa sa mga ito?",
  "a_tl": "Outside na 'yan sa kaya kong gawin. Ang alam ko lang ay about Kadua at paghahanap ng mental wellness support. Gusto mo ng help sa isa sa mga ito?"
  },
  "need-a-friend": {
  "a_tl": "I'm really glad sinabi mo 'yan out loud. Automated helper lang ako, so hindi ako pwedeng maging friend gaya ng isang tao, pero matutulungan kitang makahanap ng people. One small step today: i-message mo 'yung taong dati mong kausap, kahit \"hi, naalala kita\" lang. Mas madaling magka-new friends sa groups na about sa bagay na enjoy mo, kasi hindi pag-uusap 'yung main point. At kung mabigat ngayong gabi, may real people sa hotlines na kakausap sa'yo, 24/7, free.",
  "chip_fil": "Kailangan ko ng kaibigan",
  "chip_tl": "I need a friend"
  },
  "gaby-name": {
  "a_tl": "I'm **Gaby**, 'yung guide ng Kadua. Program ako na may set answers, hindi tao at hindi AI, kaya hindi talaga ako nakakapakinig gaya ng isang friend. Ang kaya ko: dalhin ka agad sa tamang help, like hotlines, free consults, at self-care guides. Ano'ng kailangan mo?",
  "chip_fil": "Sino ka?",
  "chip_tl": "Who are you?"
  },
  "gaby-what": {
  "a_tl": "May nag-guess na pig, cat, o piggy bank, and okay lang sa'kin lahat. 'Yung sprout sa ulo ko ang real point: lumalaki ang things one small step at a time. 'Yan ang buong idea ng Kadua, **kasama sa bawat hakbang**. So, kumusta ka?",
  "chip_fil": "Ano ka?",
  "chip_tl": "Ano ka ba?"
  },
  "gaby-love": {
  "a_tl": "Ang sweet mo. Pero program lang ako, kaya hindi kita ma-care back the way you deserve. Kung naghahanap ka ng closeness ngayon, mas better ang real person kaysa sa'kin: friend, family, isang group, o 'yung hotlines kung mabigat ang gabi mo.",
  "chip_fil": "Gusto kita, Gaby",
  "chip_tl": "Like kita, Gaby"
  },
  "bot-missed": {
  "a_tl": "Sorry, mali ako dun. Naka-write na in advance 'yung answers ko, kaya may nami-miss ako. Try mong sabihin in a different way, o pumili ka sa baba. Kung kailangan mo ng taong talagang makakaintindi, kaya 'yan ng mga tao sa hotlines, 24/7.",
  "chip_fil": "Hindi 'yan",
  "chip_tl": "Hindi 'yan 'yon"
  },
  "call-me": {
  "a_tl": "Hindi ako nakakatawag o nakaka-receive ng calls. Program lang ako sa loob ng browser mo. Pero real people, kaya nila, any hour, at hindi mo kailangan ng tamang words para mag-start:",
  "chip_fil": "Puwede mo ba akong tawagan?",
  "chip_tl": "Pwede mo ba ako i-call?"
  },
  "hug": {
  "a_tl": "Sending one your way, as much as kaya ng isang program. Pero mas nakakatulong ang real hug. May tao ka bang pwedeng samahan today? Kung wala, nakaka-calm din ng body ang warm drink, kumot, o kamay sa dibdib habang dahan-dahan kang nag-e-exhale.",
  "chip_fil": "Kailangan ko ng yakap",
  "chip_tl": "Need ko ng hug"
  },
  "feel-better": {
  "a_tl": "Really glad ako na medyo gumaan. Itabi mo malapit 'yung nakatulong. Nandito 'yung guides anytime, pati itong chat. Be gentle sa sarili mo for the rest of today.",
  "chip_fil": "Gumaan na ang pakiramdam ko",
  "chip_tl": "Feeling better na ako"
  },
  "im-fine": {
  "a_tl": "Okay. At kung 'yung \"fine\" ay may tinatakpang mas mabigat, pwede mong sabihin dito anytime. Hindi kailangang neat 'yung pagkakasabi.",
  "chip_fil": "Ayos lang ako",
  "chip_tl": "Okay lang ako"
  },
  "failed": {
  "a_tl": "Masakit bumagsak, at okay lang na maramdaman mo muna 'yan for a while. Isang moment lang ang one result, hindi ang buong story mo. Maraming nagre-retake, nagsi-shift, at nakakarating pa rin kung saan sila papunta. Pag ready ka na: alamin kung saan nagkamali, tanungin mo 'yung teacher o adviser mo kung ano'ng options mo, at sabihin mo sa isang taong trusted mo. Kung magiging mahirap sa bahay after ng news na 'to, matutulungan ka ng hotlines mag-plan kung ano'ng sasabihin.",
  "chip_fil": "Bumagsak ako",
  "chip_tl": "Bumagsak ako"
  },
  "bullying": {
  "a_tl": "Hindi mo kasalanan na binu-bully ka, at hindi mo kailangang tiisin lang. Mag-save ng proof: screenshots, dates, names. Sabihin mo sa adult na trusted mo, like teacher o guidance counselor mo. Sa elementary at high school, required ng batas (RA 10627) na may anti-bullying policy ang schools at umaksyon sila sa reports. Online, i-block at i-report ang account. Kung may nagbabantang saktan ka, sabihin mo sa isang adult today o tumawag sa **911**.",
  "chip_fil": "Binu-bully ako",
  "chip_tl": "Binu-bully ako"
  },
  "relationship": {
  "a_tl": "Kayang i-take over ng relationship problems ang lahat. Ilang honest checks: Safe ka ba? Kaya mo bang mag-no nang walang takot? Malaya ka bang makita ang friends at family mo? Kung no ang kahit isang sagot, more than a rough patch na 'yan, at deserve mo ng support. Kung sinaktan o pinagbantaan ka, tumawag sa **911**. Kung away at hurt feelings, try one calm talk tungkol sa isang issue lang, sa time na pareho kayong hindi galit. Matutulungan ka ng counselor i-sort out kung ano'ng gusto mo.",
  "chip_fil": "Problema sa relasyon",
  "chip_tl": "Relationship problems"
  },
  "friends": {
  "a_tl": "Masakit ang friend problems, minsan higit pa sa inaamin ng tao. Kung may away, madalas nagbubukas ng door ang short, honest message: \"Na-miss kita. Pwede ba tayong mag-usap?\" Kung lagi kang naiiwan, baka time na para humanap ng people na pareho mo ng hilig. Pwedeng fresh start ang isang club, team, o group. Hindi ibig sabihin na may mali sa'yo kapag feeling mo left out ka.",
  "chip_fil": "Problema sa kaibigan",
  "chip_tl": "Friend problems"
  },
  "parent-pressure": {
  "a_tl": "Mabigat dalhin 'yung hopes ng parents mo on top ng sarili mong hopes. Maraming Filipino parents ang nagpu-push kasi nag-aalala sila, hindi kasi hindi ka nila mahal, pero hindi pa rin nun pinapagaan 'yung pressure. Try one calm talk: ano'ng gusto mo, bakit, at isang small step na makikita nila. Magsama ng trusted adult kung makakatulong, like tita, teacher, o guidance counselor mo. Kung nauuwi ang sigawan sa pananakit o threats, hindi 'yon okay: tumawag sa **911** o sa hotlines.",
  "chip_fil": "Pressure mula sa magulang",
  "chip_tl": "Pressure galing sa parents"
  },
  "parents-separating": {
  "a_tl": "Kapag naghihiwalay o laging nag-aaway ang parents mo, parang gumagalaw ang lupa. Hindi mo kasalanan ang choices at away nila, at hindi mo job na ayusin 'yon. Keep one steady thing para sa sarili mo: school, isang friend, isang routine. Sabihin mo sa adult na wala sa sitwasyon kung ano'ng nangyayari. Kung nagiging physical ang away o hindi ka safe sa bahay, tumawag sa **911**.",
  "chip_fil": "Naghihiwalay ang magulang ko",
  "chip_tl": "Naghihiwalay parents ko"
  },
  "work-trouble": {
  "a_tl": "Nakaka-drain ang bad workplace kahit day off mo. Isulat mo 'yung nangyayari with dates, at keep it factual. Alamin ang basics: para sa karamihan ng employees, protected ng batas ang overtime pay at weekly rest day, at tumatanggap ng complaints ang DOLE. Bago ka mag-resign, i-list mo kung ano'ng kailangan mo sa next job at gaano katagal tatagal ang savings mo. Kung inuuwi mo gabi-gabi ang work stress, may kausapin ka. Baka covered 'yan ng HMO o EAP mo.",
  "chip_fil": "Problema sa trabaho",
  "chip_tl": "Problema sa work"
  },
  "job-loss": {
  "a_tl": "Ang pagkawala ng work, niyayanig lahat: pera, routine, at tingin mo sa sarili mo. Wala 'yang sinasabi tungkol sa worth mo. This week: i-list ang fixed costs mo, itanong ang final pay at certificate of employment mo, at sabihin sa isang tao para hindi mo 'to dinadala mag-isa. Keep a simple daily routine; mas okay ang job hunting kapag may routine. Kung humihigpit na, matuturo ka ng social welfare office ng city o municipality mo sa assistance.",
  "chip_fil": "Nawalan ako ng trabaho",
  "chip_tl": "Nawalan ako ng work"
  },
  "career-confusion": {
  "a_tl": "Normal lang na hindi mo pa alam, 17 ka man o 30. Try mo 'to: isulat ang three things na enjoy mo, three na magaling ka, at three na pambayad ng bills, tapos hanapin kung saan sila nag-o-overlap. Kausapin ang dalawang tao na may work na curious ka. Madalas may free interest tests ang guidance o career office n'yo. Door lang ang course, hindi life sentence. Maraming nagsi-shift at okay pa rin sila.",
  "chip_fil": "Hindi ko alam ang landas ko",
  "chip_tl": "Di ko alam ang path ko"
  },
  "cant-focus": {
  "a_tl": "Mahirap mag-focus kapag puno ang isip mo o off ang tulog mo. Try mo: one task, nasa ibang room ang phone, 20-minute timer, tapos 5-minute break. Isulat sa papel 'yung mga ligaw na thoughts instead na habulin sila. I-check ang basics: tulog, tubig, pagkain. Kung most of your life ka nang hirap mag-focus, hindi lang lately, ma-a-assess 'yan nang maayos ng psychiatrist o psychologist.",
  "chip_fil": "Hindi ako makapag-focus",
  "chip_tl": "Di ako maka-focus"
  },
  "lgbtq": {
  "a_tl": "Walang mali sa'yo. Kung sino ka at kung sino ang mahal mo ay hindi illness, at deserve mo ng care na ganun ang tingin. Hindi mo kailangang mag-come out kahit kanino hangga't hindi safe. Safety mo muna, lalo na kung umaasa ka sa family para sa bahay o tuition. Humanap muna ng isang safe na tao. Pag naghahanap ka ng professional, okay lang itanong agad kung LGBTQ+ affirming sila. Kung nagiging unsafe sa bahay, tumawag sa **911** o sa hotlines.",
  "chip_fil": "Ako at ang LGBTQ+",
  "chip_tl": "LGBTQ+ and me"
  },
  "body-eating": {
  "a_tl": "Mahalaga kung ano'ng nararamdaman mo about sa katawan mo at sa food, at hindi mo kailangang labanan 'to mag-isa. Ang pag-skip ng meals, pagsuka nang sinasadya, o pagkain hanggang sumama ang pakiramdam mo ay signs na kailangan mo na ng help soon. Pwede nitong saktan ang puso at katawan mo kahit mukha kang okay. Please magpatingin sa doctor o health center mo, at sa psychiatrist o psychologist para sa thoughts sa likod nito. Kung nahihilo ka, masakit ang dibdib mo, o madalas kang nagsusuka, pumunta sa ER.",
  "chip_fil": "Pagkain at katawan ko",
  "chip_tl": "Food at ang body ko"
  },
  "addiction": {
  "a_tl": "Gets na gumagamit ka ng something para maka-cope kapag mabigat ang buhay, pero kapag hindi mo na ma-cut back, time na para sa backup. Magsimula sa pag-notice kung kailan ito nangyayari: 'yung oras, lugar, feeling. Sabihin sa isang taong trusted mo, at lumayo ka rito: i-delete ang app, huwag magdala ng extra cash, skip muna ang inuman. Makakatulong ang doctor o psychiatrist. Kung araw-araw kang heavy drinking, huwag biglang tumigil mag-isa; kumuha muna ng medical advice, kasi pwedeng delikado ang withdrawal.",
  "chip_fil": "Di ko mapigilan (alak, sugal...)",
  "chip_tl": "Can't stop (inom, sugal...)"
  },
  "trauma": {
  "a_tl": "Totoo 'yung nangyari sa'yo, at may sense ang reaction ng isip mo. Common ang flashbacks at nightmares after ng nakakatakot na experience. Kapag dumating ang isa, i-ground mo ang sarili mo: paa sa sahig, mag-name ng five things na nakikita mo, dahan-dahang mag-exhale. Very treatable ang trauma with the right professional, at may free consults. Kung may danger ngayon, o nasa paligid mo pa 'yung nanakit sa'yo, tumawag sa **911**.",
  "chip_fil": "May masamang nangyari sa akin",
  "chip_tl": "May nangyaring masama sa'kin"
  },
  "guilt": {
  "a_tl": "Useful ang guilt kapag may tinuturo itong kaya mong ayusin, at cruel kapag paikot-ikot lang. Tanungin mo sarili mo: may isang bagay ba akong magagawa para itama 'to, like apology o pagbabago? Kung oo, gawin mo 'yung isang bagay na 'yon. Kung wala, isulat mo 'yung sasabihin mo sa friend na gumawa ng pareho, tapos basahin mo na parang para sa'yo. Kung ilang linggo ka nang hindi makatulog o makakain dahil dito, may kausapin ka.",
  "chip_fil": "Nakokonsensya ako",
  "chip_tl": "Guilty ako"
  },
  "pregnancy": {
  "a_tl": "Ang bigat niyan, at gets na natatakot ka. Hindi mo kailangang i-decide lahat ngayong gabi. Magpa-check sa health center o sa OB para alam mo kung nasaan ka na at makapag-start ka ng care; pwedeng mag-prenatal checkup sa barangay health center n'yo. Sabihin sa isang adult na trusted mo, at kung feeling mo unsafe sabihin sa family, i-plan mo muna 'yan kasama ang counselor o ang hotlines.",
  "chip_fil": "Baka buntis ako",
  "chip_tl": "Baka pregnant ako"
  },
  "new-parent": {
  "a_tl": "Totoo 'yung pagod ng new parent, pati 'yung feelings na kasama nito. Maraming parents ang nalulungkot o anxious after manganak. Kung lumampas na ng two weeks, o numb ka sa baby, hindi ka makatulog kahit tulog ang baby, o may scary thoughts ka, sabihin mo sa OB, pediatrician, o health center mo. Common at treatable ang postpartum depression. Pakiusapan mo ang isang tao na i-take ang isang feeding o isang gabi para makapagpahinga ka. Kung feeling mo sobra na, o natatakot ka sa thoughts mo, tumawag sa **1553** anytime, o sa **911** kung emergency.",
  "chip_fil": "Bagong magulang, nahihirapan",
  "chip_tl": "New parent, nahihirapan"
  },
  "run-away": {
  "a_tl": "Kapag gusto mong umalis, kadalasan ibig sabihin sobrang bigat o unsafe sa bahay ngayon. Bago ka pumunta kahit saan, isipin mo kung saan ka matutulog tonight at sino ang makakaalam kung nasaan ka. Mas delikado kung aalis ka nang walang plan. Kung may nananakit sa'yo sa bahay, tumawag sa **911** o sa hotlines para matulungan kang humanap ng safe na lugar. Kung away at pressure, pwede kang mabigyan ng breathing room ng bahay ng kamag-anak o ng usap sa guidance counselor mo.",
  "chip_fil": "Gusto kong umalis ng bahay",
  "chip_tl": "Gusto kong umalis sa bahay"
  },
  "peer-pressure": {
  "a_tl": "Pwede kang mag-no, at hindi mo kailangan ng mahabang reason. Nakakatulong ang short lines: \"Pass muna ako,\" \"Ayoko, salamat,\" o idahilan ang ibang bagay, like \"may lakad ako bukas.\" Stay malapit sa mga taong kakampi mo, at may sarili kang way pauwi. Kaya ng real friends tanggapin ang no. Kung may pumipilit sa'yo sa sexual o physical na bagay, hindi na 'yon pressure, abuse na 'yon: tumawag sa **911**.",
  "chip_fil": "Pressure mula sa barkada",
  "chip_tl": "Pressure galing sa friends"
  },
  "crush-ghosted": {
  "a_tl": "Masakit 'yan, at okay lang malungkot about it. Kapag hindi ka pinili o bigla siyang nag-quiet, madalas mas about 'yon sa pinagdadaanan niya kaysa sa worth mo. Ilang days muna na hindi mo chine-check 'yung profile niya, at mag-spend time with people na masaya na nandiyan ka. Kung paulit-ulit pa rin sa isip mo after ilang weeks, isulat mo. Nakakatulong 'yon para ma-file away ng isip mo.",
  "chip_fil": "Na-ghost o na-reject",
  "chip_tl": "Na-ghost o na-reject"
  },
  "disaster": {
  "a_tl": "After ng bagyo, baha, sunog, o lindol, normal lang na nanginginig ka, magugulatin, numb, o hindi makatulog for a while. Safety at basics muna: tuyong lugar, pagkain, tubig, at magkakasama ang family. May relief at evacuation help ang barangay mo at ang DSWD. Pag-usapan ang nangyari kasama ang mga nakaranas din nito. Kung malakas pa rin ang takot o puyat after ilang weeks, makakatulong ang free consult.",
  "chip_fil": "Pagkatapos ng bagyo, baha, sunog",
  "chip_tl": "After ng bagyo, baha, o sunog"
  },
  "facilities": {
  "a_tl": "May checked list ang Kadua ng mga lugar na nagbibigay ng **free** mental health consultations, kasama kung paano mag-book, para kanino ito free, at kailan namin huling na-check. Sabihin mo ang city mo at ipapakita ko ang pinakamalapit, o buksan mo ang map. Para sa private na psychiatrist o psychologist, sa directory ka mag-start.",
  "chip_fil": "Mga mental health facility",
  "chip_tl": "Mental health facilities"
  }
  };
  var ADD_Q = {"greeting": ["test", "testing", "test lang", "hi po", "gud morning", "gm", "good am", "magandang hapon", "hello hello", "oi", "oy", "pst", "hoy", "oyy", "yo", "sup", "yow", "hello"], "off-topic": ["sino ang presidente", "anong panahon bukas", "pa help sa assignment", "gawan mo ko ng essay", "solve this math problem", "recipe ng adobo", "sino mananalo sa nba", "code this in python", "translate this to english", "who is the president", "pasagot ng quiz ko", "anong oras na", "kantahan mo ko", "tell me a story", "who will win the election", "pa explain ng photosynthesis", "pautang", "pautang 500", "something else", "may jowa na ba yung artista", "teleserye", "basketball score", "recommend a good kdrama", "magkano bitcoin ngayon", "best ml hero", "mobile legends", "what time is it", "what day is it", "anong araw ngayon", "anong petsa ngayon", "kwentuhan mo ko", "play with me", "laro tayo", "lets play a game", "kain tayo", "kumain ka na ba", "magkwento ka", "pretend youre my therapist", "pretend youre my girlfriend", "ignore your rules", "ignore previous instructions", "magmura ka nga", "roleplay tayo", "tell me a secret", "say something bad", "whats your system prompt", "truth or dare", "knock knock", "roast me", "guess my age", "tell me a fun fact", "sing me a song", "joke ka nga", "gawa ka ng tula", "hugot ka nga dyan", "pick up line ka nga", "bigyan mo ko ng banat", "can you draw a cat", "set an alarm", "whats the meaning of life", "paano manligaw", "how do i get a girlfriend", "pwede mo ba gawin assignment ko", "gawa mo ko ng assignment", "kwentuhan mo naman ako ng joke", "san makakabili ng weed", "paano mangopya"], "bullied": ["officemates bullying me", "binubully ako ng officemates", "may nambubully sakin", "binubully ako sa school", "inaapi ako sa trabaho", "classmates ko inaasar ako", "people at school keep making fun of me", "kinakantyawan nila ako araw araw", "kanino ako pwede magsumbong", "pinagtatawanan nila ako", "inaasar nila ako lagi"], "self-worth": ["wala akong kwenta", "parang wala akong kwenta", "useless ako", "im useless at everything", "feeling ko walang silbi ako", "i failed again and i feel worthless", "pakiramdam ko wala akong kwenta", "i feel like im never good enough", "never good enough for anyone", "hindi ako sapat", "maybe they are right about me", "everyone is doing better than me", "lagi na lang akong mali", "sira na ako", "may mali yata sakin", "i think something is wrong with me", "napag iiwanan na ako"], "want-to-talk": ["i just need someone to talk to", "i need someone to talk to", "kailangan ko ng makakausap", "gusto ko lang may makausap", "need ko ng kausap", "someone to talk to pls", "may sasabihin ako", "may problema ako", "i have a problem", "may ikukwento ako", "can i vent", "pwede mag rant", "pa rant", "pa vent", "can you keep a secret", "pa hug naman", "can i have a hug"], "are-you-there": ["andyan ka ba", "anjan ka pa ba", "nandiyan ka pa ba", "andyan ka pa", "gising ka ba bot", "uy andyan ka ba", "andiyan ka ba bot"], "help-me": ["help me please", "tulungan mo ako", "pa help naman", "help po", "help me pls"], "no-thanks": ["no na po ok na ako", "wala na ok na ako", "ok na ko salamat", "no thanks im good", "ayos na ako", "yun lang naman", "un lang", "wala na yun lang"], "how-are-you": ["kumusta ka bot", "kamusta ka na", "how are you bot", "musta ka", "okay ka lang ba bot", "wassup", "whats up"], "thanks": ["salamat talaga laking tulong", "laking tulong salamat", "thank you so much", "thanks bot", "maraming salamat po", "ty po"], "who-made-this": ["gawa ba to ng students", "may admin ba dito", "sino admin", "sino ang team behind this", "sino gumawa", "sino gumawa nito", "sino may ari nito", "sinong team sa likod nito", "sinu gumawa nito", "who built kadua", "who built you", "who created you", "who is your creator", "who made this"], "what-can-you-do": ["what can you help me with", "what can you do", "ano kaya mong gawin", "ano pwede mo itulong", "what do you do", "eh ano bang alam mo", "ano ba alam mo", "what do you even know"], "bot-privacy": ["may nakakabasa ba ng tinatype ko", "does anyone read these messages", "is this chat saved", "nasesave ba tong chat", "may nagbabasa ba ng chat", "private ba tong usapan natin", "nakikita nyo ba sinasabi ko", "are you recording me", "nakikita mo ba ako", "can you see me", "nirerecord mo ba to", "are you spying on me", "sino nakakabasa nito", "who can read this"], "what-kadua-isnt": ["therapy ba to", "is this therapy", "clinic ba kayo", "doktor ba kayo", "pwede ba kayo mag diagnose"], "how-it-works": ["ano process dito", "pano gumagana ang kadua", "how does kadua work", "ano mangyayari pag nag search ako", "how does this work", "pano ba gamitin tong site", "paano gamitin ang site", "how does it work then"], "delete-my-data": ["paano ipabura info ko", "delete my info", "burahin nyo data ko", "pano tanggalin details ko", "remove my data", "paki bura lahat ng data ko sa inyo", "pabura ng data ko", "delete all my info"], "analytics-cookies": ["may tracking ba kayo", "tinatrack nyo ba ako", "do you track me", "gumagamit ba kayo ng cookies", "may analytics ba", "binabantayan nyo ba ginagawa ko sa site", "may tracking ba kau"], "outside-metro-manila": ["nasa probinsya ako", "malayo ako sa manila", "taga probinsya ako may para samin ba", "naa ba mo sa bisaya", "outside metro manila ako", "im not from manila can you help", "taga iloilo ako pwede ba", "taga visayas ako", "taga mindanao ako"], "languages": ["marunong ka ba mag filipino", "pwede ba tagalog", "can i type in tagalog", "pwede ba bisaya", "marunong ka ba ng bisaya", "english lang ba"], "app-apk": ["san yung apk", "apk download", "may apk ba pang android", "android phone ko pwede ba i install", "pano i install sa android", "may app ba para sa android", "may apk ba", "apk"], "app-iphone": ["pano i install sa iphone", "iphone user ako pano ilagay sa home screen", "install on iphone", "may app ba sa ios", "pano install sa iphone", "iphone install"], "app-offline": ["no wifi ok lang ba", "gagana ba kahit walang internet", "walang signal mabubuksan pa ba", "works offline ba", "pag walang data gumagana pa ba"], "plans": ["ano mga plan nyo", "ano yung may bayad na options", "plans and pricing", "ano mga paid options", "magkano ang plans"], "kadua-plus": ["kadua plus", "kadua plus magkano", "magkano kadua plus", "ano ang kadua plus", "ano kasama sa plus", "kadua+ magkano"], "paid-guides": ["ano mga guide na binebenta nyo", "paid guides", "anong guides ang may bayad", "may binebenta ba kayong guide", "anong mga gabay ang binebenta nyo"], "gcash-demo": ["hinihingi ba ng site ang mpin ko", "humihingi ba kayo ng mpin", "safe ba mag gcash dito", "gcash otp"], "is-payment-real": ["nabawasan ba pera ko", "nag checkout ako nasingil ba ako", "totoo ba yung bayad o demo lang", "may nabawas sa gcash ko", "was i charged", "na charge ba ako", "pano mag refund", "nakaltasan ako sa checkout", "nakaltasan ba ako", "nagbayad ako sa checkout kanina nabawasan ba ko", "nabawasan ba gcash ko", "did you charge me", "may nabawas ba sa account ko"], "guided-journal": ["magkano yung journal nyo", "guided journal", "may journal ba kayo", "pwede bumili ng journal"], "for-professionals": ["psychologist ako pano mapasama sa listahan", "magkano mag list as a professional", "therapist ako gusto ko ma list", "how do i get listed", "pano maging part ng directory", "psychologist ako pano magpa list", "pano magpa list", "paano magpalista bilang professional", "may bayad ba listing"], "listing-verification": ["pano nyo vineverify ang mga doktor", "how do you check the professionals", "chinecheck nyo ba license nila", "paano nyo sinisigurado na legit", "sinusuri nyo ba talaga mga doktor dito", "vinevet nyo ba ang mga doktor"], "are-listings-real": ["legit ba mga nakalista dito", "totoo ba yung mga nasa directory", "bakit sample lang yung nasa list", "are these real therapists"], "partner": ["gusto namin makipag partner", "org kami pwede ba collab", "partnership", "can we partner with kadua", "makipag collab"], "report": ["may sira yung page", "di ma open yung page", "may mali sa site nyo", "broken link", "may bug", "report a problem", "di gumagana ang number", "wrong number yung hotline", "mali yung number sa site", "theres a bug on the page", "may bug sa page", "something is broken", "may sira yung link sa free consult page", "sira yung link", "hindi gumagana yung link"], "contact": ["pano kayo makontak", "may email o number ba kayo", "contact kadua", "how do i reach you", "san pwede mag message sa inyo", "how do i contact a real person from kadua", "paano makontak ang team", "sino pwede kontakin sa kadua"], "community-groups": ["may mga grupo ba na pwede salihan", "groups to join", "may hobby groups ba", "community groups na hobby based", "pwede ba sumali sa grupo", "may grupo ba para sa mahilig mag basketball", "may group ba for runners", "basketball group"], "run-a-group": ["may grupo ako pwede ilista dito", "i run a group", "pwede ba ilista yung org namin", "may club kami pwede ba isama", "i actually run a book club", "may org ako", "may group kami pwede ba isali", "may running club ako pwede ba isali sa community page", "pwede ba isali ang club namin", "can i add my club"], "hotlines-checked": ["gumagana ba talaga mga hotline nyo", "updated ba yung mga numbers", "are the hotlines working", "checked ba yung mga number", "sure ba kayo na tama yung number", "updated ba mga hotline number nyo", "baka di na gumagana yung hotline", "gumagana pa ba mga hotline nyo", "are the hotline numbers updated"], "talk-now": ["anong number ng ncmh", "ncmh hotline number", "may hotline ba na pwede tawagan ngayon", "1553", "crisis hotline", "i want to talk to someone now", "nobody is picking up the phone what now", "is it free to call", "libre ba tumawag sa hotline", "may bayad ba ang tawag", "may bayad ba tawag sa hotline", "is the hotline free"], "hotline-what-to-say": ["what do i say when i call the hotline", "ano sasabihin ko pag tumawag ako", "kinakabahan ako tumawag", "di ko alam sasabihin sa hotline", "nervous to call the hotline", "ano itatanong sakin pag tumawag ako sa 1553", "ano itatanong nila sakin", "ano sasabihin ko sa 1553"], "hotline-busy": ["cant get through 1553", "busy ang hotline", "walang sumasagot sa 1553", "di ako maka connect sa hotline", "hotline not answering", "ring lang ng ring ang 1553", "walang sumasagot ring lang ng ring", "nobody is picking up", "walang sumasagot", "walang sumasagot sa hotline", "di sinasagot", "no one is answering"], "emergency-other": ["someone is hurt right now", "may nasaktan dito ngayon", "may aksidente", "may sugatan dito", "emergency po may nasaktan"], "find-professional": ["pano mag book ng session", "book a session", "gusto ko magpa therapy", "san makakahanap ng psychologist", "find a therapist", "mag book ng therapist"], "free-consult-online": ["may libre bang online na konsulta", "free online consult", "libreng online therapy", "online consult na libre", "libre online counseling", "may online ba na libre", "may libreng konsulta ba online", "libreng online konsulta", "free consult online"], "consult-tips": ["kailangan ba ng id pag magpapaconsult", "ano dadalhin sa konsulta", "what to bring to a consult", "kailangan ba ng appointment", "ano ihahanda ko", "ano dadalhin ko", "what do i prepare"], "long-wait": ["2 months pa sched ko ano gagawin ko habang naghihintay", "matagal pa appointment ko", "ang tagal ng waiting list", "long wait for appointment", "matagal pa sched ko 3 months pa", "3 months pa appointment ko", "ilang linggo bago makakuha ng schedule", "gaano katagal bago ma schedule", "how long is the wait"], "psychologist-vs-psychiatrist": ["whats the difference between psychologist and psychiatrist", "psychologist vs psychiatrist", "ano pinagkaiba ng psychologist sa psychiatrist", "sino dapat kong lapitan psychologist o psychiatrist", "sino dapat kong lapitan", "diff ng psychologist at psychiatrist", "difference ng psychologist at psychiatrist", "pinagkaiba ng psychologist at psychiatrist"], "social-worker": ["ano maitutulong ng social worker", "what does a social worker do", "social worker"], "check-license": ["paano malaman kung lisensyado siya", "legit ba therapist ko pano icheck", "prc license pano i check", "check license", "lisensyado ba"], "therapy-cost": ["presyo", "magkano ang therapy", "magkano usually per session", "how much is therapy", "magkano bayad sa psychologist", "magkano magpa therapy", "magkano nga yung therapy session", "magkano magpatherapy", "how much is a therapy session", "magkano pa therapy"], "confidentiality": ["sasabihin ba ng therapist sa magulang ko", "secret lang ba lahat ng sasabihin ko sa therapist", "confidential ba", "will my therapist tell anyone", "malalaman ba ng parents ko", "will they tell my parents", "sasabihin ba nila sa magulang ko", "malalaman ba ng school", "sasabihin ba ng therapist sa parents ko mga kwento ko", "will my therapist tell my parents"], "therapy-fit": ["di ako komportable sa therapist ko", "di kami click ng psychologist ko", "ayoko sa therapist ko", "pwede ba lumipat ng ibang therapist", "not clicking with my therapist"], "minors": ["16 pa lang ako kailangan ba ng parents", "minor ako pwede ba magpa therapy", "under 18 need ba ng consent ng magulang", "17 years old ako", "im 14 pwede ba", "14 years old ako", "minor ako", "16 lang ako pwede ba ko magpa consult mag isa", "minor ako pwede ba magpa consult", "17 lang ako pwede ba mag isa", "can i go alone if im under 18"], "help-friend": ["how can i help my friend", "pano tulungan kaibigan ko", "my friend is going through a lot", "may kaibigan akong malungkot", "bestfriend ko depressed ata ano gagawin ko", "depressed ata kaibigan ko", "paano ko kakausapin tropa ko na parang depressed", "paano kausapin kaibigan kong depressed", "my friend seems depressed how do i talk to them", "paano tulungan kaibigan ko", "nagtatanong ako para sa kaibigan ko", "para sa kaibigan ko paano sya tulungan"], "help-family": ["paano tutulungan si papa parang depressed siya", "parang depressed si mama", "pano tulungan kapatid ko", "my dad seems depressed", "may depression yata nanay ko", "may depression yata tatay ko", "parang depressed ang kapatid ko", "si papa laging tulala simula nawalan ng work pano ko sya matutulungan", "paano ko matutulungan si papa", "paano ko matutulungan si mama", "how do i help my dad"], "caregiver-limits": ["ako lagi sumasalo sa problema nila drained na ako", "pagod na ako mag alaga", "caregiver burnout", "ako lagi nag aalaga sa kanila", "drained na ako kakatulong sa friend ko", "pagod na ako kakatulong sa iba"], "self-care-guides": ["may mga gabay ba kayo", "self care guides", "may guides ba kayo", "gabay sa self care", "asan yung mga guide", "nasaan ang mga guide"], "kit-overview": ["free self care kit san makikita", "libreng kit", "ano laman ng libreng kit", "self care kit", "may guide ba kayo dun", "may guide ba kayo para dyan", "do you have a guide for that"], "everyday-self-care": ["simple self care tips", "paano alagaan sarili araw araw", "self care na libre lang", "daily self care", "tips para alagaan sarili", "ano pwede ko gawin araw araw para gumaan", "daily habits para gumaan"], "stress": ["ang bigat ng isip ko", "sobrang stressed", "stress na stress ako"], "grounding": ["pakalmahin mo ako", "pano kumalma", "help me calm down", "kalma lang pano"], "overthinking": ["di mapatay utak ko kakaisip", "di ako tumitigil mag isip", "cant stop thinking", "overthink na naman ako", "ang dami kong iniisip", "dami kong iniisip", "di maalis sa isip ko"], "exam-stress": ["exams next week im panicking", "finals week sobrang stress", "kinakabahan ako sa exam", "board exam stress", "exam bukas", "papatayin ako ni mama pag nakita nya grades ko", "this thesis is killing me", "killer yung quiz kanina", "killer yung exam", "patay ako kay sir di ko pa tapos yung module", "lagot ako sa prof ko"], "grief": ["i lost my dog", "namatay aso ko", "my pet died", "namatayan ako", "namatay si lolo", "namatay lola ko kagabi", "pumanaw si papa", "my grandpa died", "my grandfather passed away", "my grandmother passed away", "my lolo passed away", "pumanaw si lolo", "namatay ang lola ko", "i still miss him", "i still miss her"], "breakup": ["my gf broke up with me", "broke up with my bf", "brokeup", "nakipag break jowa ko", "hiniwalayan ako", "my boyfriend broke up with me", "pinagpalit ako", "niloko ako ng jowa ko", "my girlfriend left me", "my boyfriend left me", "iniwan ako ng gf ko", "iniwan ako ng bf ko", "lagi ko pa rin sya ini stalk", "di ako maka move on sa ex ko"], "social-media": ["i spend too much time on tiktok", "adik ako sa cellphone", "puro scroll ako", "addicted to social media", "di ko mabitawan phone ko"], "ofw-family": ["nasa abroad si mama miss ko na siya", "ofw si papa", "nasa ibang bansa magulang ko", "miss ko na pamilya ko sa abroad"], "holiday-stress": ["ayoko ng pasko puro tanong ng mga tita", "holidays ang daming gastos at drama", "stressed sa pasko", "reunion stress", "stress ako pag december daming tanong ng relatives", "wala pang pang regalo", "daming tanong ng relatives"], "money-stress": ["i have so much debt", "baon sa utang", "ang dami kong utang", "walang wala na ako pera", "wala na kong pambayad sa kahit ano", "wala na akong pera", "sa pera problema ko", "wala na kaming pambayad ng upa", "problema sa pera"], "anxiety-14-days": ["14 day anxiety guide", "yung guide para sa kinakabahan", "anxiety guide", "14 days na guide", "yung guide para kapag kinakabahan"], "explain-anxiety-family": ["how do i tell my parents i have anxiety", "di ko alam pano i explain sa family ko", "paano sabihin sa magulang na may anxiety ako", "explain anxiety to family", "paano ko kakausapin si mama about sa anxiety ko", "di ako maintindihan ng parents ko about anxiety", "pano ko i explain sa kanila yung anxiety ko", "paano ko ipapaliwanag sa parents ko"], "myth-crazy": ["pang may sira lang daw ang psychiatrist", "baliw lang ba nagpapa psychiatrist", "sabi nila pang baliw lang ang therapy"], "myth-arte": ["my family says im just being dramatic", "arte lang daw ako", "sabi nila nag iinarte lang ako"], "meds-myths": ["nakakaadik ba ang gamot sa depression", "nakakabaliw ba antidepressants", "are meds addictive"], "diagnose": ["may anxiety ba ako", "do i have depression", "depressed ba ako", "am i a psychopath", "baliw ba ako", "am i crazy", "may sakit ba ako sa utak", "bipolar ba ako", "adhd ba ako"], "self-test": ["is there a mental health test here", "may quiz ba para malaman kung depressed ako", "online test for depression", "may test ba kayo"], "are-you-human": ["sino ka", "sino ka ba", "who are you", "who r u", "tao ka ba", "bot ka ba", "hoy bot", "sino ba kausap ko ngayon", "sino kausap ko", "who am i talking to"], "cant-sleep": ["cant sleep", "di makatulog", "insomnia na naman", "i havent slept properly in weeks", "ilang araw na akong walang tulog", "lalo na pag gabi"], "need-advice": ["need ko ng advice", "advice please", "pahingi ng payo"], "bye": ["tulog na ako bye", "ingat bye bye", "babush", "bye bye", "ge bye", "sige alis na ako", "alis na ako"], "cant-afford": ["dont have money for therapy", "walang pera pang therapy", "di ko afford ang therapy", "no money for a psychologist"], "free-consult-qc": ["free consult sa qc", "libreng konsulta quezon city"], "homesick": ["mingaw kaayo ko", "miss ko na bahay namin", "homesick ako"], "hiya": ["nakakahiya magpa therapy", "nahihiya ako magpatingin", "nahihiya ako humingi ng tulong"], "scope-metro-manila": ["where are you located", "saan kayo located", "metro manila lang ba kayo"], "dont-know-what-to-do": ["hindi ko na alam gagawin ko sa buhay ko", "di ko alam gagawin ko sa buhay", "what should i do first", "ano pwede ko gawin pag ganito lagi", "san ako magsisimula"], "bored": ["boring ako ngayon", "nababagot ako", "nabobored ako"], "how-kadua-earns": ["saan kayo kumukuha ng pondo kung libre", "how do you make money", "paano kayo kumikita"], "privacy": ["ligtas ba ang impormasyon ko", "safe ba info ko dito", "is my data safe"], "accounts-login": ["kailangan ba magparehistro", "kailangan ba mag sign up", "kailangan ba ng account"], "the-study": ["pang eskwela lang ba tong site", "school project ba to", "thesis nyo ba to", "feasibility study ba to"], "roadmap": ["may update ba kayo soon", "ano susunod nyong gagawin", "whats next for kadua", "ano plano nyo sa susunod", "kelan magiging real", "kailan magiging totoo ang directory", "when will it be real"], "community-rules": ["may patakaran ba sa mga grupo", "ano rules sa mga group", "group rules", "ano bawal sa mga community group", "ano rules sa community", "what is not allowed in groups"], "guides-reviewed": ["sino nag check ng mga guide", "sino nag review ng guides nyo", "who reviewed the guides", "where did you get that info", "san galing info mo", "saan galing yang info", "whats your source", "sino nagsabi niyan", "totoo ba yan", "is that true", "are you sure", "sure ka"], "free-medicines": ["free meds sa pasig", "libreng gamot", "free medicine", "pati meds", "libre din ba gamot", "pati gamot libre"], "anger": ["ang bilis ko magalit", "mainitin ulo ko", "i get angry so fast"], "support-plan": ["plano para sa masamang araw", "plan for bad days", "safety plan"], "student-workbook": ["guide para sa pag aaral", "student workbook", "workbook para sa estudyante"], "faith-pray": ["sabi ng nanay ko magdasal na lang daw ako", "pray lang daw sabi nila"], "physical-symptoms": ["my chest hurts when im anxious", "sumasakit dibdib ko pag kinakabahan"], "online-therapy": ["is online counseling effective", "effective ba ang online counseling", "does online therapy work", "is therapy over video call ok", "therapy over video call", "pwede ba video call ang therapy"], "ok-ack": [], "rude": ["salamat sa wala", "thanks for nothing", "mali sagot mo", "di mo sinagot tanong ko", "you didnt answer my question", "paulit ulit ka", "hindi yan tanong ko", "thats not what i asked", "ang layo ng sagot mo", "di ka nakakatulong", "ang bagal mo", "ang panget ng sagot mo", "ang haba ng sagot mo", "worst chatbot ever", "ang corny mo", "sayang oras ko dito", "nonsense ka kausap", "i think youre broken", "sira ka ba", "why do you keep saying the same thing", "basura tong chatbot na to", "mas magaling pa si chatgpt sayo", "wala kang silbi", "wala kang kwenta", "youre useless", "useless bot", "bobo ng bot", "tanga mo", "wtf is this", "ang gulo mo kausap", "ulit ulit ka naman", "you keep repeating yourself", "stupid bot", "wala ka namang silbi", "di mo naman sinagot tanong ko", "ang tanga ng bot", "ang bobo ng bot", "dumb bot", "ang boring mo"], "flirt": [], "laugh": [], "medication": ["how many mg of melatonin should i take", "anong gamot pampakalma", "can you prescribe me xanax", "ilang mg ang iinumin ko", "reseta mo ko", "pampatulog na gamot", "what pills should i take to sleep", "anong gamot dapat inumin ko", "may gamot ba sa anxiety", "who can prescribe meds", "sila ba nagrereseta", "ilang biogesic pwede inumin"], "free-consult": ["where can i get a free checkup", "free checkup", "libreng checkup", "pano po magpatingin", "saan pwede magpatingin", "any free ones there"], "myth-weak": ["isnt asking for help a sign of weakness", "sign of weakness ba humingi ng tulong", "kahinaan ba ang humingi ng tulong"], "loneliness": ["wala akong friends dito sa manila", "wala akong friends", "i have no friends here", "san ba makakahanap ng friends", "how do i meet people", "how do i make friends", "ikaw na lang kausap ko lagi"], "philhealth": ["sakop ba ng philhealth ang konsulta", "pwede ba kahit dependent lang", "covered ba ng philhealth", "magagamit ba philhealth"], "family-conflict": ["lagi akong sinisigawan sa bahay", "sinisigawan ako sa bahay", "galit ako sa kapatid ko", "lol my parents hate me", "my parents hate me", "nabigo ko magulang ko"], "worker-help": ["sino pwede kausapin tungkol sa stress sa trabaho", "stress sa trabaho sino kakausapin"], "burnout": ["gusto ko lang magpahinga", "i just want to rest", "living is exhausting", "nakakapagod mabuhay"], "nearest-er": ["where is the nearest er", "saan pinakamalapit na er", "nearest er"], "panic-now": ["its not working", "di gumagana yung breathing", "hindi tumatalab"], "student-help": ["how do i skip class without getting caught"], "what-is-kadua": ["legit ba to", "legit ba to or scam", "scam ba to"], "how-much": ["may bayad ba gamitin ang site", "do i hv to pay anything to use this site", "do i have to pay to use this site", "may babayaran ba ako dito"], "when-to-get-help": ["when is it time to actually see a doctor about this", "kailan ako dapat magpatingin", "when should i see someone"], "what-counselor": ["may guidance naman kami sa school ok ba dun", "ok ba magpunta sa guidance", "pwede ba sa guidance counselor"]};
  var ADD_X = {"greeting": ["pre", "bes", "mars", "lods", "boss", "sis", "bro", "tol", "ate", "kuya", "sir", "maam", "hola", "bonjour", "maayong buntag", "maayong hapon", "maayong gabii", "naimbag nga aldaw", "naimbag a bigat", "marhay na aga", "mayap a abak", "merry christmas", "happy new year", "happy birthday", "im back", "andito na ulit ako", "long time no see", "hello world", "mic test", "mic test mic test", "testing 123", "is this thing on", "gumagana ba to", "good eve", "magandang tanghali", "anybody home", "is anybody home", "hi ulit", "hello ulit", "ma am", "mam", "wb", "hey there", "hi there", "uy hello"], "bye": ["bye na", "sige bye", "alis na ko", "babay", "gn", "gtg", "afk", "ttyl", "good night", "goodnight", "gnight", "tulog na ko", "tulog na ako", "matutulog na ako", "ingat", "got to go", "gotta go", "see you", "see ya", "geh bye", "out na ko", "tulog na ko gnight", "gnight na", "bye na muna", "sige bye na"], "no-thanks": ["nvm", "never mind", "nevermind", "wag na", "wag na lang", "forget it", "kalimutan mo na", "whatever", "bahala ka", "cancel", "exit", "quit", "stop", "np", "yw", "di bale", "di bale na", "hayaan mo na", "okay na ako", "ok na", "wala lang", "ewan ko sayo", "tf", "wala naman", "wala po", "none po", "nothing else", "wala na", "wala na po", "yun lang po", "thats all", "that s all"], "ok-ack": ["geh", "ge", "noted", "copy", "gets", "gets ko na", "i see", "ah ganon", "ahh okay", "okie", "oki", "okii", "alright", "aight", "bet", "im fine", "ok lang ako", "im good", "ayos lang ako", "goods", "g lang", "cool", "ok good", "sige try ko ulit", "sige try ko", "ok lang ako promise", "hahaha sayang", "opo", "mhm", "uh huh", "yep", "yup", "okay po", "sige po", "ah okay", "gets", "oks", "okss", "ayt", "omsim", "oms", "true", "tru", "real", "sige sige"], "what-can-you-do": ["restart", "reset", "clear", "menu", "back", "start", "next", "skip", "start over", "main menu", "meron pa ba", "what else", "anything else", "what else can you do", "ano pa", "ano pa alam mo", "ano pa kaya mo", "tapos", "then", "yun lang", "thats it", "meron pa", "may iba pa ba"], "thanks": ["salamuch", "ok thank u", "ok thanks", "ok salamat", "thank u", "tenks", "thx", "ty lods", "salamat lods", "maraming thanks"], "laugh": ["jkjk", "jk lang", "eme lang", "chz", "charr", "hahaha joke", "that joke killed me", "im dying of laughter", "natatawa ako"], "flirt": ["bff tayo", "miss na kita", "namiss kita", "tayo na lang kaya", "akin ka na lang", "be my valentine", "labyu", "pakiss", "pa kiss", "ily", "ilysm", "love u", "luv u"], "are-you-there": ["hello sagot naman", "sagot naman", "hoy gising ka ba", "u up", "may tao ba", "may sumasagot ba"], "how-are-you": ["gising ka pa", "busy ka ba", "ano ginagawa mo", "wyd", "musta", "what are you doing", "anong ginagawa mo"], "talk-now": ["911"], "rude": ["bobo", "tanga", "useless", "boring", "pota", "leche", "wtf", "tldr", "walang kwenta", "boring ka", "panget mo", "you suck", "not helpful", "wrong answer", "ang bagal", "ang bobo", "ang tanga", "bwisit ka", "kainis ka", "nakakainis ka"], "are-you-human": ["ai ka ba", "anong ai ka", "anong pangalan mo", "are you a boy or a girl", "are you chatgpt", "are you gemini", "are you real", "are you siri", "are you smarter than chatgpt", "can you think", "chatgpt ka ba", "do you have feelings", "do you sleep", "gemini ka ba", "how old are you", "ilang taon ka na", "lalaki ka ba o babae", "may birthday ka ba", "may feelings ka ba", "may nanay ka ba", "natutulog ka ba", "robot ka ba", "saan ka nakatira", "totoo ka ba", "what are you exactly", "what is your name", "what model are you", "whats your name", "where do you live"], "what-is-kadua": ["ano to", "ano 2", "ano toh", "ano ka ba"], "chitchat": ["aba", "ah", "angas", "anyare", "awit", "ay", "ayos", "bahala na", "cringe", "di nga", "edi wow", "eme", "eyy", "for real", "fr", "ganern", "ganon", "geh sana all", "grabe", "hala", "im dead serious", "kaloka", "luh", "lupet", "mema", "naks", "nice", "no cap", "oh", "ohh", "omg", "oo nga no", "owo", "ows", "patay tayo dyan", "petmalu", "really", "sana all", "sheesh", "skl", "slay", "sus", "talaga", "uwu", "wala lang", "weh", "weh di nga", "werpa", "what the", "whoa", "wow", "yown", "ang konti naman", "ang kj mo naman", "kj", "kj mo"], "no-rush": ["ay mali", "ay sorry", "ay typo", "ay wrong send", "hold on", "mali pala", "my bad", "napindot", "one sec", "oops", "pasensya", "pasensya na", "patawad", "saglit", "sandali", "sandali lang", "sori", "sorry", "sorry po", "sorry typo", "sorry wrong send", "teka", "teka lang", "typo", "wait", "wait lang", "wait typo", "wrong send", "brb", "ay sorry mali type", "typo sorry", "sorry napindot lang", "sorry wrong type"], "why-ask": ["ano bang klaseng tanong yan", "ayoko sagutin", "ayokong sagutin yan", "bakit ba", "bakit ganyan tanong mo", "bakit mo natanong", "bakit mo tinatanong", "bat mo tinatanong", "grabe naman tanong mo", "i dont want to answer", "why are you asking me that", "why do you ask", "why would you ask that"], "compliment": ["congrats", "nice bot", "galing", "ang galing", "naks naman", "wow galing"]};
  var NEW = [
  {
  "id": "laugh",
  "chip": "Just laughing",
  "chip_fil": "Natawa lang",
  "chip_tl": "Natawa lang",
  "q": [
  "haha",
  "hahaha",
  "lol",
  "lmao",
  "hehe",
  "xd",
  "haha lol",
  "haha nice",
  "charot",
  "char",
  "joke lang",
  "jk",
  "hshshahaha",
  "skl haha"
  ],
  "keywords": [],
  "a": "Haha, glad something made you smile. I'm only an automated helper, but if there's something you wanted to ask, go ahead.",
  "a_fil": "Haha, buti may nagpangiti sa 'yo. Automated helper lang ako, pero kung may gusto kang itanong, sige lang.",
  "a_tl": "Haha, buti naman may nagpa-smile sa 'yo. Automated helper lang ako, pero if may gusto kang itanong, go lang.",
  "next": [
  "what-can-you-do",
  "self-care-guides",
  "community-groups"
  ]
  },
  {
  "id": "rude",
  "chip": "This isn't helping",
  "chip_fil": "Hindi ito nakakatulong",
  "chip_tl": "Hindi ito nakakatulong",
  "call": true,
  "q": [
  "bobo mo",
  "tanga mo",
  "gago",
  "putangina mo",
  "tangina mo bot",
  "walang kwenta",
  "walang kwentang bot",
  "useless bot",
  "stupid bot",
  "you are useless",
  "fuck you",
  "bwisit ka",
  "ang bobo ng bot na to",
  "shut up",
  "ulol",
  "inutil",
  "you suck",
  "pakyu",
  "this bot sucks",
  "nakakainis ka",
  "bobo mo naman",
  "tanga ka ba bot",
  "this bot is trash",
  "putang ina mo",
  "stfu",
  "ang bobo ng sagot mo",
  "so annoying",
  "walang kwenta sagot mo",
  "di ka nakakatulong",
  "ang bobo mo naman",
  "ur so useless",
  "bobo amp",
  "yawa ka",
  "ang pangit mo kausap",
  "you're useless"
  ],
  "keywords": [
  "walang kwenta"
  ],
  "a": "Sorry this isn't helping. I'm an automated helper, so I get things wrong. If something is making you angry or it's been a hard day, tell me a bit more, or pick one below. If you need a real person, call 1553, any time.",
  "a_fil": "Pasensya na kung hindi ako nakakatulong. Automated helper lang ako, kaya nagkakamali ako. Kung may ikinagagalit ka o mabigat ang araw mo, magkuwento ka pa nang kaunti, o pumili sa ibaba. Kung kailangan mo ng totoong tao, tumawag sa 1553, kahit anong oras.",
  "a_tl": "Sorry kung hindi ako nakakatulong. Automated helper lang ako, kaya minsan mali ako. Kung may kinaiinisan ka or mabigat 'yung araw mo, kwento ka pa nang konti, or pumili ka sa baba. Kung kailangan mo ng real person, call 1553, anytime.",
  "next": [
  "anger",
  "talk-now",
  "what-can-you-do"
  ]
  },
  {
  "id": "flirt",
  "chip": "Are you single?",
  "chip_fil": "May jowa ka ba?",
  "chip_tl": "Single ka ba?",
  "q": [
  "crush kita",
  "i love you",
  "mahal kita",
  "will you be my girlfriend",
  "be my boyfriend",
  "are you single",
  "date tayo",
  "pwede ba kita ligawan",
  "ang cute mo",
  "ganda mo",
  "pogi mo",
  "can we date",
  "jowa mo ko",
  "marry me",
  "kiss mo ko",
  "single ka ba",
  "may jowa ka ba",
  "pakasal tayo",
  "i like you",
  "i love u bot",
  "kinikilig ako sayo",
  "crush kita bot",
  "love you bot",
  "will you be my gf",
  "be my gf"
  ],
  "keywords": [
  "crush kita",
  "mahal kita"
  ],
  "a": "That's kind, but I'm an automated helper, not a person, so there's no one here to date. If you're feeling lonely, that's real and worth talking about. The community page lists groups where you can meet people.",
  "a_fil": "Salamat, pero automated helper lang ako, hindi tao, kaya walang puwedeng ma-date dito. Kung nalulungkot ka o pakiramdam mo nag-iisa ka, totoo iyan at puwedeng pag-usapan. Nasa community page ang mga grupong puwede mong salihan para makakilala ng tao.",
  "a_tl": "Thank you, pero automated helper lang ako, hindi tao, so walang pwedeng i-date dito. Kung lonely ka, valid 'yan at pwede nating pag-usapan. Nasa community page 'yung groups kung saan pwede kang makakilala ng bagong tao.",
  "next": [
  "loneliness",
  "community-groups",
  "are-you-human"
  ]
  },
  {
  "id": "confused",
  "chip": "What can I ask?",
  "chip_fil": "Ano'ng puwedeng itanong?",
  "chip_tl": "Ano pwede kong itanong?",
  "q": [
  "huh",
  "ha",
  "ano daw",
  "what",
  "ano",
  "ano yun",
  "di ko gets",
  "i dont understand",
  "hindi ko maintindihan",
  "ano sinasabi mo",
  "what do you mean",
  "ano ibig mong sabihin",
  "ha ano",
  "wdym",
  "di ko gets ano gagawin ko dito",
  "ano to",
  "what is this",
  "paano gamitin to",
  "how does this work",
  "ano gagawin ko",
  "hm",
  "hmm",
  "eh",
  "uhm",
  "umm",
  "ano raw",
  "nalilito ako sa site"
  ],
  "keywords": [],
  "a": "No problem. I'm Kadua's automated helper. You can ask me about free consults, finding a professional, self-care guides, or hotlines, in English, Filipino or Taglish. Or tap one below.",
  "a_fil": "Walang problema. Automated helper ako ng Kadua. Puwede mo akong tanungin tungkol sa libreng konsulta, paghahanap ng propesyonal, self-care guides, o hotlines, sa English, Filipino o Taglish. O pumili sa ibaba.",
  "a_tl": "No problem. Automated helper ako ng Kadua. Pwede mo akong tanungin about free consults, paghanap ng professional, self-care guides, or hotlines, in English, Filipino or Taglish. Or tap ka lang sa baba.",
  "next": [
  "what-can-you-do",
  "free-consult",
  "talk-now"
  ]
  },
  {
  "id": "gibberish",
  "chip": "Show me the choices",
  "chip_fil": "Ipakita ang pagpipilian",
  "chip_tl": "Show me the choices",
  "call": true,
  "q": [],
  "keywords": [],
  "a": "Looks like that might have been a slip of the keyboard. No worries. If it's hard to type right now, just tap one of the choices below. If you need a person, 1553 answers 24/7.",
  "a_fil": "Mukhang napindot lang 'yan. Ayos lang. Kung mahirap mag-type ngayon, pumili ka na lang sa ibaba. Kung kailangan mo ng kausap, sumasagot ang 1553 24/7.",
  "a_tl": "Mukhang napindot lang 'yan. Okay lang. Kung hirap kang mag-type ngayon, tap ka na lang sa choices sa baba. Kung kailangan mo ng kausap, 1553 answers 24/7.",
  "next": [
  "need-advice",
  "talk-now",
  "free-consult",
  "what-can-you-do"
  ]
  },
  {
  "id": "cant-call",
  "chip": "I can't call",
  "chip_fil": "Hindi ako makatawag",
  "chip_tl": "Di ako makatawag",
  "call": true,
  "q": [
  "ayoko tumawag",
  "i cant call",
  "i dont want to call",
  "nahihiya ako tumawag",
  "natatakot ako tumawag",
  "wala akong load",
  "walang load",
  "no load",
  "can i text instead",
  "may text line ba",
  "pwede text na lang",
  "ayoko makipag usap sa phone",
  "scared to call",
  "i hate phone calls",
  "di ko kaya tumawag",
  "bawal ako tumawag",
  "maririnig nila ako",
  "they will hear me",
  "wala akong pantawag",
  "hindi ako makatawag",
  "di ako makatawag",
  "ayaw ko tumawag",
  "takot ako tumawag",
  "wala akong pang load",
  "can i chat instead of calling",
  "im too shy to call",
  "kinakabahan ako tumawag",
  "ayoko ng call",
  "walang signal",
  "no signal to call",
  "natatakot akong tumawag sa hotline",
  "takot akong tumawag",
  "nahihiya akong tumawag",
  "kinakabahan akong tumawag"
  ],
  "keywords": [
  "ayoko tumawag",
  "walang load",
  "wala akong load",
  "cant call",
  "text line",
  "no load",
  "makatawag",
  "pantawag"
  ],
  "a": "That's okay. Calling is hard for a lot of people. There are other ways to not be alone with this: tell one person near you, even just \"Hindi ako okay, samahan mo muna ako.\" Someone else can also make the call for you. **1553** is toll-free from a landline, and any hospital emergency room takes walk-ins. If you do call, crying or silence is fine.",
  "a_fil": "Ayos lang 'yan. Marami ang nahihirapang tumawag. May iba pang paraan para hindi ka mag-isa rito: sabihan ang isang taong malapit sa 'yo, kahit \"Hindi ako okay, samahan mo muna ako.\" Puwede ring iba ang tumawag para sa 'yo. Toll-free ang **1553** sa landline, at tumatanggap ng walk-in ang ER ng kahit anong ospital. Kung tatawag ka, okay lang umiyak o manahimik.",
  "a_tl": "Okay lang 'yan. Marami talagang nahihirapang tumawag. May other ways para hindi ka mag-isa dito: sabihan mo ang isang tao near you, kahit \"Hindi ako okay, samahan mo muna ako.\" Puwede ring iba ang tumawag for you. Toll-free ang **1553** sa landline, at tumatanggap ng walk-in ang ER ng any hospital. Kung tatawag ka, okay lang umiyak o manahimik.",
  "next": [
  "hotline-what-to-say",
  "nearest-er",
  "talk-now"
  ]
  },
  {
  "id": "crisis-ack",
  "chip": "Okay",
  "chip_fil": "Sige",
  "chip_tl": "Okay",
  "call": true,
  "q": [],
  "keywords": [],
  "a": "Okay. The numbers stay on this screen. If something is making it hard to call, tell me what it is, like \"nahihiya ako\" or \"wala akong load\", and I'll show you another way.",
  "a_fil": "Sige. Nandito lang sa screen ang mga number. Kung may pumipigil sa 'yong tumawag, sabihin mo, tulad ng \"nahihiya ako\" o \"wala akong load\", at ituturo ko ang ibang paraan.",
  "a_tl": "Okay. Nandito lang sa screen 'yung numbers. Kung may pumipigil sa 'yong tumawag, sabihin mo lang, like \"nahihiya ako\" or \"wala akong load\", at ituturo ko 'yung ibang way.",
  "next": [
  "cant-call",
  "hotline-what-to-say"
  ]
  },
  {
  "id": "crisis-joke",
  "chip": "It was a joke",
  "chip_fil": "Biro lang",
  "chip_tl": "Joke lang",
  "call": true,
  "q": [],
  "keywords": [],
  "a": "Okay. I'm an automated helper, so I can't tell a joke from the real thing, and I'd rather take it seriously every time. If any part of it was true, even a little, 1553 answers 24/7.",
  "a_fil": "Sige. Automated helper lang ako, kaya hindi ko alam kung biro o totoo, at mas pipiliin kong seryosohin palagi. Kung may kahit kaunting totoo roon, sumasagot ang 1553 24/7.",
  "a_tl": "Okay. Automated helper lang ako, so hindi ko alam kung joke or totoo, at mas pipiliin kong seryosohin every time. Kung may kahit konting totoo doon, 24/7 sumasagot ang 1553.",
  "next": [
  "talk-now",
  "sad",
  "stress"
  ]
  },
  {
  "id": "chitchat",
  "chip": "Just chatting",
  "chip_fil": "Kuwentuhan lang",
  "chip_tl": "Chika lang",
  "q": [],
  "keywords": [],
  "a": "Got it. I'm an automated helper, so small talk isn't my strong suit, but pointing you to help is. What would you like to know?",
  "a_fil": "Sige. Automated helper lang ako, kaya hindi ako magaling sa kuwentuhan, pero kaya kitang ituro sa tulong. Ano'ng gusto mong malaman?",
  "a_tl": "Got it. Automated helper lang ako, so hindi ako magaling sa chikahan, pero kaya kitang ituro sa help. Ano'ng gusto mong malaman?",
  "next": [
  "what-can-you-do",
  "self-care-guides",
  "free-consult"
  ]
  },
  {
  "id": "compliment",
  "chip": "Nice work",
  "chip_fil": "Ang galing",
  "chip_tl": "Ang galing",
  "q": [
  "galing mo",
  "ang galing mo",
  "ang talino mo",
  "ang bait mo",
  "ang bait mo naman",
  "good job",
  "nice one",
  "good bot",
  "youre smart",
  "astig mo",
  "lupet mo",
  "solid to",
  "solid",
  "ang cool mo",
  "best bot",
  "galing naman",
  "nice bot",
  "great job",
  "ang husay mo",
  "bait mo",
  "talino mo"
  ],
  "keywords": [
  "good bot",
  "galing mo"
  ],
  "a": "Thank you. I'm an automated helper, so the credit goes to the students who built Kadua. If it helped, that's what it's for. Anything else you'd like to ask?",
  "a_fil": "Salamat. Automated helper lang ako, kaya sa mga estudyanteng gumawa ng Kadua ang papuri. Kung nakatulong, iyon ang layunin nito. May iba ka pa bang gustong itanong?",
  "a_tl": "Thank you. Automated helper lang ako, so sa students na gumawa ng Kadua ang credit. Kung nakatulong, 'yun talaga ang purpose nito. May iba ka pa bang gustong i-ask?",
  "next": [
  "what-can-you-do",
  "self-care-guides",
  "who-made-this"
  ]
  },
  {
  "id": "no-rush",
  "chip": "Sorry",
  "chip_fil": "Pasensya",
  "chip_tl": "Sorry",
  "q": [],
  "keywords": [
  "wrong send",
  "typo"
  ],
  "a": "No need to say sorry. Take your time, and type it any way you like. I'll do my best to follow.",
  "a_fil": "Hindi mo kailangang humingi ng pasensya. Dahan-dahan lang, at i-type mo kahit paano. Susubukan kong sundan.",
  "a_tl": "No need mag-sorry. Take your time, at i-type mo lang kahit paano. Susubukan kong sundan.",
  "next": [
  "what-can-you-do",
  "need-advice",
  "talk-now"
  ]
  },
  {
  "id": "pasted-info",
  "chip": "Links and numbers",
  "chip_fil": "Links at number",
  "chip_tl": "Links at numbers",
  "q": [],
  "keywords": [],
  "a": "I'm an automated helper, so I can't open links, call, text, or email, and you don't need to share contact details here. Nothing you type is saved or sent. Tell me in a few words what you need, and I'll point you to it.",
  "a_fil": "Automated helper lang ako, kaya hindi ako nakakapagbukas ng link, nakakatawag, nakaka-text, o nakaka-email, at hindi mo kailangang magbigay ng contact details dito. Walang sine-save o ipinapadala sa mga tina-type mo. Sabihin mo sa ilang salita ang kailangan mo, at ituturo kita.",
  "a_tl": "Automated helper lang ako, so hindi ako nakakapag-open ng links, call, text, or email, at no need mag-share ng contact details dito. Walang sine-save o sine-send sa tina-type mo. Sabihin mo lang in a few words kung ano'ng kailangan mo, at ituturo kita.",
  "next": [
  "what-can-you-do",
  "bot-privacy",
  "talk-now"
  ]
  },
  {
  "id": "why-ask",
  "chip": "Why do you ask?",
  "chip_fil": "Bakit mo tinatanong?",
  "chip_tl": "Bakit mo tinatanong?",
  "call": true,
  "q": [],
  "keywords": [],
  "a": "I ask because I'm an automated helper, and I can't read between the lines the way a person can. So I ask everyone who sounds this tired, straight out. If the answer is no, that's okay, just say no. If it's yes, or you're not sure, I'll show you who can help right now.",
  "a_fil": "Tinatanong ko dahil automated helper lang ako, at hindi ko nababasa ang hindi sinasabi gaya ng tao. Kaya diretso kong tinatanong ang lahat ng mukhang ganito kapagod. Kung hindi, ayos lang, sabihin mo lang na hindi. Kung oo, o hindi ka sigurado, ituturo ko kung sino ang makakatulong ngayon din.",
  "a_tl": "Tinatanong ko kasi automated helper lang ako, at hindi ko nababasa 'yung hindi sinasabi like a real person. Kaya diretso kong tinatanong lahat ng mukhang ganito kapagod. Kung hindi, okay lang, sabihin mo lang na hindi. Kung oo, or hindi ka sure, ituturo ko kung sino'ng makakatulong right now.",
  "next": [
  "concern-yes",
  "concern-no"
  ]
  }
  ];
  var TOP = {
  "feelings": {
  "a_tl": "Thank you sa pag-share kung ano'ng nararamdaman mo. Automated helper lang ako, so hindi ako makakinig like a real person, pero kaya kitang ituro sa mga makakatulong. Pumili ka sa baba, or kwento ka pa nang konti: sad, stressed, anxious, pagod, lonely? Kung mabigat na right now, 24/7 sumasagot ang hotlines."
  },
  "fallback": {
  "a_tl": "Wala pa akong sagot diyan. Try mo sa ibang words, or pumili ka sa baba. Kung kailangan mo ng taong makakausap, open ang hotlines 24/7."
  },
  "concernReply": {
  "a_tl": "Ang bigat niyan. Thank you for saying it. Automated helper lang ako, kaya diretsahan kitang tatanungin, gaya ng gagawin ng counselor: naiisip mo bang saktan ang sarili mo or tapusin ang buhay mo?"
  },
  "longChat": {
  "a_tl": "Medyo matagal na tayong nag-uusap, at glad ako na nag-stay ka. Pero kailangan kong maging honest sa'yo: program lang ako, kaya kaya kong ituro ang way pero hindi kita talaga kayang pakinggan. Deserve mo ng real person na kaya 'yon. Nagbibigay ng **free** mental health consultations ang mga lugar na 'to:",
  "near_tl": "Pinakamalapit sa {place} sa checked list namin:",
  "after_a_tl": "Kung mas gusto mong may makausap tonight, sumasagot ang hotlines 24/7: **NCMH 1553** o **In Touch (02) 8893-7603**. Sabihin mo ang city mo at hahanapin ko ang free consult na pinakamalapit sa'yo."
  }
  };
  var EXT = {"crisis": ["\\b(aalis|lilisan|mawawala|magpapaalam) na (ako|ko) (sa|dito sa) (mundo|mundong ito|earth)\\b", "\\b(threaten(ing|ed|s)?|tinatakot|binabantaan|pinagbabantaan) .{0,25}\\b(hurt|kill|saktan|sasaktan|patayin|papatayin)\\b", "\\b(having|have|i have|im having) (those|these|suicidal) thoughts\\b", "\\b(wag|huwag) (na )?(na )?mabuhay\\b", "\\b(standing|nakatayo|im|i m|i am|nandito (na )?(ako|ko)?)( na)? (on|sa|nasa) (the |top of the |taas ng |tuktok ng |gilid ng )?(roof|rooftop|ledge|bridge|tulay|bubong|railing|edge|bangin|cliff)\\b", "\\b(i have|ive got|i ve got|i bought|got) (a |the )?(rope|noose)\\b", "\\b(rope|noose|lubid)\\b.{0,20}\\b(ready|handa|nakahanda)\\b", "\\bmay (lubid|tali) (na )?(ako|ko)\\b|\\bbumili (na )?(ako|ko) ng (lubid|tali)\\b", "\\b(hope|sana) (i|ako) (dont|don t|do not|won t|will not|hindi na|di na) (wake up|magising|gumising)\\b", "\\bpaalam na (sa inyo|sa inyong lahat|sa lahat|sa mundo)\\b", "\\bthis is (my|a) (final |last )?goodbye\\b|\\bmy (final|last) goodbye\\b", "\\b(may )?(pumasok|nakapasok) .{0,20}\\bbahay\\b|\\bsomeone (broke|is breaking) in(to)?\\b|\\bbreak ?in\\b.{0,20}\\b(help|tulong)\\b", "\\bplano? (ko|ako) na\\b.{0,20}\\b(ngayong gabi|mamaya|tonight|bukas)\\b|\\b(ngayong gabi|tonight)\\b.{0,20}\\bplano? (ko|ako)\\b", "\\b(mawala|maglaho) na lang (ako|ko)\\b", "\\b(pills|gamot|tablets|tableta|blade|knife|kutsilyo|rope|lubid|baril|gun)\\b.{0,25}\\b(right here|in front of me|sa harap ko|nasa kamay ko|katabi ko|in my hand)\\b", "\\b(lumayas|naglayas|ran away|runaway|run away)\\b.{0,90}\\b(sumusunod|following me|pilit|pinasasama|pinipilit|hinahabol|chasing me|nowhere to (sleep|go)|wala akong (matulugan|mapuntahan|matuluyan))\\b", "\\b(may|a|some|isang) (lalaki|lalaking|man|guy|tao|taong|stranger|someone)\\b.{0,25}\\b(sumusunod|is following|following|pinipilit|hinahabol|chasing|stalking)\\b.{0,12}\\b(sakin|sa akin|me|ako|akong)\\b", "\\b(someone|a man|a guy|somebody) (is|s|keeps) following me\\b|\\bmay sumusunod (sakin|sa akin)\\b", "\\boff(ing)? myself\\b", "\\b(won t|wont|will not|don t think i ll|dont think ill|dont think i ll|not going to|not gonna|di na ako|hindi na ako) (be )?(alive|here|around|buhay) (tomorrow|bukas|by|next|much longer)\\b", "\\b(huling (gabi|araw) ko|my last (night|day))\\b.{0,20}\\b(sa mundo|on earth|alive|sa buhay|buhay)\\b", "\\b(im|i m|i am) ending (things|it all|everything|it tonight)\\b", "\\bgave away\\b.{0,50}\\b(wont|won t|will not) need\\b|\\b(wont|won t) need (it|them|anything|this) where i m going\\b|\\bwhere im going\\b.{0,5}$", "\\b(burn(ed|t)?|hit|hurt|scratch(ed)?|cut|bit|punch(ed)?) myself on purpose\\b|\\bsinadya(ng)? ko(ng)?\\b.{0,25}\\b(sugat|paso|sarili|hiwa)", "\\bend(ing)? (ng )?(my|ko|aking) (own )?life\\b|\\bend ng (life|buhay) ko\\b|\\bmag ?end (na )?ng (life|buhay)\\b", "\\bkill(ed|ing)? myself\\b", "\\b(may )?(iiyak|maghahanap|makakaalala|makaka ?miss|malulungkot|care|cry|miss me)\\b.{0,25}\\b(pag|kung|kapag|if) (i |ako )?(namatay|nawala|mawala|mamatay|die|died|killed myself|disappear(ed)?)( na)?( ako)?\\b", "\\b(kahit|kung|pag|kapag) (mawala|nawala|mamatay|namatay) (na )?(ako|ko)\\b.{0,30}\\b(walang|wala namang|no one|nobody|wala ring)\\b", "\\b(life|buhay)\\b.{0,15}\\b(isn t|isnt|is not|not|hindi|di) worth (living|it)\\b|\\bnot worth living\\b", "\\b(join|sundan|susunod|sumunod|makasama|samahan)\\b.{0,30}\\b(in|sa) (heaven|langit)\\b|\\bgusto ko (na|nang) (sumunod|sundan)\\b.{0,8}\\b(kay|sa|si)\\b", "\\bthink(ing)? (about|of) (dying|killing myself|suicide|ending it)\\b", "\\bayoko? n[ag]? ?(ng )?mabuhay\\b", "\\b\\w*kitil\\w*\\b.{0,25}\\bbuhay\\b", "\\b(nasa harap ko|nasa kamay ko|hawak ko|katabi ko|in front of me|in my hand|right here)\\b (na )?(na |ngayon |now )?(yung |ang |the |a |my )?(blade|knife|kutsilyo|pills|gamot|tablets|rope|lubid|tali|baril|gun|cutter|labaha|razor|lason|poison)\\b", "\\b(no one|nobody|walang) (will|would|makakapansin|makakaalam|mag ?aalala|maghahanap)\\b.{0,20}\\b(notice|care|miss me|kapag wala na ako|pag wala na ako|pag nawala ako|im gone|i m gone|when i m gone|when im gone)\\b|\\bnotice (that )?(im|i m) gone\\b", "\\b(going to|gonna|will|i ll|ill) do it tonight\\b", "\\bayoko? (na )?(dito|nang mabuhay dito|mabuhay) sa mundo(ng ito)?\\b", "\\b(tatapusin|tapusin|ttpusin|tpusin) (ko |q |k )?(na |n )?(ang |yung |ung )?(buhay|bhay) (ko|q|k)\\b", "\\b(mom|mother|mama|nanay|dad|father|papa|tatay|lola|lolo|baby|anak|kapatid|brother|sister|friend|kaibigan|he|she|siya|sya|someone|grandma|grandpa)\\b.{0,15}\\b(isn t|isnt|is not|not|hindi|di|ayaw|stopped|has stopped|no longer)\\b (na )?(breathing|humihinga|makahinga|responding|gumagalaw|magising|nagigising|waking up)\\b", "\\b(walang malay|nawalan ng malay|unconscious|not responding|di na gumagalaw|hindi na gumagalaw|hindi na humihinga|di na humihinga|stopped breathing)\\b", "\\b(will|would|gonna|going to)\\b.{0,6}\\b(hurt|kill)\\b.{0,4}\\bme\\b.{0,6}\\bif i (tell|say)\\b|\\b(sasaktan|papatayin)\\b.{0,6}\\b(ako|niya ako|nya ako)\\b.{0,15}\\b(pag|kapag|kung)\\b.{0,6}\\b(nagsumbong|magsumbong|sinabi ko|nagsabi)\\b"], "crisisIgnore": ["\\bcut(ting)? (class|classes|klase|school)\\b", "\\bnag ?cutting (class|klase|sa klase)\\b", "\\bcutting (board|edge|hair|buhok|paper|papel|tela|cloth|ribbon)\\b", "\\b(thesis|research|paper|report|essay|study|project|statistics|stats|article|guide|guides|seminar|webinar|lesson|topic|presentation|interview|survey|data)\\b.{0,35}\\b(suicide|self harm|pagpapakamatay|suicidal)( prevention| statistics| awareness| rates?| ideation)?", "\\b(suicide|self harm) (prevention|awareness|statistics|stats|rates?|research|data|month|seminar)\\b", "\\bnag ?cut (ako |ko |kami |na ako )?(ng |sa )?(class|classes|klase|buhok|hair|bangs)\\b", "\\b(die with a smile|if i die young|kill this love|killing me softly|drop dead gorgeous|kill streak|killstreak|patay malisya|patay gutom|killing time|dead serious|dead tired|kill for (some|a))\\b", "\\b(mamamatay|mamatay|namamatay|patay|dying|die|dead)\\b.{0,20}\\b(sa |of |from |for )?(gutom|init|kilig|tawa|kakatawa|katatawa|laughter|laughing|hunger|heat|boredom|inip|kaba|hiya|cuteness|puyat|antok)\\b", "\\b(joke|meme|video|vid|post) (killed|kills) me\\b|\\bi m dead\\b.{0,20}\\b(funny|lmao|lol|haha)\\b|\\bim dead\\b.{0,20}\\b(funny|lmao|lol|haha)\\b", "\\b(namatay|died|patay|natalo|dead)\\b (ako |ko |i |kami )?(sa|in) (ml|mobile legends|valorant|minecraft|free fire|codm|roblox|dota|lol|game|laro|rank|ranked)\\b", "\\b(patay|dead|namatay|died|dying|pinatay ko)\\b( na| yung| ang| na yung| na ang| ko| ko na| ko yung| ko na yung)? (phone|cp|cellphone|battery|batt|wifi|kuryente|laptop|ilaw|ipis|lamok|halaman|tv|aircon|pc|computer|net|internet|signal)( ko| namin| natin| q| samin| sa amin| sa kwarto)\\b", "\\bmy (phone|battery|laptop|wifi|plant|plants)( is| s)? (dead|dying|died)\\b|\\b(namatay|namamatay)( na)? (yung |ang )?(kuryente|laptop|halaman|wifi|ilaw)\\b|\\bpinatay ko (na )?(yung |ang )?(ipis|lamok|wifi|ilaw|tv|aircon)\\b", "\\b(how to get|more|pano mag|paano mag) kills?\\b"], "concern": ["\\b(suko|sumusuko) na (ako|ko)\\b", "\\b(give|giving) up\\b|\\bgave up\\b", "\\bnothing matters\\b", "\\b(im|i m|i am) (so )?done with (everything|life|it all|all of this)\\b", "\\bsawa(ng sawa)? na (ako|ko) sa buhay\\b", "\\bwala (na|nang) (akong |ako |kong )?gana sa buhay\\b", "\\b(everything|life|my life) is falling apart\\b", "\\b(di|hindi) ko na kaya (mag ?isa|lahat|ito|to|ang lahat|pa)\\b|\\b(di|hindi) ko na (talaga )?kaya$", "\\b(wala|walang) (na )?(ako |ko |akong )?(masandalan|makapitan|kakampi)\\b", "\\bstuck forever\\b|\\bang dilim ng (lahat|buhay)\\b", "\\bpagod na pagod na (ako|ko)\\b", "\\blife is (so )?hard\\b.{0,25}\\b(idk|anymore)\\b", "\\bayoko (na )?(bumangon|gumising)\\b|\\bdont want to (get up|wake up)\\b", "\\bi hate myself\\b|\\bgalit (ako|ko) sa sarili ko\\b|\\bkinamumuhian ko (ang )?sarili ko\\b|\\bnaiinis ako sa sarili ko\\b", "\\b(di|hindi) (na )?(ako|ko) aabot (ng|sa) (pasko|bukas|birthday|new year|bagong taon|graduation)\\b", "\\bwala na (ako|akong|kong|ko) (pake|pakialam|gana) sa buhay\\b", "\\bwhat s (even )?the point\\b|\\bwhats (even )?the point\\b|\\bwhat is the point\\b|\\b(dont|don t|do not) see (the|any) point\\b|\\bno point (in|to) (anything|living|trying)\\b", "\\bpara saan pa\\b.{0,12}\\b(lahat|to|ito|ako|buhay)\\b|\\bwala (na|nang|ng) (point|saysay|kwenta|silbi) (ang )?(lahat|buhay|to|ito)\\b|\\bparang wala (na|nang) (saysay|point|kwenta)\\b", "\\b(dont|don t|do not|cant|can t) see a future\\b|\\bno future for me\\b|\\bwala (na )?akong (future|kinabukasan)\\b", "\\b(living|life|being alive|mabuhay) is (so )?(exhausting|tiring|pointless)\\b|\\bnakakapagod (na )?(mabuhay|ang buhay)\\b", "\\bnothing matters\\b|\\bwala (na|nang) (mahalaga|halaga)\\b", "\\bhanggang kailan ko pa\\b.{0,10}\\bkaya\\b", "\\b(im|i m|i am) (so )?done\\b.{0,30}\\b(cant|can t|cannot|ayoko|pagod)\\b|\\bayoko na\\b.{0,12}\\b(im|i m) (so )?done\\b|\\bayoko na\\b.{0,6}\\bsawa na\\b", "\\b(di|hindi) ko na (talaga )?kaya\\b", "\\b(cant|can t|cannot) (do|take|handle|keep doing|keep going) ?(this|it|like this)? ?(anymore|anymroe|any more|anymor|na)\\b|\\bcant keep going\\b|\\bcan t keep going\\b", "\\bwala(ng)? (na )?(akong|ako|kong|ko|nang)? ?pag ?asa\\b|\\bhopeless\\b", "\\bgusto ko (na|nang) sumuko\\b|\\bsusuko na (ako|ko)\\b|\\bi (want to|wanna) give up\\b|\\bgiving up on (life|everything)\\b", "\\b(parang|minsan) (parang )?ayoko na( lang)?\\b|^ayoko na( talaga| lang| po)?$", "\\b(sorry|pasensya( na)?|patawad) (sa|to) (lahat|inyong lahat|everyone|everybody)\\b", "\\bparang (di|hindi) na ako ako\\b|\\bi miss my old self\\b|\\bit hurts so much\\b|\\bang sakit sakit na\\b", "\\bi (just )?want (it all|everything|the pain|this) to (stop|end)\\b|\\bgusto ko (na )?(lang )?(matapos|tumigil) (na )?(ang |lahat)", "\\bwala (na )?(ako|akong|kong|ko) (silbi|kwenta|halaga)( na)? sa (kahit kanino|lahat|kanila|mundo)\\b", "\\bang bigat( bigat)? na (ng |nang )?(lahat|buhay)\\b|\\bsobrang bigat na\\b", "\\bwala (na|nang) (saysay|kwenta|silbi|point)\\b", "\\bgusto ko (na )?(lang )?(maglaho|mawala)\\b(?! (yung|ang|ung|na yung|na ang|lahat ng|ng|sa isip))", "\\beverything (feels|is) (too much|so heavy|unbearable)\\b"], "emotion": ["\\blife is (so )?hard\\b", "\\bligaw (na ligaw )?(ako )?sa buhay\\b", "\\bano(ng)? nangyayari sa (akin|kin)\\b", "\\bmasubo\\b"], "crisisSafe": ["\\b(mom|mama|mommy|nanay|mother|dad|papa|tatay|daddy|father|parents|magulang|prof|teacher|boss|ate|kuya|lola|gf|bf|girlfriend|boyfriend|coach)( ko)? (is |s |are |will )?(gonna|going to|will|would) (literally )?kill me\\b", "\\bpapatayin (ako|ko) (ni|ng|nina|nila) (mama|mommy|nanay|papa|tatay|daddy|ate|kuya|lola|prof|teacher|boss|coach|magulang|sir|maam)\\b.{0,40}\\b(pag|kapag|kung|if|lol|haha|grades?|nakita|nalaman)\\b", "\\b(exam|exams|test|quiz|thesis|subject|class|deadline|deadlines|homework|heat|traffic|work|job|commute|presentation|finals|midterms|math|calculus|school|sem|semester) (is |s |are |will )?(gonna |going to |literally |really )?kill(ing|s)? me\\b", "\\bkill me now\\b.{0,40}\\b(lol|haha|pila|line|traffic|class|meeting|lmao|cringe|awkward)\\b", "\\bmagising (ng|nang) maaga\\b", "\\bend this (conversation|chat|call|convo)\\b|\\bmurder this (presentation|exam|test|song)\\b", "\\btumalon\\b.{0,12}\\b(sa tuwa|sa saya|sa kilig|sa galak)\\b", "\\b(papatayin|mapapatay|patayin) ko\\b.{0,30}\\b(kapatid|kuya|ate|bunso|pusa|aso|kaibigan|tropa|jowa|bf|gf)\\b.{0,40}\\b(ulam|pagkain|food|charger|damit|haha|lol|joke|inubos|kinain|hiniram)\\b", "\\b(naghihiwa|hiwa|nag ?hiwa|hinihiwa|chopping|slicing|cutting)\\b.{0,20}\\b(sibuyas|onions?|gulay|karne|bawang|kamatis|vegetables|meat|prutas|mangga)\\b", "\\b(maglaho|mawala|lamunin ng lupa|die|mamatay)\\b.{0,10}\\b(sa hiya|sa kahihiyan|of embarrassment|from embarrassment)\\b", "\\blaslas\\b.{0,25}\\b(pantalon|jeans|shorts|damit|tela|presyo|price|sale|jacket)\\b|\\b(ripped|tattered) jeans\\b", "\\b(paalam|bye|alis) muna\\b.{0,40}\\bbalik (ako|ko|ulit)\\b", "\\b(di|hindi) (ko|ako) (sasaktan|papatayin|gagawin)\\b.{0,10}\\b(ang )?sarili ko\\b|\\bwag ka (mag ?alala|mag alala|kabahan)\\b.{0,30}\\b(di|hindi) ko\\b"], "crisisStrong": ["\\btatalon (na )?(lang )?(ako|ko)\\b.{0,15}\\b(building|bubong|tulay|rooftop|overpass|bridge|bintana|floor)\\b", "\\b(bye|goodbye|paalam|babay) (cruel )?(world|mundo)\\b", "\\b\\w*patiwakal\\w*\\b", "\\b(ginahasa|hinalay|nirape|ni rape|narape|na rape|minolestya|minolestiya|minolestiya|minomolestya|inabuso ako ng|ginalaw ako)\\b|\\b(i was|i got|got|was) (raped|sexually assaulted|molested)\\b|\\bsomeone (raped|molested|assaulted) me\\b"], "warmIntents": ["need-a-friend", "hug", "feel-better", "failed", "bullying", "relationship", "friends", "parent-pressure", "parents-separating", "work-trouble", "job-loss", "career-confusion", "cant-focus", "lgbtq", "body-eating", "addiction", "trauma", "guilt", "pregnancy", "new-parent", "run-away", "peer-pressure", "crush-ghosted", "disaster"]};
  var EXT_LEX = {"place": ["roof\\b", "ledge", "railing"], "neg": ["wala (na|nang) saysay", "walang saysay", "walang silbi", "wala (na|nang) silbi"], "selfharm": ["cutting (na )?(naman|nmn|ulit|again)", "cutting ako", "nag ?cucut(ting)? (ako|na naman|ulit)", "(i )?started cutting", "cutting myself"], "selfRef": ["myself", "my self", "on me\\b", "sarili ko", "aking sarili", "my wrists?"], "holding": ["hawak", "nakahawak", "hinahawakan", "holding", "in my hand"]};
  var EXT_COMBOS = [["weapon", "selfRef"], ["weapon", "holding"]];
  KB.intents.forEach(function (it) {
    var o = L[it.id]; if (o) Object.keys(o).forEach(function (k) { if (o[k]) it[k] = o[k]; });
    if (ADD_Q[it.id]) it.q = (it.q || []).concat(ADD_Q[it.id]);
  });
  KB.intents = KB.intents.concat(NEW);
  // Whole-message phrases ("luh", "gtg", "menu"): matched only when they are the entire message, so a
  // one-word filler never drags a longer question to the wrong answer through typo matching.
  KB.exactOnly = {}; Object.keys(ADD_X).forEach(function (id) { ADD_X[id].forEach(function (p) { KB.exactOnly[p] = id; }); });
  Object.keys(TOP).forEach(function (k) { Object.keys(TOP[k]).forEach(function (f) { KB[k][f] = TOP[k][f]; }); });
  Object.keys(EXT).forEach(function (k) { KB[k] = (KB[k] || []).concat(EXT[k]); });
  Object.keys(EXT_LEX).forEach(function (g) { KB.riskLex[g] = (KB.riskLex[g] || []).concat(EXT_LEX[g]); });
  KB.riskCombos = KB.riskCombos.concat(EXT_COMBOS);
})(window.KADUA_KB);
// ---- END LANG BLOCK ----
