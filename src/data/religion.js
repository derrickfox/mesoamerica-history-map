// AI_CHANGE:
// Tool: Codex
// Model: GPT-5
// Timestamp: 2026-06-02T20:08:41-04:00
// Purpose: Adds structured religion data for the hybrid timeline and deity-theme matrix.
// Reason: The Religion view needs to show shared religious roles, named deities, and cautious influence relationships without implying one simple family tree.
const PUDDING_AZTEC_GOD_BASE =
  'https://pudding.cool/2022/06/aztec-gods/assets/gods/svg/'

function aztecDepiction(id, name) {
  return {
    src: `${PUDDING_AZTEC_GOD_BASE}${id}.svg`,
    alt: `${name} depiction from restored Aztec codex iconography`,
    source: 'Pudding codex restoration',
  }
}

function commonsDepiction(fileName, alt, source) {
  return {
    src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
      fileName.replaceAll(' ', '_'),
    )}`,
    alt,
    source,
  }
}

export const religionCultures = [
  {
    id: 'early',
    name: 'Early Agricultural',
    range: 'before 1600 BCE',
    shortRange: 'early',
  },
  {
    id: 'olmec',
    name: 'Olmec',
    range: '1600-400 BCE',
    shortRange: '1600-400 BCE',
  },
  {
    id: 'teotihuacan',
    name: 'Teotihuacan',
    range: '100 BCE-650 CE',
    shortRange: '100 BCE-650 CE',
  },
  {
    id: 'maya',
    name: 'Classic Maya',
    range: '250-900 CE',
    shortRange: '250-900 CE',
  },
  {
    id: 'oaxaca',
    name: 'Zapotec / Mixtec',
    range: '700 BCE-1521 CE',
    shortRange: 'Oaxaca',
  },
  {
    id: 'toltec',
    name: 'Toltec',
    range: '900-1150 CE',
    shortRange: '900-1150 CE',
  },
  {
    id: 'mexica',
    name: 'Aztec / Mexica',
    range: '1325-1521 CE',
    shortRange: '1325-1521 CE',
  },
]

export const influenceArrows = [
  {
    from: 'Olmec',
    to: 'later Mesoamerican traditions',
    type: 'dotted',
    note: 'Deep symbolic precedents, often debated in detail',
  },
  {
    from: 'Teotihuacan',
    to: 'Maya and Central Mexico',
    type: 'dashed',
    note: 'Strong artistic, political, and ritual influence in many regions',
  },
  {
    from: 'Toltec / Tollan memory',
    to: 'Aztec legitimacy',
    type: 'solid',
    note: 'Later Nahua traditions treated Tollan as a prestigious ancestral model',
  },
  {
    from: 'Earlier Nahua traditions',
    to: 'Aztec / Mexica',
    type: 'solid',
    note: 'The Mexica inherited and reworked central Mexican religious systems',
  },
]

// AI_CHANGE:
// Tool: Codex
// Model: GPT-5
// Timestamp: 2026-06-03T14:08:16-04:00
// Purpose: Adds explicit Aztec deity checklist data with audio and source-based depiction images.
// Reason: Users need each named Aztec god represented with pronunciation playback and historically grounded visual depictions.
export const aztecGods = [
  {
    name: 'Huitzilopochtli',
    pronunciation: 'Weet zee loh pocht lee',
    audioSrc: '/pronunciations/huitzilopochtli.m4a',
    depiction: aztecDepiction('huitzilopochtli', 'Huitzilopochtli'),
    role: 'Mexica patron god, sun and war',
    theme: 'Sun / War',
  },
  {
    name: 'Tlaloc',
    pronunciation: 'Tlah lok',
    audioSrc: '/pronunciations/tlaloc.m4a',
    depiction: aztecDepiction('tlaloc', 'Tlaloc'),
    role: 'Rain and agriculture',
    theme: 'Rain / Storm',
  },
  {
    name: 'Quetzalcoatl',
    pronunciation: 'Ket sahl koh ahtl',
    audioSrc: '/pronunciations/quetzalcoatl.m4a',
    depiction: aztecDepiction('quetzalcoatl', 'Quetzalcoatl'),
    role: 'Feathered Serpent, wind, learning, priesthood',
    theme: 'Feathered Serpent',
  },
  {
    name: 'Tezcatlipoca',
    pronunciation: 'Tez kaht lee poh kah',
    audioSrc: '/pronunciations/tezcatlipoca.m4a',
    depiction: aztecDepiction('tezcatlipoca', 'Tezcatlipoca'),
    role: 'Fate, night, power, sorcery',
    theme: 'Night / Fate / Power',
  },
  {
    name: 'Tonatiuh',
    pronunciation: 'Toh nah tee uh',
    audioSrc: '/pronunciations/tonatiuh.m4a',
    depiction: aztecDepiction('tonatiuh', 'Tonatiuh'),
    role: 'Sun',
    theme: 'Sun / War',
  },
  {
    name: 'Coatlicue',
    pronunciation: 'Koh aht lee kway',
    audioSrc: '/pronunciations/coatlicue.m4a',
    depiction: aztecDepiction('coatlicue', 'Coatlicue'),
    role: 'Earth mother',
    theme: 'Earth / Underworld',
  },
  {
    name: 'Coyolxauhqui',
    pronunciation: 'Koh yol shau kee',
    audioSrc: '/pronunciations/coyolxauhqui.m4a',
    depiction: aztecDepiction('coyolxauhqui', 'Coyolxauhqui'),
    role: 'Moon-associated goddess',
    theme: 'Moon / Stars',
  },
  {
    name: 'Mictlantecuhtli',
    pronunciation: 'Meek tlahn teh koot lee',
    audioSrc: '/pronunciations/mictlantecuhtli.m4a',
    depiction: aztecDepiction('mictlantecuhtli', 'Mictlantecuhtli'),
    role: 'Lord of the dead',
    theme: 'Earth / Underworld',
  },
  {
    name: 'Mictecacihuatl',
    pronunciation: 'Meek teh kah see wahtl',
    audioSrc: '/pronunciations/mictecacihuatl.m4a',
    depiction: aztecDepiction('mictlancihuatl', 'Mictecacihuatl'),
    role: 'Lady of the dead',
    theme: 'Earth / Underworld',
  },
  {
    name: 'Xipe Totec',
    pronunciation: 'Shee peh toh tek',
    audioSrc: '/pronunciations/xipe-totec.m4a',
    depiction: aztecDepiction('xipe_totec', 'Xipe Totec'),
    role: 'Renewal, spring, flaying, agriculture',
    theme: 'Sacrifice / Renewal',
  },
  {
    name: 'Chalchiuhtlicue',
    pronunciation: 'Chahl chee oot lee kway',
    audioSrc: '/pronunciations/chalchiuhtlicue.m4a',
    depiction: aztecDepiction('chalchiuhtlicue', 'Chalchiuhtlicue'),
    role: 'Water goddess',
    theme: 'Rain / Storm',
  },
  {
    name: 'Chicomecoatl / Centeotl',
    pronunciation: 'Chee koh meh koh ahtl. Sen teh oh tl',
    audioSrc: '/pronunciations/chicomecoatl-centeotl.m4a',
    depiction: aztecDepiction('chicomecoatl', 'Chicomecoatl'),
    role: 'Maize and food',
    theme: 'Maize / Fertility',
  },
  {
    name: 'Xochiquetzal / Xochipilli',
    pronunciation: 'Shoh chee ket sahl. Shoh chee peel lee',
    audioSrc: '/pronunciations/xochiquetzal-xochipilli.m4a',
    depiction: aztecDepiction('xochiquetzal', 'Xochiquetzal'),
    role: 'Beauty, flowers, art, pleasure',
    theme: 'Flowers / Arts / Pleasure',
  },
  {
    name: 'Xiuhtecuhtli / Huehueteotl',
    pronunciation: 'Shee oo teh koot lee. Way way teh oh tl',
    audioSrc: '/pronunciations/xiuhtecuhtli-huehueteotl.m4a',
    depiction: aztecDepiction('xiuhtecuhtli', 'Xiuhtecuhtli'),
    role: 'Fire and time',
    theme: 'Fire / Time',
  },
  {
    name: 'Xolotl',
    pronunciation: 'Shoh lohtl',
    audioSrc: '/pronunciations/xolotl.m4a',
    depiction: aztecDepiction('xolotl', 'Xolotl'),
    role: 'Death, lightning, evening star, guide of souls',
    theme: 'Earth / Underworld',
  },
]

// AI_CHANGE:
// Tool: Codex
// Model: GPT-5
// Timestamp: 2026-06-03T14:08:16-04:00
// Purpose: Adds a Maya deity checklist with pronunciation metadata, audio clip paths, and source-based depiction images.
// Reason: The Religion view needs a Maya card matching the Aztec checklist with historically grounded visual references.
export const mayaGods = [
  {
    name: 'Itzamna',
    pronunciation: 'Eets ahm nah',
    audioSrc: '/pronunciations/itzamna.m4a',
    depiction: commonsDepiction(
      'Itzamna on Turtle, Mayapan, Post Classic, 1250-1550 AD 1a.jpg',
      'Itzamna on turtle sculpture from Mayapan',
      'Wikimedia Commons / CC0',
    ),
    role: 'Creator and sky-associated deity, linked with rulership and knowledge',
    theme: 'Creator / Sky Pair',
  },
  {
    name: 'Chaac',
    pronunciation: 'Chahk',
    audioSrc: '/pronunciations/chaac.m4a',
    depiction: commonsDepiction(
      'ChacDresden.jpg',
      'Chaac rain deity from the Dresden Codex',
      'Dresden Codex / Commons',
    ),
    role: 'Rain, thunder, lightning, and agricultural fertility',
    theme: 'Rain / Storm',
  },
  {
    name: "Kukulkan / Q'uq'umatz",
    pronunciation: 'Koo kool kahn. Koo koo mahts',
    audioSrc: '/pronunciations/kukulkan-ququmatz.m4a',
    depiction: commonsDepiction(
      'Kukulkan.jpg',
      'Kukulkan feathered serpent image',
      'Wikimedia Commons',
    ),
    role: 'Feathered serpent associated with wind, rain, creation, and authority',
    theme: 'Feathered Serpent',
  },
  {
    name: 'Maya Maize God',
    pronunciation: 'My ah maize god',
    audioSrc: '/pronunciations/maya-maize-god.m4a',
    depiction: commonsDepiction(
      'Maya maize god.jpg',
      'Classic Maya maize god depiction',
      'Wikimedia Commons',
    ),
    role: 'Maize, rebirth, abundance, and elite ancestry',
    theme: 'Maize / Fertility',
  },
  {
    name: 'Ix Chel',
    pronunciation: 'Eesh chel',
    audioSrc: '/pronunciations/ix-chel.m4a',
    depiction: commonsDepiction(
      'Ixchel Dresden Codex.jpg',
      'Ix Chel or Goddess O from the Dresden Codex',
      'Dresden Codex / Commons',
    ),
    role: 'Moon, weaving, medicine, childbirth, and water associations',
    theme: 'Moon / Stars',
  },
  {
    name: 'Kinich Ahau',
    pronunciation: 'Kee neech ah how',
    audioSrc: '/pronunciations/kinich-ahau.m4a',
    depiction: {
      src: 'https://iiif-image.library.nd.edu/iiif/2/2022.016.008%2F2022_016_008-v0004/full/!1200,1200/0/default.jpg',
      alt: 'Aged Kinich Ahau sculpture, 800 to 950 CE',
      source: 'Raclin Murphy Museum / public domain',
    },
    role: 'Sun deity tied to kingship, fire, and solar power',
    theme: 'Sun / War',
  },
  {
    name: "K'awiil",
    pronunciation: 'Kah weel',
    audioSrc: '/pronunciations/kawiil.m4a',
    depiction: commonsDepiction(
      "Plate with K'awiil (Lightning God) and creation scene, Guatemala, northwest Peten region, Maya, 680-750 AD, earthenware and pigment - De Young Museum, San Francisco.jpg",
      "K'awiil lightning god on a Maya plate",
      'Wikimedia Commons / museum object',
    ),
    role: 'Lightning, royal power, dynastic legitimacy, and abundance',
    theme: 'Fire / Time',
  },
  {
    name: 'Ah Puch / Kisin',
    pronunciation: 'Ah pooch. Kee seen',
    audioSrc: '/pronunciations/ah-puch-kisin.m4a',
    depiction: commonsDepiction(
      'Ah Puch.svg',
      'Ah Puch death deity depiction',
      'Wikimedia Commons',
    ),
    role: 'Death, decay, and underworld forces',
    theme: 'Earth / Underworld',
  },
  {
    name: 'Hunahpu / Xbalanque',
    pronunciation: 'Hoo nah poo. Eesh bah lahn kay',
    audioSrc: '/pronunciations/hunahpu-xbalanque.m4a',
    depiction: commonsDepiction(
      'God L with the Hero Twins.jpg',
      'God L with the Hero Twins from a Maya ceramic scene',
      'Maya ceramic / public domain',
    ),
    role: 'Hero Twins who defeat underworld powers in Popol Vuh traditions',
    theme: 'Sacrifice / Renewal',
  },
  {
    name: 'Huracan',
    pronunciation: 'Hoo rah kahn',
    audioSrc: '/pronunciations/huracan.m4a',
    depiction: commonsDepiction(
      'ChacDresden.jpg',
      'Dresden Codex storm deity image used as a Huracan visual reference',
      'Dresden Codex storm deity reference',
    ),
    role: 'Heart of Sky, storm, lightning, and creation force',
    theme: 'Creator / Sky Pair',
  },
  {
    name: 'Bacabs',
    pronunciation: 'Bah kahbs',
    audioSrc: '/pronunciations/bacabs.m4a',
    depiction: commonsDepiction(
      'Bacabs.gif',
      'The Bacabs as depicted in the Madrid Codex',
      'Madrid Codex / Commons',
    ),
    role: 'Directional sky bearers linked to world structure',
    theme: 'Creator / Sky Pair',
  },
  {
    name: 'Xmucane / Xpiacoc',
    pronunciation: 'Eesh moo kah nay. Eesh pee ah kok',
    audioSrc: '/pronunciations/xmucane-xpiacoc.m4a',
    depiction: commonsDepiction(
      'God L with the Hero Twins.jpg',
      'Maya creation myth ceramic scene used as Popol Vuh visual reference',
      'Maya ceramic / public domain',
    ),
    role: 'Creator grandparents associated with divination and the making of people',
    theme: 'Creator / Sky Pair',
  },
  {
    name: 'God L',
    pronunciation: 'God el',
    audioSrc: '/pronunciations/god-l.m4a',
    depiction: commonsDepiction(
      'God L with the Hero Twins.jpg',
      'God L seated in a Maya ceramic underworld court scene',
      'Maya ceramic / public domain',
    ),
    role: 'Underworld, trade, wealth, tobacco, and lordly power',
    theme: 'Earth / Underworld',
  },
  {
    name: 'Ek Chuaj',
    pronunciation: 'Ek choo ahh',
    audioSrc: '/pronunciations/ek-chuaj.m4a',
    depiction: commonsDepiction(
      'God L with the Hero Twins.jpg',
      'Maya ceramic scene used as a merchant and underworld deity visual reference',
      'Maya ceramic / public domain reference',
    ),
    role: 'Merchants, cacao, trade, and travel',
    theme: 'Flowers / Arts / Pleasure',
  },
]

export const religionThemes = [
  {
    id: 'rain',
    name: 'Rain / Storm',
    symbol: 'rain',
    guidance: 'Water, lightning, agricultural timing, caves, mountains',
    cells: {
      early: {
        title: 'rain and fertility rites',
        description: 'Agricultural communities depended on seasonal rain and ritualized fertility.',
      },
      olmec: {
        title: 'Olmec rain deity',
        description: 'A debated but influential rain or were-jaguar-associated supernatural complex.',
        link: 'dotted',
      },
      teotihuacan: {
        title: 'Storm God',
        description: 'Goggle-eyed storm imagery at Teotihuacan resembles later central Mexican rain gods.',
        link: 'dashed',
      },
      maya: {
        title: 'Chaac',
        description: 'Maya rain and lightning deity, especially important for maize agriculture.',
        link: 'dashed',
      },
      oaxaca: {
        title: 'Cocijo / Dzahui',
        description: 'Zapotec and Mixtec rain-lightning deities with regional identities.',
        link: 'dashed',
      },
      toltec: {
        title: 'rain cults',
        description: 'Central Mexican rain traditions continued through Postclassic ritual life.',
        link: 'dashed',
      },
      mexica: {
        title: 'Tlaloc / Chalchiuhtlicue',
        description: 'Tlaloc governed rain and agriculture; Chalchiuhtlicue was a major water goddess tied to rivers, lakes, and life-giving water.',
        link: 'solid',
      },
    },
  },
  {
    id: 'maize',
    name: 'Maize / Fertility',
    symbol: 'maize',
    guidance: 'Growth, food, regeneration, elite ancestry, seasonal renewal',
    cells: {
      early: {
        title: 'maize domestication',
        description: 'Maize became a sacred life source long before named pantheons are visible.',
      },
      olmec: {
        title: 'fertility beings',
        description: 'Olmec art includes supernaturals tied to sprouting, earth, and abundance.',
        link: 'dotted',
      },
      teotihuacan: {
        title: 'agricultural cults',
        description: 'Murals and offerings show water, fertility, and abundance imagery.',
        link: 'dashed',
      },
      maya: {
        title: 'Maya Maize God',
        description: 'A central Classic Maya figure tied to rebirth, rulership, and maize abundance.',
        link: 'solid',
      },
      oaxaca: {
        title: 'maize and earth rites',
        description: 'Oaxacan traditions tied fertility to rain, ancestors, and local landforms.',
        link: 'dashed',
      },
      toltec: {
        title: 'fertility deities',
        description: 'Postclassic central Mexican ritual life retained agricultural renewal themes.',
        link: 'dashed',
      },
      mexica: {
        title: 'Chicomecoatl / Centeotl',
        description: 'Aztec food and maize deities linked to sustenance, ripening crops, and seasonal rites.',
        link: 'solid',
      },
    },
  },
  {
    id: 'serpent',
    name: 'Feathered Serpent',
    symbol: 'serpent',
    guidance: 'Serpent-bird imagery, wind, priestly authority, rulership',
    cells: {
      early: {
        title: 'serpent-bird symbols',
        description: 'Early animal combinations supplied a symbolic vocabulary for later traditions.',
      },
      olmec: {
        title: 'avian-serpent imagery',
        description: 'Serpent, bird, and sky-earth motifs appear in early Formative art.',
        link: 'dotted',
      },
      teotihuacan: {
        title: 'Feathered Serpent',
        description: 'A prominent Teotihuacan supernatural represented on the Ciudadela pyramid.',
        link: 'solid',
      },
      maya: {
        title: 'Kukulkan / Qʼuqʼumatz',
        description: 'Maya feathered-serpent forms became especially visible in Postclassic Yucatan and highlands.',
        link: 'dashed',
      },
      oaxaca: {
        title: '9 Wind',
        description: 'Mixtec codices feature 9 Wind, a feathered-serpent-associated culture figure.',
        link: 'dashed',
      },
      toltec: {
        title: 'Topiltzin Quetzalcoatl',
        description: 'Tollan traditions link sacred rulership and priestly authority to Quetzalcoatl.',
        link: 'solid',
      },
      mexica: {
        title: 'Quetzalcoatl',
        description: 'Aztec feathered serpent deity associated with wind, learning, priesthood, and creation.',
        link: 'solid',
      },
    },
  },
  {
    id: 'sun-war',
    name: 'Sun / War',
    symbol: 'sun',
    guidance: 'Solar order, warfare, sacrifice, state power',
    cells: {
      early: {
        title: 'solar order',
        description: 'Calendrical and celestial cycles framed ritual time across Mesoamerica.',
      },
      olmec: {
        title: 'early solar themes',
        description: 'Formative art suggests celestial power without a single fixed solar god lineage.',
        link: 'dotted',
      },
      teotihuacan: {
        title: 'solar-cosmic state cults',
        description: 'Teotihuacan monumental planning linked political authority with cosmic order.',
        link: 'dashed',
      },
      maya: {
        title: 'Kʼinich Ajaw',
        description: 'Maya sun lord associated with rulership, day, and royal identity.',
        link: 'dashed',
      },
      oaxaca: {
        title: 'warrior ancestors',
        description: 'Dynastic and martial sacred power appears strongly in Mixtec histories.',
        link: 'dotted',
      },
      toltec: {
        title: 'warrior cults',
        description: 'Tula imagery emphasized militarized sacred authority.',
        link: 'dashed',
      },
      mexica: {
        title: 'Huitzilopochtli / Tonatiuh',
        description: 'Huitzilopochtli was the Mexica patron god of sun and war; Tonatiuh personified the sun.',
        link: 'solid',
      },
    },
  },
  {
    id: 'earth-underworld',
    name: 'Earth / Underworld',
    symbol: 'earth',
    guidance: 'Caves, mountains, death, fertility, ancestors, monstrous earth',
    cells: {
      early: {
        title: 'cave and earth rites',
        description: 'Caves, mountains, and buried offerings connected communities to sacred landscapes.',
      },
      olmec: {
        title: 'earth monsters',
        description: 'Olmec art includes earth-opening and cave-mouth imagery with later echoes.',
        link: 'dotted',
      },
      teotihuacan: {
        title: 'underworld beings',
        description: 'Cave and watery underworld symbolism appears in murals and offerings.',
        link: 'dashed',
      },
      maya: {
        title: 'Xibalba lords',
        description: 'Maya underworld traditions linked death, trials, ancestors, and rebirth.',
        link: 'dashed',
      },
      oaxaca: {
        title: 'ancestor tombs',
        description: 'Zapotec and Mixtec ritual systems gave tombs and ancestors deep sacred force.',
        link: 'dashed',
      },
      toltec: {
        title: 'chthonic deities',
        description: 'Postclassic central Mexican systems retained earth, death, and underworld powers.',
        link: 'dotted',
      },
      mexica: {
        title: 'Mictlantecuhtli / Mictecacihuatl / Coatlicue / Xolotl',
        description: 'Death, earth, and generative destruction were expressed through the lord and lady of the dead, the earth mother Coatlicue, and Xolotl as guide of souls.',
        link: 'solid',
      },
    },
  },
  {
    id: 'creator-sky',
    name: 'Creator / Sky Pair',
    symbol: 'sky',
    guidance: 'Duality, heavens, creation, calendrical order',
    cells: {
      early: {
        title: 'sky-earth duality',
        description: 'Complementary cosmic pairs became a recurring way to imagine world structure.',
      },
      olmec: {
        title: 'cosmic ancestors',
        description: 'Early supernatural pairs are hard to name but suggest layered cosmic order.',
        link: 'dotted',
      },
      teotihuacan: {
        title: 'Great Goddess debates',
        description: 'Scholars debate how to identify major Teotihuacan creator or fertility figures.',
        link: 'dotted',
      },
      maya: {
        title: 'Itzamna / creator pairs',
        description: 'Maya traditions include sky, creator, and ordering deities with regional variation.',
        link: 'dashed',
      },
      oaxaca: {
        title: 'origin couples',
        description: 'Mixtec codices preserve creator and origin-pair traditions.',
        link: 'dashed',
      },
      toltec: {
        title: 'dual creator traditions',
        description: 'Central Mexican creator pairs continued through Postclassic religious thought.',
        link: 'dashed',
      },
      mexica: {
        title: 'Ometeotl / creator pair',
        description: 'Late central Mexican sources describe generative duality and creator principles.',
        link: 'solid',
      },
    },
  },
  {
    id: 'sacrifice',
    name: 'Sacrifice / Renewal',
    symbol: 'renewal',
    guidance: 'Offerings, bloodletting, cosmic feeding, calendar rites',
    cells: {
      early: {
        title: 'offerings and burials',
        description: 'Ritual deposits, burials, and offerings long predate named imperial cults.',
      },
      olmec: {
        title: 'ritual deposits',
        description: 'Caches and offerings indicate sacred exchange with supernatural forces.',
        link: 'dotted',
      },
      teotihuacan: {
        title: 'state sacrifices',
        description: 'Burials and dedicatory sacrifices tied monuments to cosmic and political renewal.',
        link: 'solid',
      },
      maya: {
        title: 'bloodletting and captive rites',
        description: 'Maya rulers used bloodletting, sacrifice, and calendrical rites to renew order.',
        link: 'solid',
      },
      oaxaca: {
        title: 'ancestor renewal rites',
        description: 'Offerings, tombs, and dynastic ceremonies reinforced sacred continuity.',
        link: 'dashed',
      },
      toltec: {
        title: 'warrior-sacrifice imagery',
        description: 'Tula imagery and later memory link war, offerings, and sacred rule.',
        link: 'dashed',
      },
      mexica: {
        title: 'Xipe Totec / cosmic feeding',
        description: 'Xipe Totec embodied renewal, spring, flaying, and agriculture; Aztec sacrifice was also framed as sustaining the sun and cosmic order.',
        link: 'solid',
      },
    },
  },
  {
    id: 'night-fate',
    name: 'Night / Fate / Power',
    symbol: 'night',
    guidance: 'Rulership, conflict, destiny, sorcery, obsidian mirrors',
    cells: {
      early: {
        title: 'night powers',
        description: 'Night, caves, jaguars, mirrors, and danger formed a deep symbolic field across Mesoamerica.',
      },
      olmec: {
        title: 'jaguar-night beings',
        description: 'Formative imagery often connected jaguar power with liminal or dangerous sacred forces.',
        link: 'dotted',
      },
      teotihuacan: {
        title: 'elite power symbols',
        description: 'Mirrors, war imagery, and masked power figures show sacred authority without one fixed named deity.',
        link: 'dashed',
      },
      maya: {
        title: 'night jaguar and rulership',
        description: 'Maya royal and underworld imagery often linked jaguars, night, and sovereign force.',
        link: 'dashed',
      },
      oaxaca: {
        title: 'oracle and dynastic fate',
        description: 'Codices and tomb traditions present fate, lineage, and sacred authority as intertwined.',
        link: 'dotted',
      },
      toltec: {
        title: 'Tezcatlipoca traditions',
        description: 'Postclassic central Mexican traditions strongly associated power and fate with Tezcatlipoca.',
        link: 'solid',
      },
      mexica: {
        title: 'Tezcatlipoca',
        description: 'Aztec deity of fate, night, power, sorcery, conflict, and rulership.',
        link: 'solid',
      },
    },
  },
  {
    id: 'moon-stars',
    name: 'Moon / Stars',
    symbol: 'moon',
    guidance: 'Moon conflict, celestial order, mythic siblings, night sky',
    cells: {
      early: {
        title: 'celestial cycles',
        description: 'Moon and star cycles helped structure calendars, seasonal timing, and ritual narrative.',
      },
      olmec: {
        title: 'early celestial symbols',
        description: 'Formative imagery suggests celestial ordering, though named moon deities are uncertain.',
        link: 'dotted',
      },
      teotihuacan: {
        title: 'cosmic city planning',
        description: 'Teotihuacan encoded celestial and ritual order in urban form and monument placement.',
        link: 'dashed',
      },
      maya: {
        title: 'Moon Goddess',
        description: 'Maya traditions include moon goddess figures tied to time, fertility, and elite mythology.',
        link: 'dashed',
      },
      oaxaca: {
        title: 'calendrical sky powers',
        description: 'Oaxacan codices tied sky signs, dynastic identity, and sacred time.',
        link: 'dotted',
      },
      toltec: {
        title: 'celestial conflict themes',
        description: 'Postclassic central Mexican myth cycles carried solar, lunar, and stellar conflict motifs.',
        link: 'dashed',
      },
      mexica: {
        title: 'Coyolxauhqui',
        description: 'Moon-associated goddess defeated in the birth myth of Huitzilopochtli, represented in the famous Templo Mayor relief.',
        link: 'solid',
      },
    },
  },
  {
    id: 'fire-time',
    name: 'Fire / Time',
    symbol: 'fire',
    guidance: 'Hearth, age, New Fire rites, calendar renewal',
    cells: {
      early: {
        title: 'hearth and renewal',
        description: 'Domestic hearths and ritual fire connected household life to cyclical renewal.',
      },
      olmec: {
        title: 'offering fire',
        description: 'Early ritual deposits imply fire, smoke, and offering practices, though names are uncertain.',
        link: 'dotted',
      },
      teotihuacan: {
        title: 'Old Fire God imagery',
        description: 'Fire and old-god imagery at Teotihuacan influenced later central Mexican fire traditions.',
        link: 'solid',
      },
      maya: {
        title: 'fire drilling rites',
        description: 'Maya inscriptions and images include fire-making, dedication, and period-ending rites.',
        link: 'dashed',
      },
      oaxaca: {
        title: 'hearth and calendar rites',
        description: 'Oaxacan ritual systems connected offerings, calendars, and household or dynastic renewal.',
        link: 'dotted',
      },
      toltec: {
        title: 'old fire traditions',
        description: 'Central Mexican fire and time rites continued through Postclassic ritual life.',
        link: 'dashed',
      },
      mexica: {
        title: 'Xiuhtecuhtli / Huehueteotl',
        description: 'Aztec fire and time deity complex associated with the hearth, age, turquoise, and New Fire renewal.',
        link: 'solid',
      },
    },
  },
  {
    id: 'flowers-arts',
    name: 'Flowers / Arts / Pleasure',
    symbol: 'flower',
    guidance: 'Beauty, music, flowers, sexuality, games, poetry, pleasure',
    cells: {
      early: {
        title: 'flowering fertility',
        description: 'Flowers and sensual abundance carried meanings of growth, attraction, and seasonal vitality.',
      },
      olmec: {
        title: 'fertile abundance',
        description: 'Formative fertility imagery supplied a deep background for later beauty and abundance themes.',
        link: 'dotted',
      },
      teotihuacan: {
        title: 'flowering paradise imagery',
        description: 'Murals show flower, song, water, and abundance imagery in sacred landscapes.',
        link: 'dashed',
      },
      maya: {
        title: 'flower and courtly arts',
        description: 'Maya courtly imagery connected flowers, music, dance, feasting, and elite pleasure.',
        link: 'dashed',
      },
      oaxaca: {
        title: 'codex beauty and ceremony',
        description: 'Mixtec codices preserve ritual finery, flowers, music, and elite performance.',
        link: 'dotted',
      },
      toltec: {
        title: 'flower-song traditions',
        description: 'Postclassic central Mexican elite culture valued flower-and-song as art, poetry, and sacred expression.',
        link: 'dashed',
      },
      mexica: {
        title: 'Xochiquetzal / Xochipilli',
        description: 'Aztec deities of beauty, flowers, art, pleasure, music, sexuality, and games.',
        link: 'solid',
      },
    },
  },
]
