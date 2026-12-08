/* ==========================================================================
   MARVEL ORDER — BEHIND THE SCENES ARCHIVE (40 MCU FILMS + 8 BRIDGES)
   Verified production budgets, worldwide box office, return multiples,
   filming locations, awards/records, wild on-set incidents, and mind-blowing
   production secrets — with Newcomer Spoiler-Shield variants where needed.
   ========================================================================== */

const MCU_BTS = {
  /* ========================================================================
     PHASE 1 — THE INFINITY SAGA BEGINS
     ======================================================================== */
  'iron-man': {
    budget: '$140M',
    boxOffice: '$585.8M',
    returnVal: '4.2× Budget',
    returnSub: '+$446M gross surplus',
    roiTone: 'hit',
    ratioPct: 24,
    locations: 'Los Angeles · Lone Pine · Edwards AFB, CA',
    award: '2 Oscar Noms · U.S. National Film Registry',
    incident:
      'Shooting began without a finished screenplay—Jon Favreau, Robert Downey Jr., and Jeff Bridges rehearsed and rewrote scenes on the spot each morning, treating a $140M tentpole like an indie improv film.',
    mindBlower:
      'Marvel Studios risked bankruptcy by using the film rights to Captain America, Thor, Black Panther, and the Avengers as collateral on a $525M Merrill Lynch loan—if Iron Man had flopped, the bank would have owned the Avengers.',
    legacy:
      'Studio execs initially balked at insuring RDJ and paid him $500,000 upfront; his improvised final line—"I am Iron Man"—threw out the secret-identity playbook and sparked a $32B+ cinematic empire.'
  },
  'incredible-hulk': {
    budget: '$150M',
    boxOffice: '$264.8M',
    returnVal: '1.8× Budget',
    returnSub: '+$115M gross surplus',
    roiTone: 'solid',
    ratioPct: 57,
    locations: 'Toronto · Rio de Janeiro · New York',
    award: 'First Major MCU Recast & Post-Credits Cameo',
    incident:
      'Edward Norton extensively rewrote the script himself and clashed with Marvel over the final cut—leading to a rare public split and Mark Ruffalo taking over Bruce Banner for The Avengers.',
    mindBlower:
      'Marvel filmed the opening favela chase in Rio’s real Rocinha hillside neighborhood, and original 1970s TV Hulk Lou Ferrigno not only cameoed as a security guard—he voiced the Hulk’s iconic roars.',
    legacy:
      'For 17 years it seemed like the MCU’s forgotten chapter—until Tim Blake Nelson (The Leader), Liv Tyler (Betty Ross), and a recast Thaddeus Ross all returned in 2025’s Captain America: Brave New World.'
  },
  'iron-man-2': {
    budget: '$200M',
    boxOffice: '$623.9M',
    returnVal: '3.1× Budget',
    returnSub: '+$424M gross surplus',
    roiTone: 'hit',
    ratioPct: 32,
    locations: 'Pasadena · Edwards AFB · Monaco',
    award: 'Oscar Nominee (Best Visual Effects)',
    incident:
      'Mickey Rourke spent days visiting Moscow’s notorious Butyrka Prison to study real Russian inmates’ tattoos and insisted on adding a live pet cockatoo to Whiplash’s character.',
    mindBlower:
      'The Monaco Grand Prix sequence wasn’t filmed on the real street circuit—crews built a massive curving replica inside a Downey, California parking lot and digitally painted the Mediterranean harbor around it.',
    legacy:
      'Scarlett Johansson dyed her hair red before even winning the Black Widow role to convince Jon Favreau she was Natasha Romanoff, launching an 11-year MCU run.'
  },
  thor: {
    budget: '$150M',
    boxOffice: '$449.3M',
    returnVal: '3.0× Budget',
    returnSub: '+$299M gross surplus',
    roiTone: 'hit',
    ratioPct: 33,
    locations: 'Santa Fe, New Mexico · Manhattan Beach, CA',
    award: '1st Cosmic MCU Hit · Launched Tom Hiddleston',
    incident:
      'Chris Hemsworth bulked up so fast eating chicken breasts every two hours that his tailored Thor armor stopped fitting—forcing costume designers to alter the suit weeks before cameras rolled.',
    mindBlower:
      'Tom Hiddleston originally auditioned to play Thor and even put on 20 pounds of muscle for his screen test before Kenneth Branagh spotted his Shakespearean spark and offered him Loki instead.',
    legacy:
      'Because the New Mexico desert town set was built from scratch in Galisteo, Marvel literally constructed an entire fake Main Street just so the Destroyer armor could blow it to pieces.'
  },
  'captain-america-1': {
    budget: '$140M',
    boxOffice: '$370.6M',
    returnVal: '2.6× Budget',
    returnSub: '+$231M gross surplus',
    roiTone: 'hit',
    ratioPct: 38,
    locations: 'London · Manchester · Liverpool, UK',
    award: 'Breakthrough Digital Body-Shrink VFX',
    incident:
      'During the first take of Steve Rogers emerging from the super-soldier chamber, Hayley Atwell was so genuinely stunned by Chris Evans’ physique that she instinctively reached out and touched his chest—director Joe Johnston kept the unscripted moment in the film.',
    mindBlower:
      'Chris Evans turned down Captain America three times due to anxiety about a nine-picture contract before Robert Downey Jr. personally called him and talked him into saying yes.',
    legacy:
      'Every “Skinny Steve” shot was filmed four separate times so VFX artists could digitally shrink Chris Evans’ own frame and shoulders rather than merely pasting his head onto a body double.'
  },
  'the-avengers': {
    budget: '$220M',
    boxOffice: '$1.519B',
    returnVal: '6.9× Budget',
    returnSub: '+$1.30B gross surplus',
    roiTone: 'mega',
    ratioPct: 14,
    locations: 'Albuquerque · Cleveland · New York City',
    award: '1st MCU $1B+ Film · Oscar VFX Nominee',
    incident:
      'The famous silent shawarma post-credits scene was dreamed up by Robert Downey Jr. after the film was already finished—shot the morning after the Hollywood premiere, with Chris Evans hiding his new Snowpiercer beard behind his fist.',
    mindBlower:
      'Instead of shutting down Manhattan, crews transformed downtown Cleveland, Ohio into New York’s 42nd Street, flipping real cars and staging explosive Chitauri ambushes across six city blocks.',
    legacy:
      'The first film in cinema history to clear $200M in a single North American opening weekend ($207.4M), proving a shared multi-franchise universe could dominate global box office.'
  },

  /* ========================================================================
     PHASE 2 — EXPANDING THE COSMOS
     ======================================================================== */
  'iron-man-3': {
    budget: '$200M',
    boxOffice: '$1.215B',
    returnVal: '6.1× Budget',
    returnSub: '+$1.02B gross surplus',
    roiTone: 'mega',
    ratioPct: 16,
    locations: 'Wilmington, NC · Miami · Beijing',
    award: 'Oscar VFX Nominee · #2 Film of 2013',
    incident:
      'Robert Downey Jr. injured his ankle leaping during a wire stunt, shutting down production for six weeks—crews had to shoot around a body double with CGI face replacement for parts of the finale.',
    mindBlower:
      'The jaw-dropping Air Force One skydiving rescue wasn’t pure CGI: Red Bull’s real skydiving team executed over 630 real jumps from 12,000 feet dressed in business suits and Iron Man armor pieces.',
    legacy:
      'Rebecca Hall revealed Maya Hansen was originally the main villain until a Marvel exec reportedly vetoed a female lead villain over fears toy action figures wouldn’t sell as well.'
  },
  'thor-2': {
    budget: '$170M',
    boxOffice: '$644.8M',
    returnVal: '3.8× Budget',
    returnSub: '+$475M gross surplus',
    roiTone: 'hit',
    ratioPct: 26,
    locations: 'London · Surrey · Iceland',
    award: '1st MCU Film Shot Across Iceland',
    incident:
      'For the tender London kiss in the finale, Natalie Portman was unavailable during reshoots—so Chris Hemsworth’s real-life wife Elsa Pataky put on Jane Foster’s wig and jacket and filmed the kiss instead.',
    mindBlower:
      'Tom Hiddleston was originally written to die permanently in Svartalfheim, but test audiences loved Loki so fiercely that Marvel shot the surprise Odin-throne twist during reshoots.',
    legacy:
      'Patty Jenkins was originally hired as the MCU’s first female director before departing over creative differences—later going on to direct DC’s blockbuster Wonder Woman.'
  },
  'captain-america-2': {
    budget: '$170M',
    boxOffice: '$714.4M',
    returnVal: '4.2× Budget',
    returnSub: '+$544M gross surplus',
    roiTone: 'hit',
    ratioPct: 24,
    locations: 'Cleveland · Washington, D.C. · Los Angeles',
    award: 'Oscar Nominee (Best Visual Effects)',
    incident:
      'The iconic claustrophobic elevator brawl was the very first scene Chris Evans and stunt pros shot on day one—ten fighters crammed inside a real tight elevator rig with bruised ribs and minimal cuts.',
    mindBlower:
      'Samuel L. Jackson’s Nick Fury tombstone quotes Ezekiel 25:17 (“The path of the righteous man…”)—a direct cheek-in-tongue nod to Jackson’s legendary speech in Pulp Fiction.',
    legacy:
      'Steve Rogers’ pop-culture catch-up notebook was customized for different countries: UK viewers saw The Beatles & Sherlock, South Korea saw Oldboy & 2002 World Cup, and France saw Daft Punk.'
  },
  'guardians-1': {
    budget: '$170M',
    boxOffice: '$773.3M',
    returnVal: '4.5× Budget',
    returnSub: '+$603M gross surplus',
    roiTone: 'hit',
    ratioPct: 22,
    locations: 'Shepperton Studios, UK · Millennium Bridge, London',
    award: '2 Oscar Noms · #1 Billboard 200 Soundtrack',
    incident:
      'Chris Pratt genuinely fumbled the Infinity Orb prop during the Collector scene—and stayed completely in character with a sheepish grin, which James Gunn loved so much he kept the blunder in the movie.',
    mindBlower:
      'Dave Bautista stood upright for 4 to 5 hours every morning while five makeup artists glued 18 silicone prosthetics onto his torso—and Vin Diesel recorded “I am Groot” in 15+ languages on stilts.',
    legacy:
      'Awesome Mix Vol. 1 became the first film soundtrack in history made entirely of previously released songs to hit #1 on the Billboard 200, selling over 2.5 million copies.'
  },
  'avengers-2': {
    budget: '$365M',
    boxOffice: '$1.405B',
    returnVal: '3.8× Budget',
    returnSub: '+$1.04B gross surplus',
    roiTone: 'mega',
    ratioPct: 26,
    locations: 'London · Johannesburg · Seoul · Italy',
    award: 'One of the Most Expensive Films Ever Made',
    incident:
      'Scarlett Johansson was pregnant throughout filming—crews hid her bump with tactical camera angles, motorcycle rigs, three stunt doubles, and dozens of stealth VFX touch-ups.',
    mindBlower:
      'Paul Bettany had voiced J.A.R.V.I.S. for seven years without ever watching an Iron Man movie—and got the Vision call minutes after a producer told him his Hollywood career was over.',
    legacy:
      'The opening battle inside Strucker’s fortress was filmed at real 19th-century Fort Bard in the Italian Alps, and Seoul shut down major bridges for the runaway truck chase.'
  },
  'ant-man': {
    budget: '$130M',
    boxOffice: '$519.3M',
    returnVal: '4.0× Budget',
    returnSub: '+$389M gross surplus',
    roiTone: 'hit',
    ratioPct: 25,
    locations: 'San Francisco · Atlanta (Pinewood Georgia)',
    award: '1st MCU Film Shot at Pinewood Atlanta',
    incident:
      'Original director Edgar Wright spent eight years developing Ant-Man before abruptly exiting just weeks before filming—Peyton Reed stepped in with Paul Rudd and Adam McKay rewriting scenes overnight.',
    mindBlower:
      'For the Thomas the Tank Engine bedroom duel, cinematographers used ultra-rare macro probe lenses and real miniature sets so every dust speck and carpet fiber felt skyscraper-sized.',
    legacy:
      'Paul Rudd trained so hard for his shirtless superhero scene that he joked his diet for a full year was “no fun, no alcohol, no carbs, and sparkling water as a wild treat.”'
  },

  /* ========================================================================
     PHASE 3 — THE INFINITY WAR CLIMAX
     ======================================================================== */
  'captain-america-3': {
    budget: '$250M',
    boxOffice: '$1.155B',
    returnVal: '4.6× Budget',
    returnSub: '+$905M gross surplus',
    roiTone: 'mega',
    ratioPct: 22,
    locations: 'Atlanta · Leipzig/Halle Airport · Berlin',
    award: '#1 Film Worldwide of 2016',
    incident:
      'In the iconic helicopter-bicep curl scene, Chris Evans actually strained his arm muscle pulling against the anchored rig—and kept grimacing through the take for genuine physical strain.',
    mindBlower:
      'The 17-minute Leipzig airport showdown was the very first sequence ever filmed using IMAX’s brand-new digital 2D 65mm camera, featuring 12 heroes clashing in broad daylight.',
    legacy:
      'Marvel didn’t legally secure Spider-Man from Sony until partway through pre-production—the Russos wrote an entire backup script without Peter Parker just in case the historic deal collapsed.'
  },
  'doctor-strange': {
    budget: '$165M',
    boxOffice: '$677.8M',
    returnVal: '4.1× Budget',
    returnSub: '+$513M gross surplus',
    roiTone: 'hit',
    ratioPct: 24,
    locations: 'Kathmandu, Nepal · London · New York · Hong Kong',
    award: 'Oscar Nominee (Best Visual Effects)',
    incident:
      'While filming in Manhattan in full Sorcerer Supreme robes, Benedict Cumberbatch walked straight into a real local comic shop between takes—leaving baffled customers staring at Doctor Strange browsing his own comics.',
    mindBlower:
      'Benedict Cumberbatch not only starred as Stephen Strange—he also performed facial motion-capture and voiced the towering cosmic villain Dormammu.',
    legacy:
      'The Hong Kong street battle was shot entirely in reverse with crew members smashing real shopfronts backward so time could literally rewind around Cumberbatch in-camera.'
  },
  'guardians-2': {
    budget: '$200M',
    boxOffice: '$863.8M',
    returnVal: '4.3× Budget',
    returnSub: '+$664M gross surplus',
    roiTone: 'hit',
    ratioPct: 23,
    locations: 'Atlanta · Cartersville, Georgia · St. Charles, MO',
    award: 'Oscar VFX Nominee · 1st 8K RED Weapon Film',
    incident:
      'Kurt Russell hadn’t seen the first Guardians film when James Gunn called him for Ego—Chris Pratt personally suggested Russell, and Kurt watched Vol. 1 the next night before saying yes.',
    mindBlower:
      'It was the very first feature film shot on the 8K RED Weapon camera—and opening Baby Groot’s dance moves were actually motion-captured from director James Gunn dancing alone on a soundstage.',
    legacy:
      'The de-aging of 1980s Kurt Russell relied heavily on practical makeup artist Dennis Liddiard (Russell’s personal makeup artist for 30 years) before digital polish touched a single pixel.'
  },
  'spider-man-1': {
    budget: '$175M',
    boxOffice: '$880.2M',
    returnVal: '5.0× Budget',
    returnSub: '+$705M gross surplus',
    roiTone: 'mega',
    ratioPct: 20,
    locations: 'Queens, NYC · Atlanta · Washington, D.C.',
    award: '5× Return · Highest-Grossing MCU Reboot',
    incident:
      'Tom Holland actually went undercover as a fake transfer student (“Ben”) at the Bronx High School of Science for three days—nobody believed him when he whispered to a classmate that he was the new Spider-Man.',
    mindBlower:
      'When Robert Downey Jr. steps out of the car to hug Peter and says “I’m not hugging you, I’m just getting the door for you,” the entire awkward moment was improvised on set when Holland leaned in unexpectedly.',
    legacy:
      'Tom Holland learned he won the Spider-Man role not from a studio phone call, but by refreshing Marvel’s official Instagram feed on his bed in London.'
  },
  'thor-3': {
    budget: '$180M',
    boxOffice: '$855.3M',
    returnVal: '4.8× Budget',
    returnSub: '+$675M gross surplus',
    roiTone: 'hit',
    ratioPct: 21,
    locations: 'Gold Coast, Australia · Brisbane',
    award: '80% Improvised · Reinvented the Thor Franchise',
    incident:
      'Taika Waititi estimates roughly 80% of the film’s dialogue was improvised on set—and Thor’s hilarious line “He’s a friend from work!” when Hulk bursts into the arena was suggested on set by a Make-A-Wish kid.',
    mindBlower:
      'To create the shimmering Bifrost and Sakaar light reflections, cinematographers built a giant 360-degree LED light ring nicknamed “The Donut” long before virtual LED Volume stages became standard.',
    legacy:
      'Matt Damon flew halfway around the world to Australia on short notice purely as a favor to Chris Hemsworth to perform the absurd Asgardian stage play as fake Loki.'
  },
  'black-panther': {
    budget: '$200M',
    boxOffice: '$1.349B',
    returnVal: '6.7× Budget',
    returnSub: '+$1.15B gross surplus',
    roiTone: 'mega',
    ratioPct: 15,
    locations: 'Atlanta · Busan, South Korea · Iguazu Falls',
    award: '3 Oscars Won · 1st Superhero Best Picture Nom',
    incident:
      'Chadwick Boseman fought fiercely against studio pushback insisting Wakandans speak with an authentic Xhosa-rooted African accent rather than a British one—because Wakanda was never colonized.',
    mindBlower:
      'Marvel’s very first Academy Award wins came from this film (Costume Design, Production Design, Original Score)—Ruth E. Carter sourced fabrics and silverwork across South Africa, Lesotho, and Ghana.',
    legacy:
      'Became the highest-grossing solo superhero film in North America at release ($700M domestic) and shattered Hollywood’s outdated myth that diverse-led blockbusters don’t travel overseas.'
  },
  'avengers-infinity-war': {
    budget: '$325M',
    boxOffice: '$2.052B',
    returnVal: '6.3× Budget',
    returnSub: '+$1.73B gross surplus',
    roiTone: 'mega',
    ratioPct: 16,
    locations: 'Atlanta · Edinburgh, Scotland · Durham Cathedral',
    award: '1st Superhero Film to Cross $2 Billion',
    incident:
      'Because Tom Holland and Mark Ruffalo were notorious for accidentally leaking spoilers, Marvel gave most cast members fake scripts with bogus endings—only Benedict Cumberbatch read the complete real screenplay.',
    spoilerSafeMindBlower:
      'Shot back-to-back with Avengers: Endgame entirely on custom IMAX Alexa 65 cameras, the production juggled 60+ A-list stars and used decoy “funeral/wedding” code names on call sheets to guard every twist.',
    mindBlower:
      'Tom Holland’s devastating “Mr. Stark, I don’t feel so good” moment was mostly improvised—the Russos told him “act like you don’t want to go,” and RDJ ad-libbed his stunned reaction on the spot.',
    legacy:
      'Shattered the global box office record at $640.5M in a single opening weekend—and left millions of theatergoers sitting in dead silence through the end credits.'
  },
  'ant-man-2': {
    budget: '$162M',
    boxOffice: '$622.7M',
    returnVal: '3.8× Budget',
    returnSub: '+$461M gross surplus',
    roiTone: 'hit',
    ratioPct: 26,
    locations: 'San Francisco · Atlanta · Savannah, GA',
    award: '1st MCU Title With a Female Co-Lead Name',
    incident:
      'For the giant Hello Kitty Pez dispenser gag, Sanrio actually had to approve seeing their beloved mascot weaponized at 40 feet tall to smash a villain’s motorcycle.',
    mindBlower:
      'Michelle Pfeiffer’s 1980s flashback face was de-aged using archival footage from her actual 1980s films like Ladyhawke so every smile line matched her real younger self.',
    legacy:
      'Peyton Reed built a full-scale drivable purple Hot Wheels rally van—and the shrinking laboratory building was physically constructed as a giant rolling luggage prop on wheels.'
  },
  'captain-marvel': {
    budget: '$152M',
    boxOffice: '$1.131B',
    returnVal: '7.4× Budget',
    returnSub: '+$979M gross surplus',
    roiTone: 'mega',
    ratioPct: 13,
    locations: 'Los Angeles · Fresno · Baton Rouge',
    award: '1st Female-Led Superhero Film to Hit $1B',
    incident:
      'Brie Larson is severely allergic to cats—so whenever Goose the Flerken wasn’t played by Reggie the tabby cat, Larson acted opposite a stuffed plushie or CGI tennis ball while taking allergy meds.',
    mindBlower:
      'Samuel L. Jackson was digitally de-aged by 25 years across the entire 2-hour movie—over 500 shots of seamless facial VFX rather than a single brief flashback.',
    legacy:
      'Brie Larson trained for nine months until she could literally push her trainer’s 5,000-pound Jeep uphill in neutral—then went on to launch a $1.13B global smash.'
  },
  'avengers-endgame': {
    budget: '$356M',
    boxOffice: '$2.799B',
    returnVal: '7.9× Budget',
    returnSub: '+$2.44B gross surplus',
    roiTone: 'mega',
    ratioPct: 13,
    locations: 'Atlanta · St Abbs, Scotland · Tokyo · NYC',
    award: '#2 Film All-Time · $1.22B Global Opening',
    spoilerSafeIncident:
      'To protect the film’s biggest emotional gathering, Marvel told dozens of returning A-list stars on the call sheet that they were filming a “wedding scene” in Georgia—many didn’t realize the truth until they arrived in costume.',
    incident:
      'To protect Tony Stark’s funeral, Marvel told 35+ A-list stars they were filming a “wedding” on the call sheet—Tom Holland genuinely thought he was showing up for a wedding until he saw everyone in black.',
    spoilerSafeMindBlower:
      'One of the movie’s most iconic final lines wasn’t even in the original script—editor Jeff Ford came up with it in the cutting room months later, and Robert Downey Jr. flew back to a soundstage across from where he first auditioned in 2007 to record it.',
    mindBlower:
      'Tony Stark’s iconic final “And I… am Iron Man” snap wasn’t in the script—editor Jeff Ford pitched it during post-production, and RDJ returned in January 2019 to shoot it right next door to where he auditioned in 2007.',
    legacy:
      'Opened to an unthinkable $1.224 billion worldwide in a single weekend ($357.1M domestic) and briefly dethroned Avatar as the highest-grossing film in human history.'
  },
  'spider-man-2': {
    budget: '$160M',
    boxOffice: '$1.133B',
    returnVal: '7.1× Budget',
    returnSub: '+$973M gross surplus',
    roiTone: 'mega',
    ratioPct: 14,
    locations: 'Prague · Venice · London · New York',
    award: '1st Spider-Man Film to Cross $1 Billion',
    incident:
      'Because Tom Holland couldn’t drink water through the tight Spider-Man mask, costumers built a secret hidden tube running straight through his left eye lens so he could sip through a straw between takes.',
    mindBlower:
      'Crews constructed a sprawling 1:1 Venice canal square inside Leavesden Studios in England—complete with real water canals, bridges, and crumbling storefronts—so Hydro-Man could wreck it on camera.',
    legacy:
      'J.K. Simmons sneaked onto set in total secrecy for his surprise J. Jonah Jameson mid-credits return, filming in an empty room so not even crew members knew he was back.'
  },

  /* ========================================================================
     PHASE 4 — NEW HEROES & REALITY CRACKS
     ======================================================================== */
  'black-widow': {
    budget: '$200M',
    boxOffice: '$379.8M',
    returnVal: '+$125M D+ PA',
    returnSub: 'Hybrid pandemic launch ($505M total)',
    roiTone: 'solid',
    ratioPct: 40,
    locations: 'Budapest · Norway · Morocco · Pinewood UK',
    award: 'Reshaped Hollywood Streaming Contracts',
    incident:
      'The opening car chase through Budapest closed down real city streets around Parliament—and Florence Pugh improvised Yelena’s sarcastic “poser” superhero-landing mockery during rehearsals.',
    mindBlower:
      'Marvel’s hybrid theatrical + Disney+ Premier Access release triggered Scarlett Johansson’s landmark lawsuit over box-office bonuses, permanently transforming how Hollywood structures streaming pay for A-list stars.',
    legacy:
      'Despite pandemic theater closures, it earned $125M+ on Disney+ Premier Access on top of $379.8M in theaters—and introduced breakout fan favorite Florence Pugh as Yelena Belova.'
  },
  'shang-chi': {
    budget: '$150M',
    boxOffice: '$432.2M',
    returnVal: '2.9× Budget',
    returnSub: '+$282M gross surplus · Labor Day Record',
    roiTone: 'hit',
    ratioPct: 35,
    locations: 'Sydney, Australia · San Francisco',
    award: 'Oscar VFX Nominee · All-Time Labor Day Record',
    incident:
      'Simu Liu had famously tweeted at Marvel in 2018 asking “Hey @Marvel, are we gonna talk or what #ShangChi”—seven months later he was cast, and performed the bus stunt hanging off a real speeding rig.',
    mindBlower:
      'Hong Kong martial-arts legend Brad Allan (Jackie Chan’s stunt protégé) choreographed the San Francisco bus brawl using real wire-work and long takes—his final masterpiece before his passing in 2021.',
    legacy:
      'Shattered the all-time Labor Day box office record ($94.6M 4-day) during 2021’s pandemic recovery, convincing studios to keep big theatrical windows alive.'
  },
  eternals: {
    budget: '$236M',
    boxOffice: '$402.1M',
    returnVal: '1.7× Budget',
    returnSub: '+$166M gross surplus',
    roiTone: 'solid',
    ratioPct: 59,
    locations: 'Canary Islands · Oxford · London · South Dakota',
    award: '1st MCU Film Shot Almost Entirely On Location',
    incident:
      'During filming on the volcanic island of Fuerteventura, an unexploded WWII-era bomb was discovered right next to the set—forcing Angelina Jolie, Richard Madden, and the entire crew to evacuate while bomb squads cleared it.',
    mindBlower:
      'Oscar-winning director Chloé Zhao fought to shoot on real coastlines, deserts, and magic-hour sunsets using minimal green screen—even persuading Kevin Feige after showing him raw test footage shot with natural light.',
    legacy:
      'Introduced Lauren Ridloff as Makkari, the MCU’s first deaf superhero—whose castmates learned sign language on set so they could cue her when facing away from cameras.'
  },
  'spider-man-3': {
    budget: '$200M',
    boxOffice: '$1.922B',
    returnVal: '9.6× Budget',
    returnSub: '+$1.72B gross surplus · Pandemic Miracle',
    roiTone: 'mega',
    ratioPct: 10,
    locations: 'Atlanta · New York City · Iceland',
    award: 'Oscar VFX Nominee · #1 Film of 2021',
    spoilerSafeIncident:
      'Security on set was so extreme that surprise guest stars were smuggled onto soundstages under giant black cloaks—and one star spent an entire press tour hilariously lying to every interviewer on Earth.',
    incident:
      'Andrew Garfield lied straight-faced for a solid year—even to his ex Emma Stone—while sneaking onto set under giant black cloaks; he later admitted he watched opening night disguised in a baseball cap alongside Tobey Maguire.',
    spoilerSafeMindBlower:
      'The iconic bridge showdown and Statue of Liberty finale were engineered under strict pandemic bubbles while secret actors worked under fake code names so not even studio caterers knew who was on stage.',
    mindBlower:
      'When Willem Dafoe returned as Green Goblin 19 years after 2002’s Spider-Man, his one condition was doing his own physical fights—at age 66, he performed wire-fu slams against Tom Holland himself.',
    legacy:
      'Exploded to $1.922 billion worldwide WITHOUT a theatrical release in China—nearly 10× its budget—singlehandedly reviving global moviegoing after the COVID-19 shutdowns.'
  },
  'doctor-strange-2': {
    budget: '$200M',
    boxOffice: '$955.8M',
    returnVal: '4.8× Budget',
    returnSub: '+$756M gross surplus',
    roiTone: 'mega',
    ratioPct: 21,
    locations: 'London · Somerset · Surrey, UK',
    award: '1st MCU Horror-Infused Blockbuster',
    incident:
      'Sam Raimi slipped his legendary 1973 Oldsmobile Delta 88 (“The Classic” from Evil Dead and Spider-Man) floating right through the collapsed incursion universe—and gave Bruce Campbell his signature Raimi cameo.',
    spoilerSafeMindBlower:
      'Because of tight COVID schedules and secrecy, several major surprise cast members filmed their Earth-838 dialogue separately on empty blue-screen stages without ever standing in the same room together.',
    mindBlower:
      'The Earth-838 Illuminati tribunal—Patrick Stewart, John Krasinski, Hayley Atwell, Lashana Lynch, and Anson Mount—was filmed largely in isolation so actors acted opposite stand-ins to prevent leaks.',
    legacy:
      'Nearly hit $1 billion ($955.8M) despite being banned in several Middle Eastern territories and skipping China—proving Sam Raimi’s horror-tinged superhero style packed theaters.'
  },
  'thor-4': {
    budget: '$250M',
    boxOffice: '$760.9M',
    returnVal: '3.0× Budget',
    returnSub: '+$511M gross surplus',
    roiTone: 'hit',
    ratioPct: 33,
    locations: 'Fox Studios Sydney · Centennial Park, Australia',
    award: '1st MCU Film Featuring the Actor’s Own Kids',
    incident:
      'Christian Bale spent 3.5 hours daily in full pale Gorr makeup and prosthetics—and amused the cast by blasting Kate Bush in his trailer while looking like a terrifying monochrome god-killer.',
    mindBlower:
      'The young girl playing Gorr’s daughter “Love” is Chris Hemsworth’s real-life daughter India Rose—and Christian Bale’s, Natalie Portman’s, and Taika Waititi’s kids all played kidnapped Asgardian children on set.',
    legacy:
      'Natalie Portman trained for 10 months to genuinely pack on visible arm muscle as Mighty Thor, while crews built raised walking decks so she could stand eye-to-eye with 6′3″ Hemsworth.'
  },
  'black-panther-2': {
    budget: '$250M',
    boxOffice: '$859.2M',
    returnVal: '3.4× Budget',
    returnSub: '+$609M gross surplus',
    roiTone: 'hit',
    ratioPct: 29,
    locations: 'Atlanta · MIT (Boston) · Puerto Rico',
    award: '1 Oscar Won · 1st MCU Acting Oscar Nominee',
    incident:
      'Letitia Wright suffered a fractured shoulder and concussion in a Boston stunt-rig crash, halting production for months while the entire cast rallied to finish a deeply emotional tribute to Chadwick Boseman.',
    mindBlower:
      'Tenoch Huerta didn’t even know how to swim when he was cast as underwater king Namor—when asked if he could swim, he replied “I’ve never drowned,” then trained obsessively to hold his breath for 5 minutes underwater.',
    legacy:
      'Angela Bassett made history as the first actor in any Marvel Studios film to receive an Academy Award acting nomination (Best Supporting Actress), while Ruth E. Carter won her second Costume Design Oscar.'
  },

  /* ========================================================================
     PHASE 5 — THE VOID & COLLIDING WORLDS
     ======================================================================== */
  'ant-man-3': {
    budget: '$200M',
    boxOffice: '$476.1M',
    returnVal: '2.4× Budget',
    returnSub: '+$276M gross (UK net spend higher)',
    roiTone: 'solid',
    ratioPct: 42,
    locations: 'Pinewood Studios UK · San Francisco · Cappadocia',
    award: 'Heavy StageCraft LED Volume Production',
    incident:
      'The Quantum Realm’s glowing alien landscapes used Industrial Light & Magic’s massive curved LED “Volume” wall (pioneered on The Mandalorian) so actors could see real alien lighting on their costumes.',
    mindBlower:
      'Even after filming wrapped, Marvel reshaped the entire ending in late reshoots—and later UK tax disclosures showed post-production VFX surges pushed gross spend well above the original $200M estimate.',
    legacy:
      'Bill Murray signed on purely because he had always wanted to work with director Peyton Reed, shooting his entire Lord Krylar lounge sequence in just a few secretive days at Pinewood.'
  },
  'guardians-3': {
    budget: '$250M',
    boxOffice: '$845.6M',
    returnVal: '3.4× Budget',
    returnSub: '+$596M gross surplus · Best Word-of-Mouth',
    roiTone: 'hit',
    ratioPct: 30,
    locations: 'Trilith Studios Atlanta · Georgia',
    award: 'Guinness World Record (Makeup) · Oscar VFX Nom',
    incident:
      'In July 2018 Disney fired James Gunn—prompting the entire Guardians cast to sign an unprecedented open letter demanding his return; Disney rehired him eight months later so he could finish Rocket’s trilogy.',
    mindBlower:
      'Shattered the Guinness World Record previously held by How the Grinch Stole Christmas by applying over 22,542 individual prosthetic pieces, 500 wigs, and 130 pairs of custom contacts across the alien cast.',
    legacy:
      'The jaw-dropping 3-minute zero-gravity hallway fight (“No Sleep Till Brooklyn”) was filmed with seamless motion-control rigs—and became the first MCU movie ever to drop an unbleeped F-bomb.'
  },
  'the-marvels': {
    budget: '$270M',
    boxOffice: '$206.1M',
    returnVal: '0.8× Budget',
    returnSub: 'Lowest MCU gross · Hit by 2023 strike',
    roiTone: 'solid',
    ratioPct: 100,
    locations: 'Pinewood & Longcross UK · Tropea, Italy',
    award: 'Youngest Director in MCU History (Nia DaCosta)',
    incident:
      'Released right at the climax of the 2023 SAG-AFTRA actors’ strike, Brie Larson, Teyonah Parris, and Iman Vellani were legally barred from doing a single press interview or premiere until the day before launch.',
    mindBlower:
      'The chaotic Flerken kitten evacuation scene used 10 real trained rescue kittens (plus CGI siblings) on a custom set—while Samuel L. Jackson stayed far back because he actually got scratched during rehearsals.',
    legacy:
      'At 105 minutes it holds the record as the shortest movie in MCU history, and Nia DaCosta became both the youngest director (31) and first Black woman to helm a Marvel Studios film.'
  },
  'deadpool-wolverine': {
    budget: '$446M net',
    boxOffice: '$1.338B',
    returnVal: '3.0× Net Cost',
    returnSub: '+$892M gross · #1 R-Rated Film at Release',
    roiTone: 'mega',
    ratioPct: 33,
    locations: 'Pinewood Studios UK · Norfolk, England',
    award: '1st $1B R-Rated Superhero Movie Ever',
    incident:
      'Halfway through filming in July 2023, the Hollywood actors’ strike froze production for four months—2026 UK tax filings shocked Hollywood by revealing the shutdown inflated total net production cost to $446.1M.',
    spoilerSafeMindBlower:
      'Hugh Jackman called Ryan Reynolds out of the blue while stuck in traffic to un-retire Wolverine—and after 24 years of black leather, he finally wore Wolverine’s iconic comic-accurate yellow-and-blue suit.',
    mindBlower:
      'Wesley Snipes returned as Blade after 20 years—setting the Guinness World Record for the longest career as a live-action Marvel character (25 years, 340 days)—while Channing Tatum finally got to play Gambit a decade after his Fox movie collapsed.',
    legacy:
      'Broke the R-rated opening record with $211.4M domestic and soared to $1.338 billion worldwide, turning the tiny dog Peggy (“Britain’s Ugliest Dog”) into Dogpool, a global red-carpet celebrity.'
  },
  'captain-america-4': {
    budget: '$180M',
    boxOffice: '$415.1M',
    returnVal: '2.3× Budget',
    returnSub: '+$235M gross surplus',
    roiTone: 'solid',
    ratioPct: 43,
    locations: 'Atlanta · Washington, D.C. (Cherry Blossoms)',
    award: 'Anthony Mackie’s Big-Screen Cap Debut',
    incident:
      'At age 82, Harrison Ford stepped into the late William Hurt’s shoes as President Thaddeus Ross—and wore full facial motion-capture dots for the first time in his legendary career to rage out as Red Hulk.',
    mindBlower:
      'Tim Blake Nelson finally returned as Samuel Sterns (The Leader) 17 years after 2008’s The Incredible Hulk—using real practical green prosthetic headpieces rather than pure CGI.',
    legacy:
      'Marked the first time Marvel canonically anchored the colossal frozen Celestial Tiamut (from 2021’s Eternals) as “Celestial Island,” introducing Adamantium into the main MCU.'
  },
  thunderbolts: {
    budget: '$180M',
    boxOffice: '$382.4M',
    returnVal: '2.1× Budget',
    returnSub: '+$202M gross · 88% Certified Fresh',
    roiTone: 'hit',
    ratioPct: 47,
    locations: 'Kuala Lumpur, Malaysia · Utah · Atlanta',
    award: 'Real BASE Jump Off World’s 2nd-Tallest Tower',
    incident:
      'Florence Pugh relentlessly emailed Kevin Feige until Marvel’s insurers caved and let her actually jump off Kuala Lumpur’s 2,227-foot Merdeka 118—the second-tallest building on Earth—for real on camera.',
    spoilerSafeMindBlower:
      'The mysterious asterisk in “Thunderbolts*” wasn’t a quirky logo typo—it set up one of the boldest live-marketing stunts in Marvel history just days after opening weekend.',
    mindBlower:
      'The asterisk in “Thunderbolts*” set up a viral marketing stunt: four days after opening weekend, Florence Pugh & Sebastian Stan peeled off movie posters worldwide to reveal the true title—*The New Avengers.',
    legacy:
      'Director Jake Schreier leaned heavily into practical sets and real stunt rigs (inspired by indie studio A24 crew alumni), earning Marvel its highest critical praise since Guardians Vol. 3.'
  },

  /* ========================================================================
     PHASE 6 — DOOMSDAY & SECRET WARS
     ======================================================================== */
  'fantastic-four': {
    budget: '$200M+',
    boxOffice: '$521.9M',
    returnVal: '2.6× Budget',
    returnSub: '+$322M gross · #1 Fantastic Four Ever',
    roiTone: 'hit',
    ratioPct: 38,
    locations: 'Pinewood Studios UK · Oviedo, Spain',
    award: 'Highest-Grossing Fantastic Four Film Ever',
    incident:
      'To make 1960s retro-futuristic Earth-828 feel tactile like 2001: A Space Odyssey, director Matt Shakman built real mid-century Baxter Building sets, functional practical Fantasticars, and physical miniature spacecraft.',
    mindBlower:
      'Ralph Ineson performed Galactus in real giant-scale practical armor on set—with cameras placed at ground level looking straight up—before VFX scaled him to skyscraper-devouring height.',
    legacy:
      'Boldly skipped the origin story audiences had already seen twice before, becoming the highest-grossing Fantastic Four film in cinema history ($521.9M) and launching Phase 6.'
  },
  'spider-man-4': {
    budget: '$225M',
    boxOffice: '$2.533B',
    returnVal: '11.3× Budget',
    returnSub: '+$2.31B gross · #3 Film All-Time',
    roiTone: 'mega',
    ratioPct: 9,
    locations: 'Glasgow, Scotland · Pinewood Studios UK',
    award: '#1 Film of 2026 · $360.1M U.S. Opening Record',
    incident:
      'Downtown Glasgow transformed into gritty street-level Manhattan for months, with crowds cheering from balconies as Tom Holland swung practically between real Victorian stonework in his homemade blue-and-red suit.',
    mindBlower:
      'Crossed $1 billion globally in just SIX DAYS and shattered Avengers: Endgame’s all-time North American opening weekend record with $360.1M ($932M global debut)—reportedly putting Tom Holland on track for a $100M payday.',
    legacy:
      'Surged to $2.533B worldwide (boosted by December 2026’s extended cut “[Brand New] Brand New Day”), becoming the highest-grossing Spider-Man film, #1 film in U.S. history ($964M+ domestic), and #3 all-time globally.'
  },
  'avengers-doomsday': {
    budget: '~$400M est.',
    boxOffice: 'Dec 18, 2026',
    returnVal: '$150M+ Presales',
    returnSub: 'Opening in days · Record tracking',
    roiTone: 'upcoming',
    ratioPct: 50,
    locations: 'Pinewood Studios UK · Bahrain · England',
    award: '27-Star Cast Reveal Livestream Event',
    incident:
      'Originally developed as Avengers: The Kang Dynasty, Marvel executed Hollywood’s biggest creative pivot—bringing back the Russo brothers and unveiling Robert Downey Jr. in an iron mask at San Diego Comic-Con 2024 as Doctor Doom.',
    mindBlower:
      'Marvel announced the massive ensemble through a 5-hour live broadcast slowly panning across 27 physical director’s chairs—confirming Avengers, Fantastic Four, New Avengers, and classic Fox X-Men legends colliding.',
    legacy:
      'With $150M+ in North American ticket presales two weeks before its Dec 18, 2026 premiere, industry trackers project a mammoth global debut rivaling Endgame.'
  },
  'avengers-secret-wars': {
    budget: 'TBA (Mega-Scale)',
    boxOffice: 'Dec 17, 2027',
    returnVal: 'Now Filming',
    returnSub: 'Principal photography began Dec 2026',
    roiTone: 'upcoming',
    ratioPct: 50,
    locations: 'Pinewood Studios, Buckinghamshire, UK',
    award: 'Multiverse Saga Finale · Alan Silvestri Score',
    incident:
      'Just as audiences lined up for Doomsday in December 2026, Anthony and Joe Russo quietly kicked off principal photography for Secret Wars at Pinewood Studios under ironclad NDA vaults.',
    mindBlower:
      'Draws directly from both Jim Shooter’s landmark 1984 Secret Wars and Jonathan Hickman’s 2015 multiversal Battleworld epic—with legendary composer Alan Silvestri returning to score both Doomsday and Secret Wars.',
    legacy:
      'Poised to unite nearly 30 years of Marvel screen history—from 2000’s X-Men and 2002’s Spider-Man to Phase 6’s Fantastic Four—before resetting the MCU for its next era.'
  },

  /* ========================================================================
     8 ESSENTIAL DISNEY+ & LEGACY MULTIVERSE BRIDGES
     ======================================================================== */
  'bridge-wandavision': {
    budget: '~$225M (9 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: '23 Emmy Noms',
    returnSub: '3 Primetime Emmys Won',
    roiTone: 'mega',
    ratioPct: 25,
    locations: 'Pinewood Atlanta · Warner Bros. Ranch',
    award: '1st MCU Disney+ Series · 3 Emmy Wins',
    incident:
      'Episode 1 was filmed entirely in front of a real live studio audience using vintage 1950s tungsten lights, wire rigs, and live camera-trick illusions—with crew dressed in period 1950s clothes.',
    mindBlower:
      'Before shooting, Paul Bettany and Elizabeth Olsen met with legend Dick Van Dyke himself to study authentic 1950s/60s physical sitcom timing, and Kathryn Hahn’s “Agatha All Along” hit #1 on iTunes.',
    legacy:
      'Earned Marvel Studios its very first Emmy Awards and sparked millions of weekly fan theories—proving TV-format storytelling could directly fuel theatrical blockbusters like Multiverse of Madness.'
  },
  'bridge-falcon-winter-soldier': {
    budget: '~$150M (6 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: '5 Emmy Noms',
    returnSub: 'Most-Watched D+ Premiere at Launch',
    roiTone: 'hit',
    ratioPct: 30,
    locations: 'Atlanta · Prague, Czech Republic',
    award: 'Directly Launches Captain America: Brave New World',
    incident:
      'Earthquakes in Puerto Rico and the 2020 COVID lockdown forced production to cancel shoots twice and relocate major action set pieces to Prague under strict quarantine bubbles.',
    mindBlower:
      'The viral “Baron Zemo dancing in a Madripoor club” clip was completely improvised by Daniel Brühl—fans campaigned so loudly that Marvel officially released an hour-long loop cut online.',
    legacy:
      'Wyatt Russell’s portrayal of John Walker drew such intense fan debate online that he became a breakout antihero—returning as a core member of Thunderbolts* / The New Avengers.'
  },
  'bridge-loki': {
    budget: '~$141M / Season',
    boxOffice: 'Disney+ Original',
    returnVal: '10.9M Debut Views',
    returnSub: 'Most-Watched MCU Disney+ Series',
    roiTone: 'mega',
    ratioPct: 22,
    locations: 'Pinewood UK · Atlanta Marriott Marquis',
    award: '11 Emmy Noms · Shattered the Sacred Timeline',
    incident:
      'Owen Wilson had never seen a Marvel movie before joining—so Tom Hiddleston literally taught him a multi-day private “Loki Lectures” masterclass covering a decade of MCU lore.',
    mindBlower:
      'Season 2 built enormous practical 360-degree Time Variance Authority retro-office sets at Pinewood Studios—complete with real pneumatic tube systems and working vintage CRT monitors.',
    legacy:
      'Ke Huy Quan joined Season 2 as O.B. right before sweeping the Oscars for Everything Everywhere All at Once—and the show’s Sacred Timeline lore directly powers Deadpool & Wolverine and Doomsday.'
  },
  'bridge-hawkeye': {
    budget: '~$150M (6 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: '2 Emmy Noms',
    returnSub: 'Launched Kate Bishop & Rogers: The Musical',
    roiTone: 'hit',
    ratioPct: 30,
    locations: 'New York City · Atlanta',
    award: 'Inspired a Real Disneyland Musical Show',
    incident:
      'Hailee Steinfeld was Kevin Feige’s one and only choice for Kate Bishop—Marvel never even auditioned another actor and waited for her Apple TV+ schedule to clear.',
    mindBlower:
      '“Rogers: The Musical” was written by Broadway Tony winners Marc Shaiman and Scott Wittman as a 4-minute joke—then proved so wildly popular that Disney staged a real live 30-minute musical at Disneyland.',
    legacy:
      'Introduced Alaqua Cox as Echo (her very first professional acting role ever!) and triumphantly brought Vincent D’Onofrio’s Kingpin from Netflix’s Daredevil into official MCU canon.'
  },
  'bridge-legacy-spiderman-tobey': {
    budget: '$139M–$258M',
    boxOffice: '$2.51B Trilogy',
    returnVal: '4.2× Combined',
    returnSub: '1st Movie Ever to Hit $100M Opening',
    roiTone: 'mega',
    ratioPct: 24,
    locations: 'New York City · Los Angeles',
    award: 'Spider-Man 2 Won Best VFX Oscar (2005)',
    incident:
      'The cafeteria lunch-tray catch in 2002’s Spider-Man is 100% REAL—no CGI at all! Tobey Maguire used sticky glue on the tray and nailed the blind catch on take 156 after 16 hours of attempts.',
    mindBlower:
      'Alfred Molina’s four Doc Ock tentacles in Spider-Man 2 were real hydraulic puppets named Larry, Moe, Harry, and Flo—controlled live by 16 puppeteers standing just off-camera.',
    legacy:
      '2002’s Spider-Man became the first film in box-office history to smash $100M in a single weekend ($114.8M), proving comic-book cinema could dominate the entire box office.'
  },
  'bridge-legacy-spiderman-andrew': {
    budget: '$230M / $255M',
    boxOffice: '$1.47B Duology',
    returnVal: '3.0× Combined',
    returnSub: '+$985M gross across both films',
    roiTone: 'hit',
    ratioPct: 33,
    locations: 'New York City · Rochester · Los Angeles',
    award: '1st Live-Action MCU-Canon Multiverse Redemption',
    incident:
      'Andrew Garfield—who had dreamed of playing Spider-Man since wearing a homemade Spidey costume at age 3—actually cried the very first time he put on the finished suit in wardrobe.',
    mindBlower:
      'For TASM 2, production shut down Main Street in Rochester, New York for real high-speed police car flips and became the largest film shoot ever staged across New York State at the time.',
    legacy:
      'Though a planned third film was canceled in 2015, Andrew Garfield’s unforgettable return in No Way Home sparked a global fan movement celebrating his emotional Peter Parker.'
  },
  'bridge-ms-marvel': {
    budget: '~$150M (6 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: '98% Rotten Tomatoes',
    returnSub: 'Highest-Rated Live-Action MCU Project Ever',
    roiTone: 'mega',
    ratioPct: 24,
    locations: 'Atlanta · Bangkok, Thailand · Jersey City',
    award: 'Highest Critic Score in MCU History (98%)',
    incident:
      'Iman Vellani had ZERO prior acting credits—her aunt forwarded an open casting call on WhatsApp, she sent a self-tape from her Markham, Ontario bedroom, and got cast on her final day of high school.',
    mindBlower:
      'Vellani is such an obsessive Marvel encyclopedia that she famously debated Kevin Feige face-to-face over whether the MCU is Earth-616 or Earth-199999—and later co-wrote real Marvel Ms. Marvel comics.',
    legacy:
      'Dropped a historic comic-accurate revelation in its finale that quietly planted the official seed for mutants inside the main MCU universe.'
  },
  'bridge-legacy-deadpool': {
    budget: '$58M / $110M',
    boxOffice: '$1.57B Duology',
    returnVal: '9.3× Combined',
    returnSub: 'Deadpool 1 made 13.5× its $58M budget!',
    roiTone: 'mega',
    ratioPct: 11,
    locations: 'Vancouver, British Columbia',
    award: '2 Golden Globe Noms · Changed R-Rated Studios',
    incident:
      'Fox refused to greenlight Deadpool for 11 years—until “mysteriously leaked” CGI test footage went wildly viral online in 2014, forcing Fox to approve it 24 hours later (Ryan Reynolds still jokes he’s “70% sure” he didn’t leak it).',
    mindBlower:
      'Budget cuts were so ruthless on Deadpool 1 that Fox slashed $7M right before filming—forcing Deadpool to “accidentally leave his giant duffel bag of guns in the taxi” so they wouldn’t have to shoot a costly gunfight.',
    legacy:
      'Brad Pitt agreed to film his split-second invisible Vanisher cameo in Deadpool 2 for SAG minimum scale—and one cup of coffee hand-delivered by Ryan Reynolds himself.'
  },
  'bridge-moon-knight': {
    budget: '$148M (6 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: '8 Emmy Noms',
    returnSub: '1 Primetime Emmy Win (Sound Editing)',
    roiTone: 'hit',
    ratioPct: 28,
    locations: 'Budapest, Hungary · Wadi Rum, Jordan',
    award: '8 Primetime Emmy Noms · Oscar Isaac Dual Role',
    incident:
      'Oscar Isaac recruited his real-life brother Michael Hernandez to stand opposite him in every mirror and split-personality scene—recording both halves in real time so Steven and Marc’s banter felt razor-sharp.',
    mindBlower:
      'Because Steven Grant speaks in an eccentric British accent while Marc Spector is a hardened American mercenary, Isaac invented Steven’s voice himself inspired by British comedian Karl Pilkington—and Marvel loved it so much they kept it.',
    legacy:
      'Earned 8 Primetime Emmy nominations (winning for Sound Editing) and proved Marvel Studios could launch a completely standalone psychological thriller with zero prior MCU homework.'
  },
  'bridge-she-hulk': {
    budget: '$225M (9 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: '80% Critics RT',
    returnSub: 'Top General-Audience Disney+ Performer',
    roiTone: 'hit',
    ratioPct: 35,
    locations: 'Atlanta, Georgia · Los Angeles',
    award: '1st MCU Live-Action Legal Sitcom',
    incident:
      'Because Tatiana Maslany had to act as a 6-foot-7 green giant beside normal-sized actors, she wore bulky platform heels and a glowing ping-pong-ball eyeline rig towering above her head so co-stars looked at the right height.',
    mindBlower:
      'Episode 9’s wild finale literally breaks straight out of the Disney+ streaming menu screen—sending She-Hulk marching onto the real Walt Disney Studios Burbank lot to argue with Marvel’s writers room!',
    spoilerSafeMindBlower:
      'Honoring John Byrne’s 1989 Sensational She-Hulk comics, Tatiana Maslany constantly shatters the fourth wall directly into the camera—turning a Marvel superhero show into a sharp legal comedy.',
    legacy:
      'Marvel TV chief Brad Winderbaum later confirmed She-Hulk was one of Disney+’s best-performing shows with general audiences—and triumphantly returned Charlie Cox’s Daredevil in his classic yellow-and-red 1964 suit.'
  },
  'bridge-werewolf-by-night': {
    budget: '~$25M (53m Special)',
    boxOffice: 'Disney+ Original',
    returnVal: '90% Critics RT',
    returnSub: '1st Marvel Studios Special Presentation',
    roiTone: 'mega',
    ratioPct: 20,
    locations: 'Trilith Studios, Atlanta',
    award: '1st MCU Special · Michael Giacchino Directorial Debut',
    incident:
      'Oscar-winning composer Michael Giacchino (Up, The Batman, Spider-Man) pitched directing a 1930s black-and-white Universal monster tribute directly to Kevin Feige—and shot the entire special in just 12 whirlwind days!',
    mindBlower:
      'Instead of relying on CGI, Giacchino built a colossal practical animatronic Man-Thing puppet operated by multiple puppeteers on set—and put Gael García Bernal in hours of real Lon Chaney-style practical werewolf prosthetics.',
    legacy:
      'Launched Marvel’s beloved Special Presentation format with 90% Rotten Tomatoes acclaim, earning a full-color re-release (“Werewolf by Night in Color”) a year later for Halloween.'
  },
  'bridge-gotg-holiday': {
    budget: '~$40M (42m Special)',
    boxOffice: 'Disney+ Original',
    returnVal: '94% Critics RT',
    returnSub: '2nd Highest-Rated MCU Disney+ Entry',
    roiTone: 'mega',
    ratioPct: 22,
    locations: 'Atlanta, Georgia · Los Angeles',
    award: '94% RT · Direct Bridge to Guardians Vol. 3',
    incident:
      'James Gunn wrote the entire 42-minute script in just a few ecstatic days back in 2020 and filmed it back-to-back on the exact same Knowhere sets during Guardians of the Galaxy Vol. 3’s shoot.',
    mindBlower:
      'Kevin Bacon didn’t hesitate for a second when James Gunn called asking him to play a terrified version of himself being chased through his own Beverly Hills mansion by Drax and Mantis—and even sang with alien band Old 97’s!',
    legacy:
      'Gunn called it one of the greatest joys of his career—sneaking crucial canon reveals (Knowhere HQ, Cosmo joining the team, and Mantis’s family secret) into a laugh-out-loud 42-minute Christmas gift.'
  },
  'bridge-secret-invasion': {
    budget: '$212M (6 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: '6-Part Spy Thriller',
    returnSub: 'Samuel L. Jackson’s 1st Solo MCU Lead',
    roiTone: 'steady',
    ratioPct: 45,
    locations: 'London · Leeds · Halifax, United Kingdom',
    award: '1st Solo Nick Fury Headliner · Olivia Colman MCU Debut',
    incident:
      'After 15 years and 11 films as the MCU’s ultimate supporting spymaster, Samuel L. Jackson finally headlined his own solo Marvel story—personally requesting that Nick Fury leave his iconic eyepatch off to show his vulnerability.',
    mindBlower:
      'Oscar winner Olivia Colman had been begging her agent for years to get her into a Marvel project—and stole every single frame of the series as cheerfully ruthless MI6 boss Sonya Falsworth.',
    legacy:
      'Sparked one of Hollywood’s biggest debates over generative tools when its abstract title sequence used experimental AI art—leading Marvel Television to commit explicitly to human-crafted art going forward.'
  },
  'bridge-echo': {
    budget: '$40M (5 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: '1st TV-MA MCU Show',
    returnSub: '#1 Simultaneous Disney+ & Hulu Launch',
    roiTone: 'hit',
    ratioPct: 26,
    locations: 'Atlanta · Peachtree City · Grantville, Georgia',
    award: '1st Marvel Spotlight & First Full-Season Binge Drop',
    incident:
      'Lead star Alaqua Cox—who is deaf and an amputee in real life—had never taken a single acting class before Hawkeye and performed her own brutal close-quarters martial arts fights in Echo’s one-take warehouse brawl.',
    mindBlower:
      'To ensure every single detail of Maya Lopez’s heritage rang true, Marvel Studios partnered directly with the Choctaw Nation of Oklahoma—translating dialogue into authentic Choctaw and even dubbing the entire series in the Choctaw language!',
    legacy:
      'Broke three Marvel Studios firsts in one night: first TV-MA rating, first Marvel Spotlight banner, and first live-action MCU series to drop all episodes simultaneously on both Disney+ and Hulu.'
  },
  'bridge-agatha': {
    budget: '<$40M (9 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: '3 Emmy + 1 Globe Nom',
    returnSub: 'Lowest-Budget Live-Action MCU Series Ever',
    roiTone: 'mega',
    ratioPct: 18,
    locations: 'Trilith Studios Atlanta · Warner Bros. Ranch (LA)',
    award: 'Golden Globe Nom (Kathryn Hahn) · Highest D+ Retention',
    incident:
      'Marvel TV head Brad Winderbaum revealed Agatha All Along cost less than $40M—making it Marvel Studios’ least expensive live-action show ever by building real, gorgeous physical sets for the Witches’ Road instead of costly blue screens.',
    mindBlower:
      'Showrunner Jac Schaeffer pranked fans for two years by announcing four fake shifting titles (“House of Harkness,” “Coven of Chaos,” “Darkhold Diaries,” “The Lying Witch with Great Wardrobe”)—a cheeky nod to Agatha’s trickster nature!',
    legacy:
      'Set a Disney+ record for week-to-week viewer retention, earned Kathryn Hahn a Golden Globe nomination and 3 Primetime Emmy nominations, and proved practical craft beats $200M CGI bloat.'
  },
  'bridge-daredevil-born-again': {
    budget: '~$200M (S1–S2)',
    boxOffice: 'Disney+ Original',
    returnVal: '2 Seasons Streaming',
    returnSub: '7.5M Premiere Views in 5 Days',
    roiTone: 'mega',
    ratioPct: 26,
    locations: 'Harlem · Brooklyn · Yonkers, New York City',
    award: 'Reunited Full Classic Daredevil Cast & Showrunner Model',
    incident:
      'Halfway through filming Season 1, Marvel Studios paused production for a historic creative overhaul—hiring Punisher writer Dario Scardapane as true showrunner and bringing back Karen Page, Foggy Nelson, Bullseye, and Netflix-level brutality.',
    mindBlower:
      'Crews shot directly on real New York streets in Harlem and Brooklyn—reopening real dive bar The Turkey’s Nest as Josie’s Bar so the gritty concrete pulse of Hell’s Kitchen felt indistinguishable from the classic series.',
    legacy:
      'Single-handedly transformed how Marvel makes television—abandoning “6-hour movie” miniseries in favor of multi-season showrunner-led TV with real NYC grit tying straight into Spider-Man: Brand New Day.'
  },
  'bridge-ironheart': {
    budget: '~$100M (6 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: 'Phase 5 Finale',
    returnSub: 'Executive-Produced by Ryan Coogler',
    roiTone: 'hit',
    ratioPct: 32,
    locations: 'Chicago, Illinois · Trilith Studios Atlanta',
    award: 'Official Phase 5 Finale · Practical Hero Armor',
    incident:
      'Instead of painting Dominique Thorne into a gray mocap suit, Legacy Effects built a heavy, fully functional physical Ironheart suit that Dominique actually wore on authentic Chicago streets so real daylight bounced off every plate!',
    mindBlower:
      'After four straight years of fans jokingly predicting “It’s Mephisto!” during every single Marvel show since WandaVision, Ironheart finally delivered Sacha Baron Cohen as the real MCU Mephisto in total secrecy.',
    spoilerSafeMindBlower:
      'Executive producer Ryan Coogler (Black Panther) hand-picked Chicago-born director Sam Bailey and playwright Chinaka Hodge so Riri Williams’s hometown workshop felt authentically South Side Chicago from frame one.',
    legacy:
      'Closed out Phase 5 by fusing Tony Stark’s blue-collar garage-tinkering spirit with supernatural dark magic—setting up Riri Williams’s next generation of armored heroes.'
  },
  'bridge-wonder-man': {
    budget: '~$100M (8 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: 'Emmy Nom (Lead Actor)',
    returnSub: 'Yahya Abdul-Mateen II Comedy Lead Nom',
    roiTone: 'mega',
    ratioPct: 24,
    locations: 'Los Angeles · Real Hollywood Studio Backlots',
    award: 'Emmy-Nominated MCU Hollywood Satire · Destin Daniel Cretton',
    incident:
      'When Marvel first pitched Wonder Man, Yahya Abdul-Mateen II famously demanded “Get Kevin Feige on the phone” so he could shape Simon Williams into a deeply relatable struggling actor rather than a cookie-cutter action lead.',
    mindBlower:
      'Sir Ben Kingsley returned for an unprecedented fourth MCU appearance as lovable washed-up actor Trevor Slattery—improvising so many hilarious Hollywood war stories with Yahya Abdul-Mateen II that crews struggled not to laugh on take.',
    legacy:
      'Earned Yahya Abdul-Mateen II a landmark Primetime Emmy nomination for Lead Actor in a Comedy Series—proving Marvel Spotlight’s character-first storytelling could win over prestige TV critics.'
  },
  'bridge-visionquest': {
    budget: '~$120M (8 eps)',
    boxOffice: 'Disney+ Original',
    returnVal: 'WandaVision Finale',
    returnSub: 'Concludes the WandaVision → Agatha Trilogy',
    roiTone: 'mega',
    ratioPct: 25,
    locations: 'Pinewood Studios, London · Scotland',
    award: 'Zero Generative AI Used · 14-Week Practical Mindspace',
    incident:
      'Production designer Will Hughes-Jones spent 14 weeks physically constructing Vision’s entire 7-room Mindspace mansion at Pinewood Studios—complete with real motorized bookcases hiding sparking wires and zero CG walls!',
    mindBlower:
      'Inside Vision’s Mindspace kitchen alone, prop masters invented 40+ custom Vision-branded products (“Vis-O-Matic” vacuum, “Infinidairy” milk, pixelated fireplace)—and modeled the sunny view outside the windows on the iconic classic Windows desktop rolling-hills screensaver!',
    legacy:
      'Completed the epic 5-year WandaVision → Agatha All Along → VisionQuest trilogy right before Avengers: Doomsday—reuniting Paul Bettany with James Spader’s Ultron, Stark’s legacy AIs, and Raza from 2008’s Iron Man.'
  }
};
