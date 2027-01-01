/* THE OECUMENE — Art & Reference Board */

const FINAL_PLATES = [
  {
    id: 'oecumene_trio_final',
    group: 'desert',
    era: 'Desert Trio · Sun-Gold',
    title: 'Desert Trio Lineup',
    subtitle: 'Varya · Nefer-Sira · Vaelith',
    notes: 'Sun-gold Azrac final (v3 canonical): strap-free fitted briefs with iconic sun-gold Nefer-Sira.',
    file: 'final/art/oecumene_trio_final.png',
    img: 'assets/art/oecumene_trio_final.webp',
    before: 'assets/archived_v2_terracotta/oecumene_trio_final.webp',
    finalLabel: 'Sun-Gold Final',
    beforeLabel: 'Terracotta Alt',
  },
  {
    id: 'oecumene_camp_final',
    group: 'desert',
    era: 'Desert Camp · Sun-Gold',
    title: 'Evening Camp at the Panther Ruins',
    subtitle: 'Varya · Nefer-Sira · Vaelith · Ghoul',
    notes: 'Sun-gold Azrac final (v3 canonical): strap-free campfire plate with iconic sun-gold Nefer-Sira.',
    file: 'final/art/oecumene_camp_final.png',
    img: 'assets/art/oecumene_camp_final.webp',
    before: 'assets/archived_v2_terracotta/oecumene_camp_final.webp',
    finalLabel: 'Sun-Gold Final',
    beforeLabel: 'Terracotta Alt',
  },
  {
    id: 'oecumene_panther_final',
    group: 'desert',
    era: 'Panther Ruins · Sun-Gold',
    title: 'Panther-Sphinx Ruins Vignette',
    subtitle: 'Varya · Vaelith (sleeping) · Nefer-Sira · Ghoul',
    notes: 'Sun-gold Azrac final (v3 canonical): strap-free panther-sphinx ruins plate with iconic sun-gold Nefer-Sira.',
    file: 'final/art/oecumene_panther_final.png',
    img: 'assets/art/oecumene_panther_final.webp',
    before: 'assets/archived_v2_terracotta/oecumene_panther_final.webp',
    finalLabel: 'Sun-Gold Final',
    beforeLabel: 'Terracotta Alt',
  },
  {
    id: 'salt_bleed_trio_final',
    group: 'franchise',
    era: '942 YFS · Game 1',
    title: 'The Salt & The Bleed',
    subtitle: 'Rhiannon · Giovanna Contarini · Aelwen',
    notes: 'Strap-free final: tattered flaps, floor skirt, and back fur cape removed into fitted micro-briefs.',
    file: 'final/art/salt_bleed_trio_final.png',
    img: 'assets/art/salt_bleed_trio_final.webp',
    before: 'assets/before/salt_bleed_trio_final.webp',
    beforeLabel: 'Archived Orig',
  },
  {
    id: 'abbey_blinded_lens_trio_final',
    group: 'franchise',
    era: '950 YFS · Game 3',
    title: 'The Abbey of the Blinded Lens',
    subtitle: 'Irini (Optical-Scribe) · Milena (Alchemical Witcheress) · Zora (Kar-Kyr Horse-Archer)',
    notes: 'Kyrion & Slavic Marches — crystal refraction prism & Byzantine dagger, silver-inlaid notched longsword, recurved steppe bow & arrow.',
    file: 'final/art/abbey_blinded_lens_trio_final.png',
    img: 'assets/art/abbey_blinded_lens_trio_final.webp',
  },
  {
    id: 'choked_siphon_trio_final',
    group: 'franchise',
    era: '975 YFS · Game 4',
    title: 'The Choked Siphon',
    subtitle: 'Lady Calanthe (High-Alfar) · Nerissa (Scale-Kin Hybrid) · Caterina (Salvage Corsair)',
    notes: 'Sunken Sea & Drowned Arcalot lineup — curved saber & sea-chart, bronze sea-trident, notched cutlass & salvage-hook rope.',
    file: 'final/art/choked_siphon_trio_final.png',
    img: 'assets/art/choked_siphon_trio_final.webp',
  },
  {
    id: 'lead_road_wave_trio_final',
    group: 'franchise',
    era: '986 YFS · Game 5',
    title: 'The Lead Road Under the Wave',
    subtitle: 'Inés (Solernan Duelist) · Britta (Delver Sapper) · Kassandra (Ghaia Reef Diver)',
    notes: 'Seabed Under-Road & Ghaia Reefs — Solernan broadsword & buckler, iron siege war-pick & lit brass oil-lamp, serpent-braids & bronze harpoon.',
    file: 'final/art/lead_road_wave_trio_final.png',
    img: 'assets/art/lead_road_wave_trio_final.webp',
  },
  {
    id: 'third_rot_tide_trio_final',
    group: 'franchise',
    era: '1012 YFS · Game 6',
    title: 'The Third Rot-Tide',
    subtitle: 'Sigrid (Ash-Sworn Warden) · Talia (Bull-Fury Warrior) · Shirin (Atash-Born Fire-Chemist)',
    notes: 'Iron Spine & Alpine War — cruciform bastard sword & lead Warden seal, double-headed labyrinth axe, smoking brass matchlock hand-culverin.',
    file: 'final/art/third_rot_tide_trio_final.png',
    img: 'assets/art/third_rot_tide_trio_final.webp',
  },
  {
    id: 'southern_wall_trio_final',
    group: 'franchise',
    era: '1015 YFS · Game 7',
    title: 'The Southern Wall',
    subtitle: 'Nandi (Impi Spear-Maiden) · Makena (Titan\'s Breath Shamaness) · Sera-Vel (Syron Warden)',
    notes: 'Sovereign African Frontier & Sub-African Vaults — iklwa & war-shield, smoking wood censer & bone staff, bronze-and-stone tuning spear.',
    file: 'final/art/southern_wall_trio_final.png',
    img: 'assets/art/southern_wall_trio_final.webp',
  },
  {
    id: 'bitter_inheritance_trio_final',
    group: 'franchise',
    era: '1050 YFS · Game 8 · v2',
    title: 'The Bitter Inheritance',
    subtitle: 'Maren (Hearth-Kin Rogue) · Veshka (Scale-Kin Hybrid) · Katja (Bohemian Rebel)',
    notes: 'v2 surgical final: Maren scaled to ~4-foot mature adult Hearth-Kin stature aligned with Veshka\'s upper chest/collarbone.',
    file: 'final/art/g8_bitter_inheritance_v2.png',
    img: 'assets/art/bitter_inheritance_trio_final.webp',
    before: 'assets/archived_v1/bitter_inheritance_trio_final.webp',
    beforeLabel: 'Archived v1',
  },
  {
    id: 'storm_from_below_trio_final',
    group: 'franchise',
    era: '1072 YFS · Game 9 · v2',
    title: 'The Storm From Below',
    subtitle: 'Astrid Snow-Vein (Frost-Born) · Sylva (Canopy-Alfar) · Skadi (Frostling)',
    notes: 'v2 surgical final: Skadi scaled to diminutive arctic Frostling stature aligned with Astrid/Sylva\'s lower shoulder/collarbone.',
    file: 'final/art/g9_storm_from_below_v2.png',
    img: 'assets/art/storm_from_below_trio_final.webp',
    before: 'assets/archived_v1/storm_from_below_trio_final.webp',
    beforeLabel: 'Archived v1',
  },
  {
    id: 'monsoon_trio_final',
    group: 'franchise',
    era: '1096 YFS · Game 10 · v2',
    title: 'The Monsoon Archipelago',
    subtitle: 'Meenakshi · Vyaghra · Beatriz',
    notes: 'v2 surgical final: Meenakshi\'s steel baghnakha (right hand) & razor-edged steel chakram (left hand) restored cleanly.',
    file: 'final/art/g10_monsoon_archipelago_v2.png',
    img: 'assets/art/monsoon_trio_final.webp',
    before: 'assets/archived_v1/monsoon_trio_final.webp',
    beforeLabel: 'Archived v1',
  },
  {
    id: 'drifting_orchards_trio_final',
    group: 'franchise',
    era: '1112 YFS · Game 11',
    title: 'Beyond the Drifting Orchards',
    subtitle: 'Solange (Tide-Cays Seeress) · Citlali (Obsidian Step) · Kiona (Red Pine Scout)',
    notes: 'Caribbean Spirit-Isles & Outer-West Continents — smoking gourd & bone dagger, obsidian macuahuitl, hunting bow & frontier tomahawk.',
    file: 'final/art/drifting_orchards_trio_final.png',
    img: 'assets/art/drifting_orchards_trio_final.webp',
  },
  {
    id: 'sulphur_trio_final',
    group: 'franchise',
    era: '1150 YFS · Game 12',
    title: 'The Sulphur Apocalypse',
    subtitle: 'Ignatia · Countess Ilona · Chiara',
    notes: 'Strap-free final: hip drape, long black skirt/cloak/sleeves, and wrap skirt replaced with fitted micro-briefs.',
    file: 'final/art/sulphur_trio_final.png',
    img: 'assets/art/sulphur_trio_final.webp',
    before: 'assets/before/sulphur_trio_final.webp',
    beforeLabel: 'Archived Orig',
  },
  {
    id: 'iron_truce_trio_final',
    group: 'franchise',
    era: '1160 YFS · Game 13',
    title: 'The Iron Truce',
    subtitle: 'Theodora (Cataphract-Lancer) · Mireille (Crusader-Marshal) · Layla (Qadisian Artillery)',
    notes: 'Eastern Chokepoints — war-lance & saber, cruciform arming sword & treaty-cylinder, curved shamshir & smoking brass linstock.',
    file: 'final/art/iron_truce_trio_final.png',
    img: 'assets/art/iron_truce_trio_final.webp',
  },
  {
    id: 'crimson_tear_trio_final',
    group: 'franchise',
    era: '1210 YFS · Game 14 · v2',
    title: 'Under the Crimson Tear',
    subtitle: 'Svetlana (Boyar-Scout) · Kael-Rha (Beast-Clan Half-Breed) · Pippa (Rime-Tinker)',
    notes: 'v2 surgical final: Pippa scaled to compact gremlin stature with living frost-olive skin & elongated outward-angled gremlin ears.',
    file: 'final/art/g14_under_the_crimson_tear_v2.png',
    img: 'assets/art/crimson_tear_trio_final.webp',
    before: 'assets/archived_v1/crimson_tear_trio_final.webp',
    beforeLabel: 'Archived v1',
  },
  {
    id: 'seam_walkers_trio_final',
    group: 'franchise',
    era: '1222 YFS · Game 15',
    title: 'The Seam-Walkers',
    subtitle: 'Morwenna (Seam-Witness) · Rivka (Ledger-Keeper) · Vesna (Otherworld Bargainer)',
    notes: 'Wall of the Unremembered — brass hand-astrolabe & cold-iron shortsword, Name-Ledger & stylus-dagger, ashwood iron sickle & memory-bottle.',
    file: 'final/art/seam_walkers_trio_final.png',
    img: 'assets/art/seam_walkers_trio_final.webp',
  },
  {
    id: 'red_bastion_trio_final',
    group: 'franchise',
    era: '1232 YFS · Game 16',
    title: 'The Red Bastion',
    subtitle: 'Aurelia-Vex (Syron Pilot) · Qamar (Dune-Alfar Sniper) · Malika (Cinder-Blood Scout)',
    notes: 'Off-World Martian Frontier — bronze helm-spear & brass orrery, optical-lens sniper-arbalest, notched machete-saber & relic visor-fragment.',
    file: 'final/art/red_bastion_trio_final.png',
    img: 'assets/art/red_bastion_trio_final.webp',
  },
  {
    id: 'turning_wheel_trio_final',
    group: 'franchise',
    era: '1239–1242 YFS · Game 17 Finale',
    title: 'The Turning Wheel',
    subtitle: 'Helena (Brass Wheel Artificer) · High-Lady Elenwe (Last Tide) · Ssarai (Scale-Kin Hybrid)',
    notes: 'Continental Finale at the Pin-Ring Nexus — multi-barreled percussion revolver & ring blueprint, ancestral High-Alfar greatsword, gold-inlaid halberd-spear.',
    file: 'final/art/turning_wheel_trio_final.png',
    img: 'assets/art/turning_wheel_trio_final.webp',
  },
];

