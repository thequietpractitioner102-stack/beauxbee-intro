/* THE GALLERY — this is the only file to edit when adding a figure.
   1. Put the turntable frames in models/<folder>/000.webp, 001.webp ...
   2. Copy an entry below and change the details. Leave out anything you don't have: its tab disappears.
   stats: ["Label", "words"] shows a line of text; ["Label", 85] shows a bar out of 100.
   story and purpose: one string per paragraph. With no story, the page says it is coming soon.
   arriving: how many unlit arches to show for figures still to come. */
window.GALLERY = {
  arriving: 3,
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
    }
  ]
};
