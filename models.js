/* THE GALLERY — this is the only file to edit when adding a figure.
   1. Put the turntable frames in models/<folder>/000.webp, 001.webp ...
   2. Copy an entry below and change the details.
   stats: ["Label", "words"] shows a line of text; ["Label", 85] shows a bar out of 100.
   story: one string per paragraph. Leave it empty, [], and the page says it is coming soon.
   arriving: how many unlit arches to show for figures still to come. */
window.GALLERY = {
  arriving: 3,
  figures: [
    {
      folder: "elion", frames: 96,
      first: "Elion", last: "Seraphiel", role: "The Celestial Warden",
      stats: [
        ["Age", "36"],
        ["Height", "6′2″ (188 cm)"],
        ["Weight", "227 lb (103 kg)"],
        ["Build", "Athletic, heroic"],
        ["Alignment", "Lawful good"],
        ["Voice", "Measured, resolute, compassionate"],
        ["Purpose", "Safeguard the balance between mortal and higher realms"]
      ],
      story: []
    }
  ]
};