const MALE_PLATES = [
  {
    id: 'g1_salt_bleed_male_final',
    era: '942 YFS · Game 1 Male',
    title: 'The Salt & The Bleed — Male Trio',
    subtitle: 'Brother Odo (Reliquary Exorcist) · Maelgwyn ap-Carrow (Velini Filí Scout) · Warden-Serjeant Dietrich (Ash-Sworn Warden)',
    notes: 'Western/Central European companion lineup — iron-shod oak staff & smoking brass censer, Welsh yew longbow & travel-harp, blackened cruciform greatsword.',
    file: 'final/art/male/g1_salt_bleed_male_final.png',
    img: 'assets/male/g1_salt_bleed_male_final.webp',
  },
  {
    id: 'g2_glass_astrolabe_male_final',
    era: '942 YFS · Game 2 Male',
    title: 'The Glass Astrolabe — Male Trio',
    subtitle: 'Reinhart (Werewolf Skin-Oather) · Tariq ibn-Qamar (Dune-Alfar Astrolabe-Wizard) · Nikephoros (Byzantine Arbalester)',
    notes: 'Desert & Cinder Littoral companion lineup — bastard sword & wolf-pelt, brass armillary staff & glass prism, Byzantine lamellar & siege arbalest.',
    file: 'final/art/male/g2_glass_astrolabe_male_final.png',
    img: 'assets/male/g2_glass_astrolabe_male_final.webp',
  },
  {
    id: 'g3_abbey_blinded_lens_male_final',
    era: '950 YFS · Game 3 Male',
    title: 'The Abbey of the Blinded Lens — Male Trio',
    subtitle: 'Father Konstantinos (Optical-Monk) · Boyar Radovan (Slavic Beast-Lancer) · Auditor Guillaume (Vallois Proving Auditor)',
    notes: 'Kyrion & Slavic Marches — hinged smoked-glass lenses, tau-staff & crystal Icon-Lens; wolf-pelt, silvered boar-spear & hip net; flanged iron war-mace & wax-sealed writ.',
    file: 'final/art/male/g3_abbey_blinded_lens_male_final.png',
    img: 'assets/male/g3_abbey_blinded_lens_male_final.webp',
  },
  {
    id: 'g4_choked_siphon_male_final',
    era: '975 YFS · Game 4 Male · v2',
    title: 'The Choked Siphon — Male Trio',
    subtitle: 'Lord-Guard Thalor (Sealed-Lip High-Alfar) · Krax-Voss (Pureblood Pelagic Scale-Kin) · Master Lorenzo (Diving-Bell Engineer)',
    notes: 'Sunken Sea & Drowned Arcalot — v2 cleanly shaven gaunt High-Alfar Thalor with clear forged lead lip-clasp & halberd, pureblood reptilian Scale-Kin harpooner, diving-bell lantern & wrench-axe.',
    file: 'final/art/male/g4_male_choked_siphon_v2.png',
    img: 'assets/male/g4_choked_siphon_male_final.webp',
  },
  {
    id: 'g5_lead_road_wave_male_final',
    era: '986 YFS · Game 5 Male',
    title: 'The Lead Road Under the Wave — Male Trio',
    subtitle: 'Don Rodrigo (Solernan Caballero) · Thane-Sapper Korin (Delver Ironbreaker) · Pipkin (Chalk-Folk Lamplighter)',
    notes: 'Seabed Under-Road & Ghaia Reefs — Solernan sword & adarga shield, compact lead-sealed Delver with siege pick & tunnel-shield, diminutive mature Chalk-Folk with caged oil-lamp & rock-hammer.',
    file: 'final/art/male/g5_lead_road_wave_male_final.png',
    img: 'assets/male/g5_lead_road_wave_male_final.webp',
  },
  {
    id: 'g6_third_rot_tide_male_final',
    era: '1012 YFS · Game 6 Male',
    title: 'The Third Rot-Tide — Male Trio',
    subtitle: 'Captain Janek (War-Wagon Captain) · Xol-Tarek (Pure High Saurian) · Ulric the Horn-Sworn (Bull-Fury)',
    notes: 'Iron Spine & Alpine War — Bohemian peasant war-flail & wagon pavise, towering obsidian-bronze High Saurian with cyclopean halberd-cleaver, cold-iron oath-chain & double-headed war-axe.',
    file: 'final/art/male/g6_third_rot_tide_male_final.png',
    img: 'assets/male/g6_third_rot_tide_male_final.webp',
  },
  {
    id: 'g7_southern_wall_male_final',
    era: '1015 YFS · Game 7 Male',
    title: 'The Southern Wall — Male Trio',
    subtitle: 'Cetshwayo (Impi Spear-Captain) · Saif al-Din (Qadisian Mamluk) · Kaelen-Vorr (Syron Warden-Sentinel)',
    notes: 'Sovereign African Frontier & Sub-African Vaults — iron iklwa & cowhide shield, wootz kilij & fluted helmet, tall matte pale-alabaster Syron Sentinel with bronze-basalt glaive.',
    file: 'final/art/male/g7_southern_wall_male_final.png',
    img: 'assets/male/g7_southern_wall_male_final.webp',
  },
  {
    id: 'g8_bitter_inheritance_male_final',
    era: '1050 YFS · Game 8 Male',
    title: 'The Bitter Inheritance — Male Trio',
    subtitle: 'Willem (Hearth-Kin Burgher) · Brother-Deserter Konrad (Ash-Cross) · Master Ezra (Name-Ledger Archivist)',
    notes: 'Post-Rot Valmark & United Cities — compact ~4-foot Hearth-Kin crossbowman with bridge-pavise, torn Ash-Cross deserter with knightly poleaxe, iron-clasped Name-Ledger & scholar\'s staff.',
    file: 'final/art/male/g8_bitter_inheritance_male_final.png',
    img: 'assets/male/g8_bitter_inheritance_male_final.webp',
  },
  {
    id: 'g9_storm_from_below_male_final',
    era: '1072 YFS · Game 9 Male',
    title: 'The Storm From Below — Male Trio',
    subtitle: 'Halvard Iron-Oath (Vardenmark Huskarl) · Brokk Glacier-Vein (Frost-Dwarf) · Malakor (Dark-Alfar Corsair)',
    notes: 'Vardenmark Fjords & Cult of Storms — bearded Nordic Dane-axe & seax, compact Frost-Dwarf glacier war-hammerer, tall purplish-blue Dark-Alfar dual corsair cutlasses.',
    file: 'final/art/male/g9_storm_from_below_male_final.png',
    img: 'assets/male/g9_storm_from_below_male_final.webp',
  },
  {
    id: 'g10_monsoon_male_final',
    era: '1096 YFS · Game 10 Male',
    title: 'The Monsoon Archipelago — Male Trio',
    subtitle: 'Captain Arulmozhi (Chola Naval Corsair) · Hakim Rashid (Qadisian Spice-Factor) · Roderick (Castaway Iron-Knight)',
    notes: 'Chola/Tamil Seas companion lineup — wootz talwar & blackened-steel dhal buckler, watered-steel shamshir & brass spyglass, notched broadsword & slung shield.',
    file: 'final/art/male/g10_monsoon_male_final.png',
    img: 'assets/male/g10_monsoon_male_final.webp',
  },
  {
    id: 'g11_drifting_orchards_male_final',
    era: '1112 YFS · Game 11 Male',
    title: 'Beyond the Drifting Orchards — Male Trio',
    subtitle: 'Captain Yusuf (Zahran Caravel Captain) · Tezcatl (Jaguar-Order Warrior) · Chayton (Tall Pines Brave)',
    notes: 'Caribbean Isles & Outer-West Continents — boarding scimitar & brass astrolabe, jaguar headdress with obsidian macuahuitl & chimalli, war-tomahawk & sinew-backed hunting bow.',
    file: 'final/art/male/g11_drifting_orchards_male_final.png',
    img: 'assets/male/g11_drifting_orchards_male_final.webp',
  },
  {
    id: 'g12_sulphur_male_final',
    era: '1150 YFS · Game 12 Male',
    title: 'The Sulphur Apocalypse — Male Trio',
    subtitle: 'Inquisitor-Exorcist Matthieu (Vallois) · Asterios of the Black Labyrinth (Vey Minotaur) · Bahram (Atash-Born Chemist)',
    notes: 'Vey Volcanic Hell-War companion lineup — flanged iron mace & salt-dusted lead cross, towering bronze-horned Minotaur with Minoan labrys, smoking clay sulphur-bomb & furnace-hook.',
    file: 'final/art/male/g12_sulphur_male_final.png',
    img: 'assets/male/g12_sulphur_male_final.webp',
  },
  {
    id: 'g13_iron_truce_male_final',
    era: '1160 YFS · Game 13 Male',
    title: 'The Iron Truce — Male Trio',
    subtitle: 'Lord Vladislav (Cruor-Lord) · Turgut of Kar-Kyr (Ghazi Horse-Archer) · Arch-Optician Photios (Dimmed Optician)',
    notes: 'Eastern Chokepoints — Gothic half-plate, curved two-handed saber & shattered Kiln chain; chichak helmet & steppe war-bow; brass smoked-glass shutter-lenses & crystal prism staff.',
    file: 'final/art/male/g13_iron_truce_male_final.png',
    img: 'assets/male/g13_iron_truce_male_final.webp',
  },
  {
    id: 'g14_crimson_tear_male_final',
    era: '1210 YFS · Game 14 Male',
    title: 'Under the Crimson Tear — Male Trio',
    subtitle: 'Batu (Khori Drum-Seer) · Ghor-Kaan (Caprine Beastman) · Torstein (Glacier-Whaler)',
    notes: 'Khor Steppes & The Rent — painted rawhide shaman-drum & cavalry saber, towering ibex-headed hoofed Beastman with two-handed war-maul, mechanical toggle-harpoon & iron ice-hook.',
    file: 'final/art/male/g14_crimson_tear_male_final.png',
    img: 'assets/male/g14_crimson_tear_male_final.webp',
  },
  {
    id: 'g15_seam_walkers_male_final',
    era: '1222 YFS · Game 15 Male',
    title: 'The Seam-Walkers — Male Trio',
    subtitle: 'Aldric the Iron-Dead (Lattice-Null) · Baruch (Ledger-Gnawer) · Caelum (Blind Fell-Alfar)',
    notes: 'Wall of the Unremembered — unadorned cold-iron armor, iron-wrapped gauntlets & bastard sword; open iron-clasped Name-Ledger & stylus-dagger; milky-eyed blind Fell-Alfar & copper-bound staff.',
    file: 'final/art/male/g15_seam_walkers_male_final.png',
    img: 'assets/male/g15_seam_walkers_male_final.webp',
  },
  {
    id: 'g16_red_bastion_male_final',
    era: '1232 YFS · Game 16 Male',
    title: 'The Red Bastion — Male Trio',
    subtitle: 'Ibn-Zayd (Astrolabe-Geometer) · Sot-Vek (High Saurian Archivist) · Gideon (Frontier Gunsmith)',
    notes: 'Off-World Martian Frontier — brass planetary astrolabe & short saber, towering red-dusted High Saurian with geomantic staff & clay star-tablets, early rifled long-rifle & battered relic helmet.',
    file: 'final/art/male/g16_red_bastion_male_final.png',
    img: 'assets/male/g16_red_bastion_male_final.webp',
  },
  {
    id: 'g17_turning_wheel_male_final',
    era: '1239–1242 YFS · Game 17 Finale',
    title: 'The Turning Wheel — Male Trio',
    subtitle: 'Master-Artificer Dain Brass-Forge (Delver) · Sir Malphas (Tiefling Paladin) · Elder-Keeper Albrecht (Last Ash-Sworn)',
    notes: 'Continental Finale at the Pin-Ring Nexus — compact Delver steam-engineer with wrench-hammer & gear-wheel, horned cinnabar-crimson Tiefling greatsword paladin, elder Ash-Sworn banner-halberdier.',
    file: 'final/art/male/g17_turning_wheel_male_final.png',
    img: 'assets/male/g17_turning_wheel_male_final.webp',
  },
];

