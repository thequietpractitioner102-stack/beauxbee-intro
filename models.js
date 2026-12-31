/* THE GALLERY — this is the only file to edit when adding a figure.
   1. Put the turntable frames in models/<folder>/000.webp, 001.webp ...
   2. Copy an entry below and change the details. Leave out anything you don't have: its tab disappears.
   stats: ["Label", "words"] shows a line of text; ["Label", 85] shows a bar out of 100.
   story and purpose: one string per paragraph. With no story, the page says it is coming soon.
   still: true shows one portrait (000.webp, frames: 1) in an arch until the turntable is ready.
   bust: true is for a turntable framed from the waist up (768 x 478 frames).
   scale: enlarges a figure that stands small in its frames, e.g. 1.13.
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
      // Working title: no dossier yet. Add role, quote, story and stats when they are ready.
      folder: "peacock", frames: 96,
      first: "Peacock", last: "Dancer", role: "",
      story: [], stats: []
    }
  ]
};
