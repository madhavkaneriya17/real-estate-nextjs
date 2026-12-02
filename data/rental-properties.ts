export interface RentalProperty {
  id: string;
  regionSlug: string;
  regionName: string;
  typeSlug: string;
  typeName: string;
  title: string;
  location: string;
  pricePerDay: number;
  pricePerMonth: number;
  bedrooms: number;
  maxGuests: number;
  image: string;
  images: string[];
  amenities: string[];
  description: string;
}

export const REGION_META: Record<
  string,
  { name: string; bg: string; muted: string; backPath: string }
> = {
  "coastal-haven": {
    name: "Saurashtra",
    bg: "#1E2B48",
    muted: "#6B7C9E",
    backPath: "/coastal-haven",
  },
  "serene-greens": {
    name: "South Gujarat",
    bg: "#36614D",
    muted: "#749685",
    backPath: "/serene-greens",
  },
  "urban-luxe": {
    name: "Central Gujarat",
    bg: "#2D1C2D",
    muted: "#6B5A6B",
    backPath: "/urban-luxe",
  },
  "limited-edition": {
    name: "North Gujarat & Kutch",
    bg: "#2B2622",
    muted: "#8C7F70",
    backPath: "/limited-edition",
  },
};

export const TYPE_LABELS: Record<string, string> = {
  "swimming-pool": "Private Swimming Pool",
  farmhouse: "Garden & Lawn Farmhouse",
  "sea-view": "Scenic & Waterfront Stay",
  "city-villa": "Luxury City Villa",
  heritage: "Heritage & Boutique Stay",
};

