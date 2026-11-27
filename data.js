// ============================================================
// data.js — ALL the fake data for your prototype lives here.
//
// There is no database. Everything below is made up, and that is
// on purpose: never put real people's names, emails, phone numbers
// or addresses in this file.
//
// To change what appears on the Explore page, edit LISTINGS.
// Each item is one card. Keep the same fields (id, name, category,
// description); vehicleModel is used to show an illustrative car photo.
// ============================================================

const STARTUP = {
  name: "Help Wheels",
  tagline: "A seat with a fellow student, wherever you're headed.",
  pitch: "Help Wheels connects StFX students who need a ride with fellow students who have a car and are willing to drive. It supports local trips and longer trips home or to other destinations during holidays and reading breaks."
};

const VEHICLE_PHOTOS = {
  "Honda Civic": {
    src: "assets/cars/honda-civic.jpg",
    source: "https://commons.wikimedia.org/wiki/File:2020_Honda_Civic_sedan_au_SIAM_2020.jpg",
    credit: "Bull-Doser",
    license: "Public domain"
  },
  "Toyota Corolla": {
    src: "assets/cars/toyota-corolla.jpg",
    source: "https://commons.wikimedia.org/wiki/File:2020_Toyota_Corolla_LE_12-13-2019.jpg",
    credit: "SsmIntrigue",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "Subaru Impreza": {
    src: "assets/cars/subaru-impreza.jpg",
    source: "https://commons.wikimedia.org/wiki/File:2017-2019_Subaru_Impreza_hatchback_7-12-2026.jpg",
    credit: "TheMemerDude",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "Mazda CX-5": {
    src: "assets/cars/mazda-cx5.jpg",
    source: "https://commons.wikimedia.org/wiki/File:2019_Mazda_CX-5_Crossover.jpg",
    credit: "Ee2mba",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "Hyundai Elantra": {
    src: "assets/cars/hyundai-elantra.jpg",
    source: "https://commons.wikimedia.org/wiki/File:2021_Hyundai_Elantra_Limited_in_Quartz_White,_front_right.jpg",
    credit: "Mr.choppers",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "Volkswagen Golf": {
    src: "assets/cars/volkswagen-golf.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Volkswagen_Golf_Alltrack_(2020)_1X7A0289.jpg",
    credit: "Alexander Migl",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "Subaru Crosstrek": {
    src: "assets/cars/subaru-crosstrek.png",
    source: "https://commons.wikimedia.org/wiki/File:2021-2022_Subaru_Crosstrek.png",
    credit: "LukaCali",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  }
};

function dateAfterDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.getFullYear() + "-" +
    String(date.getMonth() + 1).padStart(2, "0") + "-" +
    String(date.getDate()).padStart(2, "0");
}

function daysUntilNextWeekday(weekday) {
  const days = (weekday - new Date().getDay() + 7) % 7;
  return days || 7;
}

function nextDecember15() {
  const now = new Date();
  const year = now.getFullYear() + (now.getMonth() === 11 && now.getDate() >= 15 ? 1 : 0);
  return year + "-12-15";
}

const LISTINGS = [
  { id: 1, name: "Town run with Jamie", category: "Grocery run", origin: "StFX campus", destination: "Antigonish", departure: dateAfterDays(0), vehicleModel: "Honda Civic", description: "Going anyway: Jamie is driving a 2018 Honda Civic from campus to Antigonish groceries this afternoon. $3 per rider." },
  { id: 2, name: "Halifax with Morgan", category: "Halifax", origin: "Antigonish", destination: "Halifax", departure: dateAfterDays(daysUntilNextWeekday(6)), vehicleModel: "Toyota Corolla", description: "Going anyway: Morgan has room in a 2020 Toyota Corolla for a Saturday trip to Halifax. $18 per rider." },
  { id: 3, name: "Groceries with Alex", category: "Grocery run", origin: "StFX campus", destination: "Antigonish", departure: dateAfterDays(1), vehicleModel: "Subaru Impreza", description: "Going anyway: Alex is taking a 2017 Subaru Impreza into town tomorrow morning. Space for a few grocery bags. $2 per rider." },
  { id: 4, name: "New Glasgow with Riley", category: "New Glasgow", origin: "Antigonish", destination: "New Glasgow", departure: dateAfterDays(daysUntilNextWeekday(5)), vehicleModel: "Mazda CX-5", description: "Free-time trip: Riley can drive a 2019 Mazda CX-5 to New Glasgow on Friday afternoon. $24 per rider." },
  { id: 5, name: "Town trip with Taylor", category: "Grocery run", origin: "StFX campus", destination: "Antigonish", departure: dateAfterDays(daysUntilNextWeekday(6)), vehicleModel: "Hyundai Elantra", description: "Free-time trip: Taylor can take you from campus into Antigonish in a 2021 Hyundai Elantra. $10 per rider." },
  { id: 6, name: "Halifax with Casey", category: "Halifax", origin: "Antigonish", destination: "Halifax", departure: dateAfterDays(daysUntilNextWeekday(0)), vehicleModel: "Volkswagen Golf", description: "Free-time trip: Casey is offering a ride to Halifax in a 2022 Volkswagen Golf this weekend. $38 per rider." },
  { id: 7, name: "Montreal with Jordan", category: "Montreal", origin: "StFX", destination: "Montreal", departure: dateAfterDays(daysUntilNextWeekday(5)), vehicleModel: "Toyota Corolla", description: "Going anyway: Jordan is driving home to Montreal for reading break in a 2019 Toyota Corolla. Leaving Friday morning. $75 per rider." },
  { id: 8, name: "Holiday ride home with Sam", category: "Montreal", origin: "StFX", destination: "Montreal", departure: nextDecember15(), vehicleModel: "Subaru Crosstrek", description: "Free-time trip: Sam is planning a holiday drive from StFX to Montreal in a 2021 Subaru Crosstrek. Flexible departure in December. $110 per rider." }
];

const RIDER_REVIEWS = [
  { id: "review-morgan", driver: "Morgan", route: "Antigonish to Halifax", rating: 5, text: "Morgan arrived on time, drove safely, and made the trip feel quick. Would definitely ride again." },
  { id: "review-jordan", driver: "Jordan", route: "StFX to Montreal", rating: 5, text: "The seats were comfortable and we stopped for breaks when needed. Jordan was friendly and kept everyone updated." },
  { id: "review-alex", driver: "Alex", route: "StFX to Antigonish", rating: 4, text: "A smooth grocery run with plenty of room for bags. Alex left a few minutes late, but communication was good." },
  { id: "review-riley", driver: "Riley", route: "Antigonish to New Glasgow", rating: 2, text: "The fare was fair, but the pickup was not clear and I waited longer than expected. I would ask for a precise meeting point next time." },
  { id: "review-taylor", driver: "Taylor", route: "StFX to Antigonish", rating: 3, text: "The ride was affordable and got me to town, although the car was quite cramped with all of the shopping bags." },
  { id: "review-casey", driver: "Casey", route: "Antigonish to Halifax", rating: 1, text: "Casey cancelled shortly before departure and did not offer another option. The trip was ultimately not reliable." }
];
