/* ==========================================================================
   MARVEL ORDER — Enriched Lore, 15-Second Spoiler-Free Recaps,
   Chronological Era Dividers, 16 Official Disney+ Series & Specials +
   3 Legacy Multiverse Bridges, Story Edge Notes & Fan Ranks
   ========================================================================== */

const ORDER_EXPLAINERS = {
  release: {
    badge: 'RELEASE ORDER · RECOMMENDED FOR FIRST-TIMERS',
    text: 'Theatrical & official Disney+ release order (2008–2027) — Watch every film and character-intro series in the exact sequence audiences experienced them, preserving every twist.'
  },
  chronological: {
    badge: 'TIMELINE ORDER · IN-UNIVERSE HISTORY (1942 → MULTIVERSE)',
    text: 'Chronological story order from WWII forward — Weaves films and official Disney+ series into in-universe history. Best for rewatches! Watch for amber Spoiler-Shield tags.'
  },
  essential: {
    badge: '26 ESSENTIALS · FAST-TRACK MOVIE SPINE (~56 HRS)',
    text: 'The lean 26-film Avengers, Infinity Stones, and Multiverse spine — Pure theatrical sprint! Switch to Release or Timeline Order anytime for all 16 official Disney+ series.'
  },
  custom: {
    badge: 'MY CUSTOM WATCH PATH',
    text: 'Personalized binge playlist built from your starting point and favorite Marvel storyline.'
  }
};

const FAN_RANKS = [
  { min: 0, title: 'S.H.I.E.L.D. Recruit', badge: 'LEVEL 1', color: '#9CA3AF', nextAt: 6 },
  { min: 6, title: 'Field Agent', badge: 'LEVEL 4', color: '#38BDF8', nextAt: 15 },
  { min: 15, title: 'Earth’s Mightiest Avenger', badge: 'LEVEL 7', color: '#D62828', nextAt: 26 },
  { min: 26, title: 'Infinity Saga Veteran', badge: 'OMEGA', color: '#D9A441', nextAt: 38 },
  { min: 38, title: 'Sorcerer Supreme', badge: 'MYSTIC', color: '#34B374', nextAt: 50 },
  { min: 50, title: 'The Watcher', badge: 'MULTIVERSE', color: '#ECC26C', nextAt: 59 }
];