const ARCHIVED_V1_PLATES = [
  {
    id: 'arch_v2_oecumene_trio',
    era: 'Terracotta Alt · Desert Trio',
    title: 'Desert Trio Lineup (Terracotta Azrac Alt)',
    subtitle: 'Varya · Nefer-Sira · Vaelith',
    notes: 'v2 terracotta-amber Nefer-Sira + extended Varya saber alternate (reverted to iconic sun-gold Azrac in v3).',
    file: 'final/art/g2_desert_trio_1_v2.png',
    img: 'assets/archived_v2_terracotta/oecumene_trio_final.webp',
    before: 'assets/art/oecumene_trio_final.webp',
    finalLabel: 'Terracotta Alt',
    beforeLabel: 'Sun-Gold v3',
  },
  {
    id: 'arch_v2_oecumene_camp',
    era: 'Terracotta Alt · Desert Camp',
    title: 'Evening Camp at the Panther Ruins (Terracotta Alt)',
    subtitle: 'Varya · Nefer-Sira · Vaelith · Ghoul',
    notes: 'v2 terracotta-amber Nefer-Sira alternate (reverted to iconic sun-gold Azrac in v3).',
    file: 'final/art/g2_desert_trio_2_v2.png',
    img: 'assets/archived_v2_terracotta/oecumene_camp_final.webp',
    before: 'assets/art/oecumene_camp_final.webp',
    finalLabel: 'Terracotta Alt',
    beforeLabel: 'Sun-Gold v3',
  },
  {
    id: 'arch_v2_oecumene_panther',
    era: 'Terracotta Alt · Panther Ruins',
    title: 'Panther-Sphinx Ruins Vignette (Terracotta Alt)',
    subtitle: 'Varya · Vaelith · Nefer-Sira · Ghoul',
    notes: 'v2 terracotta-amber Nefer-Sira alternate (reverted to iconic sun-gold Azrac in v3).',
    file: 'final/art/g2_desert_trio_3_v2.png',
    img: 'assets/archived_v2_terracotta/oecumene_panther_final.webp',
    before: 'assets/art/oecumene_panther_final.webp',
    finalLabel: 'Terracotta Alt',
    beforeLabel: 'Sun-Gold v3',
  },
  {
    id: 'arch_v1_bitter_inheritance',
    era: 'Archived v1 · Game 8',
    title: 'The Bitter Inheritance (v1)',
    subtitle: 'Maren · Veshka · Katja',
    notes: 'Pre-surgical v1: prior to scaling Maren down to ~4-foot Hearth-Kin halfling stature.',
    file: 'final/art/bitter_inheritance_trio_final.png',
    img: 'assets/archived_v1/bitter_inheritance_trio_final.webp',
    before: 'assets/art/bitter_inheritance_trio_final.webp',
    finalLabel: 'Archived v1',
    beforeLabel: 'Current v2',
  },
  {
    id: 'arch_v1_storm_from_below',
    era: 'Archived v1 · Game 9',
    title: 'The Storm From Below (v1)',
    subtitle: 'Astrid · Sylva · Skadi',
    notes: 'Pre-surgical v1: prior to scaling Skadi down to diminutive Frostling stature.',
    file: 'final/art/storm_from_below_trio_final.png',
    img: 'assets/archived_v1/storm_from_below_trio_final.webp',
    before: 'assets/art/storm_from_below_trio_final.webp',
    finalLabel: 'Archived v1',
    beforeLabel: 'Current v2',
  },
  {
    id: 'arch_v1_monsoon',
    era: 'Archived v1 · Game 10',
    title: 'The Monsoon Archipelago (v1)',
    subtitle: 'Meenakshi · Vyaghra · Beatriz',
    notes: 'Pre-surgical v1: prior to restoring Meenakshi\'s steel baghnakha & steel chakram.',
    file: 'final/art/monsoon_trio_final.png',
    img: 'assets/archived_v1/monsoon_trio_final.webp',
    before: 'assets/art/monsoon_trio_final.webp',
    finalLabel: 'Archived v1',
    beforeLabel: 'Current v2',
  },
  {
    id: 'arch_v1_crimson_tear',
    era: 'Archived v1 · Game 14',
    title: 'Under the Crimson Tear (v1)',
    subtitle: 'Svetlana · Kael-Rha · Pippa',
    notes: 'Pre-surgical v1: prior to Pippa\'s gremlin height drop, frost-olive skin clarity & elongated ears.',
    file: 'final/art/crimson_tear_trio_final.png',
    img: 'assets/archived_v1/crimson_tear_trio_final.webp',
    before: 'assets/art/crimson_tear_trio_final.webp',
    finalLabel: 'Archived v1',
    beforeLabel: 'Current v2',
  },
];

