export type AnimalStatus = "Available" | "Reserved" | "Retained" | "Sold";
export type AnimalKind = "Calf" | "Lamb" | "Herd" | "Flock";

export type Animal = {
  slug: string;
  name: string;
  kind: AnimalKind;
  status: AnimalStatus;
  sex: string;
  birthDate: string;
  color: string;
  description: string;
  sire?: string;
  dam?: string;
  chondroStatus?: string;
  highlandPercentage?: string;
  availabilityNote?: string;
  offspring?: string[];
  price?: string;
  anticipatedTransfer?: string;
  geneticTesting?: string;
  image?: string;
  featured?: boolean;
  generation?: string;
  breed?: string;
  birthType?: string;
  registration?: string;
  tag?: string;
};

export const animals: Animal[] = [
  { slug: "stetson", name: "Stetson", kind: "Calf", status: "Available", sex: "Bull", birthDate: "12/4/2026", color: "Yellow", description: "A yellow bull calf by Rebel and Bougie, with a bright coat and promising foundation presence.", sire: "Rebel", dam: "Bougie", chondroStatus: "Suspected chondro positive", highlandPercentage: "81% Highland", anticipatedTransfer: "Spring 2027", geneticTesting: "Pending confirmation", price: "Inquire for individual pricing", image: "/photos/Stetson.jpeg", featured: true },
  { slug: "billie", name: "Billie", kind: "Calf", status: "Available", sex: "Heifer", birthDate: "11/6/2026", color: "HighPark with white points", description: "A 75% Highland heifer by Rebel and Lil Sherm, with distinctive white points and balanced Highland type.", sire: "Rebel", dam: "Lil Sherm", chondroStatus: "Suspected chondro positive", highlandPercentage: "75% Highland", anticipatedTransfer: "Spring 2027", geneticTesting: "Pending confirmation", price: "Inquire for individual pricing", image: "/photos/Billie.png", featured: true },
  { slug: "glinda", name: "Glinda", kind: "Calf", status: "Available", sex: "Heifer", birthDate: "10/27/2026", color: "Red", description: "Glinda is a 75% Highland red heifer and one of our most beloved bottle babies. Raised with attentive care and frequent human interaction, she has become a familiar face at Cow Mountain. Inquiries are welcome from families prepared for the commitment of raising a bottle calf.", sire: "Rebel", dam: "Louis", chondroStatus: "Suspected chondro positive — pending confirmation", highlandPercentage: "75% Highland", anticipatedTransfer: "Currently available to an appropriate bottle-calf home.", geneticTesting: "Pending confirmation", price: "Inquire for individual pricing", image: "/photos/Glinda.jpeg", featured: true },
  { slug: "fendi", name: "Fendi", kind: "Calf", status: "Available", sex: "Heifer", birthDate: "12/3/2026", color: "Dun", description: "A 75% Highland dun heifer with a balanced, distinctive presence.", sire: "Rebel", dam: "Toni", chondroStatus: "Suspected chondro negative — pending confirmation", highlandPercentage: "75% Highland", anticipatedTransfer: "Spring 2027", geneticTesting: "Pending confirmation", price: "Inquire for individual pricing", image: "/photos/Fendi.jpeg" },
  { slug: "hermione", name: "Hermione", kind: "Calf", status: "Available", sex: "Heifer", birthDate: "10/23/2026", color: "Yellow panda face", description: "A 75% Highland heifer calf with a distinctive yellow panda face.", sire: "Rebel", dam: "Chanel", chondroStatus: "Chondro negative", highlandPercentage: "75% Highland", anticipatedTransfer: "Spring 2027", geneticTesting: "Chondro negative", price: "Inquire for individual pricing", image: "/photos/hermione.png" },

  { slug: "rebel", name: "Rebel", kind: "Herd", status: "Retained", sex: "Bull", birthDate: "4/17/2024", color: "Yellow (wild type)", description: "A yellow-wild-type foundation bull selected for superior genetics and the direction of the CMCC herd.", sire: "RCM Fireball", dam: "Winnie", chondroStatus: "Chondro positive — confirmed", image: "/photos/rebel.jpeg", featured: true },
  { slug: "ranger", name: "Ranger", kind: "Herd", status: "Retained", sex: "Bull", birthDate: "4/28/2026", color: "HighPark with dun tips", description: "A 88% Highland bull, known as Chuck Norris, with a distinctive HighPark coat and dun tips.", sire: "RCM Mighty Warrior", dam: "RCM Bessie", highlandPercentage: "88% Highland", chondroStatus: "Chondro positive — confirmed", image: "/photos/Ranger.png", featured: true },
  { slug: "louis", name: "Louis", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "3/15/2024", color: "Red (wild) Highland", description: "A red-wild Highland cow with a warm, expressive coat and the distinctive Highland presence of the CMCC herd.", sire: "Fireball", dam: "RCM Gunner", chondroStatus: "Chondro negative — confirmed", image: "/photos/louis.png" },
  { slug: "belle", name: "Belle", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "3/4/2024", color: "Black Highland", description: "A black Highland cow with a composed disposition and classic Highland character.", sire: "RCM Black Chewbacca", dam: "RCM Gracie", chondroStatus: "Chondro negative — confirmed", image: "/photos/belle.png" },
  { slug: "gertie", name: "Gertie", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "4/24/2024", color: "Dun Highland", description: "A distinguished dun cow with balanced conformation and a refined, gentle presence.", sire: "RCM Silver Sterling", dam: "RCM Ginger", chondroStatus: "Chondro negative — confirmed", image: "/photos/gertie.png" },
  { slug: "dusty", name: "Dusty", kind: "Herd", status: "Retained", sex: "Bull", birthDate: "3/8/2024", color: "Dun Highland", description: "A 75% Highland foundation bull known for a composed temperament and strong Highland type.", sire: "RMC Strike", dam: "TNT Dusty", highlandPercentage: "75% Highland", chondroStatus: "Chondro positive — confirmed", image: "/photos/dusty.png" },
  { slug: "bougie", name: "Bougie", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "Foundation herd", color: "Cream Highland", description: "An expressive, polished foundation female with a bright coat and memorable disposition.", sire: "Private Line", dam: "Private Line", chondroStatus: "Chondro negative — confirmed", image: "/photos/bougie.jpeg" },
  { slug: "oakley", name: "Oakley", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "3/20/2025", color: "Silver", description: "A silver foundation cow selected for the CMCC herd and breeding program.", sire: "RCM Silver Sterling", dam: "RCM Silver Belle", chondroStatus: "Chondro negative — confirmed", image: "/photos/Oakley.jpeg" },
  { slug: "minnie-moo", name: "Minnie Moo", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "2/28/2024", color: "HighPark with black points", description: "A Cow Mountain Cattle Co foundation female with distinctive HighPark coloring and black points.", sire: "RCM Black Chewbacca", dam: "RCM Bambi", chondroStatus: "Chondro negative — confirmed", image: "/photos/Minnie Moo.jpg" },
  { slug: "posh", name: "Posh", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "2021", color: "HighPark with red points", description: "A HighPark foundation cow with red points.", offspring: ["Showgirl"], chondroStatus: "Chondro negative — confirmed", image: "/photos/posh.png" },
  { slug: "showgirl", name: "Showgirl", kind: "Herd", status: "Retained", sex: "Heifer", birthDate: "3/15/2027", color: "Black with white markings", description: "A striking heifer with a bold color pattern and strong conformation, promising show potential.", sire: "Outside sire", dam: "Posh", highlandPercentage: "75% Highland", chondroStatus: "Chondro negative — confirmed", image: "/photos/Showgirl.jpeg" },
  { slug: "lil-sherm", name: "Lil Sherm", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "10/24/2023", color: "HighPark with dun points", description: "A HighPark cow with dun points and a calm, well-established place within the CMCC herd.", sire: "RCM Duncan", dam: "RCM Sprout", offspring: ["Billie"], chondroStatus: "Chondro negative — confirmed", image: "/photos/sherm.png" },
  { slug: "biscuit", name: "Biscuit", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "3/8/2024", color: "Dun", description: "A dun foundation cow with an elegant Highland profile and a composed, attentive disposition.", sire: "TNT Tatonka", dam: "RCM Stella", chondroStatus: "Chondro negative — confirmed", image: "/photos/biscuit.jpeg" },
  { slug: "coco", name: "Coco", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "3/24/2024", color: "WhitePark with black points", description: "An RCM WhitePark cow with distinctive black points.", sire: "Unknown", dam: "Unknown", chondroStatus: "Chondro negative — confirmed", image: "/photos/Coco.jpeg" },
  { slug: "chanel", name: "Chanel", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "3/27/2024", color: "HighPark with black tips", description: "A black-tipped HighPark cow with a composed, elegant presence.", sire: "RCM Black Chewbacca", dam: "Unknown", chondroStatus: "Chondro negative — confirmed", image: "/photos/chanel.jpeg" },
  { slug: "cookie", name: "Cookie", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "8/9/2024", color: "HighPark with heavy black points", description: "A young RCM foundation cow with heavy black points.", sire: "RCM Black Chewbacca", dam: "RCM Monroe", chondroStatus: "Chondro negative — confirmed", image: "/photos/cookie.jpeg" },
  { slug: "lacey", name: "Lacey", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "9/14/2024", color: "White", description: "A white RCM cow with a refined, distinctive Highland influence. Laura at RCM named her after our own Lacey, so naturally, we had to bring her home.", sire: "RCM Silver Sterling", dam: "RCM Bambi", chondroStatus: "Chondro negative — confirmed", image: "/photos/Lacey.jpeg" },
  { slug: "toni", name: "Toni", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "9/4/2024", color: "Dun", description: "A dun RCM cow with a composed disposition and Highland character.", sire: "RCM Silver Sterling", dam: "RCM Giselle", chondroStatus: "Chondro negative — confirmed", image: "/photos/toni.jpeg" },
  { slug: "parker", name: "Parker", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "9/4/2024", color: "Black", description: "A black RCM cow with a composed presence and Highland character.", sire: "RCM Black Chewbacca", dam: "RCM Washington", chondroStatus: "Chondro negative — confirmed", image: "/photos/Parker.jpeg" },
  { slug: "aspen", name: "Aspen", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "9/23/2024", color: "HighPark with yellow points", description: "A HighPark cow with warm yellow points, stunning blue eyes and balanced Highland character.", sire: "RCM Silver Sterling", dam: "RCM Mandy", chondroStatus: "Chondro negative — confirmed", image: "/photos/Aspen.jpeg" },
  { slug: "oreo", name: "Oreo", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "10/29/2024", color: "Belted Galloway/Highland cross", description: "A distinctive Belted Galloway and Highland cross with a composed, striking presence.", sire: "RCM Silver Sterling", dam: "RCM Lady", chondroStatus: "Chondro negative — confirmed", image: "/photos/Oreo.jpeg" },
  { slug: "annie", name: "Annie", kind: "Herd", status: "Retained", sex: "Cow", birthDate: "3/12/2025", color: "Yellow", description: "A yellow RCM cow with a bright coat and attentive Highland character.", sire: "RCM Silver Sterling", dam: "RCM Collbran", chondroStatus: "Chondro negative — confirmed", image: "/photos/Annie.jpeg" },

  { slug: "dorthy", name: "Dorthy", kind: "Flock", status: "Retained", sex: "Ewe", birthDate: "", breed: "Valley-Doll (50% Valais Blacknose / 50% Babydoll Southdown)", generation: "F1", color: "White with mottled gray-brown facial markings", availabilityNote: "CMCC breeding flock", description: "Dorthy is an F1 Valley-Doll ewe with distinctive mottled facial coloring and soft white fleece. She is part of the foundation flock at Cow Mountain Cattle Co., where we are thoughtfully developing our Valley-Doll breeding program.", image: "/photos/dorthy.jpeg" },
  { slug: "rose", name: "Rose", kind: "Flock", status: "Retained", sex: "Ewe", birthDate: "", breed: "Valley-Doll (50% Valais Blacknose / 50% Babydoll Southdown)", generation: "F1", color: "White with brown-gray facial and ear markings", availabilityNote: "CMCC breeding flock", description: "Rose is an F1 Valley-Doll ewe and a member of our growing breeding flock. Her distinctive soft brown-gray face and white fleece showcase the individual charm of our Valley-Doll sheep.", image: "/photos/rose.jpeg" },
  { slug: "sophia", name: "Sophia", kind: "Flock", status: "Retained", sex: "Ewe", birthDate: "", breed: "Valley-Doll (50% Valais Blacknose / 50% Babydoll Southdown)", generation: "F1", color: "White with dark facial and ear markings", tag: "0169", availabilityNote: "CMCC breeding flock", description: "Sophia is an F1 Valley-Doll ewe, combining the distinctive charm of the Valais Blacknose with the compact stature of the Babydoll Southdown. She is a cherished member of our foundation flock as we thoughtfully develop our Valley-Doll breeding program.", image: "/photos/sophia.jpeg" },
  { slug: "king-george", name: "King George", kind: "Flock", status: "Retained", sex: "Ram", birthDate: "March 13, 2026", birthType: "Twin", breed: "Valais Blacknose", generation: "F5", color: "", registration: "VBSANA #2954", geneticTesting: "UC Davis DNA Tested | Parentage Verified", description: "King George is our resident breeding ram, selected for his exceptional fleece coverage, striking breed character and strong conformation. His affectionate personality and signature teddy-bear appearance make him an especially lovable member of the CMCC flock.", sire: "2023 IOWA — IA9348-640 LASSO TW", dam: "1919 VSI PINK — 22-08 JANIE SG", image: "/photos/king-george.jpeg", featured: true },
  { slug: "monica", name: "Monica", kind: "Flock", generation: "F1", status: "Retained", sex: "Ewe", birthDate: "Foundation flock", color: "Valais Blacknose", description: "A foundation ewe with distinctive marking, confident bearing, and the exceptional character of the CMCC flock.", sire: "Private Line", dam: "Private Line", image: "/photos/monica.png" },
  { slug: "rachel", name: "Rachel", kind: "Flock", generation: "F1", status: "Retained", sex: "Ewe", birthDate: "Foundation flock", color: "Valais Blacknose", description: "A composed flock ewe selected for strong fleece, balanced conformation, and temperament.", sire: "Private Line", dam: "Private Line", image: "/photos/rachel.png" },
  { slug: "phoebe", name: "Phoebe", kind: "Flock", generation: "F1", status: "Retained", sex: "Ewe", birthDate: "Foundation flock", color: "Valais Blacknose", description: "A recognizable foundation ewe with a gentle presence and distinctive Valais Blacknose character.", sire: "Private Line", dam: "Private Line", image: "/photos/phoebe.png" },
  { slug: "janice", name: "Janice", kind: "Flock", generation: "F1", status: "Retained", sex: "Ewe", birthDate: "Foundation flock", color: "Black/White", description: "A well-structured flock ewe known for her calm nature and distinctive fleece.", sire: "Private Line", dam: "Private Line", image: "/photos/janice.png" }
];

export const availableCalves = animals.filter((animal) => animal.kind === "Calf").sort((a, b) => statusRank(a.status) - statusRank(b.status));
export const availableLambs = animals.filter((animal) => animal.kind === "Lamb").sort((a, b) => statusRank(a.status) - statusRank(b.status));
export const herd = animals.filter((animal) => animal.kind === "Herd");
export const flock = animals.filter((animal) => animal.kind === "Flock");
export const findAnimal = (slug: string) => animals.find((animal) => animal.slug === slug);

export function getChondroStatus(animal: Animal): string | undefined {
  // Confirmed results apply only to the current breeding cattle, not future additions or calves.
  const confirmed = animals.find((entry) => entry.slug === animal.slug && entry.kind === "Herd");
  if (confirmed) return confirmed.chondroStatus;
  if (animal.chondroStatus) return animal.chondroStatus;
  return undefined;
}

function statusRank(status: AnimalStatus) {
  return status === "Available" ? 0 : status === "Reserved" ? 1 : status === "Retained" ? 2 : 3;
}
