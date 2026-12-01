// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  gemstone: { n: "Gemstones", count: 38, min: 8, person: 0, f: ["Colour", "Named after", "Made of"] },
  famousgem: { n: "Famous gems and diamonds", count: 63, min: 4, person: 0, f: ["Owner", "Location", "Found in"] },
  mineral: { n: "Minerals", count: 811, min: 12, person: 0, f: ["Formula", "Crystal system", "Colour", "Named after"] },
  ore: { n: "Ores and metals from the ground", count: 15, min: 8, person: 0, f: ["Contains"] },
  rock: { n: "Rocks", count: 287, min: 10, person: 0, f: ["Made of", "Used for"] },
  formation: { n: "Geological formations", count: 47, min: 8, person: 0, f: ["Made of", "Period", "Region"] },
  landform: { n: "Landforms", count: 170, min: 30, person: 0, f: ["Made by", "Part of"] },
  volcano: { n: "Volcanoes", count: 520, min: 15, person: 0, f: ["Range", "Last eruption"] },
  eruption: { n: "Volcanic eruptions", count: 30, min: 6, person: 0, f: ["Volcano"] },
  earthquake: { n: "Earthquakes", count: 272, min: 10, person: 0, f: ["Place"] },
  cave: { n: "Caves", count: 127, min: 15, person: 0, f: ["Region", "Made of"] },
  canyon: { n: "Canyons and glaciers", count: 94, min: 15, person: 0, f: ["Region"] },
  geyser: { n: "Geysers and hot springs", count: 80, min: 5, person: 0, f: ["Region"] },
  crater: { n: "Impact craters", count: 1157, min: 8, person: 0, f: ["On", "Named after"] },
  meteorite: { n: "Meteorites", count: 72, min: 5, person: 0, f: ["Place", "Made of"] },
  mine: { n: "Mines", count: 78, min: 10, person: 0, f: ["Produces", "Operator", "Region"] },
  geotime: { n: "Geologic eras and periods", count: 41, min: 8, person: 0, f: ["Part of", "Follows", "Followed by"] },
  geologist: { n: "Geologists and mineralogists", count: 296, min: 20, person: 1, f: ["Known for", "Awards"] },
  paleontologist: { n: "Paleontologists", count: 147, min: 20, person: 1, f: ["Known for", "Awards"] }
};
