import { Creature } from "./types";

// Complete list of 100 creatures from cultures around the world
export const ALL_CREATURES: Creature[] = [
  // Tier 1: Basic (0-500)
  {
    id: "fairy",
    name: "Fairy",
    emoji: "🧚",
    unlockThreshold: 0,
    pictureCost: 50,
    culture: "European",
    history:
      "Fairies are small, magical beings from European folklore. They're known to live in forests and protect nature. Some are mischievous tricksters, while others are benevolent guardians.",
  },
  {
    id: "kitsune",
    name: "Kitsune",
    emoji: "🦊",
    unlockThreshold: 25,
    pictureCost: 60,
    culture: "Japanese",
    history:
      "In Japanese mythology, Kitsune are fox spirits with up to nine tails. The number of tails indicates age and power. They can shape-shift and are often associated with Inari, the deity of rice.",
  },
  {
    id: "naga",
    name: "Naga",
    emoji: "🐍",
    unlockThreshold: 50,
    pictureCost: 100,
    culture: "Hindu/Buddhist",
    history:
      "Naga are serpent-like beings from Hindu and Buddhist traditions. They're often portrayed as half-human, half-serpent guardians of water and treasure, with immense wisdom and magical powers.",
  },
  {
    id: "brownie",
    name: "Brownie",
    emoji: "🧑",
    unlockThreshold: 75,
    pictureCost: 120,
    culture: "Scottish",
    history:
      "Brownies are helpful household spirits from Scottish folklore. They perform chores at night if given a bowl of cream. If offended, they become malevolent boggarts who break things and sour milk.",
  },
  {
    id: "domovoi",
    name: "Domovoi",
    emoji: "🏠",
    unlockThreshold: 100,
    pictureCost: 150,
    culture: "Slavic",
    history:
      "The Domovoi is a household spirit from Slavic folklore. It protects the home and family, but can wreak havoc if angered. It often appears as an old man, a small elderly figure, or a family pet.",
  },
  {
    id: "yuki-onna",
    name: "Yuki-onna",
    emoji: "❄️",
    unlockThreshold: 125,
    pictureCost: 180,
    culture: "Japanese",
    history:
      "Yuki-onna (Snow Woman) is a spirit from Japanese folklore who appears on snowy nights. She leads travelers astray in blizzards but sometimes shows mercy to those who help others.",
  },
  {
    id: "cailleach",
    name: "Cailleach",
    emoji: "👵",
    unlockThreshold: 150,
    pictureCost: 220,
    culture: "Scottish/Irish",
    history:
      "The Cailleach is the divine hag goddess from Celtic mythology. She controls the weather and brings winter. In summer, she turns into stone, waiting to return in autumn.",
  },
  {
    id: "lauma",
    name: "Lauma",
    emoji: "🧙",
    unlockThreshold: 175,
    pictureCost: 260,
    culture: "Latvian",
    history:
      "Lauma are nature goddesses from Baltic mythology, similar to fairies. They control weather and protect women and children. They're known to punish those who mistreat nature or harm innocents.",
  },
  {
    id: "kelpie",
    name: "Kelpie",
    emoji: "🐴",
    unlockThreshold: 200,
    pictureCost: 280,
    culture: "Scottish",
    history:
      "The Kelpie is a shape-shifting water spirit from Scottish folklore. It appears as a beautiful horse near water, luring travelers to ride it before dragging them into the depths.",
  },
  {
    id: "roc",
    name: "Roc",
    emoji: "🦅",
    unlockThreshold: 225,
    pictureCost: 320,
    culture: "Middle Eastern",
    history:
      "The Roc is a massive bird of prey from Arabian mythology. Enormous enough to carry off elephants, it nests on mountain peaks. Described in Arabian Nights, it symbolizes freedom and immense power.",
  },
  {
    id: "tengu",
    name: "Tengu",
    emoji: "🦅",
    unlockThreshold: 250,
    pictureCost: 360,
    culture: "Japanese",
    history:
      "Tengu are bird-like supernatural beings from Japanese folklore. They live in mountains and are skilled in martial arts. They can be protective mountain spirits or tricksters who kidnap children.",
  },
  {
    id: "chimera",
    name: "Chimera",
    emoji: "🐲",
    unlockThreshold: 275,
    pictureCost: 380,
    culture: "Greek",
    history:
      "A fire-breathing hybrid from Greek mythology: lion's head, goat's body, and serpent's tail. Bellerophon defeated it with the help of Pegasus. It represents the impossible combination of different elements.",
  },
  {
    id: "banshee",
    name: "Banshee",
    emoji: "👻",
    unlockThreshold: 300,
    pictureCost: 420,
    culture: "Irish",
    history:
      "The Banshee is a female spirit from Irish mythology. Her wailing cry foretells a death in the family. She's an omen of sorrow, with long flowing hair and wearing flowing white or gray garments.",
  },
  {
    id: "djinn",
    name: "Djinn",
    emoji: "💨",
    unlockThreshold: 325,
    pictureCost: 460,
    culture: "Arabic/Islamic",
    history:
      "Djinn (or Jinn) are supernatural beings of smoke and fire from Islamic mythology. They possess free will, can be good or evil, and grant wishes to those who command them. Made famous by Aladdin's genie.",
  },
  {
    id: "sphinx",
    name: "Sphinx",
    emoji: "🦁",
    unlockThreshold: 350,
    pictureCost: 500,
    culture: "Egyptian",
    history:
      "The Sphinx from Greek mythology (the Egyptian version differs) is a monster with a woman's head, lion's body, and eagle's wings. She posed riddles to travelers, killing those who failed.",
  },
  {
    id: "lamia",
    name: "Lamia",
    emoji: "🐍",
    unlockThreshold: 375,
    pictureCost: 540,
    culture: "Greek",
    history:
      "Lamia was a beautiful queen in Greek mythology, cursed by Hera to become a child-eating monster. She became half-woman, half-snake, and her name inspired the word 'lamia' for female demons.",
  },
  {
    id: "phoenix",
    name: "Phoenix",
    emoji: "🔥",
    unlockThreshold: 400,
    pictureCost: 580,
    culture: "Greek/Egyptian",
    history:
      "The Phoenix is an immortal bird that cyclically regenerates. When it dies, it bursts into flames and is reborn from its ashes. This majestic creature symbolizes renewal, immortality, and the sun.",
  },
  {
    id: "succubus",
    name: "Succubus",
    emoji: "😈",
    unlockThreshold: 425,
    pictureCost: 640,
    culture: "European",
    history:
      "Succubi are demonic beings from European folklore who appear as beautiful women to seduce men in dreams, stealing their life force. Their male counterparts are incubi.",
  },
  {
    id: "gorgon",
    name: "Gorgon",
    emoji: "🐍",
    unlockThreshold: 450,
    pictureCost: 680,
    culture: "Greek",
    history:
      "Gorgons are monstrous winged women with venomous snakes for hair. Most famously represented by Medusa, whose gaze turns viewers to stone. She was slain by Perseus using a mirrored shield as a weapon.",
  },
  {
    id: "yeti",
    name: "Yeti",
    emoji: "🐻",
    unlockThreshold: 475,
    pictureCost: 720,
    culture: "Himalayan",
    history:
      "The Yeti, or Abominable Snowman, is an ape-like creature from Himalayan folklore. It's said to inhabit mountain regions and leave large footprints in snow, sparking modern cryptozoology interest.",
  },
  {
    id: "kraken",
    name: "Kraken",
    emoji: "🐙",
    unlockThreshold: 500,
    pictureCost: 800,
    culture: "Norse",
    history:
      "The Kraken is a legendary sea monster from Norse mythology. A massive cephalopod that attacks ships, it can be mistaken for an island when surfacing. It's said to dwell off the coasts of Norway and Greenland.",
  },

  // Tier 2: Intermediate (600-2000)
  {
    id: "gryphon",
    name: "Gryphon",
    emoji: "🦅",
    unlockThreshold: 600,
    pictureCost: 900,
    culture: "Greek",
    history:
      "Also called Griffin, the Gryphon has an eagle's head and wings with a lion's body. It guards treasures and gold, symbolizing the unity of earth (lion) and air (eagle). Known for their strength and wisdom.",
  },
  {
    id: "jiangshi",
    name: "Jiangshi",
    emoji: "🧟",
    unlockThreshold: 700,
    pictureCost: 1050,
    culture: "Chinese",
    history:
      "Jiangshi are reanimated corpses from Chinese folklore. They hop around with arms outstretched, sucking life force (qi) from victims. They're created when a soul can't leave its body properly.",
  },
  {
    id: "selkie",
    name: "Selkie",
    emoji: "🧜‍♀️",
    unlockThreshold: 800,
    pictureCost: 1200,
    culture: "Scottish/Irish",
    history:
      "Selkies are shape-shifting seal people from Celtic mythology. They shed their seal skin to become human on land. Many folktales tell of humans stealing their skins to trap them on land.",
  },
  {
    id: "basilisk",
    name: "Basilisk",
    emoji: "🐍",
    unlockThreshold: 900,
    pictureCost: 1350,
    culture: "European",
    history:
      "The Basilisk is the king of serpents, born from a chicken's egg hatched by a toad. Its gaze can kill, and its breath is poisonous. Only the weasel and the crowing of a rooster can defeat it.",
  },
  {
    id: "wendigo",
    name: "Wendigo",
    emoji: "👹",
    unlockThreshold: 1000,
    pictureCost: 1500,
    culture: "Algonquian",
    history:
      "The Wendigo is a cannibalistic monster from Algonquian folklore. It's created when humans resort to cannibalism during harsh winters. It's emaciated, with long limbs and antlers, causing perpetual hunger.",
  },
  {
    id: "kappa",
    name: "Kappa",
    emoji: "🟢",
    unlockThreshold: 1100,
    pictureCost: 1650,
    culture: "Japanese",
    history:
      "Kappa are water spirits from Japanese folklore. They look like turtles and have a dish of water on their heads. They're known for mischief but can be polite if you greet them - they'll bow and lose their water.",
  },
  {
    id: "shapeshifter",
    name: "Shapeshifter",
    emoji: "🔄",
    unlockThreshold: 1200,
    pictureCost: 1800,
    culture: "Various",
    history:
      "Shapeshifters are beings who can transform into different forms. Found across all cultures, they can change into animals, objects, or other people. They test human perception of identity and reality.",
  },
  {
    id: "zombie",
    name: "Zombie",
    emoji: "🧟",
    unlockThreshold: 1300,
    pictureCost: 2000,
    culture: "Haitian",
    history:
      "Zombies originate from Haitian Voodoo, where they're reanimated corpses without souls under a bokor's control. Popularized in media, they've become symbols of mindless consumption and loss of identity.",
  },
  {
    id: "warlock",
    name: "Warlock",
    emoji: "🧙‍♂️",
    unlockThreshold: 1400,
    pictureCost: 2200,
    culture: "European",
    history:
      "Warlocks are male witches from European folklore, traditionally seen as evil magic practitioners who made pacts with the devil. The term comes from Old English 'waerloga' meaning oath breaker.",
  },
  {
    id: "lamassu",
    name: "Lamassu",
    emoji: "🦅",
    unlockThreshold: 1500,
    pictureCost: 2400,
    culture: "Mesopotamian",
    history:
      "Lamassu are guardian deities from Mesopotamia with human heads, wings, and bull or lion bodies. They protected royal palaces and temples, warding off evil spirits and enemies.",
  },
  {
    id: "dragon",
    name: "Dragon",
    emoji: "🐉",
    unlockThreshold: 1600,
    pictureCost: 2600,
    culture: "Various",
    history:
      "Dragons are legendary creatures found in most cultures worldwide. Western dragons are fire-breathing and malevolent, while Eastern dragons are wise, benevolent water spirits. They symbolize power, wisdom, and the primal forces of nature.",
  },
  {
    id: "cu-sith",
    name: "Cù-sìth",
    emoji: "🦮",
    unlockThreshold: 1700,
    pictureCost: 2800,
    culture: "Scottish",
    history:
      "The Cù-sìth is a fairy dog from Scottish folklore. Massive and green-coated, it hunts in the Highlands. Its bark is heard three times - those who hear all three are doomed to be hunted by it.",
  },
  {
    id: "gnome",
    name: "Gnome",
    emoji: "👤",
    unlockThreshold: 1800,
    pictureCost: 3000,
    culture: "European",
    history:
      "Gnomes are earth-dwelling creatures from European folklore. Small, bearded guardians of underground treasure, they're associated with wisdom and protection of the earth's riches and secrets.",
  },
  {
    id: "unicorn",
    name: "Unicorn",
    emoji: "🦄",
    unlockThreshold: 1900,
    pictureCost: 3200,
    culture: "European",
    history:
      "The Unicorn is a white horse-like creature with a single, spiraling horn. It symbolizes purity and can only be tamed by a virgin maiden. Its horn is said to have magical properties, including neutralizing poison.",
  },
  {
    id: "vampire",
    name: "Vampire",
    emoji: "🧛",
    unlockThreshold: 2000,
    pictureCost: 3600,
    culture: "Various",
    history:
      "Vampires are undead beings who drink the blood of the living. Found in many cultures worldwide, from the Romanian strigoi to the Filipino aswang. They're often defeated by garlic, sunlight, or wooden stakes.",
  },

  // Tier 3: Advanced (2500-5000)
  {
    id: "thunderbird",
    name: "Thunderbird",
    emoji: "⚡",
    unlockThreshold: 2500,
    pictureCost: 4200,
    culture: "Native American",
    history:
      "The Thunderbird is a giant bird of power from Native American mythology. Its wings create thunder, and lightning flashes from its eyes. It controls storms and is a protector of the people, waging war on evil spirits.",
  },
  {
    id: "bunyip",
    name: "Bunyip",
    emoji: "🌊",
    unlockThreshold: 3000,
    pictureCost: 4800,
    culture: "Aboriginal Australian",
    history:
      "The Bunyip is a water spirit from Australian Aboriginal mythology. It lives in swamps, billabongs, and creeks. Descriptions vary, but it's often a large, walrus-like creature with a terrifying bellowing cry.",
  },
  {
    id: "rakshasa",
    name: "Rakshasa",
    emoji: "🦁",
    unlockThreshold: 3500,
    pictureCost: 5500,
    culture: "Hindu",
    history:
      "Rakshasas are demonic shapeshifters from Hindu mythology. They can take any form and are fierce warriors. Some are benevolent, while others terrorize humans. Famous Rakshasas include Ravana from the Ramayana.",
  },
  {
    id: "tanuki",
    name: "Tanuki",
    emoji: "🦝",
    unlockThreshold: 4000,
    pictureCost: 6200,
    culture: "Japanese",
    history:
      "Tanuki are Japanese raccoon dogs known for mischief and transformation. They can inflate their testicles into huge drums - the most visible trait in traditional art. They're playful tricksters who can shapeshift.",
  },
  {
    id: "qilin",
    name: "Qilin",
    emoji: "🦌",
    unlockThreshold: 4500,
    pictureCost: 6900,
    culture: "Chinese",
    history:
      "The Qilin is a gentle, dragon-like creature from Chinese mythology. It appears only during the reign of a benevolent ruler. With deer-like features and scales, it embodies peace, prosperity, and good fortune.",
  },
  {
    id: "pegasus",
    name: "Pegasus",
    emoji: "🦄",
    unlockThreshold: 5000,
    pictureCost: 8000,
    culture: "Greek",
    history:
      "Pegasus is a winged divine horse from Greek mythology, born from Medusa's blood. It helped Bellerophon defeat the Chimera. When it's tamed, no earthly food will satisfy it; only ambrosia and nectar are sufficient.",
  },

  // Tier 4: Legendary (6000-15000)
  {
    id: "yokai",
    name: "Yōkai",
    emoji: "👺",
    unlockThreshold: 6000,
    pictureCost: 9000,
    culture: "Japanese",
    history:
      "Yōkai are a class of supernatural entities from Japanese folklore. They range from mischievous to malevolent, and include everything from household objects that gain life to shape-shifting tricksters. There are thousands of different yōkai.",
  },
  {
    id: "goblin",
    name: "Goblin",
    emoji: "🤢",
    unlockThreshold: 7000,
    pictureCost: 10500,
    culture: "European",
    history:
      "Goblins are small, grotesque creatures from European folklore. They're mischief-makers who raid pantries and cause equipment malfunctions. In some tales, they're gold-obsessed thieves who hoard treasure.",
  },
  {
    id: "werewolf",
    name: "Werewolf",
    emoji: "🐺",
    unlockThreshold: 8000,
    pictureCost: 12000,
    culture: "European",
    history:
      "Werewolves are humans who transform into wolves, typically during the full moon. This transformation can be voluntary or curse-induced. They gain superhuman strength and animal instincts but lose their humanity.",
  },
  {
    id: "troll",
    name: "Troll",
    emoji: "👹",
    unlockThreshold: 9000,
    pictureCost: 14000,
    culture: "Norse",
    history:
      "Trolls are large, dim-witted creatures from Norse mythology. They turn to stone in sunlight and are often portrayed as bridge-builders. In modern times, they've become associated with internet behavior, but mythologically they're fearsome.",
  },
  {
    id: "mermaid",
    name: "Mermaid",
    emoji: "🧜‍♀️",
    unlockThreshold: 10000,
    pictureCost: 16000,
    culture: "Various",
    history:
      "Mermaids are half-human, half-fish beings found in folklore worldwide. They lure sailors with their beautiful singing, leading ships to crash on rocks. Tales of mermaids may be inspired by manatees or dugongs.",
  },
  {
    id: "centaur",
    name: "Centaurs",
    emoji: "🐴",
    unlockThreshold: 11000,
    pictureCost: 18500,
    culture: "Greek",
    history:
      "Centaurs are half-human, half-horse beings from Greek mythology. Most are wild and barbaric, but Chiron was wise and taught heroes. They represent the struggle between civilization and untamed nature.",
  },
  {
    id: "gargoyle",
    name: "Gargoyle",
    emoji: "🦇",
    unlockThreshold: 12000,
    pictureCost: 21000,
    culture: "European",
    history:
      "Gargoyles are stone statues on Gothic architecture that serve as water spouts. According to legend, they come to life at night to protect buildings. They ward off evil spirits and protect the buildings they adorn.",
  },
  {
    id: "baku",
    name: "Baku",
    emoji: "🐘",
    unlockThreshold: 13000,
    pictureCost: 24000,
    culture: "Japanese",
    history:
      "The Baku is a dream-eating spirit from Japanese folklore. If a child has a nightmare, they can call for Baku, who will devour the bad dream and protect the child.",
  },
  {
    id: "ifrit",
    name: "Ifrit",
    emoji: "🔥",
    unlockThreshold: 14000,
    pictureCost: 27000,
    culture: "Arabic",
    history:
      "Ifrits are fire demons from Islamic mythology, created from fire or smoke. They're extremely powerful and can be outsmarted by mortals but rarely defeated in direct combat.",
  },
  {
    id: "siren",
    name: "Siren",
    emoji: "🎵",
    unlockThreshold: 15000,
    pictureCost: 31000,
    culture: "Greek",
    history:
      "Sirens are bird-women from Greek mythology whose enchanting singing lures sailors to shipwreck. They were defeated by Odysseus, who had his crew plug their ears with wax.",
  },

  // Tier 5: Mythical (18000-50000)
  {
    id: "leviathan",
    name: "Leviathan",
    emoji: "🐋",
    unlockThreshold: 18000,
    pictureCost: 36000,
    culture: "Biblical/Hebrew",
    history:
      "The Leviathan is a massive sea serpent from Biblical and Jewish mythology. It's so large that it could wrap around the world. It represents the primordial chaos of the ocean.",
  },
  {
    id: "cerberus",
    name: "Cerberus",
    emoji: "🐕",
    unlockThreshold: 21000,
    pictureCost: 42000,
    culture: "Greek",
    history:
      "Cerberus is the three-headed dog that guards the gates of the Underworld. Only the bravest heroes like Heracles have managed to get past him. He allows souls to enter but never to leave.",
  },
  {
    id: "minotaur",
    name: "Minotaur",
    emoji: "🐂",
    unlockThreshold: 25000,
    pictureCost: 50000,
    culture: "Greek",
    history:
      "The Minotaur is a half-man, half-bull imprisoned in the Labyrinth of Crete. Born to King Minos's wife, it required human sacrifices until Theseus killed it.",
  },
  {
    id: "hydra",
    name: "Hydra",
    emoji: "🐍",
    unlockThreshold: 30000,
    pictureCost: 60000,
    culture: "Greek",
    history:
      "The Hydra is a multi-headed serpent from Greek mythology. Cutting off one head causes two more to grow. Hercules defeated it by cauterizing the necks with fire after cutting them.",
  },
  {
    id: "fenrir",
    name: "Fenrir",
    emoji: "🐺",
    unlockThreshold: 36000,
    pictureCost: 72000,
    culture: "Norse",
    history:
      "Fenrir is the monstrous wolf from Norse mythology, son of Loki. So powerful that even the gods couldn't bind him initially, he will devour Odin during Ragnarök, the end of the world.",
  },
  {
    id: "jormungandr",
    name: "Jörmungandr",
    emoji: "🐍",
    unlockThreshold: 43000,
    pictureCost: 86000,
    culture: "Norse",
    history:
      "Jörmungandr is the World Serpent from Norse mythology, so large it encircles Midgard (Earth) and bites its own tail. During Ragnarök, it will fight and kill Thor.",
  },
  {
    id: "cockatrice",
    name: "Cockatrice",
    emoji: "🐔",
    unlockThreshold: 50000,
    pictureCost: 100000,
    culture: "European",
    history:
      "The Cockatrice is a dragon-like creature hatched from a cockerel's egg incubated by a toad. Its stare and breath are lethal, and only the weasel can kill it. It's the mortal enemy of the basilisk.",
  },
  {
    id: "oni",
    name: "Oni",
    emoji: "👹",
    unlockThreshold: 55000,
    pictureCost: 110000,
    culture: "Japanese",
    history:
      "Oni are ogre-like creatures from Japanese folklore with horns, fangs, and claws. They're often red or blue and carry iron clubs. They punish evil-doers in hell but can also be tricked by clever heroes.",
  },
  {
    id: "boogeyman",
    name: "Boogeyman",
    emoji: "👤",
    unlockThreshold: 300,
    pictureCost: 450,
    culture: "Various",
    history:
      "The Boogeyman is a formless monster found across many cultures. It's used to frighten children into behaving, hiding under beds or in closets. Its exact form varies by region but it's universally terrifying.",
  },
  {
    id: "jotunn",
    name: "Jötunn",
    emoji: "🗻",
    unlockThreshold: 65000,
    pictureCost: 130000,
    culture: "Norse",
    history:
      "Jötunn are the giants of Norse mythology. They're elemental forces of chaos, often in conflict with the gods. Despite being enemies of gods, many Norse deities have Jötunn ancestors.",
  },
  {
    id: "fomorians",
    name: "Fomorians",
    emoji: "👹",
    unlockThreshold: 40000,
    pictureCost: 80000,
    culture: "Irish",
    history:
      "Fomorians are ancient Irish deities of chaos and darkness. They often have one eye, one leg, or one arm, representing disorder. They were the enemies of the Tuatha Dé Danann.",
  },
  {
    id: "leshy",
    name: "Leshy",
    emoji: "🌳",
    unlockThreshold: 3500,
    pictureCost: 5600,
    culture: "Slavic",
    history:
      "Leshy is a forest guardian spirit from Slavic mythology. Appearing as a tall man or an animal, they protect their forest. If you're lost, they might help if you're respectful, or lead you astray if angered.",
  },
  {
    id: "wight",
    name: "Wight",
    emoji: "👻",
    unlockThreshold: 4300,
    pictureCost: 6800,
    culture: "Norse/Germanic",
    history:
      "Wights are undead beings from Germanic mythology. They guard their burial mounds and treasure with supernatural fury. They're the vengeful dead, restless and dangerous to the living.",
  },
  {
    id: "ghoul",
    name: "Ghoul",
    emoji: "💀",
    unlockThreshold: 2800,
    pictureCost: 5200,
    culture: "Arabic",
    history:
      "Ghouls are cannibalistic demons from Arabian mythology who live in deserts and graveyards. They feast on corpses and can shapeshift into animals to fool travelers. They're associated with hyenas in folklore.",
  },
  {
    id: "skin-walker",
    name: "Skin-Walker",
    emoji: "🐺",
    unlockThreshold: 12000,
    pictureCost: 20000,
    culture: "Navajo",
    history:
      "Skin-walkers are shapeshifting witches from Navajo mythology. They use animal skins to transform and cause harm. Speaking of them by name is considered extremely dangerous, as it attracts their attention.",
  },
  {
    id: "shaitan",
    name: "Shaitan",
    emoji: "😈",
    unlockThreshold: 8500,
    pictureCost: 15000,
    culture: "Islamic",
    history:
      "Shaitan is the Islamic term for Satan or demon. They're fallen jinn who lead humans astray. The most famous is Iblis, who refused to bow to Adam and was cast out of heaven.",
  },
  {
    id: "wraith",
    name: "Wraith",
    emoji: "👻",
    unlockThreshold: 16000,
    pictureCost: 30000,
    culture: "Scottish",
    history:
      "Wraiths are malevolent spirits from Scottish folklore, often the evil side of living people. They're harbingers of death, appearing to those about to die. They're shadowy, cold, and terrifying.",
  },
  {
    id: "pixie",
    name: "Pixie",
    emoji: "🧚",
    unlockThreshold: 10,
    pictureCost: 40,
    culture: "Cornish",
    history:
      "Pixies are mischievous fairy creatures from Cornwall, England. Small and winged, they dress in green and mislead travelers. They're generally playful rather than malicious and enjoy dancing in rings.",
  },
  {
    id: "nymph",
    name: "Nymph",
    emoji: "🌊",
    unlockThreshold: 950,
    pictureCost: 1400,
    culture: "Greek",
    history:
      "Nymphs are nature spirits from Greek mythology. There are water nymphs (naiads), tree nymphs (dryads), mountain nymphs (oreads), etc. They're beautiful, long-lived, and guardians of their domains.",
  },
  {
    id: "satyr",
    name: "Satyr",
    emoji: "🐐",
    unlockThreshold: 1600,
    pictureCost: 2650,
    culture: "Greek",
    history:
      "Satyrs are woodland spirits from Greek mythology. They have goat legs, horns, and are known for wild parties with wine and music. They follow Dionysus and represent untamed nature.",
  },
  {
    id: "dryad",
    name: "Dryad",
    emoji: "🌳",
    unlockThreshold: 1350,
    pictureCost: 2250,
    culture: "Greek",
    history:
      "Dryads are tree nymphs from Greek mythology. Each tree has its own dryad who dies if their tree dies. They're shy, beautiful spirits who protect forests and punish those who harm trees.",
  },
  {
    id: "hamadryad",
    name: "Hamadryad",
    emoji: "🌿",
    unlockThreshold: 1950,
    pictureCost: 3400,
    culture: "Greek",
    history:
      "Hamadryads are dryads who cannot leave their tree. If the tree dies, they die too. They're more powerful than regular dryads and are deeply connected to specific sacred trees, making them guardians of the groves.",
  },
  {
    id: "typhon",
    name: "Typhon",
    emoji: "🌋",
    unlockThreshold: 75000,
    pictureCost: 150000,
    culture: "Greek",
    history:
      "Typhon is the most dangerous creature in Greek mythology, father of monsters. A giant with 100 dragon heads, he challenged Zeus himself and was buried under Mount Etna, where his breathing causes volcanic eruptions.",
  },
  {
    id: "echidna",
    name: "Echidna",
    emoji: "🐍",
    unlockThreshold: 85000,
    pictureCost: 170000,
    culture: "Greek",
    history:
      "Echidna, the Mother of All Monsters, is half-woman, half-snake from Greek mythology. She mated with Typhon to produce most of Greek mythology's monsters, including Cerberus, the Hydra, and the Chimera.",
  },
  {
    id: "tiamat",
    name: "Tiamat",
    emoji: "🐉",
    unlockThreshold: 90000,
    pictureCost: 180000,
    culture: "Babylonian",
    history:
      "Tiamat is the primordial goddess of salt water in Babylonian mythology. After her husband's murder, she became a dragon-like monster and birthed monsters to avenge him. She was killed by Marduk.",
  },
  {
    id: "apophis",
    name: "Apophis",
    emoji: "🌑",
    unlockThreshold: 95000,
    pictureCost: 190000,
    culture: "Egyptian",
    history:
      "Apophis is the serpent god of chaos and darkness in Egyptian mythology. He battles Ra's sun boat every night trying to swallow the sun and plunge the world into eternal darkness, but Ra always defeats him.",
  },
  {
    id: "jabberwocky",
    name: "Jabberwocky",
    emoji: "🐉",
    unlockThreshold: 38000,
    pictureCost: 76000,
    culture: "Literary",
    history:
      "The Jabberwocky is a fictional creature from Lewis Carroll's 'Through the Looking-Glass.' A fearsome beast with eyes of flame, it was slain by the hero with a vorpal blade. It represents fear of the unknown.",
  },
  {
    id: "chupacabra",
    name: "Chupacabra",
    emoji: "🦎",
    unlockThreshold: 15500,
    pictureCost: 29000,
    culture: "Latin American",
    history:
      "The Chupacabra (goat-sucker) is a cryptid from Latin American folklore. It attacks and drains the blood of livestock, especially goats. Modern sightings describe it as a dog-like or lizard-like creature with spines.",
  },
  {
    id: "baba-yaga",
    name: "Baba Yaga",
    emoji: "🧙‍♀️",
    unlockThreshold: 7200,
    pictureCost: 13000,
    culture: "Slavic",
    history:
      "Baba Yaga is a witch from Slavic folklore who lives in a hut that stands on chicken legs. She flies in a mortar, using a pestle as an oar. She's unpredictable - sometimes helping heroes, sometimes eating them.",
  },
  {
    id: "alice-caterpillar",
    name: "Hookah-Smoking Caterpillar",
    emoji: "🐛",
    unlockThreshold: 37000,
    pictureCost: 74000,
    culture: "Literary",
    history:
      "The Hookah-Smoking Caterpillar from Lewis Carroll's 'Alice in Wonderland' speaks in riddles and gives cryptic advice. It sits on a mushroom, smoking a hookah, and asks 'Who are you?' to Alice.",
  },
  {
    id: "cailleach-beara",
    name: "Cailleach Beara",
    emoji: "👵",
    unlockThreshold: 1100,
    pictureCost: 1680,
    culture: "Irish",
    history:
      "Cailleach Beara is the divine hag goddess of winter and harvest from Irish mythology. She controls life and death, weather, and the ages of humanity. She's particularly worshipped in Cork and Kerry.",
  },
  {
    id: "shikigami",
    name: "Shikigami",
    emoji: "📜",
    unlockThreshold: 16500,
    pictureCost: 31000,
    culture: "Japanese",
    history:
      "Shikigami are spirit servants created by Onmyoji (Japanese magicians). They can appear as humans, animals, or paper dolls. They serve their masters but can turn dangerous if not properly controlled.",
  },
  {
    id: "kodama",
    name: "Kodama",
    emoji: "🌳",
    unlockThreshold: 520,
    pictureCost: 780,
    culture: "Japanese",
    history:
      "Kodama are tree spirits from Japanese folklore. The rustling of leaves is their whispering. Cutting down a tree without permission brings curses. They appear as glowing orbs or small humanoid figures.",
  },
  {
    id: "myling",
    name: "Myling",
    emoji: "👶",
    unlockThreshold: 5800,
    pictureCost: 10200,
    culture: "Scandinavian",
    history:
      "Myling are the ghosts of unbaptized babies in Scandinavian folklore. They appear near roads asking to be carried home. They become heavier and heavier and must reach consecrated ground before dawn.",
  },
  {
    id: "fae",
    name: "Fae",
    emoji: "✨",
    unlockThreshold: 5,
    pictureCost: 30,
    culture: "Various",
    history:
      "Fae or Fey are powerful supernatural beings from Celtic mythology. They're neither good nor evil, following their own mysterious rules. Mortals who enter their realm or offend them face dangerous consequences.",
  },
  {
    id: "will-o-the-wisp",
    name: "Will-o'-the-Wisp",
    emoji: "💫",
    unlockThreshold: 465,
    pictureCost: 700,
    culture: "European",
    history:
      "Will-o'-the-wisps are ghost lights that lead travelers astray in bogs and swamps. They're said to be the spirits of the dead or faeries. Those who follow them become hopelessly lost or fall into dangerous terrain.",
  },
  {
    id: "lamassu-guardian",
    name: "Lamassu Guardian",
    emoji: "🦁",
    unlockThreshold: 20000,
    pictureCost: 40000,
    culture: "Assyrian",
    history:
      "Lamassu are protective deities from Assyrian mythology. They have human heads, eagle wings, and lion or bull bodies. Massive statues of them guard royal palaces, warding off evil and enemies.",
  },
  {
    id: "grindylow",
    name: "Grindylow",
    emoji: "🌊",
    unlockThreshold: 8300,
    pictureCost: 14800,
    culture: "Yorkshire",
    history:
      "Grindylow are malevolent water spirits from Yorkshire folklore. They grab children who get too close to water's edge, dragging them into lakes or ponds. They have long, green arms and sharp teeth.",
  },
  {
    id: "brownie-imp",
    name: "Imp",
    emoji: "😈",
    unlockThreshold: 580,
    pictureCost: 850,
    culture: "European",
    history:
      "Imps are small, mischievous demons from European folklore. Unlike demons, imps are minor spirits who perform minor pranks rather than true evil. They're often associated with witches as familiars.",
  },
  {
    id: "tengu-warrior",
    name: "Tengu Warrior",
    emoji: "⚔️",
    unlockThreshold: 2100,
    pictureCost: 3800,
    culture: "Japanese",
    history:
      "Tengu are powerful warrior spirits from Japanese mythology. They're skilled martial artists who live on mountains. Some kidnap children to teach them swordsmanship, while others protect sacred places.",
  },
  {
    id: "drak",
    name: "Drak",
    emoji: "🐉",
    unlockThreshold: 5200,
    pictureCost: 9200,
    culture: "Bulgarian",
    history:
      "Drak are dragon-like creatures from Bulgarian folklore. They're typically three-headed and breathe fire. They guard treasure but can be tamed by heroes. They're considered protectors in some regions.",
  },
  {
    id: "aswang",
    name: "Aswang",
    emoji: "👹",
    unlockThreshold: 14200,
    pictureCost: 28000,
    culture: "Filipino",
    history:
      "Aswang are shape-shifting vampires from Philippine folklore. During the day they appear human, but at night they transform to prey on pregnant women and children. They're most common in the Philippines.",
  },
  {
    id: "manananggal",
    name: "Manananggal",
    emoji: "🧙‍♀️",
    unlockThreshold: 15800,
    pictureCost: 32000,
    culture: "Filipino",
    history:
      "The Manananggal is a female vampire-like creature from the Philippines. It can sever its upper body to fly around at night searching for prey, especially pregnant women and unborn children.",
  },
  {
    id: "tikbalang",
    name: "Tikbalang",
    emoji: "🐴",
    unlockThreshold: 13200,
    pictureCost: 26000,
    culture: "Filipino",
    history:
      "Tikbalang is a half-human, half-horse creature from Philippine mythology. It's a trickster that leads travelers astray. It's said you can get lost in the forest because Tikbalang twists trees to confuse your path.",
  },
  {
    id: "bunyip-water",
    name: "Bunyip (Water)",
    emoji: "🌊",
    unlockThreshold: 9800,
    pictureCost: 18000,
    culture: "Aboriginal Australian",
    history:
      "The Bunyip is a water spirit from Australian Aboriginal mythology. It lives in swamps, billabongs, and creeks. Descriptions vary, but it's often a large, walrus-like creature with a terrifying bellowing cry.",
  },
  {
    id: "dropbear",
    name: "Drop Bear",
    emoji: "🐨",
    unlockThreshold: 10200,
    pictureCost: 19000,
    culture: "Australian",
    history:
      "The Drop Bear is a fictional creature from Australian tall tales - a koala-like carnivorous marsupial that drops from trees onto unsuspecting prey below. A humorous folkloric warning to tourists about aggressive koalas.",
  },
  {
    id: "yowie",
    name: "Yowie",
    emoji: "🦍",
    unlockThreshold: 15200,
    pictureCost: 30000,
    culture: "Aboriginal Australian",
    history:
      "The Yowie is the Australian version of Bigfoot or Sasquatch. It's a large, hairy, ape-like creature from Aboriginal mythology and modern Australian cryptozoology. Sightings are most common in remote forests.",
  },
  {
    id: "wendigo-sick",
    name: "Sick Wendigo",
    emoji: "😱",
    unlockThreshold: 20000,
    pictureCost: 42000,
    culture: "Algonquian",
    history:
      "A Wendigo that has consumed human flesh becomes increasingly ravenous, never able to satisfy its hunger. The curse spreads through cannibalism, transforming victims into more Wendigo monsters.",
  },
  {
    id: "naagloshii",
    name: "Naagloshii",
    emoji: "👹",
    unlockThreshold: 35000,
    pictureCost: 70000,
    culture: "Navajo",
    history:
      "Naagloshii are the most dangerous shapeshifters in Navajo mythology - evil witches who have lost their humanity completely. They wear animal skins to transform and commit unspeakable acts of evil.",
  },
  {
    id: "aishiteru",
    name: "Tsukumogami",
    emoji: "📦",
    unlockThreshold: 1750,
    pictureCost: 2850,
    culture: "Japanese",
    history:
      "Tsukumogami are objects that have gained souls and consciousness after 100 years of existence in Japanese folklore. They can be household items like umbrellas, lanterns, or tea kettles that come to life.",
  },
  {
    id: "dullahan",
    name: "Dullahan",
    emoji: "👻",
    unlockThreshold: 18400,
    pictureCost: 36000,
    culture: "Irish",
    history:
      "The Dullahan is a headless horseman from Irish mythology. It rides a black horse, carrying its own head under its arm. When it stops riding, someone dies. It's a harbinger of death and can't be outrun.",
  },
  {
    id: "leprechaun",
    name: "Leprechaun",
    emoji: "🧙",
    unlockThreshold: 275,
    pictureCost: 400,
    culture: "Irish",
    history:
      "Leprechauns are diminutive faeries from Irish folklore, shoemakers by trade. They hide pots of gold at the end of rainbows. If caught, they'll grant three wishes to be released, but they're clever and hard to catch.",
  },
  {
    id: "shinigami",
    name: "Shinigami",
    emoji: "⚰️",
    unlockThreshold: 24000,
    pictureCost: 48000,
    culture: "Japanese",
    history:
      "Shinigami are death gods from Japanese folklore. Unlike Western representations, they're not gods who decide who dies, but rather escorts who help souls transition to the afterlife. They're often depicted as skeletal figures.",
  },
  {
    id: "valkyrie",
    name: "Valkyrie",
    emoji: "⚔️",
    unlockThreshold: 8800,
    pictureCost: 16500,
    culture: "Norse",
    history:
      "Valkyries are divine female figures from Norse mythology who serve Odin. They choose which warriors die in battle and transport worthy souls to Valhalla. They're beautiful but fierce, wielding spears and riding flying horses.",
  },
  {
    id: "berserker",
    name: "Berserker",
    emoji: "⚔️",
    unlockThreshold: 6500,
    pictureCost: 11800,
    culture: "Norse",
    history:
      "Berserkers were Norse warriors who fought in a trance-like fury. They wore bear or wolf pelts and were said to be immune to pain and fire. They inspired fear in their enemies with their battle rage.",
  },
  {
    id: "ronin-spirit",
    name: "Ronin Spirit",
    emoji: "👻",
    unlockThreshold: 19200,
    pictureCost: 38000,
    culture: "Japanese",
    history:
      "Ronin were masterless samurai in feudal Japan. When dishonored or without a master, some became vengeful spirits after death. These ghostly warriors haunt battlefields and can be dangerous to the living.",
  },
  {
    id: "lycanthrope",
    name: "Lycanthrope",
    emoji: "🐺",
    unlockThreshold: 9800,
    pictureCost: 18200,
    culture: "Greek",
    history:
      "Lycanthropes are humans who transform into wolves, the most famous being the werewolf. In Greek mythology, Lycaon was turned into a wolf as punishment for serving human flesh to Zeus. The condition can be curse or disease.",
  },
  {
    id: "loup-garou",
    name: "Loup-Garou",
    emoji: "🐺",
    unlockThreshold: 14800,
    pictureCost: 29500,
    culture: "French-Canadian",
    history:
      "Loup-Garou is the French-Canadian version of the werewolf. Legends say that those who fail to go to church for seven years turn into this terrifying creature. It's particularly feared in Quebec folklore.",
  },
];
