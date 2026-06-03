// AI_CHANGE:
// Tool: Codex
// Model: GPT-5
// Timestamp: 2026-06-02T20:08:41-04:00
// Purpose: Adds structured religion data for the hybrid timeline and deity-theme matrix.
// Reason: The Religion view needs to show shared religious roles, named deities, and cautious influence relationships without implying one simple family tree.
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
        title: 'Tlaloc',
        description: 'Major Aztec rain deity, paired with Huitzilopochtli at the Templo Mayor.',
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
        title: 'Centeotl',
        description: 'Aztec maize deity linked to sustenance, ripening crops, and seasonal rites.',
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
        title: 'Huitzilopochtli',
        description: 'Mexica patron god of sun and war, central to imperial ritual ideology.',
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
        title: 'Mictlantecuhtli / Coatlicue',
        description: 'Aztec death, earth, and generative destruction were expressed through powerful deities.',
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
        title: 'cosmic feeding',
        description: 'Aztec sacrifice was framed as necessary to sustain the sun and cosmic order.',
        link: 'solid',
      },
    },
  },
]