const MCU_ENRICHMENT = {
  'iron-man': {
    chronoEra: '2010–2012 · Avengers Assembled',
    recap: [
      'No homework required — this is the spark that ignites the entire Marvel Cinematic Universe.',
      'Pay attention to Tony Stark’s arc reactor tech and the shadowy agent Phil Coulson.'
    ],
    lore: {
      easterEgg: 'Captain America’s half-built prototype shield is visible on Tony’s workshop desk while he removes his Mark III armor.',
      cameo: 'Stan Lee appears at the Stark gala mistaken by Tony for Hugh Hefner; Samuel L. Jackson debuts as Nick Fury after the credits.',
      comicOrigin: 'Tales of Suspense #39 (1963) — modernized from Vietnam to Afghanistan with Robert Downey Jr. improvising "I am Iron Man."'
    }
  },
  'incredible-hulk': {
    chronoEra: '2010–2012 · Avengers Assembled',
    recap: [
      'Tony Stark recently revealed himself as Iron Man, and the U.S. military is quietly chasing super-soldier breakthroughs.',
      'Bruce Banner is already on the run in Brazil after a gamma radiation accident.'
    ],
    lore: {
      easterEgg: 'General Ross pulls a canister labeled "Dr. Reinstein" — the comic alias of Abraham Erskine, creator of Captain America’s serum.',
      cameo: 'Lou Ferrigno (1970s TV Hulk) plays a campus security guard, and Robert Downey Jr. shows up in the final bar scene.',
      comicOrigin: 'The Incredible Hulk #1 (1962) — draws heavily on the 1978 TV show’s fugitive tone and introduces Samuel Sterns (The Leader).'
    }
  },
  'iron-man-2': {
    chronoEra: '2010–2012 · Avengers Assembled',
    recap: [
      'Six months ago, Tony Stark shocked the world by announcing "I am Iron Man" on live television.',
      'Nick Fury has already approached Tony about a secret team-up called the Avengers Initiative.'
    ],
    lore: {
      easterEgg: 'Howard Stark’s 1974 Expo notebook contains a hand-drawn sketch of the Tesseract — teasing Captain America and The Avengers.',
      cameo: 'Director Jon Favreau stars as Happy Hogan; Elon Musk briefly chats with Tony in Monaco; young Peter Parker fan theory was later endorsed by Tom Holland.',
      comicOrigin: 'Blends "Demon in a Bottle" (Iron Man #128) with Armor Wars while debuting Natasha Romanoff (Black Widow) and War Machine.'
    }
  },
  'thor': {
    chronoEra: '2010–2012 · Avengers Assembled',
    recap: [
      'At the end of Iron Man 2, Agent Coulson left Tony’s house to investigate a mysterious hammer crater in New Mexico.',
      'S.H.I.E.L.D. is expanding fast as superpowered anomalies begin appearing on Earth.'
    ],
    lore: {
      easterEgg: 'Odin’s Vault briefly displays the Eye of Agamotto, Warlock’s Eye, and a right-handed Infinity Gauntlet (later called "fake" by Hela).',
      cameo: 'Jeremy Renner makes his uncredited MCU debut as Clint Barton (Hawkeye) perched above the crater with a bow.',
      comicOrigin: 'Journey into Mystery #83 (1962) — introduces the Nine Realms, Bifrost Bridge, and Loki’s cosmic rivalry.'
    }
  },
  'captain-america-1': {
    chronoEra: '1942 · WWII Origin',
    recap: [
      'Set decades before Iron Man, this reveals how S.H.I.E.L.D., Tony’s father Howard Stark, and the glowing blue Tesseract first entered history.',
      'Watch how the Super Soldier Serum becomes the blueprint every future villain tries to recreate.'
    ],
    lore: {
      easterEgg: 'At the 1943 Stark Expo, a glass tube displays the original Android Human Torch ("Synthetic Man") from Marvel Comics #1 (1939).',
      cameo: 'Stan Lee plays a decorated WWII general waiting for Steve Rogers at an awards ceremony.',
      comicOrigin: 'Captain America Comics #1 (1941) by Joe Simon & Jack Kirby — introduces the Space Stone disguised as the Tesseract.'
    }
  },
  'the-avengers': {
    chronoEra: '2010–2012 · Avengers Assembled',
    recap: [
      'Iron Man, Captain America (thawed from WWII ice), Thor, Hulk, Black Widow, and Hawkeye have each been tracked by Nick Fury.',
      'Loki fell from Asgard into deep space, while S.H.I.E.L.D. has been secretly studying the glowing blue Tesseract.'
    ],
    lore: {
      easterEgg: 'Tony Stark wears a Black Sabbath shirt — a nod to their classic 1970 song "Iron Man" — and Shawarma Palace became an instant NYC fan pilgrimage.',
      cameo: 'Thanos makes his very first MCU appearance in the mid-credits scene (played here by Damion Poitier before Josh Brolin took over).',
      comicOrigin: 'The Avengers #1 (1963) — Loki’s invasion unites Earth’s Mightiest Heroes and secretly introduces the Mind Stone inside Loki’s scepter.'
    }
  },
  'iron-man-3': {
    chronoEra: '2013–2015 · Age of Ultron',
    recap: [
      'Tony Stark barely survived carrying a nuclear missile through an alien wormhole during the Battle of New York.',
      'Still shaken by learning Earth isn’t alone in the cosmos, Tony has been obsessively building dozens of remote-controlled Iron Man suits.'
    ],
    lore: {
      easterEgg: 'The Mark XLII suit numbers pay tribute to classic Iron Man armor variants, including "Silver Centurion" and "Heartbreaker."',
      cameo: 'Mark Ruffalo returns in the post-credits scene as Bruce Banner, revealing the entire movie was Tony venting to him like a therapist.',
      comicOrigin: 'Adapts Warren Ellis’s acclaimed "Extremis" arc (2005) — and plants the Ten Rings lore that pays off eight years later in Shang-Chi.'
    }
  },
  'thor-2': {
    chronoEra: '2013–2015 · Age of Ultron',
    recap: [
      'After the Battle of New York, Thor brought Loki back to Asgard in chains along with the Space Stone (Tesseract).',
      'Thor hasn’t seen Jane Foster on Earth in two years while restoring peace across the Nine Realms.'
    ],
    lore: {
      easterEgg: 'Erik Selvig’s chalkboard lists "616 Universe" (Marvel Comics’ main reality), "The Fault," and "Crossroads" years before the Multiverse Saga.',
      cameo: 'Chris Evans filmed a hilarious surprise cameo as Loki shapeshifting into Captain America.',
      comicOrigin: 'Introduces the crimson Reality Stone (Aether) and The Collector (Benicio del Toro), bridging Earth directly to cosmic Marvel.'
    }
  },
  'captain-america-2': {
    chronoEra: '2013–2015 · Age of Ultron',
    recap: [
      'Steve Rogers works alongside Black Widow for Nick Fury’s S.H.I.E.L.D., struggling to adjust to modern surveillance politics.',
      'Remember Steve’s WWII best friend Bucky Barnes, who fell from a Hydra train in 1945.'
    ],
    lore: {
      easterEgg: 'Agent Sitwell casually name-drops "Stephen Strange" as an algorithmic threat two full years before Doctor Strange debuted.',
      cameo: 'Robert Redford stars as Alexander Pierce in homage to 1970s paranoid thrillers like Three Days of the Condor; Abed (Danny Pudi) plays a S.H.I.E.L.D. tech.',
      comicOrigin: 'Ed Brubaker’s landmark Winter Soldier run (2005) — shatters S.H.I.E.L.D. and debuts Sam Wilson (Falcon).'
    }
  },
  'guardians-1': {
    chronoEra: '2013–2015 · Age of Ultron',
    recap: [
      'Leave Earth behind! The purple Titan Thanos (glimpsed after The Avengers) is hunting powerful cosmic Infinity Stones.',
      'The Collector (from Thor: The Dark World’s credits) is already hoarding artifacts at Knowhere.'
    ],
    lore: {
      easterEgg: 'Inside the Collector’s museum you can spot Cosmo the Spacedog, a Dark Elf, a Chitauri soldier, and Howard the Duck.',
      cameo: 'Nathan Fillion voices the blue alien inmate Peter Quill confronts, and Josh Brolin makes his official debut as Thanos.',
      comicOrigin: 'Dan Abnett & Andy Lanning’s 2008 Guardians run — delivers the first full explanation of all six Infinity Stones and debuts the Power Stone.'
    }
  },
  'avengers-2': {
    chronoEra: '2013–2015 · Age of Ultron',
    recap: [
      'S.H.I.E.L.D. collapsed in The Winter Soldier, leaving the Avengers independently hunting Hydra cells to recover Loki’s stolen scepter.',
      'Tony Stark is still haunted by the alien army from New York and wants a global defense shield.'
    ],
    lore: {
      easterEgg: 'Ulysses Klaue’s stolen metal introduces Wakanda and Vibranium lore three years before Black Panther.',
      cameo: 'Stan Lee drinks Asgardian liquor with Thor and gets carried out slurring "Excelsior!"; Julie Delpy appears in Natasha’s Red Room flashback.',
      comicOrigin: 'Unlocks the Mind Stone from Loki’s scepter, creating Vision and debuting Wanda Maximoff (Scarlet Witch) — setting up Civil War and Infinity War.'
    }
  },
  'ant-man': {
    chronoEra: '2013–2015 · Age of Ultron',
    recap: [
      'After Sokovia’s destruction in Age of Ultron, the Avengers moved into a brand-new upstate New York Avengers Compound.',
      'Decades ago, genius physicist Hank Pym worked for Howard Stark and Peggy Carter at S.H.I.E.L.D. before quitting in secret.'
    ],
    lore: {
      easterEgg: 'While shrinking into the Quantum Realm, Janet van Dyne’s silhouette briefly appears in the subatomic particles — foreshadowing Ant-Man 2 & Endgame.',
      cameo: 'Anthony Mackie appears as Falcon guarding the Avengers Compound, directly triggering Scott Lang’s recruitment into Civil War.',
      comicOrigin: 'Marvel Premiere #47 (1979) — introduces Scott Lang and the Quantum Realm, which eventually becomes the key to defeating Thanos.'
    }
  },
  'captain-america-3': {
    chronoEra: '2016–2018 · Road to Infinity War',
    recap: [
      'Collateral damage from New York, Washington D.C., and Sokovia has left world governments demanding strict oversight of the Avengers.',
      'Steve Rogers has been searching for his brainwashed friend Bucky Barnes, while Tony Stark carries deep guilt over creating Ultron.'
    ],
    lore: {
      easterEgg: 'The iconic comic cover splash of Iron Man blasting Captain America’s shield is recreated frame-for-frame in the final Siberia bunker fight.',
      cameo: 'Tom Holland (Spider-Man) and Chadwick Boseman (Black Panther) make electrifying MCU debuts; Jim Rash plays an MIT dean.',
      comicOrigin: 'Mark Millar’s Civil War (2006) — fractures the Avengers right before Thanos arrives, leaving Earth divided.'
    }
  },
  'doctor-strange': {
    chronoEra: '2016–2018 · Road to Infinity War',
    recap: [
      'Earth’s Avengers protect the physical world, but hidden mystic sanctuaries guard reality itself from interdimensional threats.',
      'Four Infinity Stones have appeared so far — this film introduces the emerald Time Stone.'
    ],
    lore: {
      easterEgg: 'Before his car crash, Strange rejects a patient with a "35-year-old Air Force colonel crushed in experimental armor" — a nod to War Machine or Hammer Tech.',
      cameo: 'Chris Hemsworth appears in the mid-credits scene sipping endlessly refilling beer, bridging straight into Thor: Ragnarok.',
      comicOrigin: 'Strange Tales #110 (1963) by Steve Ditko — unlocks the Multiverse concept, astral projection, and the Eye of Agamotto.'
    }
  },
  'guardians-2': {
    chronoEra: '2013–2015 · Age of Ultron',
    recap: [
      'Only a few months after saving Xandar with the Power Stone, the Guardians are famous mercenaries-for-hire.',
      'Baby Groot is regrowing from a twig, Nebula is still hunting Gamora, and nobody knows who Peter Quill’s alien father is.'
    ],
    lore: {
      easterEgg: 'One of the five post-credits scenes reveals Ayesha’s golden birthing pod for Adam Warlock (paid off in Guardians Vol. 3).',
      cameo: 'Stan Lee chats with actual Watchers on an asteroid — confirming the fan theory that he is a Watcher informant; Sylvester Stallone & David Hasselhoff cameo.',
      comicOrigin: 'Draws on Celestial mythology and Mantis’s debut while forging the found-family bond tested in Infinity War.'
    }
  },
  'spider-man-1': {
    chronoEra: '2016–2018 · Road to Infinity War',
    recap: [
      'Tony Stark recruited 15-year-old Peter Parker for the airport clash in Civil War and let him keep the high-tech Stark suit.',
      'Cleanup crews salvaged Chitauri alien tech from the 2012 Battle of New York — and some of it hit the black market.'
    ],
    lore: {
      easterEgg: 'Aaron Davis (Donald Glover) mentions having a "nephew in this neighborhood" — directly teasing Miles Morales.',
      cameo: 'Chris Evans filmed deadpan high-school detention PSAs as Captain America; Jennifer Connelly voices Peter’s suit AI Karen (married in real life to Vision’s Paul Bettany!).',
      comicOrigin: 'Captures Stan Lee & Steve Ditko’s teen Spider-Man spirit, including the iconic rubble-lifting panel from Amazing Spider-Man #33.'
    }
  },
  'thor-3': {
    chronoEra: '2016–2018 · Road to Infinity War',
    recap: [
      'Loki secretly took Odin’s throne at the end of Thor: The Dark World, and Hulk vanished in a Quinjet after Age of Ultron.',
      'Thor has spent two years searching the galaxy for Infinity Stones without finding a single one.'
    ],
    lore: {
      easterEgg: 'The Grandmaster’s tower displays sculpted heads of past champions including Beta Ray Bill, Man-Thing, Ares, and Bi-Beast.',
      cameo: 'Matt Damon, Sam Neill, and Luke Hemsworth perform a hysterical Asgardian stage play as Loki, Odin, and Thor.',
      comicOrigin: 'Fuses Greg Pak’s "Planet Hulk" with Jack Kirby’s cosmic Thor art — and ends seconds before Thanos’s ship intercepts Asgard.'
    }
  },
  'black-panther': {
    chronoEra: '2016–2018 · Road to Infinity War',
    recap: [
      'King T’Chaka was assassinated in Captain America: Civil War, leaving Prince T’Challa to return home and claim Wakanda’s throne.',
      'Ulysses Klaue (from Age of Ultron) is still out there trafficking stolen Wakandan Vibranium.'
    ],
    lore: {
      easterEgg: 'Shuri mocks Everett Ross as "another broken white boy for us to fix" — referring to Bucky Barnes, who is healing in Wakanda (seen in the post-credits).',
      cameo: 'Stan Lee scoops up T’Challa’s casino chips in Busan, South Korea.',
      comicOrigin: 'Draws deeply from Christopher Priest and Ta-Nehisi Coates’s Black Panther runs — establishing Wakanda as the final battleground of Infinity War.'
    }
  },
  'avengers-infinity-war': {
    chronoEra: '2016–2018 · Road to Infinity War',
    recap: [
      'The Avengers are still fractured from Civil War: Tony is in New York, Steve’s secret team is underground, and Thor’s refugee ship was just ambushed by Thanos.',
      'Five Infinity Stones are scattered across Asgard’s ship, Xandar, Knowhere, Vision’s forehead, and Doctor Strange’s neck — only the Soul Stone’s location is unknown.'
    ],
    lore: {
      easterEgg: 'Red Skull’s return as the Soul Stone keeper pays off his 2011 disappearance into the Tesseract portal in Captain America: The First Avenger.',
      cameo: 'Arrested Development’s Tobias Fünke (blue-painted Bluth) can be spotted trapped in a glass case inside the Collector’s ruined museum — a Russo brothers homage.',
      comicOrigin: 'Jim Starlin’s The Infinity Gauntlet (1991) — delivers the culmination of ten years of storytelling and debuts the Soul Stone.'
    }
  },
  'ant-man-2': {
    chronoEra: '2016–2018 · Road to Infinity War',
    chronoSpoilerWarn: 'Chronological Spoiler Shield: Stop before the mid-credits scene if this is your first watch — it connects directly to the ending of Avengers: Infinity War!',
    recap: [
      'Scott Lang took a plea deal for house arrest after helping Captain America in Civil War, straining his relationship with Hank Pym and Hope.',
      'Hank and Hope believe Janet van Dyne is still alive inside the Quantum Realm.'
    ],
    lore: {
      easterEgg: 'Hidden inside the Quantum Realm background is a tiny domed city — a direct visual tease of Kang’s Chronopolis from Quantumania.',
      cameo: 'Stan Lee watches his car shrink to toy size and mutters "Well, the 60s were fun, but now I’m paying for it."',
      comicOrigin: 'Establishes the Quantum Tunnel and subatomic time vortices that make Avengers: Endgame’s Time Heist possible.'
    }
  },
  'captain-marvel': {
    chronoEra: '1995 · Cosmic Awakening',
    chronoSpoilerWarn: 'Chronological Spoiler Shield: Skip the mid-credits scene on a first watch — it jumps ahead 23 years and spoils Avengers: Infinity War!',
    recap: [
      'Set in 1995 (15 years before Iron Man), this explains how a younger Nick Fury first encountered aliens, the Tesseract, and why he created the Avengers.',
      'If watching in Release Order, remember Nick Fury’s distressed pager flashing Carol’s star emblem at the end of Infinity War.'
    ],
    lore: {
      easterEgg: 'Young Monica Rambeau helps pick Carol’s red-and-blue suit colors — setting up her own photon-powered hero journey in WandaVision and The Marvels.',
      cameo: 'Stan Lee reads his actual 1995 Mallrats script on a Los Angeles train — the first film released after his passing, with a heartfelt Marvel logo tribute.',
      comicOrigin: 'Kelly Sue DeConnick’s Captain Marvel run — introduces the Kree-Skrull War and Goose the Flerken.'
    }
  },
  'avengers-endgame': {
    chronoEra: '2023–2024 · The Blip & Aftermath',
    recap: [
      'Thanos succeeded in collecting all six Infinity Stones and snapped away half of all life in the universe.',
      'Captain Marvel just answered Nick Fury’s 1995 pager, while Scott Lang was left stranded inside the Quantum Realm.'
    ],
    lore: {
      easterEgg: 'Morgan Stark’s "I love you 3000" was inspired by Robert Downey Jr.’s own kids; Howard the Duck actually fights in the Portals battle behind the Wasp!',
      cameo: 'Joe Russo appears in Steve’s grief support group; Ken Jeong plays the storage guard; Harley Keener (the kid from Iron Man 3) attends Tony’s funeral.',
      comicOrigin: 'A love letter to 60 years of Avengers comics — including Cap wielding Mjolnir (Thor #390) and finally uttering "Avengers… Assemble!"'
    }
  },
  'spider-man-2': {
    chronoEra: '2023–2024 · The Blip & Aftermath',
    recap: [
      'Eight months after the Avengers reversed the Blip and Tony Stark sacrificed himself, the world is asking who will be the "next Iron Man."',
      '16-year-old Peter Parker just wants a normal summer school trip to Europe with MJ and Ned.'
    ],
    lore: {
      easterEgg: 'License plates across Europe reference classic comic issues: ASM 28965 (Amazing Spider-Man #28) and TASM 143 (first Hydro-Man).',
      cameo: 'J.K. Simmons makes a jaw-dropping return as J. Jonah Jameson — the first legacy actor to cross over from Sam Raimi’s Spider-Man universe.',
      comicOrigin: 'Iconic Mysterio illusion sequences straight from Steve Ditko’s Amazing Spider-Man #13 — and the mid-credits cliffhanger that launches No Way Home.'
    }
  },
  'black-widow': {
    chronoEra: '2016–2018 · Road to Infinity War',
    chronoSpoilerWarn: 'Chronological Spoiler Shield: Skip the post-credits scene on a first watch — it is set in 2024 and spoils Natasha’s fate in Avengers: Endgame!',
    recap: [
      'Set right after Captain America: Civil War, Natasha Romanoff is a fugitive on the run from Secretary Ross for helping Steve escape.',
      'Before joining S.H.I.E.L.D., Natasha was trained in the secretive Russian Red Room alongside her surrogate sister Yelena.'
    ],
    lore: {
      easterEgg: 'Yelena’s green vest with "so many pockets" is the exact tactical vest Natasha wears throughout Avengers: Infinity War.',
      cameo: 'Julia Louis-Dreyfus appears as Valentina Allegra de Fontaine in the post-credits scene, quietly assembling the Thunderbolts* team.',
      comicOrigin: 'Introduces Yelena Belova and Red Guardian — key heroes carrying the torch into Hawkeye and Thunderbolts*.'
    }
  },
  'shang-chi': {
    chronoEra: '2023–2024 · The Blip & Aftermath',
    bridgeHint: 'Clean standalone Phase 4 jump-in — no Disney+ series required!',
    recap: [
      'The shadowy Ten Rings organization first appeared back in Iron Man (2008) and was hijacked by an actor named Trevor Slattery in Iron Man 3.',
      'Now meet the real, thousand-year-old leader behind the Ten Rings — and the son who ran away to San Francisco.'
    ],
    lore: {
      easterEgg: 'The golden fighting cage matches Wong against Abomination (from 2008’s Incredible Hulk) — teasing Abomination’s return in She-Hulk.',
      cameo: 'Mark Ruffalo (Bruce Banner) and Brie Larson (Captain Marvel) analyze the Ten Rings’ mysterious cosmic beacon with Wong in the mid-credits.',
      comicOrigin: 'Master of Kung Fu (1973) reimagined with wuxia martial arts cinema and the mystical realm of Ta Lo.'
    }
  },
  'eternals': {
    chronoEra: '2023–2024 · The Blip & Aftermath',
    bridgeHint: 'Standalone cosmic mythology — pays off directly in Captain America: Brave New World.',
    recap: [
      'The Avengers’ 2023 snap restored billions of lives on Earth — unleashing a massive surge of cosmic energy.',
      'Unbeknownst to humanity, ten immortal beings called Eternals have secretly watched over Earth since 5000 BC.'
    ],
    lore: {
      easterEgg: 'Dane Whitman opens the Ebony Blade box while an off-screen voice warns him — that voice is Mahershala Ali’s Blade!',
      cameo: 'Harry Styles debuts as Eros (Starfox), Thanos’s charming brother, alongside Patton Oswalt as Pip the Troll.',
      comicOrigin: 'Jack Kirby’s 1976 Eternals saga — leaves the giant frozen Celestial Tiamut in the Indian Ocean, becoming Earth’s source of Adamantium.'
    }
  },
  'spider-man-3': {
    chronoEra: '2023–2024 · The Blip & Aftermath',
    bridgeHint: 'Multiverse Boost: Tobey Maguire’s & Andrew Garfield’s Spider-Man films make this payoff 10× more emotional.',
    recap: [
      'Seconds ago at the end of Far From Home, Mysterio framed Spider-Man and exposed Peter Parker’s identity to the entire world.',
      'Desperate to protect MJ and Ned’s futures, Peter turns to Doctor Strange for a spell to make everyone forget.'
    ],
    lore: {
      easterEgg: 'Charlie Cox returns as Matt Murdock catching a flying brick — officially welcoming Netflix’s Daredevil into the MCU.',
      cameo: 'Tobey Maguire, Andrew Garfield, Willem Dafoe, Alfred Molina, Jamie Foxx, and Tom Hardy (Venom in mid-credits) collide across three decades of cinema.',
      comicOrigin: 'Reimagines "One More Day" into a heartfelt celebration of Spider-Man’s legacy and resets Peter to a classic solo street-level hero.'
    }
  },
  'doctor-strange-2': {
    chronoEra: '2023–2024 · The Blip & Aftermath',
    bridgeHint: 'Key Bridge: WandaVision (Disney+) explains Wanda’s grief and the forbidden Darkhold book.',
    recap: [
      'Stephen Strange helped Peter Parker survive a multiverse rift in No Way Home, while Wong became Sorcerer Supreme during the 5-year Blip.',
      'Wanda Maximoff (Scarlet Witch) recently endured a heartbreaking magical crisis in Westview and began studying the forbidden Darkhold.'
    ],
    lore: {
      easterEgg: 'Sam Raimi’s signature 1973 Oldsmobile Delta 88 floats through the collapsing incursion universe — a classic Evil Dead director trademark.',
      cameo: 'Earth-838’s Illuminati features Patrick Stewart (Professor X in the animated yellow hoverchair!), John Krasinski (Mr. Fantastic), Hayley Atwell, and Bruce Campbell.',
      comicOrigin: 'Introduces Multiverse "Incursions" from Jonathan Hickman’s Secret Wars (2015) — the central catastrophe leading straight to Doomsday.'
    }
  },
  'thor-4': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: 'Direct sequel to Thor: Ragnarok & Avengers: Endgame — no series needed.',
    recap: [
      'At the end of Endgame, Thor crowned Valkyrie King of New Asgard and flew off into space aboard the Guardians of the Galaxy’s ship.',
      'Meanwhile back on Earth, Thor’s ex-girlfriend Jane Foster hasn’t been seen since Thor: The Dark World.'
    ],
    lore: {
      easterEgg: 'The cosmic statue chamber of Eternity includes faces of The Living Tribunal, The Watcher, Death, and Infinity straight from 1990s cosmic comics.',
      cameo: 'Brett Goldstein (Ted Lasso’s Roy Kent) debuts as Hercules in the mid-credits; Melissa McCarthy joins the Asgardian theater troupe as fake Hela.',
      comicOrigin: 'Combines Jason Aaron’s iconic "Gorr the God Butcher" and "The Mighty Thor" (Jane Foster) storylines.'
    }
  },
  'black-panther-2': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: 'Direct sequel to Black Panther & Endgame — introduces Ironheart and Namor.',
    recap: [
      'Wakanda opened its borders to the world after Black Panther, and helped lead the final stand against Thanos in Endgame.',
      'Now Wakanda mourns the sudden loss of King T’Challa while foreign powers hunt for Vibranium beneath the ocean.'
    ],
    lore: {
      easterEgg: 'Namor explicitly calls himself a "mutant" — one of the very first official mentions of mutants in Earth-616 MCU history.',
      cameo: 'Michael B. Jordan makes a stunning surprise return in the Ancestral Plane, and Lake Bell plays an underwater CIA scientist.',
      comicOrigin: 'Debuts Namor the Sub-Mariner (Marvel’s very first hero from 1939!) reimagined through Mesoamerican Talokan mythology.'
    }
  },
  'ant-man-3': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: 'Key Bridge: Loki Season 1 (Disney+) explains Kang variants and the collapsing Multiverse.',
    recap: [
      'Scott Lang became a celebrity memoir author after helping invent the Endgame Time Heist, while his daughter Cassie grew up during the 5-year Blip.',
      'Janet van Dyne never told her family what really happened during her 30 years trapped inside the Quantum Realm.'
    ],
    lore: {
      easterEgg: 'The Council of Kangs arena showcases comic-accurate variants Rama-Tut, Immortus, and Scarlet Centurion.',
      cameo: 'Tom Hiddleston and Owen Wilson appear in the post-credits scene teasing Loki Season 2; Bill Murray plays Lord Krylar.',
      comicOrigin: 'Explores the subatomic Microverse and sets up the TVA’s multiverse monitoring before Deadpool & Wolverine.'
    }
  },
  'guardians-3': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: 'Direct trilogy finale — watch Guardians 1, 2, Infinity War & Endgame first.',
    recap: [
      'The Gamora from 2018 died on Vormir, and the alternate 2014 Gamora from Endgame joined the Ravagers with zero memory of Peter Quill.',
      'The Guardians bought Knowhere from The Collector and made it their home base — while Rocket hides dark trauma from his creation.'
    ],
    lore: {
      easterEgg: 'Counter-Earth’s suburban neighborhood and hallways mirror classic sci-fi/comic panels, and Rocket’s badge number 89P13 references his 1989 comic history.',
      cameo: 'Nathan Fillion returns in a new role as Master Karja; Pete Davidson voices Phlektik; Jennifer Holland & Judy Greer cameo.',
      comicOrigin: 'Delivers Rocket Raccoon’s heartbreaking High Evolutionary origin and passes the Guardians torch to a brand-new cosmic roster.'
    }
  },
  'the-marvels': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: 'Key Bridge: Ms. Marvel & WandaVision (Disney+) introduce Kamala Khan and Monica Rambeau’s powers.',
    recap: [
      'Carol Danvers destroyed the Kree Supreme Intelligence off-screen, triggering a bitter Kree civil war.',
      'Monica Rambeau (the little girl from 1995’s Captain Marvel) gained light-manipulation powers in Westview, and teen superfan Kamala Khan unlocked a cosmic bangle.'
    ],
    lore: {
      easterEgg: 'Kamala recruits Kate Bishop (from Hawkeye) using Nick Fury’s exact 2008 Iron Man speech — launching the Young Avengers.',
      cameo: 'Kelsey Grammer returns as Beast (X-Men!) in an alternate universe mid-credits scene alongside Lashana Lynch as Binary.',
      comicOrigin: 'Ties quantum entanglement to multiverse incursions — physically crossing an MCU hero into the classic X-Men universe.'
    }
  },
  'deadpool-wolverine': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: 'Multiverse Boost: Loki (TVA lore) + Deadpool 1–2 & Logan (2017) unlock every joke and tearjerker.',
    recap: [
      'In Deadpool 2, Wade Wilson stole Cable’s time-travel watch and tried to audition for the Avengers on Earth-616.',
      'Meanwhile, the Time Variance Authority (from Loki) oversees dying timelines and dumps pruned variants into The Void.'
    ],
    lore: {
      easterEgg: 'Hugh Jackman wears Wolverine’s iconic yellow-and-blue mask for the first time in 24 years of live-action films — plus a Hulkbuster-style Hulk reflection in his claws!',
      cameo: 'Chris Evans (as Johnny Storm!), Wesley Snipes (Blade), Jennifer Garner (Elektra), Channing Tatum (Gambit), and Henry Cavill ("Cavillrine").',
      comicOrigin: 'Celebrates 25 years of Fox Marvel cinema while merging Deadpool, Wolverine, and the X-Men directly into MCU Multiverse canon.'
    }
  },
  'captain-america-4': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: 'Key Bridge: The Falcon and the Winter Soldier (Disney+) shows Sam accepting Steve’s shield.',
    recap: [
      'Steve Rogers passed Captain America’s shield to Sam Wilson at the end of Endgame, and Sam officially claimed the mantle.',
      'Thaddeus Ross (from Incredible Hulk & Civil War) is now U.S. President, and the frozen Celestial Tiamut (from Eternals) sparked a global race for Adamantium.'
    ],
    lore: {
      easterEgg: 'Samuel Sterns (Tim Blake Nelson) finally pays off his cliffhanger mutation from The Incredible Hulk — 17 real-world years later!',
      cameo: 'Sebastian Stan drops by as Congressman Bucky Barnes, and Liv Tyler returns as Betty Ross for the first time since 2008.',
      comicOrigin: 'Brings Red Hulk and Adamantium into the main MCU timeline while Sam resolves to rebuild the Avengers.'
    }
  },
  'thunderbolts': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: 'Key Bridges: Black Widow + Falcon & Winter Soldier + Ant-Man & the Wasp introduce this misfit squad.',
    recap: [
      'CIA Director Valentina Allegra de Fontaine has been quietly recruiting disgraced soldiers and ex-assassins since Black Widow.',
      'Yelena Belova, Bucky Barnes, Red Guardian, Ghost, and U.S. Agent find themselves caught in a deadly shadow-ops conspiracy.'
    ],
    lore: {
      easterEgg: 'Valentina’s headquarters is the newly purchased former Avengers Tower in Manhattan — solving a mystery teased since Spider-Man: Homecoming.',
      cameo: 'Introduces Bob / Sentry (Lewis Pullman), one of the most powerful and volatile beings in Marvel Comics.',
      comicOrigin: 'Kurt Busiek’s Thunderbolts (1997) meets gritty team redemption — directly setting up the team dynamic heading into Avengers: Doomsday.'
    }
  },
  'fantastic-four': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: '100% fresh retro-futuristic starting point on Earth-828 — zero homework required!',
    recap: [
      'Step onto Earth-828, a vibrant 1960s retro-futuristic alternate universe where Marvel’s First Family are already beloved global heroes.',
      'Watch closely for how this separate reality connects to the colliding Earth-616 multiverse.'
    ],
    lore: {
      easterEgg: 'Earth-828 is named after Jack Kirby’s birthday (August 28) — honoring the legendary co-creator of the Fantastic Four.',
      cameo: 'Galactus (Ralph Ineson) and Silver Surfer (Julia Garner) bring Kirby-scale cosmic awe — with a direct tease toward Doctor Doom.',
      comicOrigin: 'Fantastic Four #1 (1961) & The Galactus Trilogy (#48–50) — launches Reed, Sue, Johnny, and Ben straight into Avengers: Doomsday.'
    }
  },
  'spider-man-4': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: 'Direct sequel to Spider-Man: No Way Home’s clean-slate ending.',
    recap: [
      'Doctor Strange’s final spell in No Way Home erased Peter Parker from everyone’s memory — including MJ, Ned, and every Avenger.',
      'Living alone in a tiny apartment with a hand-sewn blue-and-red suit, Peter is starting fresh as a pure friendly neighborhood Spider-Man.'
    ],
    lore: {
      easterEgg: 'Titled after the 2008 comics soft-reboot "Brand New Day" that returned Peter Parker to solo street-level heroism.',
      cameo: 'Connects street-level New York heroes directly to the looming multiversal storm of Doomsday.',
      comicOrigin: 'Directed by Shang-Chi’s Destin Daniel Cretton — bridges grounded Spider-Man grit into the Avengers Phase 6 climax.'
    }
  },
  'avengers-doomsday': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: 'Phase 6 Event: Fantastic Four, Thunderbolts*, Captain America 4, Loki & Deadpool & Wolverine all converge here.',
    recap: [
      'Multiverse incursions (warned about in Doctor Strange 2 & Loki) are pushing Earth-616, Earth-828 (Fantastic Four), and the X-Men universe onto a collision course.',
      'Sam Wilson’s new Avengers, the Thunderbolts*, and Marvel’s First Family must unite against a terrifying mastermind wearing a familiar face.'
    ],
    lore: {
      easterEgg: 'Marks the Russo brothers’ return to directing Avengers alongside Robert Downey Jr. returning to the MCU as Victor von Doom.',
      cameo: 'Unites Earth-616 Avengers, Fantastic Four, Thunderbolts*, and legacy multiverse icons in one collision event.',
      comicOrigin: 'Inspired by Jonathan Hickman’s Time Runs Out / Avengers saga — setting the stage for Battleworld in Secret Wars.'
    }
  },
  'avengers-secret-wars': {
    chronoEra: '2025–2027 · The Multiverse Era',
    bridgeHint: 'Grand Finale of the entire Multiverse Saga — watch Avengers: Doomsday first!',
    recap: [
      'Following the cataclysmic events of Avengers: Doomsday, surviving fragments of realities are forged together across the multiverse.',
      'Every hero thread since 2008 (and legacy Marvel universes before it) converges for the ultimate battle for reality itself.'
    ],
    lore: {
      easterEgg: 'Shares its name with both Jim Shooter’s iconic 1984 crossover and Jonathan Hickman’s 2015 Battleworld masterpiece.',
      cameo: 'Expected to gather generations of Marvel cinema heroes for the biggest finale since Endgame.',
      comicOrigin: 'Secret Wars (2015) — reshapes the entire Marvel Cinematic Universe into a unified next era.'
    }
  }
};