const ARCHIVED_V0_PLATES = [
  {
    id: 'arch_v0_oecumene_trio',
    era: 'Original · Desert Trio',
    title: 'Desert Trio Lineup (Pre-Strap Cleanup)',
    subtitle: 'Varya · Nefer-Sira · Vaelith',
    notes: 'Original pre-strap-removal version preserved in archive/images/2026-12-31/.',
    file: 'archive/images/2026-12-31/oecumene_trio_v1.png',
    img: 'assets/before/oecumene_trio_final.webp',
    before: 'assets/art/oecumene_trio_final.webp',
    finalLabel: 'Archived Orig',
    beforeLabel: 'Current v2',
  },
  {
    id: 'arch_v0_oecumene_camp',
    era: 'Original · Desert Camp',
    title: 'Evening Camp at the Panther Ruins (Pre-Strap Cleanup)',
    subtitle: 'Varya · Nefer-Sira · Vaelith · Ghoul',
    notes: 'Original pre-strap-removal version preserved in archive/images/2026-12-31/.',
    file: 'archive/images/2026-12-31/oecumene_camp_v1.png',
    img: 'assets/before/oecumene_camp_final.webp',
    before: 'assets/art/oecumene_camp_final.webp',
    finalLabel: 'Archived Orig',
    beforeLabel: 'Current v2',
  },
  {
    id: 'arch_v0_oecumene_panther',
    era: 'Original · Panther Ruins',
    title: 'Panther-Sphinx Ruins Vignette (Pre-Strap Cleanup)',
    subtitle: 'Varya · Vaelith · Nefer-Sira · Ghoul',
    notes: 'Original pre-strap-removal version preserved in archive/images/2026-12-31/.',
    file: 'archive/images/2026-12-31/oecumene_panther_v1.png',
    img: 'assets/before/oecumene_panther_final.webp',
    before: 'assets/art/oecumene_panther_final.webp',
    finalLabel: 'Archived Orig',
    beforeLabel: 'Current v2',
  },
  {
    id: 'arch_v0_salt_bleed',
    era: 'Original · Game 1',
    title: 'The Salt & The Bleed (Pre-Strap Cleanup)',
    subtitle: 'Rhiannon · Giovanna Contarini · Aelwen',
    notes: 'Original pre-strap-removal version preserved in archive/images/2026-12-31/.',
    file: 'archive/images/2026-12-31/salt_bleed_trio_v1.png',
    img: 'assets/before/salt_bleed_trio_final.webp',
    before: 'assets/art/salt_bleed_trio_final.webp',
    finalLabel: 'Archived Orig',
    beforeLabel: 'Current Final',
  },
  {
    id: 'arch_v0_monsoon',
    era: 'Original · Game 10',
    title: 'The Monsoon Archipelago (Pre-Strap Cleanup)',
    subtitle: 'Meenakshi · Vyaghra · Beatriz',
    notes: 'Original pre-strap-removal version preserved in archive/images/2026-12-31/.',
    file: 'archive/images/2026-12-31/monsoon_trio_v1.png',
    img: 'assets/before/monsoon_trio_final.webp',
    before: 'assets/art/monsoon_trio_final.webp',
    finalLabel: 'Archived Orig',
    beforeLabel: 'Current v2',
  },
  {
    id: 'arch_v0_sulphur',
    era: 'Original · Game 12',
    title: 'The Sulphur Apocalypse (Pre-Strap Cleanup)',
    subtitle: 'Ignatia · Countess Ilona · Chiara',
    notes: 'Original pre-strap-removal version preserved in archive/images/2026-12-31/.',
    file: 'archive/images/2026-12-31/sulphur_trio_v1.png',
    img: 'assets/before/sulphur_trio_final.webp',
    before: 'assets/art/sulphur_trio_final.webp',
    finalLabel: 'Archived Orig',
    beforeLabel: 'Current Final',
  },
];