export const RENTAL_PROPERTIES: RentalProperty[] = [
  {
    "id": "coa-swi-1",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "Saurashtra Horizon Pool Villa",
    "location": "Nagoa Beach, Diu",
    "pricePerDay": 16500,
    "pricePerMonth": 330000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
    "images": [
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
      "/assets/selection/bythesea/luxury-hotel-resort.avif",
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Nagoa Beach, Diu featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "coa-swi-2",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "Saurashtra Sanctuary Plunge Estate",
    "location": "Somnath Coast",
    "pricePerDay": 20000,
    "pricePerMonth": 400000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/bythesea/luxury-hotel-resort.avif",
    "images": [
      "/assets/selection/bythesea/luxury-hotel-resort.avif",
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
      "/assets/BTS-2.avif"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Somnath Coast featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "coa-swi-3",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "Saurashtra Azure Courtyard Villa",
    "location": "Shivrajpur, Dwarka",
    "pricePerDay": 23500,
    "pricePerMonth": 470000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
    "images": [
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
      "/assets/BTS-2.avif",
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Shivrajpur, Dwarka featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "coa-far-1",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "Saurashtra Green Grove Farmhouse",
    "location": "Somnath Coast",
    "pricePerDay": 13500,
    "pricePerMonth": 270000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/bythesea/luxury-hotel-resort.avif",
    "images": [
      "/assets/selection/bythesea/luxury-hotel-resort.avif",
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
      "/assets/BTS-2.avif"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Somnath Coast featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "coa-far-2",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "Saurashtra Orchard Lawn Estate",
    "location": "Shivrajpur, Dwarka",
    "pricePerDay": 17000,
    "pricePerMonth": 340000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
    "images": [
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
      "/assets/BTS-2.avif",
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Shivrajpur, Dwarka featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "coa-far-3",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "Saurashtra Meadows Retreat",
    "location": "Sasan Gir",
    "pricePerDay": 20500,
    "pricePerMonth": 410000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
    "images": [
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
      "/assets/BTS-2.avif",
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
      "/assets/selection/bythesea/luxury-hotel-resort.avif"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Sasan Gir featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "coa-sea-1",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "Saurashtra Panoramic View Villa",
    "location": "Shivrajpur, Dwarka",
    "pricePerDay": 18500,
    "pricePerMonth": 370000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
    "images": [
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
      "/assets/BTS-2.avif",
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Shivrajpur, Dwarka featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "coa-sea-2",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "Saurashtra Cliffside Sanctuary",
    "location": "Sasan Gir",
    "pricePerDay": 22000,
    "pricePerMonth": 440000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
    "images": [
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
      "/assets/BTS-2.avif",
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
      "/assets/selection/bythesea/luxury-hotel-resort.avif"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Sasan Gir featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "coa-sea-3",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "Saurashtra Serene Horizon Suite",
    "location": "Kalawad Road, Rajkot",
    "pricePerDay": 25500,
    "pricePerMonth": 510000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/BTS-2.avif",
    "images": [
      "/assets/BTS-2.avif",
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
      "/assets/selection/bythesea/luxury-hotel-resort.avif",
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Kalawad Road, Rajkot featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "coa-cit-1",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "Saurashtra Designer Sky Villa",
    "location": "Sasan Gir",
    "pricePerDay": 14000,
    "pricePerMonth": 280000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
    "images": [
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
      "/assets/BTS-2.avif",
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
      "/assets/selection/bythesea/luxury-hotel-resort.avif"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Sasan Gir featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "coa-cit-2",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "Saurashtra Signature Penthouse",
    "location": "Kalawad Road, Rajkot",
    "pricePerDay": 17500,
    "pricePerMonth": 350000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/BTS-2.avif",
    "images": [
      "/assets/BTS-2.avif",
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
      "/assets/selection/bythesea/luxury-hotel-resort.avif",
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Kalawad Road, Rajkot featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "coa-cit-3",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "Saurashtra Executive Residence",
    "location": "Nagoa Beach, Diu",
    "pricePerDay": 21000,
    "pricePerMonth": 420000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
    "images": [
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
      "/assets/selection/bythesea/luxury-hotel-resort.avif",
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Nagoa Beach, Diu featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "coa-her-1",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "Saurashtra Royal Darbargadh",
    "location": "Kalawad Road, Rajkot",
    "pricePerDay": 17500,
    "pricePerMonth": 350000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/BTS-2.avif",
    "images": [
      "/assets/BTS-2.avif",
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
      "/assets/selection/bythesea/luxury-hotel-resort.avif",
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Kalawad Road, Rajkot featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  },
  {
    "id": "coa-her-2",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "Saurashtra Heritage Haveli",
    "location": "Nagoa Beach, Diu",
    "pricePerDay": 21000,
    "pricePerMonth": 420000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
    "images": [
      "/assets/selection/bythesea/coastal-luxury-pool-view.avif",
      "/assets/selection/bythesea/luxury-hotel-resort.avif",
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Nagoa Beach, Diu featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  },
  {
    "id": "coa-her-3",
    "regionSlug": "coastal-haven",
    "regionName": "Saurashtra",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "Saurashtra Boutique Courtyard",
    "location": "Somnath Coast",
    "pricePerDay": 24500,
    "pricePerMonth": 490000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/bythesea/luxury-hotel-resort.avif",
    "images": [
      "/assets/selection/bythesea/luxury-hotel-resort.avif",
      "/assets/selection/bythesea/luxury-coastal-villa-view.avif",
      "/assets/selection/bythesea/mediterranean-yachts-cove.avif",
      "/assets/BTS-2.avif"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Somnath Coast featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  },
  {
    "id": "ser-swi-1",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "South Horizon Pool Villa",
    "location": "Dumas Road, Surat",
    "pricePerDay": 17000,
    "pricePerMonth": 340000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/serene-greens(3).avif",
    "images": [
      "/assets/serene-greens(3).avif",
      "/assets/serene-greens(4).avif",
      "/assets/serene-greens(5).avif",
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Dumas Road, Surat featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "ser-swi-2",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "South Sanctuary Plunge Estate",
    "location": "Tithal, Valsad",
    "pricePerDay": 20500,
    "pricePerMonth": 410000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/serene-greens(4).avif",
    "images": [
      "/assets/serene-greens(4).avif",
      "/assets/serene-greens(5).avif",
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
      "/assets/selection/evergreen/square-evergreen.avif"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Tithal, Valsad featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "ser-swi-3",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "South Azure Courtyard Villa",
    "location": "Table Point, Saputara",
    "pricePerDay": 24000,
    "pricePerMonth": 480000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/serene-greens(5).avif",
    "images": [
      "/assets/serene-greens(5).avif",
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
      "/assets/selection/evergreen/square-evergreen.avif",
      "/assets/serene-greens(3).avif"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Table Point, Saputara featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "ser-far-1",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "South Green Grove Farmhouse",
    "location": "Tithal, Valsad",
    "pricePerDay": 14000,
    "pricePerMonth": 280000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/serene-greens(4).avif",
    "images": [
      "/assets/serene-greens(4).avif",
      "/assets/serene-greens(5).avif",
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
      "/assets/selection/evergreen/square-evergreen.avif"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Tithal, Valsad featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "ser-far-2",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "South Orchard Lawn Estate",
    "location": "Table Point, Saputara",
    "pricePerDay": 17500,
    "pricePerMonth": 350000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/serene-greens(5).avif",
    "images": [
      "/assets/serene-greens(5).avif",
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
      "/assets/selection/evergreen/square-evergreen.avif",
      "/assets/serene-greens(3).avif"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Table Point, Saputara featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "ser-far-3",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "South Meadows Retreat",
    "location": "Vesu, Surat",
    "pricePerDay": 21000,
    "pricePerMonth": 420000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
    "images": [
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
      "/assets/selection/evergreen/square-evergreen.avif",
      "/assets/serene-greens(3).avif",
      "/assets/serene-greens(4).avif"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Vesu, Surat featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "ser-sea-1",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "South Panoramic View Villa",
    "location": "Table Point, Saputara",
    "pricePerDay": 19000,
    "pricePerMonth": 380000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/serene-greens(5).avif",
    "images": [
      "/assets/serene-greens(5).avif",
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
      "/assets/selection/evergreen/square-evergreen.avif",
      "/assets/serene-greens(3).avif"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Table Point, Saputara featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "ser-sea-2",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "South Cliffside Sanctuary",
    "location": "Vesu, Surat",
    "pricePerDay": 22500,
    "pricePerMonth": 450000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
    "images": [
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
      "/assets/selection/evergreen/square-evergreen.avif",
      "/assets/serene-greens(3).avif",
      "/assets/serene-greens(4).avif"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Vesu, Surat featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "ser-sea-3",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "South Serene Horizon Suite",
    "location": "Waghai, Dang",
    "pricePerDay": 26000,
    "pricePerMonth": 520000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/evergreen/square-evergreen.avif",
    "images": [
      "/assets/selection/evergreen/square-evergreen.avif",
      "/assets/serene-greens(3).avif",
      "/assets/serene-greens(4).avif",
      "/assets/serene-greens(5).avif"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Waghai, Dang featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "ser-cit-1",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "South Designer Sky Villa",
    "location": "Vesu, Surat",
    "pricePerDay": 14500,
    "pricePerMonth": 290000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
    "images": [
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
      "/assets/selection/evergreen/square-evergreen.avif",
      "/assets/serene-greens(3).avif",
      "/assets/serene-greens(4).avif"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Vesu, Surat featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "ser-cit-2",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "South Signature Penthouse",
    "location": "Waghai, Dang",
    "pricePerDay": 18000,
    "pricePerMonth": 360000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/evergreen/square-evergreen.avif",
    "images": [
      "/assets/selection/evergreen/square-evergreen.avif",
      "/assets/serene-greens(3).avif",
      "/assets/serene-greens(4).avif",
      "/assets/serene-greens(5).avif"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Waghai, Dang featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "ser-cit-3",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "South Executive Residence",
    "location": "Dumas Road, Surat",
    "pricePerDay": 21500,
    "pricePerMonth": 430000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/serene-greens(3).avif",
    "images": [
      "/assets/serene-greens(3).avif",
      "/assets/serene-greens(4).avif",
      "/assets/serene-greens(5).avif",
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Dumas Road, Surat featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "ser-her-1",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "South Royal Darbargadh",
    "location": "Waghai, Dang",
    "pricePerDay": 18000,
    "pricePerMonth": 360000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/evergreen/square-evergreen.avif",
    "images": [
      "/assets/selection/evergreen/square-evergreen.avif",
      "/assets/serene-greens(3).avif",
      "/assets/serene-greens(4).avif",
      "/assets/serene-greens(5).avif"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Waghai, Dang featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  },
  {
    "id": "ser-her-2",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "South Heritage Haveli",
    "location": "Dumas Road, Surat",
    "pricePerDay": 21500,
    "pricePerMonth": 430000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/serene-greens(3).avif",
    "images": [
      "/assets/serene-greens(3).avif",
      "/assets/serene-greens(4).avif",
      "/assets/serene-greens(5).avif",
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Dumas Road, Surat featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  },
  {
    "id": "ser-her-3",
    "regionSlug": "serene-greens",
    "regionName": "South Gujarat",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "South Boutique Courtyard",
    "location": "Tithal, Valsad",
    "pricePerDay": 25000,
    "pricePerMonth": 500000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/serene-greens(4).avif",
    "images": [
      "/assets/serene-greens(4).avif",
      "/assets/serene-greens(5).avif",
      "/assets/selection/evergreen/evergreen-stats-4_converted.avif",
      "/assets/selection/evergreen/square-evergreen.avif"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Tithal, Valsad featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  },
  {
    "id": "urb-swi-1",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "Central Horizon Pool Villa",
    "location": "Sindhu Bhavan, Ahmedabad",
    "pricePerDay": 17500,
    "pricePerMonth": 350000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Sindhu Bhavan, Ahmedabad featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "urb-swi-2",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "Central Sanctuary Plunge Estate",
    "location": "Sanand, Ahmedabad",
    "pricePerDay": 21000,
    "pricePerMonth": 420000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
      "/assets/selection/urbanliving/square-urban-living.avif"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Sanand, Ahmedabad featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "urb-swi-3",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "Central Azure Courtyard Villa",
    "location": "Riverfront, Ahmedabad",
    "pricePerDay": 24500,
    "pricePerMonth": 490000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
      "/assets/selection/urbanliving/square-urban-living.avif",
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Riverfront, Ahmedabad featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "urb-far-1",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "Central Green Grove Farmhouse",
    "location": "Sanand, Ahmedabad",
    "pricePerDay": 14500,
    "pricePerMonth": 290000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
      "/assets/selection/urbanliving/square-urban-living.avif"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Sanand, Ahmedabad featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "urb-far-2",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "Central Orchard Lawn Estate",
    "location": "Riverfront, Ahmedabad",
    "pricePerDay": 18000,
    "pricePerMonth": 360000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
      "/assets/selection/urbanliving/square-urban-living.avif",
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Riverfront, Ahmedabad featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "urb-far-3",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "Central Meadows Retreat",
    "location": "Alkapuri, Vadodara",
    "pricePerDay": 21500,
    "pricePerMonth": 430000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
      "/assets/selection/urbanliving/square-urban-living.avif",
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Alkapuri, Vadodara featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "urb-sea-1",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "Central Panoramic View Villa",
    "location": "Riverfront, Ahmedabad",
    "pricePerDay": 19500,
    "pricePerMonth": 390000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
      "/assets/selection/urbanliving/square-urban-living.avif",
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Riverfront, Ahmedabad featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "urb-sea-2",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "Central Cliffside Sanctuary",
    "location": "Alkapuri, Vadodara",
    "pricePerDay": 23000,
    "pricePerMonth": 460000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
      "/assets/selection/urbanliving/square-urban-living.avif",
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Alkapuri, Vadodara featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "urb-sea-3",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "Central Serene Horizon Suite",
    "location": "Navrangpura, Ahmedabad",
    "pricePerDay": 26500,
    "pricePerMonth": 530000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/urbanliving/square-urban-living.avif",
    "images": [
      "/assets/selection/urbanliving/square-urban-living.avif",
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Navrangpura, Ahmedabad featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "urb-cit-1",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "Central Designer Sky Villa",
    "location": "Alkapuri, Vadodara",
    "pricePerDay": 15000,
    "pricePerMonth": 300000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
      "/assets/selection/urbanliving/square-urban-living.avif",
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Alkapuri, Vadodara featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "urb-cit-2",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "Central Signature Penthouse",
    "location": "Navrangpura, Ahmedabad",
    "pricePerDay": 18500,
    "pricePerMonth": 370000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/urbanliving/square-urban-living.avif",
    "images": [
      "/assets/selection/urbanliving/square-urban-living.avif",
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Navrangpura, Ahmedabad featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "urb-cit-3",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "Central Executive Residence",
    "location": "Sindhu Bhavan, Ahmedabad",
    "pricePerDay": 22000,
    "pricePerMonth": 440000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Sindhu Bhavan, Ahmedabad featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "urb-her-1",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "Central Royal Darbargadh",
    "location": "Navrangpura, Ahmedabad",
    "pricePerDay": 18500,
    "pricePerMonth": 370000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/urbanliving/square-urban-living.avif",
    "images": [
      "/assets/selection/urbanliving/square-urban-living.avif",
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Navrangpura, Ahmedabad featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  },
  {
    "id": "urb-her-2",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "Central Heritage Haveli",
    "location": "Sindhu Bhavan, Ahmedabad",
    "pricePerDay": 22000,
    "pricePerMonth": 440000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-stats-1_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Sindhu Bhavan, Ahmedabad featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  },
  {
    "id": "urb-her-3",
    "regionSlug": "urban-luxe",
    "regionName": "Central Gujarat",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "Central Boutique Courtyard",
    "location": "Sanand, Ahmedabad",
    "pricePerDay": 25500,
    "pricePerMonth": 510000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
    "images": [
      "/assets/selection/urbanliving/urban-living-stats-2_converted.avif",
      "/assets/selection/urbanliving/urban-living-stats-3_converted.avif",
      "/assets/selection/urbanliving/urban-living-third-intro_converted.avif",
      "/assets/selection/urbanliving/square-urban-living.avif"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Sanand, Ahmedabad featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  },
  {
    "id": "lim-swi-1",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "North Horizon Pool Villa",
    "location": "Mandvi Beach, Kutch",
    "pricePerDay": 18000,
    "pricePerMonth": 360000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/rare-gems-card-cover.avif",
    "images": [
      "/assets/rare-gems-card-cover.avif",
      "/assets/selection/raregems/limited-edition-brand-4k.jpg",
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Mandvi Beach, Kutch featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "lim-swi-2",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "North Sanctuary Plunge Estate",
    "location": "Palanpur, Banaskantha",
    "pricePerDay": 21500,
    "pricePerMonth": 430000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/raregems/limited-edition-brand-4k.jpg",
    "images": [
      "/assets/selection/raregems/limited-edition-brand-4k.jpg",
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Palanpur, Banaskantha featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "lim-swi-3",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "swimming-pool",
    "typeName": "Private Swimming Pool",
    "title": "North Azure Courtyard Villa",
    "location": "Dhordo, White Rann",
    "pricePerDay": 25000,
    "pricePerMonth": 500000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
    "images": [
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
      "/assets/rare-gems-card-cover.avif"
    ],
    "amenities": [
      "Private Pool",
      "Poolside Deck",
      "Caretaker",
      "Wi-Fi",
      "BBQ"
    ],
    "description": "Curated private swimming pool in Dhordo, White Rann featuring private pool, poolside deck, caretaker and dedicated hospitality."
  },
  {
    "id": "lim-far-1",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "North Green Grove Farmhouse",
    "location": "Palanpur, Banaskantha",
    "pricePerDay": 15000,
    "pricePerMonth": 300000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/raregems/limited-edition-brand-4k.jpg",
    "images": [
      "/assets/selection/raregems/limited-edition-brand-4k.jpg",
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Palanpur, Banaskantha featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "lim-far-2",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "North Orchard Lawn Estate",
    "location": "Dhordo, White Rann",
    "pricePerDay": 18500,
    "pricePerMonth": 370000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
    "images": [
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
      "/assets/rare-gems-card-cover.avif"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Dhordo, White Rann featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "lim-far-3",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "farmhouse",
    "typeName": "Garden & Lawn Farmhouse",
    "title": "North Meadows Retreat",
    "location": "Sector 15, Gandhinagar",
    "pricePerDay": 22000,
    "pricePerMonth": 440000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
    "images": [
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
      "/assets/rare-gems-card-cover.avif",
      "/assets/selection/raregems/limited-edition-brand-4k.jpg"
    ],
    "amenities": [
      "Private Lawn",
      "Outdoor Dining",
      "Bonfire Pit",
      "Indoor Games"
    ],
    "description": "Curated garden & lawn farmhouse in Sector 15, Gandhinagar featuring private lawn, outdoor dining, bonfire pit and dedicated hospitality."
  },
  {
    "id": "lim-sea-1",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "North Panoramic View Villa",
    "location": "Dhordo, White Rann",
    "pricePerDay": 20000,
    "pricePerMonth": 400000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
    "images": [
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
      "/assets/rare-gems-card-cover.avif"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Dhordo, White Rann featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "lim-sea-2",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "North Cliffside Sanctuary",
    "location": "Sector 15, Gandhinagar",
    "pricePerDay": 23500,
    "pricePerMonth": 470000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
    "images": [
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
      "/assets/rare-gems-card-cover.avif",
      "/assets/selection/raregems/limited-edition-brand-4k.jpg"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Sector 15, Gandhinagar featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "lim-sea-3",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "sea-view",
    "typeName": "Scenic & Waterfront Stay",
    "title": "North Serene Horizon Suite",
    "location": "Bhuj Heritage Quarter",
    "pricePerDay": 27000,
    "pricePerMonth": 540000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
    "images": [
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
      "/assets/rare-gems-card-cover.avif",
      "/assets/selection/raregems/limited-edition-brand-4k.jpg",
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif"
    ],
    "amenities": [
      "Scenic View Deck",
      "Private Terrace",
      "Chef on Call",
      "AC Suites"
    ],
    "description": "Curated scenic & waterfront stay in Bhuj Heritage Quarter featuring scenic view deck, private terrace, chef on call and dedicated hospitality."
  },
  {
    "id": "lim-cit-1",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "North Designer Sky Villa",
    "location": "Sector 15, Gandhinagar",
    "pricePerDay": 15500,
    "pricePerMonth": 310000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
    "images": [
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
      "/assets/rare-gems-card-cover.avif",
      "/assets/selection/raregems/limited-edition-brand-4k.jpg"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Sector 15, Gandhinagar featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "lim-cit-2",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "North Signature Penthouse",
    "location": "Bhuj Heritage Quarter",
    "pricePerDay": 19000,
    "pricePerMonth": 380000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
    "images": [
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
      "/assets/rare-gems-card-cover.avif",
      "/assets/selection/raregems/limited-edition-brand-4k.jpg",
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Bhuj Heritage Quarter featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "lim-cit-3",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "city-villa",
    "typeName": "Luxury City Villa",
    "title": "North Executive Residence",
    "location": "Mandvi Beach, Kutch",
    "pricePerDay": 22500,
    "pricePerMonth": 450000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/rare-gems-card-cover.avif",
    "images": [
      "/assets/rare-gems-card-cover.avif",
      "/assets/selection/raregems/limited-edition-brand-4k.jpg",
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg"
    ],
    "amenities": [
      "Gated Security",
      "Home Theatre",
      "Modular Kitchen",
      "Parking"
    ],
    "description": "Curated luxury city villa in Mandvi Beach, Kutch featuring gated security, home theatre, modular kitchen and dedicated hospitality."
  },
  {
    "id": "lim-her-1",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "North Royal Darbargadh",
    "location": "Bhuj Heritage Quarter",
    "pricePerDay": 19000,
    "pricePerMonth": 380000,
    "bedrooms": 3,
    "maxGuests": 6,
    "image": "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
    "images": [
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg",
      "/assets/rare-gems-card-cover.avif",
      "/assets/selection/raregems/limited-edition-brand-4k.jpg",
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Bhuj Heritage Quarter featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  },
  {
    "id": "lim-her-2",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "North Heritage Haveli",
    "location": "Mandvi Beach, Kutch",
    "pricePerDay": 22500,
    "pricePerMonth": 450000,
    "bedrooms": 4,
    "maxGuests": 9,
    "image": "/assets/rare-gems-card-cover.avif",
    "images": [
      "/assets/rare-gems-card-cover.avif",
      "/assets/selection/raregems/limited-edition-brand-4k.jpg",
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Mandvi Beach, Kutch featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  },
  {
    "id": "lim-her-3",
    "regionSlug": "limited-edition",
    "regionName": "North Gujarat & Kutch",
    "typeSlug": "heritage",
    "typeName": "Heritage & Boutique Stay",
    "title": "North Boutique Courtyard",
    "location": "Palanpur, Banaskantha",
    "pricePerDay": 26000,
    "pricePerMonth": 520000,
    "bedrooms": 5,
    "maxGuests": 12,
    "image": "/assets/selection/raregems/limited-edition-brand-4k.jpg",
    "images": [
      "/assets/selection/raregems/limited-edition-brand-4k.jpg",
      "/assets/selection/raregems/rare-gem-stats-2_converted.avif",
      "/assets/selection/raregems/limited-edition-skyline-4k.jpg",
      "/assets/selection/raregems/limited-edition-lifestyle-4k.jpg"
    ],
    "amenities": [
      "Royal Courtyard",
      "Antique Decor",
      "Private Butler",
      "Breakfast"
    ],
    "description": "Curated heritage & boutique stay in Palanpur, Banaskantha featuring royal courtyard, antique decor, private butler and dedicated hospitality."
  }
];