/* --------------------------------------------------------------------------
   16 OFFICIAL DISNEY+ MCU SERIES & SPECIALS + 3 LEGACY MULTIVERSE BRIDGES
   Included in the main Release & Timeline mix by default so viewers get
   complete character introductions (WandaVision → Agatha → VisionQuest,
   Loki, Falcon & Winter Soldier, Hawkeye, Moon Knight, Ms. Marvel, She-Hulk,
   Werewolf by Night, GotG Holiday Special, Secret Invasion, Echo,
   Daredevil: Born Again, Ironheart, Wonder Man).
   -------------------------------------------------------------------------- */
const MCU_BRIDGES = [
  {
    id: 'bridge-wandavision',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 9 Eps',
    title: 'WandaVision',
    releaseYear: 2021,
    timelineYear: 'Nov 2023',
    releaseOrder: 23.2,
    chronoOrder: 23.3,
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMin: 350,
    essential: false,
    director: 'Matt Shakman',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-90affd1f-0851-48bc-9cab-c142d5c9c20c',
    palette: ['#5A1424', '#D62828'],
    heroes: ['Scarlet Witch', 'Vision', 'Monica Rambeau', 'Agatha Harkness'],
    arcs: ['multiverse', 'series'],
    artifact: 'The Darkhold · Chaos Magic',
    starterHook: 'Shortly after Endgame, Wanda Maximoff and Vision appear to be living an idyllic suburban life through decades of classic TV sitcoms — until unsettling cracks shatter the illusion.',
    hook: 'Grieving after Endgame, Wanda Maximoff traps a New Jersey town inside decades of classic sitcom TV — until reality cracks.',
    whyItMatters: 'Essential intro to Wanda’s Scarlet Witch era, Monica Rambeau’s superpowers, Agatha Harkness, and the rebooted Vision — launching the WandaVision → Agatha All Along → VisionQuest trilogy.',
    storyLink: 'Transforms Wanda into the Scarlet Witch, empowers Monica Rambeau, and launches the Agatha & VisionQuest trilogy',
    postCredits: 'Mid-credits links Monica to Nick Fury in space; post-credits shows Wanda studying an ancient spellbook.',
    watchBefore: ['avengers-endgame'],
    leadsInto: ['doctor-strange-2', 'the-marvels', 'bridge-agatha', 'bridge-visionquest'],
    clips: [
      { tag: 'Official Trailer', title: 'WandaVision — Official Disney+ Trailer', videoId: 'AD7s_jQOCrQ' }
    ],
    chronoEra: '2023–2024 · The Blip & Aftermath',
    recap: [
      'Set just three weeks after Avengers: Endgame — Vision died in Infinity War and was not brought back by the Blip.',
      'Monica Rambeau (the young girl from 1995’s Captain Marvel) just returned from the 5-year Blip as a S.W.O.R.D. agent.'
    ],
    lore: {
      easterEgg: 'Every fake TV commercial inside the sitcoms replays a specific trauma from Wanda’s MCU history (Stark toaster, Strucker watch, Lagos paper towels).',
      cameo: 'Evan Peters (Fox X-Men’s Quicksilver) appears in a meta-casting twist as "Ralph Bohner," while S.W.O.R.D. unleashes White Vision — setting up VisionQuest.',
      comicOrigin: 'Inspired by House of M (2005) and Tom King’s Vision — Marvel Studios’ very first Disney+ series.'
    }
  },
  {
    id: 'bridge-falcon-winter-soldier',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 6 Eps',
    title: 'The Falcon and the Winter Soldier',
    releaseYear: 2021,
    timelineYear: 'Spring 2024',
    releaseOrder: 23.4,
    chronoOrder: 23.8,
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMin: 300,
    essential: false,
    director: 'Kari Skogland',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-3c08a31a-2350-4aaf-90d0-88def4c551bf',
    palette: ['#183654', '#C0392B'],
    heroes: ['Captain America', 'Bucky Barnes'],
    arcs: ['cap', 'series'],
    artifact: 'Vibranium Shield · Super Soldier Serum',
    starterHook: 'Six months after Endgame, Sam Wilson and Bucky Barnes confront what Captain America’s shield truly represents in a chaotic post-Blip world.',
    hook: 'Six months after Endgame, Sam Wilson and Bucky Barnes confront what Captain America’s shield truly represents in a chaotic post-Blip world.',
    whyItMatters: 'Properly introduces Sam Wilson stepping into Captain America’s mantle (Brave New World), Joaquin Torres (new Falcon), U.S. Agent, and Valentina (Thunderbolts*).',
    storyLink: 'Passes Captain America’s mantle to Sam Wilson and introduces U.S. Agent & Valentina',
    postCredits: 'Finale mid-credits reveals Sharon Carter’s secret Power Broker agenda.',
    watchBefore: ['avengers-endgame', 'captain-america-3'],
    leadsInto: ['captain-america-4', 'thunderbolts'],
    clips: [
      { tag: 'Official Trailer', title: 'The Falcon and the Winter Soldier — Official Trailer', videoId: 'IWBsDaFWyTE' }
    ],
    chronoEra: '2023–2024 · The Blip & Aftermath',
    recap: [
      'An elderly Steve Rogers handed Captain America’s shield to Sam Wilson at the end of Avengers: Endgame.',
      'Bucky Barnes has been cured of Hydra’s brainwashing in Wakanda and is making amends for his Winter Soldier past.'
    ],
    lore: {
      easterEgg: 'Introduces Isaiah Bradley — the forgotten Black super-soldier from Truth: Red, White & Black — who returns in Captain America: Brave New World.',
      cameo: 'Julia Louis-Dreyfus makes her surprise MCU debut as Valentina Allegra de Fontaine recruiting John Walker.',
      comicOrigin: 'Adapts Sam Wilson: Captain America (2014) and launches John Walker’s U.S. Agent arc into Thunderbolts*.'
    }
  },
  {
    id: 'bridge-loki',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · S1–S2',
    title: 'Loki (Seasons 1 & 2)',
    releaseYear: 2021,
    timelineYear: 'Outside Time · TVA',
    releaseOrder: 23.6,
    chronoOrder: 23.2,
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMin: 600,
    essential: false,
    director: 'Kate Herron · Justin Benson & Aaron Moorhead',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-8f8c5cbb-e5ba-4285-9e2c-86abcac9fd50',
    palette: ['#134E3A', '#D9A441'],
    heroes: ['Loki'],
    arcs: ['multiverse', 'cosmic', 'series'],
    artifact: 'Sacred Timeline · TVA Loom',
    starterHook: 'After slipping away with the Tesseract in Endgame, an alternate 2012 Loki is arrested by the mysterious Time Variance Authority — uncovering who really polices reality.',
    hook: 'After slipping away with the Tesseract in Endgame, an alternate 2012 Loki is arrested by the Time Variance Authority — and shatters the Multiverse open.',
    whyItMatters: 'The single most important series of the Multiverse Saga: explains branching timelines, introduces Mobius, Sylvie & the TVA (Deadpool & Wolverine), and reshapes Loki’s destiny.',
    storyLink: 'Shatters the Sacred Timeline open and introduces the TVA governing the entire Multiverse',
    postCredits: 'S1 finale confirms Season 2; S2 finale reshapes the Multiverse into Yggdrasil’s living tree.',
    watchBefore: ['avengers-endgame'],
    leadsInto: ['spider-man-3', 'doctor-strange-2', 'ant-man-3', 'deadpool-wolverine', 'avengers-doomsday'],
    clips: [
      { tag: 'Official Trailer', title: 'Loki — Official Disney+ Trailer', videoId: 'bn33WXgEm64' }
    ],
    chronoEra: '2023–2024 · The Blip & Aftermath',
    recap: [
      'During Endgame’s 2012 New York Time Heist, Hulk accidentally knocked the Tesseract right to a cuffed Loki, who vanished.',
      'Unlike the main-timeline Loki who died in Infinity War, this variant still thinks he just lost the Battle of New York.'
    ],
    lore: {
      easterEgg: 'In the Void you can spot Thanos’s yellow "Thanos-Copter," Frog Thor (Throg) trapped in a jar, and the Qeng Tower (Kang’s Avengers Tower).',
      cameo: 'Richard E. Grant steals scenes in classic green-and-yellow 1960s comics Classic Loki spandex.',
      comicOrigin: 'Reinvents Loki as the God of Stories — holding the branches of the Multiverse together ahead of Avengers: Doomsday.'
    }
  },
  {
    id: 'bridge-hawkeye',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 6 Eps',
    title: 'Hawkeye',
    releaseYear: 2021,
    timelineYear: 'Dec 2024',
    releaseOrder: 26.5,
    chronoOrder: 27.3,
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMin: 290,
    essential: false,
    director: 'Rhys Thomas · Bert & Bertie',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-128482e8-a9bc-4289-9c0d-83a975d823f3',
    palette: ['#4A1E6B', '#D9A441'],
    heroes: ['Hawkeye', 'Kate Bishop', 'Yelena Belova', 'Echo'],
    arcs: ['avengers', 'series'],
    artifact: 'Ronin Suit · Trick Arrows',
    starterHook: 'Clint Barton just wants to make it home to his family for Christmas — until an eager young archer named Kate Bishop stumbles right into his hidden past.',
    hook: 'Clint Barton just wants to make it home for Christmas — until an eager young archer named Kate Bishop stumbles into his Ronin past.',
    whyItMatters: 'Introduces fan-favorite Kate Bishop (recruited in The Marvels) and Maya Lopez (Echo), continues Yelena Belova’s post-Black Widow arc, and brings Kingpin into the MCU.',
    storyLink: 'Passes the archer torch to Kate Bishop, debuts Echo, follows up Black Widow, and brings Kingpin back',
    postCredits: 'Full Broadway performance of "Save the City" from Rogers: The Musical!',
    watchBefore: ['avengers-endgame', 'black-widow'],
    leadsInto: ['bridge-echo', 'the-marvels', 'thunderbolts'],
    clips: [
      { tag: 'Official Trailer', title: 'Hawkeye — Official Disney+ Trailer', videoId: 'H_c_ENwXXuU' }
    ],
    chronoEra: '2023–2024 · The Blip & Aftermath',
    recap: [
      'During the 5-year Blip, grieving Clint Barton became the ruthless vigilante Ronin before returning to his family in Endgame.',
      'In Black Widow’s post-credits scene, Valentina falsely blamed Clint for Natasha’s death and sent Yelena after him.'
    ],
    lore: {
      easterEgg: 'Watch Clint’s hearing aid — a faithful nod to his comic-book deafness and years of surviving massive Avengers explosions.',
      cameo: 'Vincent D’Onofrio returns as Wilson Fisk (Kingpin) and Florence Pugh steals Episode 5 over mac-and-cheese.',
      comicOrigin: 'Directly inspired by Matt Fraction & David Aja’s Eisner-winning Hawkeye (2012) run — complete with Lucky the Pizza Dog.'
    }
  },
  {
    id: 'bridge-legacy-spiderman-tobey',
    isBridge: true,
    isLegacy: true,
    bridgeType: 'Legacy Multiverse · 2002–2007',
    title: 'Spider-Man Trilogy (Tobey Maguire)',
    releaseYear: 2002,
    timelineYear: 'Earth-96283',
    releaseOrder: 26.7,
    chronoOrder: 26.7,
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMin: 387,
    essential: false,
    director: 'Sam Raimi',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-f82b95f5-13da-4acd-b378-7d3f6864919f',
    palette: ['#8C1D18', '#1C3D6E'],
    heroes: ['Spider-Man'],
    arcs: ['spiderman', 'multiverse'],
    artifact: 'Green Goblin · Doc Ock · Sandman',
    starterHook: 'The beloved Sam Raimi trilogy that launched modern superhero cinema — and crosses directly into Earth-616 in Spider-Man: No Way Home.',
    hook: 'The beloved Sam Raimi trilogy that launched modern superhero cinema — and crosses directly into Earth-616 in Spider-Man: No Way Home.',
    whyItMatters: 'Watching even Spider-Man (2002) & Spider-Man 2 (2004) makes Green Goblin, Doc Ock, and Tobey’s entrance in No Way Home pure cinema magic.',
    storyLink: 'Origin universe of Green Goblin, Doc Ock, Sandman & Tobey Maguire’s Peter Parker',
    postCredits: 'Classic pre-MCU films with no post-credits scenes.',
    watchBefore: [],
    leadsInto: ['spider-man-3'],
    clips: [
      { tag: 'Classic Trailer', title: 'Spider-Man (2002) — Original Theatrical Trailer', videoId: '2Tp1e14C0f0' }
    ],
    chronoEra: '2023–2024 · The Blip & Aftermath',
    recap: [
      'Set in its own separate universe (Earth-96283) years before Iron Man — zero MCU knowledge required.',
      'Introduces Willem Dafoe’s Green Goblin and Alfred Molina’s Doc Ock, who return directly in Spider-Man: No Way Home.'
    ],
    lore: {
      easterEgg: 'In Spider-Man 2, J. Jonah Jameson rejects the name "Doctor Strange" because "it’s already taken!"',
      cameo: 'Bruce Campbell cameos in all three films (ring announcer, snooty usher, French maître d’).',
      comicOrigin: 'Defined "With great power comes great responsibility" for a generation and inspired the MCU’s multiverse bridge.'
    }
  },
  {
    id: 'bridge-legacy-spiderman-andrew',
    isBridge: true,
    isLegacy: true,
    bridgeType: 'Legacy Multiverse · 2012–2014',
    title: 'The Amazing Spider-Man 1 & 2 (Andrew Garfield)',
    releaseYear: 2012,
    timelineYear: 'Earth-120703',
    releaseOrder: 26.8,
    chronoOrder: 26.8,
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMin: 278,
    essential: false,
    director: 'Marc Webb',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-f43ffe63-2c96-4b6c-8fae-84d0d22d6466',
    palette: ['#184E77', '#B91C1C'],
    heroes: ['Spider-Man'],
    arcs: ['spiderman', 'multiverse'],
    artifact: 'Lizard · Electro · Gwen Stacy',
    starterHook: 'Andrew Garfield’s witty, heartbroken Peter Parker battles Lizard and Electro on Earth-120703 — setting up his unforgettable redemption in No Way Home.',
    hook: 'Andrew Garfield’s witty, heartbroken Peter Parker battles Lizard and Electro on Earth-120703 — setting up his unforgettable redemption in No Way Home.',
    whyItMatters: 'Gives emotional weight to Andrew Garfield’s biggest tearjerker moment in Spider-Man: No Way Home alongside Electro and Lizard.',
    storyLink: 'Origin universe of Electro, Lizard & Andrew Garfield’s Peter Parker redemption arc',
    postCredits: 'Mid-credits scenes tease Oscorp’s Sinister Six conspiracy.',
    watchBefore: [],
    leadsInto: ['spider-man-3'],
    clips: [
      { tag: 'Official Trailer', title: 'The Amazing Spider-Man — Official Trailer', videoId: 'Ej_B86djeL8' }
    ],
    chronoEra: '2023–2024 · The Blip & Aftermath',
    recap: [
      'An alternate Spider-Man timeline (Earth-120703) completely separate from Tobey Maguire and Tom Holland.',
      'Pay close attention to Peter’s relationship with Gwen Stacy — it pays off deeply in No Way Home.'
    ],
    lore: {
      easterEgg: 'Stan Lee’s school-library headphone cameo while Spider-Man battles Lizard behind him is widely voted his funniest cameo ever.',
      cameo: 'Emma Stone shines as Gwen Stacy; Jamie Foxx debuts as Electro before getting a comic-accurate upgrade in No Way Home.',
      comicOrigin: 'Adapts Ultimate Spider-Man’s energy and the iconic "Night Gwen Stacy Died" (Amazing Spider-Man #121).'
    }
  },
  {
    id: 'bridge-moon-knight',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 6 Eps',
    title: 'Moon Knight',
    releaseYear: 2022,
    timelineYear: 'Spring 2025',
    releaseOrder: 27.5,
    chronoOrder: 28.4,
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMin: 287,
    essential: false,
    director: 'Mohamed Diab · Justin Benson & Aaron Moorhead',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-330062c7-20c5-45e1-b6c5-e1e096055d75',
    palette: ['#1E293B', '#D9A441'],
    heroes: ['Moon Knight'],
    arcs: ['series'],
    artifact: 'Scarab of Ammit · Khonshu’s Suit',
    starterHook: 'Mild-mannered London museum gift-shop clerk Steven Grant wakes up with mysterious blackouts and memories of another life — discovering he shares a body with an ancient Egyptian god’s armored avatar.',
    hook: 'Steven Grant discovers he shares his body with mercenary Marc Spector — and together they serve as the armored Fist of the Egyptian Moon God Khonshu.',
    whyItMatters: 'Zero-homework standalone origin introducing Oscar Isaac’s dual-identity hero Moon Knight, Egyptian mythology, and Layla El-Faouly (Scarlet Scarab) to the MCU.',
    storyLink: 'Introduces Moon Knight, Scarlet Scarab, and the Egyptian Pantheon to the supernatural MCU',
    postCredits: 'Finale mid-credits reveals a startling third personality still working quietly for Khonshu.',
    watchBefore: [],
    leadsInto: [],
    clips: [
      { tag: 'Official Trailer', title: 'Moon Knight — Official Disney+ Trailer', videoId: 'BNnk3AvyWF0' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'Pure standalone Marvel thriller — zero prior films or shows required to dive straight in.',
      'Follows Steven Grant and Marc Spector racing across London and Cairo against cult leader Arthur Harrow.'
    ],
    lore: {
      easterEgg: 'Scanning the tiny QR codes hidden on museum walls and storage doors throughout the series originally unlocked free classic Moon Knight digital comics!',
      cameo: 'Oscar Isaac’s real-life brother Michael Hernandez acted as his physical scene partner so Steven and Marc could argue face-to-face in mirrors.',
      comicOrigin: 'Blends Doug Moench’s 1975 debut with Jeff Lemire & Greg Smallwood’s mind-bending 2016 psychological run — introducing Jake Lockley in the mid-credits.'
    }
  },
  {
    id: 'bridge-ms-marvel',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 6 Eps',
    title: 'Ms. Marvel',
    releaseYear: 2022,
    timelineYear: 'Autumn 2025',
    releaseOrder: 28.5,
    chronoOrder: 29.5,
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMin: 275,
    essential: false,
    director: 'Adil & Bilall · Meera Menon · Sharmeen Obaid-Chinoy',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-7bf8d7e6-9739-4fee-86c0-f4afc48b152c',
    palette: ['#1D3557', '#E63946'],
    heroes: ['Ms. Marvel', 'Captain Marvel'],
    arcs: ['multiverse', 'series'],
    artifact: 'Quantum Bangle · Cosmic Light',
    starterHook: 'Jersey City teen and Captain Marvel superfan Kamala Khan puts on her great-grandmother’s mysterious heirloom bangle — unlocking dazzling cosmic hard-light powers.',
    hook: 'Jersey City teen and Captain Marvel superfan Kamala Khan unlocks cosmic hard-light powers from an heirloom bangle — and discovers she’s a mutant.',
    whyItMatters: 'Direct prequel to The Marvels (literally ending mid-scene where The Marvels begins!) and introduces Kamala Khan’s beloved family & powers.',
    storyLink: 'Introduces Kamala Khan, the Quantum Bangle & the MCU’s first mutant reveal',
    postCredits: 'Finale mid-credits triggers a sudden cosmic swap inside Kamala’s bedroom — launching straight into The Marvels!',
    watchBefore: ['captain-marvel', 'avengers-endgame'],
    leadsInto: ['the-marvels'],
    clips: [
      { tag: 'Official Trailer', title: 'Ms. Marvel — Official Disney+ Trailer', videoId: '78OKyNp4kqI' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'After the Battle of Earth in Endgame, superheroes like Captain Marvel are pop-culture legends celebrated at fan expos like AvengerCon.',
      'Kamala Khan is an ordinary teenager obsessed with Avengers lore — until her grandmother’s bangle awakens.'
    ],
    lore: {
      easterEgg: 'When Bruno tells Kamala her genes have a "mutation," a brief electric-guitar riff of the classic 1990s X-Men Animated Series theme plays!',
      cameo: 'Brie Larson appears in the finale post-credits scene kicking off The Marvels.',
      comicOrigin: 'G. Willow Wilson & Adrian Alphona’s beloved 2014 Ms. Marvel comics debut.'
    }
  },
  {
    id: 'bridge-she-hulk',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 9 Eps',
    title: 'She-Hulk: Attorney at Law',
    releaseYear: 2022,
    timelineYear: 'Spring–Summer 2025',
    releaseOrder: 29.4,
    chronoOrder: 29.2,
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMin: 300,
    essential: false,
    director: 'Kat Coiro · Anu Valia',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-b1c3c897-b925-4236-88e4-1ceed3623a46',
    palette: ['#14532D', '#84CC16'],
    heroes: ['She-Hulk', 'Hulk', 'Wong', 'Daredevil'],
    arcs: ['avengers', 'series'],
    artifact: 'Gamma Blood · Superhuman Law Division',
    starterHook: 'Los Angeles prosecutor Jennifer Walters accidentally absorbs her cousin Bruce Banner’s gamma blood — forcing her to juggle dating, 6-foot-7 green strength, and defending superhumans in court.',
    hook: 'Lawyer Jennifer Walters inherits Hulk powers from cousin Bruce Banner and heads a Superhuman Law Division — breaking the fourth wall all the way to Marvel Studios itself.',
    whyItMatters: 'Introduces Tatiana Maslany’s sharp-witted She-Hulk, updates Hulk & Abomination’s storylines, features Wong and Daredevil’s lighter return, and debuts Hulk’s son Skaar.',
    storyLink: 'Introduces She-Hulk & Hulk’s son Skaar while crossing paths with Bruce Banner, Wong, Abomination & Daredevil',
    postCredits: 'Several episodes hide hilarious post-credits comedy tags (including Captain America’s dating history & Wong’s Sopranos binge).',
    watchBefore: ['incredible-hulk', 'avengers-endgame', 'shang-chi'],
    leadsInto: ['bridge-daredevil-born-again'],
    clips: [
      { tag: 'Official Trailer', title: 'She-Hulk: Attorney at Law — Official Disney+ Trailer', videoId: '5jLjCgUkH04' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'Smart Hulk (Bruce Banner) has healed the arm injured during Endgame’s Snap and built a tranquil beach lab in Mexico.',
      'Emil Blonsky (Abomination from 2008’s Incredible Hulk) was glimpsed fighting Wong in Shang-Chi and is now up for parole.'
    ],
    lore: {
      easterEgg: 'Episode 2’s laptop screen quietly shows two news headlines: "Man Fights With Metal Claws in Bar Brawl" (Wolverine!) and "Why Is There a Giant Statue of a Man Sticking Out of the Ocean?" (Tiamut from Eternals!).',
      cameo: 'Charlie Cox suits up in Daredevil’s classic yellow-and-red 1964 suit, Megan Thee Stallion twerks with She-Hulk, and Hulk introduces his Sakaaran son Skaar in the finale!',
      comicOrigin: 'Directly channels John Byrne’s iconic 1989 Sensational She-Hulk comics where Jen regularly argued with her own comic writers — years before Deadpool did it!'
    }
  },
  {
    id: 'bridge-werewolf-by-night',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Special · 53m',
    title: 'Werewolf by Night',
    releaseYear: 2022,
    timelineYear: 'Autumn 2025',
    releaseOrder: 29.7,
    chronoOrder: 30.2,
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMin: 53,
    essential: false,
    director: 'Michael Giacchino',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-ad2fd4e8-062b-45b9-b2c5-8b8779873e48',
    palette: ['#262626', '#DC2626'],
    heroes: ['Werewolf by Night', 'Elsa Bloodstone', 'Man-Thing'],
    arcs: ['series'],
    artifact: 'The Bloodstone',
    starterHook: 'On a dark and stormy night, a secret cabal of monster hunters gathers at Bloodstone Temple for a deadly competition — styled like a lush 1930s black-and-white Universal horror classic.',
    hook: 'Gael García Bernal’s Jack Russell infiltrates a ruthless monster-hunting tournament to rescue his gentle swamp-creature friend Ted (Man-Thing).',
    whyItMatters: 'Marvel Studios’ very first Special Presentation: a punchy 53-minute standalone introduction to the gothic monster corner of the MCU (Werewolf by Night, Elsa Bloodstone & Man-Thing).',
    storyLink: 'Unlocks the MCU’s gothic monster realm, debuting Jack Russell, Elsa Bloodstone & Man-Thing',
    postCredits: 'No post-credits scene — ends with a gorgeously shot color reveal.',
    watchBefore: [],
    leadsInto: [],
    clips: [
      { tag: 'Official Trailer', title: 'Werewolf by Night — Official Disney+ Trailer', videoId: 'N9u9pgSxOG0' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'A completely self-contained 53-minute Marvel Studios Special Presentation — zero prior movies needed.',
      'Shot in classic black-and-white cinema style (with an optional "Werewolf by Night in Color" edition also streaming on Disney+).'
    ],
    lore: {
      easterEgg: 'Composer-turned-director Michael Giacchino hid classic film-reel "cigarette burns" in the top-right corner of the frame to mimic real 1930s celluloid theater prints.',
      cameo: 'Man-Thing (Ted) was first teased way back in Thor: Ragnarok as one of the giant golden former champions sculpted onto the Grandmaster’s Sakaar tower!',
      comicOrigin: 'Inspired by Marvel Spotlight #2 (1972) — the exact bronze-age horror comic series where Moon Knight also made his first appearance!'
    }
  },
  {
    id: 'bridge-gotg-holiday',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Special · 42m',
    title: 'The Guardians of the Galaxy Holiday Special',
    releaseYear: 2022,
    timelineYear: 'Dec 2025',
    releaseOrder: 30.5,
    chronoOrder: 30.6,
    phase: 4,
    saga: 'Multiverse Saga',
    runtimeMin: 42,
    essential: false,
    director: 'James Gunn',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-1a15fe60-3236-4242-a699-a4e3392cf112',
    palette: ['#14532D', '#DC2626'],
    heroes: ['Star-Lord', 'Drax', 'Mantis', 'Rocket', 'Groot', 'Nebula'],
    arcs: ['cosmic', 'series'],
    artifact: 'Knowhere HQ · Bucky’s Arm',
    starterHook: 'Determined to cheer up a heartbroken Peter Quill, Mantis and Drax fly to Hollywood on a hilarious mission to bring him the greatest Christmas present imaginable: his childhood hero Kevin Bacon.',
    hook: 'Mantis and Drax crash-land in Hollywood to kidnap Kevin Bacon as a Christmas gift for Peter Quill — while dropping huge canon reveals right before Guardians Vol. 3.',
    whyItMatters: 'Mandatory 42-minute bridge straight into Guardians of the Galaxy Vol. 3: shows the Guardians now own Knowhere, recruits Cosmo the Spacedog, and drops a heartfelt family secret for Peter & Mantis.',
    storyLink: 'Establishes the Guardians’ Knowhere HQ, recruits Cosmo, and reveals a major Quill family secret ahead of Vol. 3',
    postCredits: 'A goofy 20-second holiday tag with Rocket, Cosmo, and buff teenage Groot.',
    watchBefore: ['guardians-2', 'avengers-endgame', 'thor-4'],
    leadsInto: ['guardians-3'],
    clips: [
      { tag: 'Official Trailer', title: 'Guardians of the Galaxy Holiday Special — Official Trailer', videoId: 'sOQrfCeX3hA' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'After parting ways with Thor in Love and Thunder, the Guardians bought Knowhere from the Collector to build a peaceful home.',
      'Peter Quill is still quietly grieving Gamora, who vanished after the Battle of Earth in Endgame.'
    ],
    lore: {
      easterEgg: 'Nebula gifts Rocket Bucky Barnes’s stolen Vibranium arm for Christmas — James Gunn joked Nebula flew to Earth and simply beat Bucky in a friendly brawl for it.',
      cameo: 'Kevin Bacon plays a wonderfully game version of himself, and real alt-country band Old 97’s perform in full alien prosthetics on Knowhere!',
      comicOrigin: 'Officially reveals that Mantis is Ego’s daughter — making her Peter Quill’s half-sister going straight into Guardians Vol. 3.'
    }
  },
  {
    id: 'bridge-secret-invasion',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 6 Eps',
    title: 'Secret Invasion',
    releaseYear: 2023,
    timelineYear: 'Autumn 2026',
    releaseOrder: 32.5,
    chronoOrder: 32.5,
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMin: 284,
    essential: false,
    director: 'Ali Selim',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-4cfe6313-7f5e-4544-af84-d31bf718f65a',
    palette: ['#1E3A2F', '#B45309'],
    heroes: ['Nick Fury', 'War Machine'],
    arcs: ['avengers', 'series'],
    artifact: 'The Harvest · Shapeshifting Skrulls',
    starterHook: 'Returning to Earth from his orbital S.A.B.E.R. space station, a battle-weary Nick Fury confronts a rebel faction of shapeshifting Skrulls infiltrating world governments.',
    hook: 'Nick Fury returns from space to stop rebel Skrull leader Gravik from sparking World War III — partnering with sharp-tongued MI6 spymaster Sonya Falsworth.',
    whyItMatters: 'Follows up Captain Marvel & Far From Home’s Skrull storyline, introduces Olivia Colman’s scene-stealing MI6 boss Sonya Falsworth & super-powered G’iah, and leads Nick Fury into The Marvels.',
    storyLink: 'Confronts the Skrull refugee fallout, introduces MI6 spymaster Sonya Falsworth, and returns Fury to S.A.B.E.R. for The Marvels',
    postCredits: 'No post-credits scene — ends with Fury flying back up to S.A.B.E.R. for peace talks.',
    watchBefore: ['captain-marvel', 'avengers-endgame', 'spider-man-2'],
    leadsInto: ['the-marvels'],
    clips: [
      { tag: 'Official Trailer', title: 'Secret Invasion — Official Disney+ Trailer', videoId: 'cunJdct1sRE' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'In 1995 (Captain Marvel), Nick Fury and Carol Danvers promised shapeshifting Skrull refugees they would find them a new home planet.',
      'Spider-Man: Far From Home revealed Fury has been working aboard an orbital space station while Talos covered for him on Earth.'
    ],
    lore: {
      easterEgg: 'Olivia Colman’s Sonya Falsworth shares the last name of James Montgomery Falsworth — one of Captain America’s original WWII Howling Commandos!',
      cameo: 'Don Cheadle, Cobie Smulders, Martin Freeman, and Ben Mendelsohn all reprise their film roles in a gritty espionage thriller.',
      comicOrigin: 'Loosely adapts Brian Michael Bendis’s 2008 paranoid crossover Secret Invasion — revealing Rhodey had been replaced by a Skrull and leaving G’iah infused with Avengers DNA.'
    }
  },
  {
    id: 'bridge-echo',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 5 Eps',
    title: 'Echo',
    releaseYear: 2024,
    timelineYear: 'May 2025',
    releaseOrder: 33.2,
    chronoOrder: 28.7,
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMin: 216,
    essential: false,
    director: 'Sydney Freeland · Catriona McKenzie',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-3c9aa47d-88c2-455b-a63b-4be76b666a55',
    palette: ['#451A03', '#D97706'],
    heroes: ['Echo', 'Daredevil'],
    arcs: ['series'],
    artifact: 'Choctaw Ancestral Power · Kingpin’s Empire',
    starterHook: 'Fleeing New York after confronting Wilson Fisk in Hawkeye, Maya Lopez returns to her Choctaw Nation hometown in Oklahoma — where her family’s ancient legacy collides with Fisk’s criminal empire.',
    hook: 'Maya Lopez returns to Oklahoma to confront her Choctaw roots and dismantle Wilson Fisk’s empire — in Marvel Studios’ first gritty TV-MA Spotlight series.',
    whyItMatters: 'Direct bridge between Hawkeye and Daredevil: Born Again! Features an electrifying Daredevil warehouse brawl and plants Wilson Fisk’s campaign for Mayor of New York City.',
    storyLink: 'Bridges Hawkeye straight into Daredevil: Born Again by unleashing Maya’s Choctaw powers & Fisk’s mayoral ambition',
    postCredits: 'Mid-credits scene shows Wilson Fisk watching a NYC mayoral race news broadcast — launching Daredevil: Born Again!',
    watchBefore: ['bridge-hawkeye'],
    leadsInto: ['bridge-daredevil-born-again'],
    clips: [
      { tag: 'Official Trailer', title: 'Echo — Official Disney+ Trailer', videoId: 'wlgpDnsU12E' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'In Hawkeye, Maya Lopez learned that her father figure Wilson Fisk (Kingpin) secretly arranged her real father’s death — and shot Fisk point-blank.',
      'This 5-episode Marvel Spotlight drama picks up five months later with Maya on the run back home in Oklahoma.'
    ],
    lore: {
      easterEgg: 'Every episode title is named after one of Maya’s Choctaw matriarchal ancestors — culminating in her inheriting their shared Echo power.',
      cameo: 'Charlie Cox’s Daredevil arrives in Episode 1 for a bone-crunching single-take warehouse fight that directly echoes the classic Netflix hallway brawls.',
      comicOrigin: 'Created by David Mack & Joe Quesada in Daredevil #9 (1999) — reimagined in close collaboration with the real Choctaw Nation of Oklahoma.'
    }
  },
  {
    id: 'bridge-legacy-deadpool',
    isBridge: true,
    isLegacy: true,
    bridgeType: 'Legacy Fox · 2016–2018',
    title: 'Deadpool 1 & 2 (Legacy Fox Universe)',
    releaseYear: 2016,
    timelineYear: 'Earth-10005',
    releaseOrder: 33.6,
    chronoOrder: 33.6,
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMin: 227,
    essential: false,
    director: 'Tim Miller · David Leitch',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-17854bdb-0121-4327-80a0-699fdecd1aaa',
    palette: ['#7F1D1D', '#DC2626'],
    heroes: ['Deadpool'],
    arcs: ['multiverse'],
    artifact: 'Cable’s Time-Travel Device',
    starterHook: 'Wade Wilson’s irreverent, fourth-wall-breaking R-rated origin and time-traveling sequel on Fox’s X-Men Earth-10005.',
    hook: 'Wade Wilson’s irreverent, fourth-wall-breaking R-rated origin and time-traveling sequel on Fox’s X-Men Earth-10005.',
    whyItMatters: 'Introduces Vanessa, Peter, Colossus, and Cable’s time-travel watch — the exact gadget that brings the TVA knocking in Deadpool & Wolverine.',
    storyLink: 'Establishes Wade Wilson’s Earth-10005 family & the time-watch that alerts the TVA',
    postCredits: 'Deadpool 2’s mid-credits shows Wade misusing Cable’s time device to fix history!',
    watchBefore: [],
    leadsInto: ['deadpool-wolverine'],
    clips: [
      { tag: 'Official Trailer', title: 'Deadpool (2016) — Official Trailer', videoId: 'HRKDPcgaAXk' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'Set in Fox’s X-Men movie universe (Earth-10005) — packed with fourth-wall jokes about Wolverine and Avengers.',
      'Rated R for language and action; directly sets up every recurring friend at Wade’s birthday party in Deadpool & Wolverine.'
    ],
    lore: {
      easterEgg: 'The ruined Helicarrier in Deadpool 1’s climax was designed as a cheeky visual wink to the Avengers’ S.H.I.E.L.D. flagship.',
      cameo: 'Brad Pitt plays invisible Vanisher for half a second in Deadpool 2; Matt Damon & Alan Tudyk cameo as rednecks in heavy makeup.',
      comicOrigin: 'Rob Liefeld & Fabian Nicieza’s Merc with a Mouth (New Mutants #98) — finally crossing into Marvel Studios canon.'
    }
  },
  {
    id: 'bridge-agatha',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 9 Eps',
    title: 'Agatha All Along',
    releaseYear: 2024,
    timelineYear: 'Autumn 2026',
    releaseOrder: 34.5,
    chronoOrder: 33.3,
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMin: 360,
    essential: false,
    director: 'Jac Schaeffer · Rachel Goldberg · Gandja Monteiro',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-5e474669-a4a2-4b90-a928-5ae7f845090c',
    palette: ['#3B0764', '#A855F7'],
    heroes: ['Agatha Harkness', 'Wiccan', 'Scarlet Witch'],
    arcs: ['multiverse', 'series'],
    artifact: 'The Witches’ Road · Dark Magic',
    starterHook: 'Stripped of her powers and stuck in Westview since WandaVision, notorious witch Agatha Harkness is broken free by a mysterious goth teenager who begs her to walk the legendary Witches’ Road.',
    hook: 'Part 2 of the WandaVision trilogy! Agatha Harkness assembles a ragtag coven to survive the perilous trials of the Witches’ Road — unlocking the future of Wanda & Vision’s family.',
    whyItMatters: 'Direct sequel to WandaVision and middle chapter of the WandaVision → Agatha All Along → VisionQuest trilogy: introduces a major next-generation magical hero and the cosmic entity Death.',
    storyLink: 'Chapter 2 of the WandaVision trilogy — introduces Billy Maximoff (Wiccan) & sets up the search for Tommy in VisionQuest',
    postCredits: 'No post-credits scene — Episode 9 closes on a haunting promise launching straight toward VisionQuest.',
    watchBefore: ['bridge-wandavision', 'doctor-strange-2'],
    leadsInto: ['bridge-visionquest'],
    clips: [
      { tag: 'Official Trailer', title: 'Agatha All Along — Official Disney+ Trailer', videoId: 'n3PkAOFuCQQ' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'At the end of WandaVision, Wanda trapped witch Agatha Harkness inside Westview under a spell forcing her to live as nosy neighbor "Agnes."',
      'Three years later (after Doctor Strange in the Multiverse of Madness), Wanda’s spell finally starts to unravel.'
    ],
    lore: {
      easterEgg: 'Episode 1’s gritty prestige-crime opening ("Agnes of Westview") is a shot-for-shot parody of Mare of Easttown — complete with Evan Peters returning as a traumatized Ralph Bohner!',
      cameo: 'Aubrey Plaza is revealed to be Lady Death herself (Rio Vidal), while Joe Locke’s "Teen" is revealed to be Billy Maximoff / Wiccan — Wanda & Vision’s reincarnated son!',
      comicOrigin: 'Draws from James Robinson’s Scarlet Witch (2015) Witches’ Road mythos and Allan Heinberg’s Young Avengers debut of Wiccan.'
    }
  },
  {
    id: 'bridge-daredevil-born-again',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · S1–S2',
    title: 'Daredevil: Born Again (Seasons 1 & 2)',
    releaseYear: 2025,
    timelineYear: '2026–2027',
    releaseOrder: 35.5,
    chronoOrder: 34.8,
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMin: 850,
    essential: false,
    director: 'Justin Benson & Aaron Moorhead · Michael Cuesta',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-85e7a914-c8e6-41db-95df-c740dc2cf1b7',
    palette: ['#7F1D1D', '#EF4444'],
    heroes: ['Daredevil', 'The Punisher'],
    arcs: ['spiderman', 'series'],
    artifact: 'Billy Clubs · Mayor Fisk’s Anti-Vigilante Task Force',
    starterHook: 'Blind Hell’s Kitchen attorney Matt Murdock fights for justice in the courtroom while former crime lord Wilson Fisk rises to power as Mayor of New York City — putting both men on an explosive collision course.',
    hook: 'Matt Murdock’s fierce street-level crusade collides with Mayor Wilson Fisk’s anti-vigilante crackdown across New York — reuniting Daredevil, Foggy, Karen, Bullseye & The Punisher.',
    whyItMatters: 'Establishes Daredevil, The Punisher, White Tiger, and Mayor Kingpin’s martial-law grip over New York City — setting up the street-level landscape of Spider-Man: Brand New Day!',
    storyLink: 'Reunites Daredevil & The Punisher against Mayor Fisk’s NYC crackdown leading into Spider-Man: Brand New Day',
    postCredits: 'Season 1 finale hides a fiery mid-credits prison escape for Frank Castle (The Punisher)!',
    watchBefore: ['spider-man-3', 'bridge-hawkeye', 'bridge-echo'],
    leadsInto: ['spider-man-4'],
    clips: [
      { tag: 'Season 1 Trailer', title: 'Daredevil: Born Again — Official Disney+ Trailer', videoId: 'e04ca8WBUtw' },
      { tag: 'Season 2 Trailer', title: 'Daredevil: Born Again Season 2 — Official Trailer', videoId: 'h3mli5Lt_PY' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'Matt Murdock briefly defended Peter Parker in Spider-Man: No Way Home and crossed paths with She-Hulk and Echo.',
      'Following Echo’s post-credits tease, ruthless crime boss Wilson Fisk has launched a populist campaign to become Mayor of New York City.'
    ],
    lore: {
      easterEgg: 'Keep an eye on the courtroom, newspaper racks, and Fisk’s speech — Mayor Fisk explicitly names vigilantes in "spider suits" and Skull-chested menaces on live TV!',
      cameo: 'Jon Bernthal storms back as Frank Castle (The Punisher), alongside Deborah Ann Woll (Karen), Elden Henson (Foggy), and Wilson Bethel (Bullseye) continuing directly from the beloved Netflix canon.',
      comicOrigin: 'Blends Frank Miller’s legendary Born Again (1986) with Charles Soule & Chip Zdarsky’s Mayor Fisk / Devil’s Reign comics.'
    }
  },
  {
    id: 'bridge-ironheart',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 6 Eps',
    title: 'Ironheart',
    releaseYear: 2025,
    timelineYear: 'Autumn 2025',
    releaseOrder: 36.5,
    chronoOrder: 29.1,
    phase: 5,
    saga: 'Multiverse Saga',
    runtimeMin: 285,
    essential: false,
    director: 'Sam Bailey · Angela Barnes',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-b2b50b9a-a055-4b31-a609-8ec46f3add98',
    palette: ['#7C2D12', '#E11D48'],
    heroes: ['Ironheart'],
    arcs: ['series'],
    artifact: 'Ironheart Armor · Mystic Hood',
    starterHook: 'Fresh off her Wakandan adventure, teenage MIT engineering prodigy Riri Williams returns home to Chicago determined to build the most advanced armored suit since Iron Man — until technology collides with dark magic.',
    hook: 'Teen genius Riri Williams returns to Chicago to forge her own Ironheart armor — clashing with Parker Robbins (The Hood) in a high-stakes battle of science versus dark magic.',
    whyItMatters: 'Direct follow-up to Black Panther: Wakanda Forever and the official Phase 5 finale: deepens Riri Williams’s hero origin and opens a sinister demonic corner of the MCU.',
    storyLink: 'Continues Riri Williams’s armor journey from Wakanda Forever and unleashes dark magic into Chicago as Phase 5’s finale',
    postCredits: 'Episode 6 closes with a chilling mid-credits cliffhanger teasing the dark price of magic.',
    watchBefore: ['black-panther-2'],
    leadsInto: [],
    clips: [
      { tag: 'Official Trailer', title: 'Ironheart — Official Disney+ Trailer', videoId: 'nbyzBL-ZRhQ' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'In Black Panther: Wakanda Forever, Shuri rescued MIT student Riri Williams after her vibranium detector triggered a war with Talokan.',
      'Though Riri had to leave her sleek Wakandan Mark II armor behind, she returns to Chicago hungry to build something iconic on her own.'
    ],
    lore: {
      easterEgg: 'Jim Rash reprises his fan-favorite role as the Dean of MIT from Captain America: Civil War — tying Riri’s workshop straight back to Tony Stark’s MIT grant!',
      cameo: 'After years of WandaVision fan theories, Sacha Baron Cohen finally makes his jaw-dropping MCU debut as the devilish Mephisto, alongside Alden Ehrenreich as Ezekiel Stane (son of Iron Man 1’s Obadiah Stane!).',
      comicOrigin: 'Created by Brian Michael Bendis & Mike Deodato Jr. in Invincible Iron Man #7 (2016), pitting Tony Stark’s tech legacy directly against Brian K. Vaughan’s The Hood.'
    }
  },
  {
    id: 'bridge-wonder-man',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 8 Eps',
    title: 'Wonder Man',
    releaseYear: 2026,
    timelineYear: '2027',
    releaseOrder: 37.5,
    chronoOrder: 37.5,
    phase: 6,
    saga: 'Multiverse Saga',
    runtimeMin: 259,
    essential: false,
    director: 'Destin Daniel Cretton · Stella Meghie · James Ponsoldt',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-25ee768f-06e3-491c-ad8f-876b4c87ac42',
    palette: ['#78350F', '#F59E0B'],
    heroes: ['Wonder Man'],
    arcs: ['series'],
    artifact: 'Ionic Powers · Hollywood Remake',
    starterHook: 'Struggling Los Angeles actor Simon Williams dreams of landing the lead role in a big-budget superhero movie remake called "Wonder Man" — while desperately hiding that he actually has real superpowers in a Hollywood that bans them.',
    hook: 'Hollywood satire meets MCU origin: struggling actor Simon Williams (Yahya Abdul-Mateen II) hides real ionic superpowers while teaming up with disgraced actor Trevor Slattery to land the role of a lifetime.',
    whyItMatters: 'Critically acclaimed Emmy-nominated Phase 6 series from Shang-Chi director Destin Daniel Cretton — introducing powerhouse hero Simon Williams (Wonder Man) alongside Ben Kingsley’s beloved Trevor Slattery.',
    storyLink: 'Introduces ionic powerhouse Simon Williams (Wonder Man) and continues Trevor Slattery’s saga from Iron Man 3 & Shang-Chi',
    postCredits: 'Episode 8 ends cleanly with an unforgettable Hollywood payoff.',
    watchBefore: ['iron-man-3', 'shang-chi'],
    leadsInto: [],
    clips: [
      { tag: 'Official Trailer', title: 'Wonder Man — Official Disney+ Trailer', videoId: 'YVNex8wTnqI' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'Trevor Slattery — the eccentric British actor hired to pose as "The Mandarin" in Iron Man 3 and later freed in Shang-Chi — is back in Los Angeles trying to rebuild his acting career.',
      'No heavy multiverse homework required: Wonder Man plays as a witty, character-first Hollywood buddy comedy set inside the MCU.'
    ],
    lore: {
      easterEgg: 'Look closely at background movie posters and studio memos across Los Angeles — Hollywood in the MCU treats real Avengers battles like biopic IP while Damage Control enforces the anti-superhuman "Doorman Clause"!',
      cameo: 'Ben Kingsley delivers his fourth hilarious MCU performance as Trevor Slattery, with Josh Gad and real Hollywood industry cameos poking fun at superhero cinema.',
      comicOrigin: 'Created by Stan Lee, Jack Kirby & Don Heck in Avengers #9 (1964) — honoring Simon Williams’s classic dual identity as both an ionic Avenger and a Hollywood stuntman/actor!'
    }
  },
  {
    id: 'bridge-visionquest',
    isBridge: true,
    isSeries: true,
    bridgeType: 'Disney+ Series · 8 Eps',
    title: 'VisionQuest',
    releaseYear: 2026,
    timelineYear: 'Late 2027',
    releaseOrder: 38.5,
    chronoOrder: 38.5,
    phase: 6,
    saga: 'Multiverse Saga',
    runtimeMin: 443,
    essential: false,
    director: 'Terry Matalas · Christopher J. Byrne · Gandja Monteiro · Vincenzo Natali',
    disneyUrl: 'https://www.disneyplus.com/browse/entity-8744ec55-8d14-4631-99b4-c889a2d6013f',
    palette: ['#1E3A5F', '#CBD5E1'],
    heroes: ['Vision', 'Wiccan', 'Scarlet Witch'],
    arcs: ['avengers', 'multiverse', 'series'],
    artifact: 'White Vision’s Mindspace · Restored Memories',
    starterHook: 'Years after vanishing at the end of WandaVision with all of the original Vision’s memories restored but none of his emotions, White Vision embarks on a haunting quest to rediscover his humanity — and face the ghosts inside his own code.',
    hook: 'Part 3 of the WandaVision trilogy! Paul Bettany’s White Vision journeys through his fractured AI Mindspace — colliding with Ultron, Stark’s legacy AIs, and the search for his lost family right before Doomsday.',
    whyItMatters: 'Essential finale of the WandaVision → Agatha All Along → VisionQuest trilogy! Brings Vision back to the MCU frontline, reunites James Spader’s Ultron and Tony Stark’s iconic AIs, and sets the board ahead of Avengers: Doomsday.',
    storyLink: 'Concludes the WandaVision & Agatha All Along trilogy — rebuilding Vision and reuniting Ultron & Vision’s family ahead of Avengers: Doomsday',
    postCredits: 'Episode 8 delivers an emotional full-circle coda linking Vision’s restored legacy directly toward Phase 6’s Avengers finale.',
    watchBefore: ['avengers-2', 'bridge-wandavision', 'bridge-agatha'],
    leadsInto: ['avengers-doomsday'],
    clips: [
      { tag: 'Official Trailer', title: 'VisionQuest — Official Disney+ Trailer', videoId: 'te5_f-oF2lw' }
    ],
    chronoEra: '2025–2027 · The Multiverse Era',
    recap: [
      'In WandaVision’s finale, S.W.O.R.D.’s rebuilt White Vision received all of the original Vision’s memories ("I am Vision") and flew off to figure out who he truly is.',
      'Agatha All Along revived Wanda & Vision’s magical family legacy — leaving a crucial reunion waiting years later in 2027.'
    ],
    lore: {
      easterEgg: 'Vision’s inner Mindspace mansion hides 40+ custom "Vision-branded" household items (Vis-O-Matic vacuum, Infinidairy milk, pixelated fireplace) and a window view modeled on the classic Windows rolling green hills screensaver!',
      cameo: 'James Spader returns as Ultron alongside human-form incarnations of J.A.R.V.I.S. (James D’Arcy), F.R.I.D.A.Y. (Orla Brady), E.D.I.T.H. (Emily Hampshire), D.U.M.-E., Ruaridh Mollica as Tommy Maximoff (Speed), Joe Locke (Billy), T’Nia Miller (Jocasta), and Faran Tahir reprising Raza from 2008’s Iron Man!',
      comicOrigin: 'Inspired by John Byrne’s iconic 1989 West Coast Avengers "Vision Quest" arc (the debut of ghost-white Vision) blended with Tom King’s Eisner-winning Vision series.'
    }
  }
];


/* --------------------------------------------------------------------------
   PAIRWISE STORY CONNECTION EXPLANATIONS (SPOILER-FREE vs. FAN LORE)
   Shown directly on the Story Web visualization when inspecting connections.
   -------------------------------------------------------------------------- */
const STORY_EDGE_NOTES = {
  'iron-man->iron-man-2': {
    safe: 'Direct sequel exploring the public fallout of Tony Stark stepping into the spotlight as Iron Man.',
    lore: 'Picks up six months after "I am Iron Man," introducing Black Widow, War Machine, and Howard Stark’s Tesseract notebook sketch.'
  },
  'iron-man->the-avengers': {
    safe: 'Introduces Tony Stark and Nick Fury’s secret initiative that brings Earth’s heroes together.',
    lore: 'Pays off the 2008 post-credits Avengers Initiative tease as Tony joins Cap, Thor, Hulk, Widow, and Hawkeye in New York.'
  },
  'incredible-hulk->the-avengers': {
    safe: 'Introduces Bruce Banner’s struggle to control the Hulk before S.H.I.E.L.D. recruits him.',
    lore: 'Establishes Banner’s fugitive origins and sets up his "I’m always angry" transformation during the Battle of New York.'
  },
  'iron-man-2->the-avengers': {
    safe: 'Brings Black Widow and S.H.I.E.L.D. directly into Tony Stark’s orbit ahead of the first team-up.',
    lore: 'Connects Natasha Romanoff, Nick Fury, and Agent Coulson’s New Mexico detour straight into The Avengers.'
  },
  'thor->the-avengers': {
    safe: 'Introduces Thor, Asgard, and the villain whose cosmic scheme triggers the Avengers’ assembly.',
    lore: 'After falling from the Bifrost, Loki strikes a deal with Thanos and returns with the Chitauri army and the Mind Stone scepter.'
  },
  'captain-america-1->the-avengers': {
    safe: 'Reveals Steve Rogers’s WWII origin and the mysterious blue cube that sparks the Battle of New York.',
    lore: 'Thaws Cap into the modern day and delivers the Space Stone (Tesseract) straight from Hydra’s vault into S.H.I.E.L.D.’s lab.'
  },
  'the-avengers->iron-man-3': {
    safe: 'Follows Tony Stark coping with the psychological shock of defending New York from an alien threat.',
    lore: 'Carrying a nuke through the Chitauri wormhole leaves Tony with PTSD and triggers his obsessive Iron Legion suit building.'
  },
  'the-avengers->thor-2': {
    safe: 'Picks up with Thor and Loki returning to Asgard in the aftermath of the Battle of New York.',
    lore: 'Thor imprisons Loki for invading Earth and brings the Tesseract back to Odin’s vault just as the crimson Reality Stone awakens.'
  },
  'the-avengers->captain-america-2': {
    safe: 'Shows Steve Rogers and Black Widow adjusting to S.H.I.E.L.D.’s expanding post-New York operations.',
    lore: 'New York’s invasion pushes S.H.I.E.L.D. to build Project Insight Helicarriers — secretly hijacked from within by Hydra.'
  },
  'the-avengers->avengers-2': {
    safe: 'Reunites the core Avengers team as they try to keep Earth safe after surviving their first invasion.',
    lore: 'The team raids Hydra to reclaim Loki’s Mind Stone scepter — unintentionally giving Tony the AI blueprint that spawns Ultron.'
  },
  'captain-america-2->avengers-2': {
    safe: 'Reshapes S.H.I.E.L.D., leaving the Avengers operating independently on their next global mission.',
    lore: 'Hydra’s collapse scatters Loki’s scepter to Baron Strucker in Sokovia, where Wanda and Pietro gain their powers.'
  },
  'captain-america-2->captain-america-3': {
    safe: 'Continues Steve Rogers’s personal search for his long-lost WWII friend Bucky Barnes.',
    lore: 'Bucky’s brainwashed Winter Soldier history — including the 1991 Stark assassination — becomes the fuse that splits the Avengers.'
  },
  'avengers-2->captain-america-3': {
    safe: 'Global fallout from the team’s battle in Sokovia sparks a fierce debate over superhero oversight.',
    lore: 'Sokovia’s destruction drives the Sokovia Accords and fuels Helmut Zemo’s revenge plot to tear Iron Man and Cap apart.'
  },
  'avengers-2->thor-3': {
    safe: 'Explains where Thor and the Hulk headed next after the dramatic finale of Age of Ultron.',
    lore: 'Hulk’s vanished Quinjet crash-lands on Sakaar as a gladiator while Thor’s Infinity Stone vision sends him hunting across the cosmos.'
  },
  'avengers-2->avengers-infinity-war': {
    safe: 'Introduces Vision and Wanda Maximoff, two heroes at the heart of the coming cosmic storm.',
    lore: 'Places the Mind Stone directly in Vision’s forehead — making him and Wanda primary targets of Thanos’s Black Order.'
  },
  'guardians-1->guardians-2': {
    safe: 'Continues right after the Guardians unite as a found family and take on new cosmic jobs.',
    lore: 'Follows up the Nova Corps reveal that Peter Quill is only half-human by introducing his Celestial father, Ego.'
  },
  'guardians-1->avengers-infinity-war': {
    safe: 'Introduces the cosmic Guardians, the Power Stone, and the looming threat of Thanos.',
    lore: 'Establishes Gamora and Nebula’s tragic past as Thanos’s daughters and places the Power Stone on Xandar — Thanos’s first stop.'
  },
  'captain-america-3->spider-man-1': {
    safe: 'Follows teenage Peter Parker heading back to high school after Tony Stark recruits him.',
    lore: 'Picks up right after the Berlin airport clash with Peter eager to prove he’s worthy of keeping Tony’s high-tech Stark suit.'
  },
  'captain-america-3->black-panther': {
    safe: 'Brings Prince T’Challa back home to Wakanda to step up as king after Civil War’s tragedy.',
    lore: 'Follows King T’Chaka’s assassination in Vienna and quietly hides Bucky Barnes in Wakanda to cure his Hydra programming.'
  },
  'captain-america-3->black-widow': {
    safe: 'Follows Natasha Romanoff on the run immediately after the rift among the Avengers.',
    lore: 'Fleeing Secretary Ross for helping Steve escape, Natasha confronts her Red Room past and reunites with Yelena Belova.'
  },
  'captain-america-3->avengers-infinity-war': {
    safe: 'Sets up where Earth’s heroes stand as a team right before the universe’s biggest threat arrives.',
    lore: 'Leaves the Avengers fractured — Tony in New York, Steve’s covert team underground — right when Thanos launches his ambush.'
  },
  'doctor-strange->thor-3': {
    safe: 'Crosses Earth’s new Master of the Mystic Arts with Thor when Asgardian magic reaches New York.',
    lore: 'Pays off Doctor Strange’s mid-credits beer scene as Strange helps Thor and Loki locate a banished Odin in Norway.'
  },
  'doctor-strange->avengers-infinity-war': {
    safe: 'Introduces Earth’s mystic protector and the emerald Time Stone before Thanos arrives.',
    lore: 'Brings the Time Stone (Eye of Agamotto) and Strange’s 14,000,605 future-sight straight into the battle on Titan.'
  },
  'thor-3->avengers-infinity-war': {
    safe: 'Leads directly into the opening moments of Infinity War as Thor guides his surviving people through space.',
    lore: 'Ends seconds before Thanos’s Sanctuary II intercepts the Asgardian refugee ship to claim Loki’s Space Stone.'
  },
  'black-panther->avengers-infinity-war': {
    safe: 'Establishes Wakanda’s unmatched technology and warriors as Earth’s strongest line of defense.',
    lore: 'Turns Wakanda into the final battleground where Shuri tries to safely separate the Mind Stone from Vision.'
  },
  'ant-man-2->avengers-endgame': {
    safe: 'Explores the subatomic Quantum Realm, which becomes a crucial piece of the Avengers’ next plan.',
    lore: 'Leaves Scott Lang trapped in the Quantum Realm during Thanos’s Snap — revealing the time dilation key behind the Time Heist.'
  },
  'captain-marvel->avengers-endgame': {
    safe: 'Introduces Carol Danvers, the cosmic powerhouse Nick Fury called for help in Earth’s darkest hour.',
    lore: 'Answers Fury’s 1995 pager so Carol can rescue a stranded Tony Stark and Nebula from deep space.'
  },
  'avengers-infinity-war->avengers-endgame': {
    safe: 'Direct Part 2 conclusion — pick up immediately to see how the surviving heroes respond.',
    lore: 'Five years after Thanos’s Snap erases half of all life, the remaining Avengers launch a desperate Quantum Time Heist.'
  },
  'avengers-endgame->spider-man-2': {
    safe: 'Follows Peter Parker navigating a changed world and the weight of carrying on a legacy.',
    lore: 'Set eight months after Tony Stark’s sacrifice, with Peter inheriting E.D.I.T.H. glasses and facing Mysterio’s identity reveal.'
  },
  'spider-man-2->spider-man-3': {
    safe: 'Picks up seconds after a shocking cliffhanger turns Peter Parker’s life upside down.',
    lore: 'Mysterio exposes Spider-Man’s identity to the world, pushing Peter to Doctor Strange’s spell that tears open the Multiverse.'
  },
  'spider-man-3->doctor-strange-2': {
    safe: 'Follows Doctor Strange dealing with the dangerous multiversal fallout of bending reality.',
    lore: 'After witnessing the Multiverse crack open for Peter Parker, Strange faces full-scale reality Incursions and America Chavez.'
  },
  'spider-man-3->spider-man-4': {
    safe: 'Continues Peter Parker’s fresh new chapter following No Way Home’s emotional finale.',
    lore: 'With everyone’s memory of Peter Parker erased by Strange’s spell, Spider-Man begins a clean-slate street-level life.'
  },
  'bridge-wandavision->doctor-strange-2': {
    safe: 'Explains Wanda Maximoff’s powerful magical transformation before she crosses paths with Doctor Strange.',
    lore: 'Shows Wanda creating Westview’s Hex, embracing the Scarlet Witch mantle, and studying the forbidden Darkhold.'
  },
  'bridge-loki->deadpool-wolverine': {
    safe: 'Introduces the Time Variance Authority (TVA), the organization that pulls Deadpool across timelines.',
    lore: 'Establishes the TVA, timeline pruning, and The Void — the exact wasteland where Deadpool and Wolverine fight to save Earth-10005.'
  },
  'bridge-loki->avengers-doomsday': {
    safe: 'Explains how branching realities work across the Multiverse ahead of Phase 6’s crossover.',
    lore: 'Crowns Loki as the God of Stories physically holding the living Multiverse tree together before Doom’s convergence.'
  },
  'bridge-falcon-winter-soldier->captain-america-4': {
    safe: 'Shows Sam Wilson stepping into the Captain America mantle ahead of his first solo film.',
    lore: 'Follows Sam reclaiming the shield from John Walker and honoring forgotten super-soldier Isaiah Bradley.'
  },
  'black-widow->thunderbolts': {
    safe: 'Introduces Yelena Belova and Red Guardian before they are pulled into a shadowy team mission.',
    lore: 'Launches Valentina Allegra de Fontaine’s secret recruitment of Yelena into the Thunderbolts* squad.'
  },
  'eternals->captain-america-4': {
    safe: 'Leaves behind a massive global discovery in the ocean that nations race to claim.',
    lore: 'The frozen Celestial Tiamut rising out of the Indian Ocean becomes the MCU’s source of Adamantium.'
  },
  'fantastic-four->avengers-doomsday': {
    safe: 'Introduces Marvel’s First Family from an alternate retro-Earth before worlds collide in Doomsday.',
    lore: 'Brings Reed, Sue, Johnny, and Ben from Earth-828 straight into the Multiverse convergence against Victor von Doom.'
  },
  'thunderbolts->avengers-doomsday': {
    safe: 'Forges a brand-new, battle-tested hero squad heading directly into Phase 6’s Avengers event.',
    lore: 'Sets up the team’s Avengers Tower headquarters and Sentry’s power right before Doomsday strikes.'
  },
  'avengers-doomsday->avengers-secret-wars': {
    safe: 'Part 1 to Part 2 grand finale of the entire Multiverse Saga.',
    lore: 'Doomsday’s cataclysmic incursions shatter surviving realities into Battleworld for Secret Wars.'
  },
  'avengers-endgame->bridge-wandavision': {
    safe: 'Picks up just three weeks after Endgame, following Wanda Maximoff and Vision into a mysterious new reality.',
    lore: 'Wanda’s grief over Vision’s Infinity War death erupts into chaos magic, creating the Westview sitcom Hex.'
  },
  'avengers-endgame->bridge-falcon-winter-soldier': {
    safe: 'Follows Sam Wilson and Bucky Barnes right after Steve Rogers hands over Captain America’s shield.',
    lore: 'Explores the global upheaval of half the planet returning from the Blip as Sam earns the shield on his own terms.'
  },
  'avengers-endgame->bridge-loki': {
    safe: 'Follows the alternate Loki who vanished with the glowing Tesseract cube during Endgame’s mission.',
    lore: 'Endgame’s 2012 Time Heist accident lands Loki in TVA custody — unleashing the branching Multiverse.'
  },
  'bridge-wandavision->the-marvels': {
    safe: 'Introduces grown-up Monica Rambeau and shows how she gains her extraordinary light-spectrum abilities.',
    lore: 'Passing through Wanda’s Westview Hex barrier rewrites Monica’s cells — right before Fury calls her up to S.A.B.E.R.'
  },
  'bridge-wandavision->bridge-agatha': {
    safe: 'Direct Chapter 2 of the WandaVision trilogy, picking up with Agatha Harkness trapped in Westview.',
    lore: 'Wanda’s spell finally breaks three years later, launching Agatha and Billy Maximoff (Wiccan) down the Witches’ Road.'
  },
  'bridge-wandavision->bridge-visionquest': {
    safe: 'Continues the journey of the rebooted Vision who flew away from Westview searching for his true identity.',
    lore: 'Follows S.W.O.R.D.’s White Vision — carrying all of original Vision’s memories without his emotions — straight into VisionQuest.'
  },
  'bridge-agatha->bridge-visionquest': {
    safe: 'Bridges Chapter 2 to Chapter 3 of the WandaVision trilogy, continuing the fate of Wanda & Vision’s family.',
    lore: 'Follows Billy Maximoff’s quest to locate his reincarnated twin brother Tommy (Speed) alongside Paul Bettany’s Vision.'
  },
  'avengers-2->bridge-visionquest': {
    safe: 'Introduces both Vision and his formidable robotic creator Ultron — whose histories collide anew in VisionQuest.',
    lore: 'Brings James Spader’s Ultron and Tony Stark’s original AIs back inside Vision’s Mindspace over a decade after Sokovia.'
  },
  'bridge-visionquest->avengers-doomsday': {
    safe: 'Restores Vision’s pivotal place in the MCU right as Phase 6’s multiversal threat arrives.',
    lore: 'Completes Vision’s self-discovery and family arc ahead of Earth’s heroes uniting in Avengers: Doomsday.'
  },
  'bridge-falcon-winter-soldier->thunderbolts': {
    safe: 'Introduces Bucky’s post-Endgame chapter alongside a driven new super-soldier and a mysterious recruiter.',
    lore: 'Establishes John Walker (U.S. Agent) and Valentina Allegra de Fontaine — key pillars of the Thunderbolts* roster.'
  },
  'bridge-hawkeye->bridge-echo': {
    safe: 'Spins directly out of Maya Lopez’s fierce confrontation with Clint Barton and Wilson Fisk in New York.',
    lore: 'Picks up five months after Maya shot Kingpin, following her back to her Choctaw roots in Oklahoma.'
  },
  'bridge-hawkeye->the-marvels': {
    safe: 'Introduces energetic young archer Kate Bishop, who crosses paths with cosmic heroes later on.',
    lore: 'Pays off Kate Bishop’s Hawkeye training when Kamala Khan recruits her in The Marvels’ final scene.'
  },
  'bridge-hawkeye->thunderbolts': {
    safe: 'Continues Yelena Belova’s emotional post-Black Widow mission before she joins a shadowy new squad.',
    lore: 'Resolves Yelena’s grief over Natasha and cements her uneasy contract with Valentina heading into Thunderbolts*.'
  },
  'bridge-ms-marvel->the-marvels': {
    safe: 'Direct prelude introducing Kamala Khan and her cosmic heirloom bangle — ending seconds before The Marvels opens!',
    lore: 'Kamala’s Quantum Bangle swaps her bedroom places with Carol Danvers in the finale mid-credits, launching The Marvels.'
  },
  'bridge-gotg-holiday->guardians-3': {
    safe: 'Fun 42-minute bridge showing the Guardians’ new home base and an unforgettable family reveal right before Vol. 3.',
    lore: 'Establishes Knowhere HQ, introduces Cosmo the Spacedog, and reveals Mantis is Peter Quill’s half-sister.'
  },
  'bridge-secret-invasion->the-marvels': {
    safe: 'Follows Nick Fury’s tense crisis on Earth before he returns to command the orbital S.A.B.E.R. space station.',
    lore: 'Sets up Fury’s fragile Kree-Skrull peace negotiations aboard S.A.B.E.R. as The Marvels kicks off.'
  },
  'bridge-echo->bridge-daredevil-born-again': {
    safe: 'Sets Wilson Fisk on an ambitious new political path that changes New York City forever.',
    lore: 'Echo’s mid-credits shows Fisk watching a NYC mayoral race news segment — sparking Mayor Kingpin’s reign in Born Again.'
  },
  'bridge-she-hulk->bridge-daredevil-born-again': {
    safe: 'Reintroduces attorney Matt Murdock’s sharp wit and acrobatic fighting skills back into the main MCU.',
    lore: 'Shows Daredevil active in superhero cases before returning home to Hell’s Kitchen to face Mayor Wilson Fisk.'
  },
  'bridge-daredevil-born-again->spider-man-4': {
    safe: 'Reshapes New York City’s streets under intense pressure against masked vigilantes ahead of Peter Parker’s next chapter.',
    lore: 'Mayor Fisk’s anti-vigilante crackdown and Frank Castle’s return set the gritty NYC backdrop for Spider-Man: Brand New Day.'
  },
  'black-panther-2->bridge-ironheart': {
    safe: 'Follows MIT engineering prodigy Riri Williams back home to Chicago after her Wakandan trial by fire.',
    lore: 'After leaving her Wakandan Mark II suit behind in Wakanda Forever, Riri builds her own Ironheart armor from scratch.'
  },
  'iron-man-3->bridge-wonder-man': {
    safe: 'Introduces eccentric actor Trevor Slattery, who returns to Los Angeles years later chasing a Hollywood comeback.',
    lore: 'Reunites Ben Kingsley’s Trevor Slattery with aspiring actor Simon Williams in Hollywood satire Wonder Man.'
  },
  'shang-chi->bridge-wonder-man': {
    safe: 'Frees Trevor Slattery from the Ten Rings compound and restores his love for performing before he hits Hollywood.',
    lore: 'Carries Trevor’s redemption straight from Shang-Chi into Destin Daniel Cretton’s Phase 6 series Wonder Man.'
  }
};


/* --------------------------------------------------------------------------
   HERO CROSSOVERS & GUEST APPEARANCES (WHO APPEARED IN WHOSE MOVIE & WHY)
   Respects Newcomer (Spoiler-Free) vs. Fan Lore (reveals secret cameos).
   -------------------------------------------------------------------------- */
const GUEST_HERO_CROSSOVERS = [
  {
    movieId: 'iron-man',
    hero: 'Nick Fury',
    home: 'S.H.I.E.L.D. / Avengers',
    role: 'Post-Credits',
    spoiler: false,
    safeWhy: 'Steps out of the shadows after the credits to tell Tony Stark he isn’t the only hero in the world.',
    loreWhy: 'Samuel L. Jackson’s iconic post-credits debut recruits Tony into the "Avengers Initiative," linking every Marvel movie into one shared universe.'
  },
  {
    movieId: 'incredible-hulk',
    hero: 'Iron Man (Tony Stark)',
    home: 'Iron Man',
    role: 'Post-Credits',
    spoiler: true,
    safeWhy: 'Stops by in the final scene to discuss an unusual team being quietly assembled.',
    loreWhy: 'Tony Stark walks into a bar to tell General Ross they are "putting a team together" — the MCU’s very first hero-to-hero movie crossover.'
  },
  {
    movieId: 'iron-man-2',
    hero: 'Black Widow (Natasha Romanoff)',
    home: 'S.H.I.E.L.D. / Avengers',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Works undercover at Stark Industries to evaluate whether Tony Stark is fit to join a larger hero team.',
    loreWhy: 'Nick Fury plants Natasha as "Natalie Rushman" to monitor Tony’s palladium poisoning and assess him for the Avengers Initiative.'
  },
  {
    movieId: 'iron-man-2',
    hero: 'Nick Fury',
    home: 'S.H.I.E.L.D. / Avengers',
    role: 'Crossover Guest',
    spoiler: false,
    safeWhy: 'Intervenes personally to stabilize Tony and hand him key files from his father Howard Stark’s past.',
    loreWhy: 'Gives Tony Howard Stark’s 1974 Stark Expo box — leading Tony to synthesize a brand-new element modeled on the Tesseract.'
  },
  {
    movieId: 'thor',
    hero: 'Hawkeye (Clint Barton)',
    home: 'Avengers',
    role: 'Surprise Cameo',
    spoiler: false,
    safeWhy: 'Stationed as S.H.I.E.L.D.’s sharp-eyed sniper guarding the mysterious hammer crater in New Mexico.',
    loreWhy: 'Jeremy Renner’s uncredited MCU debut! Perched above Mjolnir with a bow, Clint watches Thor infiltrate the S.H.I.E.L.D. perimeter.'
  },
  {
    movieId: 'iron-man-3',
    hero: 'Hulk (Bruce Banner)',
    home: 'The Incredible Hulk / Avengers',
    role: 'Post-Credits',
    spoiler: true,
    safeWhy: 'Shows up after the credits listening to Tony Stark recount his entire story.',
    loreWhy: 'The entire movie’s voiceover turns out to be Tony venting to Bruce Banner like a therapist — only for Bruce to admit he fell asleep in the elevator.'
  },
  {
    movieId: 'thor-2',
    hero: 'Captain America (Steve Rogers)',
    home: 'Captain America',
    role: 'Surprise Cameo',
    spoiler: true,
    safeWhy: 'Makes a brief, hilarious surprise appearance during a walk through Asgard.',
    loreWhy: 'Chris Evans filmed a cameo as Loki mischievously shapeshifting into Captain America to tease Thor about his Earth friends.'
  },
  {
    movieId: 'captain-america-2',
    hero: 'Black Widow (Natasha Romanoff)',
    home: 'Iron Man 2 / Avengers',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Teams up with Steve Rogers as a fellow S.H.I.E.L.D. operative when their agency comes under threat.',
    loreWhy: 'After Nick Fury is ambushed, Natasha goes on the run with Steve to expose Hydra’s infiltration of S.H.I.E.L.D. and leaks all intelligence files.'
  },
  {
    movieId: 'captain-america-2',
    hero: 'Nick Fury',
    home: 'S.H.I.E.L.D. / Avengers',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Leads S.H.I.E.L.D. alongside Steve until a dangerous conspiracy forces him underground.',
    loreWhy: 'Fakes his own death after the Winter Soldier ambush so he can help Steve, Natasha, and Sam dismantle Project Insight.'
  },
  {
    movieId: 'ant-man',
    hero: 'Falcon (Sam Wilson)',
    home: 'Captain America',
    role: 'Crossover Guest',
    spoiler: false,
    safeWhy: 'Crosses paths with Scott Lang when Scott attempts a daring heist at the Avengers’ new headquarters.',
    loreWhy: 'Scott shrinks into Sam’s suit to steal a signal decoy — impressing Sam so much that Sam recruits Ant-Man for Captain America in Civil War.'
  },
  {
    movieId: 'ant-man',
    hero: 'Captain America & Bucky Barnes',
    home: 'Captain America',
    role: 'Post-Credits',
    spoiler: true,
    safeWhy: 'Appear in a tense post-credits preview teasing Captain America’s next dilemma.',
    loreWhy: 'A literal clip from Captain America: Civil War where Steve and Sam corner Bucky and Sam says "I know a guy" — meaning Ant-Man!'
  },
  {
    movieId: 'captain-america-3',
    hero: 'Iron Man (Tony Stark)',
    home: 'Iron Man',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Stands on the opposite side of Steve Rogers when world governments push for strict oversight of superheroes.',
    loreWhy: 'Guilt-ridden after Ultron, Tony backs the Sokovia Accords — until Zemo exposes Bucky’s Hydra-forced murder of Tony’s parents, triggering an unforgettable duel.'
  },
  {
    movieId: 'captain-america-3',
    hero: 'Spider-Man (Peter Parker)',
    home: 'Spider-Man',
    role: 'Crossover Guest',
    spoiler: false,
    safeWhy: 'Recruited straight from Queens by Tony Stark to help tip the scales during a clash of heroes.',
    loreWhy: 'Tom Holland’s electrifying MCU debut! Tony gifts Peter an upgraded Stark suit and flies him to Germany to web up Captain America’s shield.'
  },
  {
    movieId: 'captain-america-3',
    hero: 'Black Panther (T’Challa)',
    home: 'Black Panther',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Enters the conflict pursuing justice after a devastating tragedy strikes Wakanda’s royal family.',
    loreWhy: 'Chadwick Boseman debuts as T’Challa hunting Bucky for King T’Chaka’s bombing — before learning Zemo is the true culprit and offering Bucky refuge in Wakanda.'
  },
  {
    movieId: 'captain-america-3',
    hero: 'Ant-Man, Black Widow, Hawkeye, Scarlet Witch & Vision',
    home: 'Avengers / Ant-Man',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Every major Earth-based Avenger takes a side in the historic airport showdown.',
    loreWhy: 'Essentially "Avengers 2.5": Sam brings in Scott Lang (debuting Giant-Man!), while Wanda and Vision’s budding romance is tested on opposing sides.'
  },
  {
    movieId: 'doctor-strange',
    hero: 'Thor',
    home: 'Thor',
    role: 'Post-Credits',
    spoiler: true,
    safeWhy: 'Visits the Sanctum Sanctorum after the credits asking Earth’s newest sorcerer for help finding family.',
    loreWhy: 'Thor sips a magically refilling mug of beer while Strange agrees to help him locate Odin in Norway — directly opening Thor: Ragnarok.'
  },
  {
    movieId: 'spider-man-1',
    hero: 'Iron Man (Tony Stark)',
    home: 'Iron Man',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Acts as Peter Parker’s impatient mentor after recruiting him in Civil War, trying to keep the teen safe.',
    loreWhy: 'Monitors Peter via Happy Hogan, rescues him from the split Staten Island Ferry, confiscates his suit to teach humility, and later offers him an Avengers spot.'
  },
  {
    movieId: 'spider-man-1',
    hero: 'Captain America (Steve Rogers)',
    home: 'Captain America',
    role: 'Surprise Cameo',
    spoiler: false,
    safeWhy: 'Appears on school TV screens giving hilariously earnest gym-class and detention safety videos.',
    loreWhy: 'Even though Steve is a fugitive after Civil War, Midtown High still plays his old pre-recorded PSAs — including the iconic post-credits "patience" joke.'
  },
  {
    movieId: 'thor-3',
    hero: 'Hulk (Bruce Banner)',
    home: 'The Incredible Hulk / Avengers',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Turns out to be the reigning gladiator champion on an alien junk planet where Thor crash-lands.',
    loreWhy: 'Solves the mystery of where Hulk’s Quinjet flew after Age of Ultron — Bruce has been stuck as Hulk for two years fighting in the Grandmaster’s Sakaar arena.'
  },
  {
    movieId: 'thor-3',
    hero: 'Doctor Strange',
    home: 'Doctor Strange',
    role: 'Crossover Guest',
    spoiler: false,
    safeWhy: 'Intercepts Loki in New York and opens a mystic portal to help Thor track down Odin.',
    loreWhy: 'Drops Loki into a 30-minute endless fall before teleporting Thor and Loki straight to Norway to meet Odin before Hela breaks free.'
  },
  {
    movieId: 'black-panther',
    hero: 'Bucky Barnes (Winter Soldier)',
    home: 'Captain America',
    role: 'Post-Credits',
    spoiler: true,
    safeWhy: 'Appears in a peaceful post-credits scene recovering safely in Wakanda.',
    loreWhy: 'Shuri cures Bucky’s Hydra brainwashing in Wakanda, where local kids lovingly nickname him "White Wolf" right before Infinity War.'
  },
  {
    movieId: 'captain-marvel',
    hero: 'Nick Fury',
    home: 'S.H.I.E.L.D. / Avengers',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'A younger 1995 Nick Fury teams up with Carol Danvers during his very first encounter with cosmic powers.',
    loreWhy: 'Explains how Fury lost his eye (to Goose the Flerken!), why he keeps the space pager, and how Carol’s callsign "Avenger" inspired the Avengers Initiative.'
  },
  {
    movieId: 'captain-marvel',
    hero: 'Captain America, Black Widow, Hulk & War Machine',
    home: 'Avengers',
    role: 'Post-Credits',
    spoiler: true,
    safeWhy: 'Appear in a dramatic mid-credits scene answering a decades-old distress beacon.',
    loreWhy: 'At Avengers HQ right after Thanos’s Snap, Carol Danvers suddenly materializes behind Steve and Natasha asking "Where’s Fury?" — launching Endgame.'
  },
  {
    movieId: 'spider-man-2',
    hero: 'Nick Fury',
    home: 'S.H.I.E.L.D. / Avengers',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Hijacks Peter Parker’s European school trip to recruit Spider-Man against massive elemental creatures.',
    loreWhy: 'Post-credits twist: it was actually Skrull ally Talos shapeshifting as Fury while the real Nick Fury commands a Skrull space station (S.A.B.E.R.).'
  },
  {
    movieId: 'shang-chi',
    hero: 'Wong',
    home: 'Doctor Strange',
    role: 'Crossover Guest',
    spoiler: false,
    safeWhy: 'Crosses paths with Shang-Chi and later investigates the ancient origin of the Ten Rings.',
    loreWhy: 'Spars with Abomination in Macau’s underground fight club, then portals Shang-Chi and Katy to Kamar-Taj to analyze the Rings’ cosmic beacon.'
  },
  {
    movieId: 'shang-chi',
    hero: 'Hulk (Bruce Banner) & Captain Marvel',
    home: 'Avengers / Captain Marvel',
    role: 'Post-Credits',
    spoiler: true,
    safeWhy: 'Join Wong via hologram after the credits to welcome Shang-Chi into the wider hero community.',
    loreWhy: 'Bruce (back in human form with a healed arm!) and Carol confirm the Ten Rings aren’t Wakandan, Kree, or Chitauri — and are broadcasting a signal into deep space.'
  },
  {
    movieId: 'spider-man-3',
    hero: 'Doctor Strange',
    home: 'Doctor Strange',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Tries to help Peter Parker restore his secret identity with a spell — accidentally cracking open reality.',
    loreWhy: 'Strange’s interrupted Rune of Kof-Kol pulls villains and visitors from alternate universes into Earth-616, forcing a heartbreaking final spell.'
  },
  {
    movieId: 'spider-man-3',
    hero: 'Daredevil (Matt Murdock)',
    home: 'Daredevil',
    role: 'Surprise Cameo',
    spoiler: true,
    safeWhy: 'Steps in as Peter Parker’s sharp-reflexed legal defense attorney in New York.',
    loreWhy: 'Charlie Cox makes his roaring MCU film debut catching a brick thrown through Aunt May’s window with the deadpan line "I’m a really good lawyer."'
  },
  {
    movieId: 'spider-man-3',
    hero: 'Tobey Maguire & Andrew Garfield’s Spider-Men',
    home: 'Legacy Multiverse Spider-Man',
    role: 'Surprise Cameo',
    spoiler: true,
    safeWhy: 'Step through mystic portals to stand beside Tom Holland’s Peter Parker when he needs hope most.',
    loreWhy: 'Three generations of cinema Spider-Men unite to cure Green Goblin, Doc Ock, Electro, Sandman, and Lizard — giving Andrew’s Peter redemption by saving MJ.'
  },
  {
    movieId: 'doctor-strange-2',
    hero: 'Scarlet Witch (Wanda Maximoff)',
    home: 'Avengers / WandaVision',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Doctor Strange seeks out Wanda for her unmatched expertise in chaos magic and the Multiverse.',
    loreWhy: 'Corrupted by the Darkhold after WandaVision, Wanda hunts multiverse-jumper America Chavez to reunite with her children on another Earth.'
  },
  {
    movieId: 'doctor-strange-2',
    hero: 'Professor X, Mr. Fantastic & Captain Carter',
    home: 'X-Men / Fantastic Four / What If…?',
    role: 'Surprise Cameo',
    spoiler: true,
    safeWhy: 'Members of an alternate universe’s secret hero council who judge Strange’s multiversal trespass.',
    loreWhy: 'Earth-838’s Illuminati brings Patrick Stewart’s Professor X, John Krasinski’s Reed Richards, Hayley Atwell’s Captain Carter, Black Bolt, and Maria Rambeau together.'
  },
  {
    movieId: 'thor-4',
    hero: 'Guardians of the Galaxy',
    home: 'Guardians of the Galaxy',
    role: 'Crossover Guest',
    spoiler: false,
    safeWhy: 'Open the movie fighting alongside Thor across alien worlds before parting ways on their own mission.',
    loreWhy: 'Picks up right from Endgame’s finale ("Asgardians of the Galaxy"), with Star-Lord giving Thor heartfelt advice before Thor answers Lady Sif’s distress call.'
  },
  {
    movieId: 'the-marvels',
    hero: 'Ms. Marvel (Kamala Khan) & Monica Rambeau',
    home: 'Ms. Marvel / WandaVision',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'A cosmic wormhole entangles their light-based powers with Captain Marvel, swapping them whenever they fight.',
    loreWhy: 'Unites Carol Danvers with her biggest superfan Kamala Khan and Maria Rambeau’s grown-up daughter Monica from 1995’s Captain Marvel.'
  },
  {
    movieId: 'the-marvels',
    hero: 'Beast (X-Men) & Kate Bishop (Hawkeye)',
    home: 'X-Men / Hawkeye',
    role: 'Post-Credits',
    spoiler: true,
    safeWhy: 'Two jaw-dropping closing teasers link the cosmic Marvels to both Earth’s young heroes and another universe.',
    loreWhy: 'Kamala recruits Kate Bishop to start the Young Avengers, while Monica wakes up in an alternate reality being examined by Kelsey Grammer’s Beast!'
  },
  {
    movieId: 'deadpool-wolverine',
    hero: 'Wolverine (Hugh Jackman)',
    home: 'X-Men',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Deadpool scours the Multiverse to find a reluctant Logan who can help save his dying home timeline.',
    loreWhy: 'Deadpool recruits the "worst Wolverine" across the Multiverse to replace his universe’s fallen Anchor Being — putting Hugh Jackman in the classic yellow suit at last.'
  },
  {
    movieId: 'deadpool-wolverine',
    hero: 'Happy Hogan',
    home: 'Iron Man / Spider-Man',
    role: 'Crossover Guest',
    spoiler: false,
    safeWhy: 'Interviews Wade Wilson during Wade’s hilarious attempt to join the main Earth-616 Avengers.',
    loreWhy: 'Jon Favreau returns in 2018 Earth-616 politely rejecting Deadpool’s Avengers job application inside Avengers Compound.'
  },
  {
    movieId: 'deadpool-wolverine',
    hero: 'Blade, Elektra, Gambit & Johnny Storm',
    home: 'Legacy Fox / Marvel Cinema',
    role: 'Surprise Cameo',
    spoiler: true,
    safeWhy: 'Forgotten resistance fighters stranded in a multiversal wasteland who team up with Deadpool and Wolverine.',
    loreWhy: 'Wesley Snipes (Blade), Jennifer Garner (Elektra), Channing Tatum (Gambit), X-23, and Chris Evans (back as 2005’s Human Torch!) storm Cassandra Nova’s base.'
  },
  {
    movieId: 'captain-america-4',
    hero: 'Bucky Barnes (Winter Soldier)',
    home: 'Captain America / Thunderbolts*',
    role: 'Surprise Cameo',
    spoiler: true,
    safeWhy: 'Drops in to support his best friend Sam Wilson during Sam’s toughest test as Captain America.',
    loreWhy: 'Now running for Congress ahead of Thunderbolts*, Bucky reminds Sam why Steve Rogers trusted him with the shield without needing Super Soldier Serum.'
  },
  {
    movieId: 'thunderbolts',
    hero: 'Bucky Barnes, Yelena Belova & Ghost',
    home: 'Captain America / Black Widow / Ant-Man',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Misfits and former adversaries from four different Marvel franchises are forced to survive a shadow-ops trap together.',
    loreWhy: 'Crosses Black Widow (Yelena, Red Guardian, Taskmaster), Falcon & Winter Soldier (Bucky, U.S. Agent), and Ant-Man 2 (Ghost) into one unlikely Avengers-adjacent squad.'
  },
  {
    movieId: 'bridge-hawkeye',
    hero: 'Yelena Belova & Kingpin (Wilson Fisk)',
    home: 'Black Widow / Daredevil',
    role: 'Crossover Guest',
    spoiler: true,
    safeWhy: 'Two formidable figures from different corners of the Marvel universe crash Clint Barton’s holiday mission in New York.',
    loreWhy: 'Florence Pugh’s Yelena arrives hunting Clint over Natasha’s death, while Vincent D’Onofrio brings Daredevil’s Wilson Fisk straight into MCU canon.'
  },
  {
    movieId: 'bridge-she-hulk',
    hero: 'Hulk (Bruce Banner), Wong & Daredevil',
    home: 'Avengers / Doctor Strange / Daredevil',
    role: 'Crossover Guest',
    spoiler: false,
    safeWhy: 'Bruce Banner trains his cousin Jen in Mexico while Sorcerer Supreme Wong and Hell’s Kitchen lawyer Matt Murdock collide with her Los Angeles cases.',
    loreWhy: 'Mark Ruffalo trains Tatiana Maslany at his beach lab, Wong hires Jen over a rogue magician, and Charlie Cox returns in Daredevil’s classic yellow-and-red suit!'
  },
  {
    movieId: 'bridge-echo',
    hero: 'Daredevil (Matt Murdock) & Kingpin',
    home: 'Daredevil / Hawkeye',
    role: 'Crossover Guest',
    spoiler: false,
    safeWhy: 'Hell’s Kitchen’s fearless vigilante clashes with Maya in an intense warehouse raid while Wilson Fisk refuses to let her slip from his grasp.',
    loreWhy: 'Charlie Cox’s Daredevil fights Maya in a brutal single-take Episode 1 brawl, while Vincent D’Onofrio’s Kingpin sets up his NYC Mayoral run in the mid-credits.'
  },
  {
    movieId: 'bridge-daredevil-born-again',
    hero: 'The Punisher (Frank Castle)',
    home: 'Daredevil / The Punisher',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'A relentless former Marine vigilante crosses paths with Matt Murdock again as Mayor Fisk unleashes a brutal crackdown across New York.',
    loreWhy: 'Jon Bernthal storms back as Frank Castle, clashing with corrupt Task Force cops wearing his skull emblem and standing shoulder-to-shoulder with Daredevil.'
  },
  {
    movieId: 'bridge-wonder-man',
    hero: 'Trevor Slattery',
    home: 'Iron Man 3 / Shang-Chi',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'A theatrical British actor chasing a Hollywood comeback forms an unlikely mentor friendship with aspiring leading man Simon Williams.',
    loreWhy: 'Ben Kingsley returns for his fourth MCU appearance as Trevor Slattery — trading Ten Rings captivity for Los Angeles auditions alongside Yahya Abdul-Mateen II.'
  },
  {
    movieId: 'bridge-visionquest',
    hero: 'Ultron (James Spader)',
    home: 'Avengers: Age of Ultron',
    role: 'Co-Star',
    spoiler: false,
    safeWhy: 'Vision’s menacing robotic creator resurfaces inside his fractured memory architecture, forcing Vision to confront where he truly came from.',
    loreWhy: 'Over a decade after Age of Ultron, James Spader returns alongside human-form J.A.R.V.I.S. (James D’Arcy), F.R.I.D.A.Y., E.D.I.T.H., and Iron Man 1’s Raza inside Vision’s Mindspace!'
  }
];