let galleryData = null;
let activeBatch = 'all';
let activeRefCat = 'All';

/* ---------- Navigation ---------- */
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`view-${btn.dataset.view}`).classList.add('active');
  });
});

/* ---------- Lightbox (universal across all tabs) ---------- */
let lbItems = [];
let lbIndex = 0;
let lbMode = 'final';

const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbTitle = document.getElementById('lb-title');
const lbSub = document.getElementById('lb-subtitle');
const lbNotes = document.getElementById('lb-notes');
const lbFile = document.getElementById('lb-file');
const lbOpenRaw = document.getElementById('lb-open-raw');
const lbModeFinal = document.getElementById('lb-mode-final');
const lbModeBefore = document.getElementById('lb-mode-before');

function updateLightbox() {
  const item = lbItems[lbIndex];
  const hasBefore = Boolean(item.before);
  lbModeFinal.style.display = hasBefore ? '' : 'none';
  lbModeBefore.style.display = hasBefore ? '' : 'none';
  lbModeFinal.textContent = item.finalLabel || 'Final (Current)';
  lbModeBefore.textContent = item.beforeLabel || 'Archived Before';
  const showBefore = hasBefore && lbMode === 'before';
  const src = showBefore ? item.before : item.img;
  lbImg.src = src;
  lbTitle.textContent = item.title;
  lbSub.textContent = item.subtitle || item.cat || item.tag || '';
  lbNotes.textContent = showBefore
    ? `Comparison view (${item.beforeLabel || 'Archived Before'})`
    : (item.notes || `${lbIndex + 1} / ${lbItems.length}`);
  lbFile.textContent = showBefore ? src : item.file;
  lbOpenRaw.href = src;
  lbModeFinal.classList.toggle('active', !showBefore);
  lbModeBefore.classList.toggle('active', showBefore);
}

