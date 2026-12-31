/* THE GALLERY — this is the only file to edit when adding a figure.
   1. Put the turntable frames in models/<folder>/000.webp, 001.webp ...
   2. Copy an entry below and change the details. Leave out anything you don't have: its tab disappears.
   stats: ["Label", "words"] shows a line of text; ["Label", 85] shows a bar out of 100.
   story and purpose: one string per paragraph. With no story, the page says it is coming soon.
   still: true shows one portrait (000.webp, frames: 1) in an arch until the turntable is ready.
   bust: true is for a turntable framed from the waist up (768 x 478 frames).
   scale: enlarges a figure that stands small in its frames, e.g. 1.13.
   lower: moves a figure down onto the dial, in percent.
   v: raise this number whenever you replace a figure's frames, so visitors get the new ones.
   arriving: how many unlit arches to show for figures still to come. */
window.GALLERY = {
  arriving: 1,
  figures: [
    {
      folder: "elion", frames: 96,
      first: "Elion", last: "Seraphiel", role: "The Celestial Warden",
      quote: "The silent guardian of higher worlds.",
      story: [
        "Elion was forged in the light between worlds, a guardian where faith, strength, and compassion meet. He stands as the silent warden of higher realms, not to rule, but to protect the balance that sustains all life.",
        "He moves with purpose, speaks with restraint, and reminds others that true power serves a greater good."
      ],
      purpose: [
        "Safeguard the balance between the mortal and higher realms, guiding those who seek wisdom, strength, and a more noble path.",
        "Elion’s strength is guided by compassion, not conquest. His presence is a safeguard, not a threat. He is the boundary between chaos and harmony — and the calm within it."
      ],
      creedTitle: "Keeper of the Inner Flame",
      creed: ["We see.", "We judge.", "We protect.", "We enforce.", "We respect.", "We do not flinch.", "We are the boundary.", "We are the pact."],
      stats: [
        ["Born", "January 10, 1990 (36), Capricorn"],
        ["Height", "6′2″ / 188 cm"],
        ["Weight", "227 lb / 103 kg, 7–10% body fat"],
        ["Build", "Athletic, heroic"],
        ["Heritage", "Pan-Asian, mixed heritage"],
        ["Faction", "Celestial Order"],
        ["Alignment", "Lawful good"],
        ["Domain", "Protection, balance, transcendence"],
        ["Voice", "Measured, resolute, compassionate"],
        ["Carries", "Seraphic Blade, Warden Cuirass, Vambraces"]
      ],
      strengths: ["Exceptional physical strength", "Combat discipline", "Strategic thinker", "Natural leadership", "Protective instinct", "High integrity", "Calm under pressure", "High accountability", "Inspires loyalty"],
      weaknesses: ["Burdened by responsibility", "Reluctant to trust easily", "Overthinks consequences", "Does not tolerate betrayal", "Keeps emotions guarded", "High personal standards", "Struggles with delegation", "Rarely asks for help", "Carries others’ burdens"]
    },
    {
      folder: "aelion", frames: 96, scale: 1.13, v: 3,
      thumb: "transform:scale(2.9);transform-origin:53% 31%",
      first: "Aelion", last: "Theros", role: "The Luminous Vanguard",
      quote: "Power in form, harmony in purpose.",
      story: [
        "Aelion Theros is a lightforged warrior bound to maintain the balance between order and chaos across the higher realms.",
        "A master of disciplined power and controlled force, he leads from the front, uniting strength, protection, and a deeper commitment to universal harmony."
      ],
      purpose: [
        "Maintain the balance between realms, defend the innocent, and lead in the protection of higher worlds against encroaching chaos.",
        "Aelion Theros represents the union of strength, discipline, and higher purpose."
      ],
      titles: ["Celestial Defender", "Energy Warden", "Battle Strategist", "Realm Stabilizer", "Lightforged", "Vanguard Commander"],
      stats: [
        ["Born", "October 18, 1991 (35), Libra"],
        ["Height", "6′2″ / 188 cm"],
        ["Weight", "225 lb / 102 kg, 7–10% body fat"],
        ["Build", "Heroic, muscular"],
        ["Heritage", "Mixed European heritage"],
        ["Faction", "Celestial Vanguard"],
        ["Class", "Lightforged Warrior"],
        ["Alignment", "Lawful good"],
        ["Domain", "Protection, balance, realm defense"],
        ["Voice", "Commanding, measured, compassionate"],
        ["Carries", "Lightforged Spear, Vanguard Emblem, Battle Gauntlets, Ceremonial Girdle, Wing Core"]
      ],
      strengths: ["Exceptional physical power", "Combat mastery", "Strategic leadership", "High endurance", "Protective instinct", "Energy channeling", "Moral integrity", "Inspires allied loyalty"],
      weaknesses: ["Heavy sense of duty", "Difficulty with personal rest", "Vulnerable to betrayal", "Struggles to delegate", "Emotionally guarded", "Prioritizes others over self", "Risks overextension"]
    },
    {
      folder: "zarek", frames: 96,
      first: "Zarek", last: "Tlahui", role: "The Stone Guardian",
      quote: "Discipline outlives empires.",
      story: [
        "Zarek was born among ruins where history still breathes. He guards what others forget, standing between the old world and the next.",
        "His strength is not in conquest, but in preservation. He protects without hesitation. He endures so others may build."
      ],
      purpose: [
        "Preserve ancient knowledge, defend the innocent, and maintain balance between nature, civilization, and the unseen forces that shape human destiny.",
        "Zarek’s power is forged from heritage, not violence. His presence is a shield, not a weapon. He is the boundary others fear to cross — and the foundation they rely on."
      ],
      creedTitle: "Warden of Ancient Paths",
      creed: ["We see.", "We judge.", "We protect.", "We enforce.", "We respect.", "We do not flinch.", "We are the boundary.", "We are the pact."],
      stats: [
        ["Born", "August 17, 1988 (38), Leo"],
        ["Height", "6′1″ / 185 cm"],
        ["Weight", "225 lb / 102 kg, 8–11% body fat"],
        ["Build", "Athletic warrior"],
        ["Heritage", "Mesoamerican heritage"],
        ["Faction", "Earth Pact"],
        ["Alignment", "Lawful neutral"],
        ["Domain", "Earth, endurance, protection"],
        ["Voice", "Calm, grounded, authoritative"],
        ["Carries", "Jaguar Spear, Feather Headdress, Arm Bracers"]
      ],
      strengths: ["Exceptional physical strength", "Elite combat skill", "Strategic thinker", "Natural leadership", "Ruthless precision", "Unshakable integrity", "Protective instinct", "Calm under pressure", "High accountability", "Inspires absolute loyalty"],
      weaknesses: ["Burdened by responsibility", "Reluctant to trust easily", "Overthinks consequences", "Does not tolerate betrayal", "Keeps emotions guarded", "High personal standards", "Struggles with delegation", "Rarely asks for help", "Can be overly demanding", "Carries others’ burdens"]
    },
    {
      folder: "orion", frames: 96,
      first: "Orion", last: "Draevan", role: "The Lumen Warden",
      quote: "Discipline turns potential into purpose.",
      story: [
        "Orion was forged in clarity, not comfort. In a world that mistakes restraint for weakness, he embodies strength through discipline, illuminating what is right and guarding what is worth protecting.",
        "He leads without ego. He protects without hesitation. He inspires through presence."
      ],
      purpose: [
        "Uphold the Lumen Pact across realms, defend the innocent, and bring order, clarity, and light to places clouded by chaos.",
        "Orion’s strength is forged from discipline, not impulse. His presence is a lighthouse, not a weapon. He is the boundary others fear to cross — and the light they rely on."
      ],
      creedTitle: "Keeper of Inner Light",
      creed: ["We see.", "We judge.", "We protect.", "We enforce.", "We respect.", "We do not flinch.", "We are the boundary.", "We are the pact."],
      stats: [
        ["Born", "July 22, 1992 (34), Cancer"],
        ["Height", "6′1″ / 185 cm"],
        ["Weight", "216 lb / 98 kg, 8–11% body fat"],
        ["Build", "Athletic, classical"],
        ["Heritage", "Northern European"],
        ["Faction", "Lumen Pact"],
        ["Class", "Celestial Guardian"],
        ["Alignment", "Lawful good"],
        ["Domain", "Light, discipline, protection"],
        ["Voice", "Calm, steady, resolute"],
        ["Carries", "Celestial Blade, Lumen Seal, Leather Bracers"]
      ],
      strengths: ["Exceptional physical strength", "Elite combat skill", "Strategic thinker", "Natural leadership", "Ruthless precision", "Unshakable integrity", "Protective instinct", "Calm under pressure", "High accountability", "Inspires absolute loyalty"],
      weaknesses: ["Burdened by responsibility", "Reluctant to trust easily", "Overthinks consequences", "Does not tolerate betrayal", "Keeps emotions guarded", "High personal standards", "Struggles with delegation", "Rarely asks for help", "Can be overly demanding", "Carries others’ burdens"]
    },
    {
      folder: "lucien", frames: 96,
      first: "Lucien", last: "Valmont", role: "The Sky Captain",
      quote: "Honor protects. Compassion leads.",
      story: [
        "Lucien Valmont is a royal sky captain of the Celestial Legions, a warrior of order and compassion. Trained in both strategy and statecraft, he defends the higher realms while fostering alliance and peace among worlds.",
        "A leader by example, Lucien embodies the union of strength, compassion, and duty to protect all life."
      ],
      purpose: [
        "Defend the higher realms, maintain order among allied powers, and lead with honor, strategy, and compassion.",
        "Lucien Valmont is the disciplined heart of the Celestial Legions, uniting power, honor, and compassion. He represents protective leadership, strategic wisdom, and the belief that strength becomes greater when it serves others."
      ],
      titles: ["Celestial Officer", "Sky Captain", "Realm Defender", "Diplomatic Envoy", "Order Keeper", "Protector of the Innocent"],
      stats: [
        ["Born", "August 27, 1994 (32), Virgo"],
        ["Height", "6′2″ / 188 cm"],
        ["Weight", "205 lb / 93 kg, 7–10% body fat"],
        ["Build", "Athletic, lean"],
        ["Heritage", "European, French lineage"],
        ["Faction", "Celestial Legions"],
        ["Alignment", "Lawful good"],
        ["Domain", "Order, protection, alliance, stewardship"],
        ["Voice", "Calm, authoritative, empathetic, noble"],
        ["Carries", "Ceremonial Saber, Sky Legion Insignia, Command Medallion, Aiguillette, Captain’s Cloak"]
      ],
      strengths: ["Leadership and strategy", "Physical strength and stamina", "High moral integrity", "Diplomatic skill", "Courage under pressure", "Loyalty and protectiveness", "Inspires trust and unity", "Balanced judgment"],
      weaknesses: ["Strong sense of duty", "Tendency to self-sacrifice", "Difficulty saying no", "Vulnerable to emotional ties", "High personal expectations", "Reluctant to delegate", "Risk of overextension", "Carries others’ burdens"]
    },
    {
      folder: "jin", frames: 96, scale: 1.24, lower: 12.5,
      thumb: "transform:scale(2.9);transform-origin:49% 19%",
      first: "Jin", last: "Kairo", role: "The Neon Wing Operative",
      quote: "Technology extends human potential, not humanity.",
      story: [
        "Jin Kairo is a highly skilled augmented operative in a near-future world of corporate power and neon imperium.",
        "Part human, part machine, he uses advanced augmentation and tactical precision to retrieve valuable assets, expose corruption, and protect those still caught in the system."
      ],
      purpose: [
        "Execute high-risk operations to recover critical assets, neutralize threats, and protect vulnerable targets in a corporate-dominated future.",
        "Jin Kairo combines elite training with advanced augmentation, making him a versatile operative in a technologically dominated world. He embodies human resilience, precision, and a personal code that prioritizes people over profit."
      ],
      titles: ["Augmented Operative", "Urban Strategist", "Extraction Specialist", "Tech Interface", "Asset Recovery Lead", "Independent Contractor"],
      stats: [
        ["Born", "June 14, 1993 (33), Gemini"],
        ["Height", "6′0″ / 183 cm"],
        ["Weight", "198 lb / 90 kg, 6–9% body fat"],
        ["Build", "Athletic, muscular"],
        ["Heritage", "East Asian, mixed"],
        ["Faction", "Independent"],
        ["Class", "Augmented Operative"],
        ["Alignment", "Neutral good"],
        ["Domain", "Infiltration, recovery, cyber ops, protection"],
        ["Voice", "Direct, focused, controlled, dry wit"],
        ["Carries", "Tactical Sidearm, Recon Drone, Ops Brace, Extraction Kit, Neural Visor"]
      ],
      strengths: ["Elite physical conditioning", "Cybernetic augmentation", "Tactical intelligence", "Rapid adaptation", "High pain tolerance", "Operational discipline", "Resourceful and efficient", "Loyal once committed"],
      weaknesses: ["Trusts few people", "Carries operational trauma", "Tendency toward isolation", "High-risk decision making", "Reluctant to ask for help", "Vulnerable to emotional bonds", "Potential system dependencies", "Conflict with authority"]
    },
    {
      folder: "darien", frames: 96, scale: 1.12, lower: 6,
      thumb: "transform:scale(3);transform-origin:49% 21%",
      first: "Darien", last: "Nox", role: "The Golden Songweaver",
      quote: "Through stillness, beauty speaks.",
      story: [
        "In his library form, Darien Nox embodies contemplation, creative discipline, and the sacred craft of composition.",
        "Surrounded by knowledge, music, and beauty, he draws inspiration from the past to create works that elevate the present and influence the future."
      ],
      purpose: ["Study, compose, and preserve the artistic and cultural knowledge that inspires, refines, and uplifts higher and mortal realms."],
      titles: ["Composer", "Virtuoso", "Cultural Patron", "Aesthetic Custodian", "Muse Keeper", "Harmonic Alchemist"],
      stats: [
        ["Born", "April 2, 1992 (34), Aries"],
        ["Height", "6′2″ / 188 cm"],
        ["Weight", "210 lb / 95 kg, 7–10% body fat"],
        ["Build", "Athletic, classic"],
        ["Heritage", "European"],
        ["Faction", "Celestial Courts"],
        ["Class", "Composer, Scholar"],
        ["Alignment", "Neutral good"],
        ["Domain", "Music, knowledge, art, preservation"],
        ["Voice", "Measured, resonant, thoughtful, expressive"],
        ["Studio", "Grand Piano, Rare Volumes, Manuscripts, Astrolabe, Candlestick"]
      ],
      strengths: ["Deep focus and discipline", "Exceptional musical craft", "Broad cultural knowledge", "Creative vision", "Emotional depth", "Refined aesthetic sense", "Inspires long-term loyalty", "Integrates art and intellect"],
      weaknesses: ["Prone to melancholy", "Withdraws when overwhelmed", "Perfectionistic tendencies", "Emotionally guarded", "Slow to forgive betrayal", "May isolate himself", "Difficulty delegating", "Neglects personal rest"]
    },
    {
      folder: "kaien", frames: 96, scale: 1.2, lower: 12.5,
      thumb: "transform:scale(3.6);transform-origin:49% 31.5%;filter:brightness(1.35)",
      first: "Kaien", last: "Drake", role: "The Shadow Warden",
      quote: "Strength protects what matters.",
      story: [
        "Kaien Drake is a powerful warden and crisis operator who stands at the threshold between order and chaos.",
        "Combining immense physical strength, tactical precision, and unwavering loyalty, he protects key people, assets, and realms from threats seen and unseen."
      ],
      purpose: [
        "Protect key people, assets, and realms, maintain operational readiness, and neutralize threats with discipline, strength, and precision.",
        "Kaien Drake represents strength, protection, and disciplined force: a steadfast guardian who endures before others so they can be safe."
      ],
      titles: ["Elite Enforcer", "Realm Protector", "Crisis Operator", "Tactical Commander", "Strength Exemplar", "Boundary Keeper"],
      stats: [
        ["Born", "November 3, 1991 (35), Scorpio"],
        ["Height", "6′3″ / 191 cm"],
        ["Weight", "240 lb / 109 kg, 8–12% body fat"],
        ["Build", "Powerful, muscular"],
        ["Heritage", "North European, mixed"],
        ["Faction", "Shadow Wardens"],
        ["Class", "Warden, Operative"],
        ["Alignment", "Lawful neutral"],
        ["Domain", "Protection, security, enforcement, stability"],
        ["Voice", "Low, direct, controlled, authoritative"],
        ["Carries", "Tactical Harness, Wrist Wraps, Thigh Straps, Combat Boots, Warden Emblem"]
      ],
      strengths: ["Exceptional physical power", "Tactical and situational awareness", "High pain tolerance", "Discipline and focus", "Rapid threat assessment", "Protective instinct", "Reliability under pressure", "Fierce loyalty"],
      weaknesses: ["Overprotective tendencies", "Difficulty letting go of control", "Suppresses vulnerability", "Prone to work overload", "Slow to trust new people", "May use intimidation", "Risk of emotional isolation", "Tension between duty and desire"]
    },
    {
      folder: "varyn", frames: 96, scale: 1.05, lower: 5.5,
      thumb: "transform:scale(3);transform-origin:49.5% 17%",
      first: "Elion", last: "Varyn", role: "The Amber Fae",
      quote: "Nature’s desire, refined and wild.",
      story: [
        "Elion Varyn is an Amber Fae, a guardian of natural vitality, beauty, and desire.",
        "A being of wild elegance and grounded strength, he bridges the refined courts and the untamed realms.",
        "He embodies the harmony of pleasure and protection, celebrating the power of life and attraction."
      ],
      purpose: [
        "Nurture vitality, protect natural balance, and cultivate beauty, pleasure, and connection between the mortal and fae realms.",
        "Elion Varyn embodies the union of natural vitality, sensual beauty, and fae resilience: freedom, attraction, and the restorative power of nature."
      ],
      titles: ["Fae Warden", "Nature’s Conduit", "Sensual Guardian", "Beauty Exemplar", "Vitality Keeper", "Realm Liaison"],
      stats: [
        ["Born", "May 28, 1992 (34), Gemini"],
        ["Height", "6′2″ / 188 cm"],
        ["Weight", "205 lb / 93 kg, 7–10% body fat"],
        ["Build", "Athletic, toned"],
        ["Heritage", "Western European, mixed"],
        ["Faction", "Fae Courts"],
        ["Class", "Fae Warden"],
        ["Alignment", "Neutral good"],
        ["Domain", "Nature, vitality, sensuality, harmony"],
        ["Voice", "Warm, lyrical, playful, commanding"],
        ["Carries", "Leather Harness, Leather Bracers, Nature Talisman, Amber Wing Insignia"]
      ],
      strengths: ["Athletic strength and agility", "Heightened senses", "Charisma and allure", "Connection to nature", "Adaptive and resourceful", "Emotional intelligence", "Persuasive and diplomatic", "Passionate and engaging"],
      weaknesses: ["Prone to temptation", "Easily distracted by pleasure", "Emotionally intense", "Difficulty with restraint", "Trusts too readily", "Vulnerable to betrayal", "May avoid hard duty", "Conflict between desire and obligation"]
    },
    {
      // Working title: no dossier yet. Add role, quote, story and stats when they are ready.
      folder: "peacock", frames: 96,
      first: "Peacock", last: "Dancer", role: "",
      story: [], stats: []
    }
  ]
};