function openLightbox(items, idx) {
  lbItems = items;
  lbIndex = idx;
  lbMode = 'final';
  updateLightbox();
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lb.classList.remove('open');
  document.body.style.overflow = '';
}

lbModeFinal.addEventListener('click', () => { lbMode = 'final'; updateLightbox(); });
lbModeBefore.addEventListener('click', () => { lbMode = 'before'; updateLightbox(); });
document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => { lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length; updateLightbox(); });
document.getElementById('lb-next').addEventListener('click', () => { lbIndex = (lbIndex + 1) % lbItems.length; updateLightbox(); });
lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length; updateLightbox(); }
  if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % lbItems.length; updateLightbox(); }
});

/* ---------- Final Art ---------- */
function makeArtCard(p, list, idx) {
  const card = document.createElement('article');
  card.className = 'art-card';
  card.innerHTML = `
    <div class="art-thumb-wrap">
      <img src="${p.img}" alt="${p.title}" loading="lazy" />
      <span class="art-era-tag">${p.era}</span>
    </div>
    <div class="art-meta">
      <h3>${p.title}</h3>
      <p class="art-cast">${p.subtitle}</p>
      <div class="mono">${p.file}</div>
    </div>
  `;
  card.addEventListener('click', () => openLightbox(list, idx));
  return card;
}

function renderFinalArt() {
  const gDesert = document.getElementById('grid-desert');
  const gFranchise = document.getElementById('grid-franchise');
  FINAL_PLATES.forEach((p, idx) => {
    const card = makeArtCard(p, FINAL_PLATES, idx);
    (p.group === 'desert' ? gDesert : gFranchise).appendChild(card);
  });
}

/* ---------- Male Lineups ---------- */
function renderMale() {
  const gMale = document.getElementById('grid-male');
  MALE_PLATES.forEach((p, idx) => {
    gMale.appendChild(makeArtCard(p, MALE_PLATES, idx));
  });
}

/* ---------- Archived Finals ---------- */
function renderArchived() {
  const gV1 = document.getElementById('grid-archived-v1');
  const gV0 = document.getElementById('grid-archived-v0');
  ARCHIVED_V1_PLATES.forEach((p, idx) => {
    gV1.appendChild(makeArtCard(p, ARCHIVED_V1_PLATES, idx));
  });
  ARCHIVED_V0_PLATES.forEach((p, idx) => {
    gV0.appendChild(makeArtCard(p, ARCHIVED_V0_PLATES, idx));
  });
}

/* ---------- Master Collage ---------- */
function initCollage() {
  const stage = document.getElementById('collage-stage');
  const img = document.getElementById('collage-img');
  const caption = document.getElementById('collage-caption');
  const zoomBtn = document.getElementById('collage-zoom-btn');
  const openRaw = document.getElementById('collage-open-raw');
  const dlBtn = document.getElementById('collage-download');

  const COLLAGES = {
    v3: {
      preview: 'assets/collage/master_sheet_v3_preview.webp',
      raw: 'assets/collage/master_sheet_v3_full.jpg',
      dlName: 'The_Oecumene_Complete_Final_Art_Master_Sheet_19_Pl_v3.jpg',
      rawLabel: 'Open Full 5340×4700 ↗',
      dlLabel: 'Download JPG ↓',
      caption: '5340 × 4700 px (25.1 MP) · v3 Current Master (Sun-Gold Azrac Desert Trio + G8/G9/G10/G14 fixes + 4 lore tags) · Click image to toggle zoom',
    },
    v2: {
      preview: 'assets/collage/master_sheet_v2_preview.webp',
      raw: 'assets/collage/master_sheet_v2_full.jpg',
      dlName: 'The_Oecumene_Complete_Final_Art_Master_Sheet_19_Pl_v2.jpg',
      rawLabel: 'Open v2 Full 5340×4700 ↗',
      dlLabel: 'Download v2 JPG ↓',
      caption: 'Archived v2 Master Sheet (Terracotta-Amber Azrac alternate + G8/G9/G10/G14 fixes + 4 lore tags)',
    },
    v1: {
      preview: 'assets/collage/master_sheet_v1_preview.webp',
      raw: 'assets/collage/master_sheet_v1_preview.webp',
      dlName: 'The_Oecumene_Complete_Final_Art_Master_Sheet_19_Pl_v1.webp',
      rawLabel: 'Open v1 Preview ↗',
      dlLabel: 'Download v1 ↓',
      caption: 'Archived v1 Master Sheet (pre-surgical pass) · Switch back to v3 for the current canonical master',
    },
  };

  function toggleZoom() {
    const zoomed = stage.classList.toggle('zoomed');
    zoomBtn.textContent = zoomed ? 'Fit Width' : 'Zoom 100%';
  }

  zoomBtn.addEventListener('click', toggleZoom);
  stage.addEventListener('click', toggleZoom);

  // Male incremental collage zoom toggle
  const mStage = document.getElementById('male-collage-stage');
  const mZoomBtn = document.getElementById('male-collage-zoom-btn');
  if (mStage && mZoomBtn) {
    const toggleMaleZoom = () => {
      const z = mStage.classList.toggle('zoomed');
      mZoomBtn.textContent = z ? 'Fit Width' : 'Zoom 100%';
    };
    mZoomBtn.addEventListener('click', toggleMaleZoom);
    mStage.addEventListener('click', toggleMaleZoom);
  }

  document.querySelectorAll('#collage-version-bar .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#collage-version-bar .filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cfg = COLLAGES[btn.dataset.collage];
      img.src = cfg.preview;
      openRaw.href = cfg.raw;
      openRaw.textContent = cfg.rawLabel;
      dlBtn.href = cfg.raw;
      dlBtn.download = cfg.dlName;
      dlBtn.textContent = cfg.dlLabel;
      caption.textContent = cfg.caption;
    });
  });
}

/* ---------- Created Here (G3 solos, G2c, G2) ---------- */
function renderCreated() {
  if (!galleryData) return;
  const container = document.getElementById('created-container');
  container.innerHTML = '';
  const batches = activeBatch === 'all'
    ? galleryData.generated
    : galleryData.generated.filter(b => b.id === activeBatch);

  batches.forEach(batch => {
    const sec = document.createElement('div');
    sec.className = 'batch-section';
    sec.innerHTML = `<h3 class="batch-title">${batch.label} (${batch.items.length})</h3>`;
    const grid = document.createElement('div');
    grid.className = 'gen-grid';
    batch.items.forEach((item, idx) => {
      const card = document.createElement('article');
      const isPortrait = item.h > item.w;
      card.className = `gen-card${isPortrait ? ' portrait' : ''}`;
      card.innerHTML = `
        <div class="gen-img-wrap">
          <img src="${item.img}" alt="${item.title}" width="${item.w}" height="${item.h}" decoding="async" />
        </div>
        <div class="gen-meta">
          <h4 title="${item.title}">${item.title}</h4>
          <span class="pill-tag${item.tag === 'Latest Revised' ? ' latest' : ''}">${item.tag}</span>
        </div>
      `;
      card.addEventListener('click', () => openLightbox(batch.items, idx));
      grid.appendChild(card);
    });
    sec.appendChild(grid);
    container.appendChild(sec);
  });
}

document.querySelectorAll('#created-filters .filter-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#created-filters .filter-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeBatch = btn.dataset.batch;
    renderCreated();
  });
});

/* ---------- References (art/reference + artchart) ---------- */
function renderCoreRefs() {
  const grid = document.getElementById('grid-core-refs');
  grid.innerHTML = '';
  galleryData.coreRefs.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'ref-card';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}" width="${item.w}" height="${item.h}" decoding="async" />
      <div class="ref-cap">
        <span title="${item.title}">${item.title}</span>
        <span class="pill-tag">Core Ref</span>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(galleryData.coreRefs, idx));
    grid.appendChild(card);
  });
}

function renderArtchart() {
  const grid = document.getElementById('grid-artchart');
  const q = document.getElementById('ref-search').value.trim().toLowerCase();
  const list = galleryData.artchart.filter(r => {
    if (activeRefCat !== 'All' && r.cat !== activeRefCat) return false;
    if (q && !r.title.toLowerCase().includes(q) && !r.file.toLowerCase().includes(q)) return false;
    return true;
  });

  grid.innerHTML = '';
  list.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'ref-card';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}" width="${item.w}" height="${item.h}" decoding="async" />
      <div class="ref-cap">
        <span title="${item.title}">${item.title}</span>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(list, idx));
    grid.appendChild(card);
  });
}

function initRefFilters() {
  const counts = {};
  galleryData.artchart.forEach(r => { counts[r.cat] = (counts[r.cat] || 0) + 1; });
  const cats = ['All', ...Object.keys(counts).sort()];
  const bar = document.getElementById('ref-filters');
  bar.innerHTML = '';
  cats.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `filter-pill${cat === 'All' ? ' active' : ''}`;
    const n = cat === 'All' ? galleryData.artchart.length : counts[cat];
    btn.textContent = `${cat} (${n})`;
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeRefCat = cat;
      renderArtchart();
    });
    bar.appendChild(btn);
  });
  document.getElementById('ref-search').addEventListener('input', renderArtchart);
}

/* ---------- Boot ---------- */
renderFinalArt();
renderMale();
renderArchived();
initCollage();
fetch('data/gallery.json')
  .then(r => r.json())
  .then(data => {
    galleryData = data;
    renderCreated();
    renderCoreRefs();
    initRefFilters();
    renderArtchart();
  });
