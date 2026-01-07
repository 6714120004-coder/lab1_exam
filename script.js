const select = document.getElementById("countrySelect");
const result = document.getElementById("result");
const searchInput = document.getElementById("searchInput");
const tourismSection = document.getElementById("tourism");
const landing = document.getElementById("landing");

/* ==============================
   โหลดรายชื่อประเทศลง dropdown
============================== */
fetch("https://restcountries.com/v3.1/all")
  .then(res => res.json())
  .then(data => {
    data.sort((a, b) => a.name.common.localeCompare(b.name.common));
    data.forEach(country => {
      const option = document.createElement("option");
      option.value = country.name.common;
      option.textContent = country.name.common;
      select.appendChild(option);
    });
  });

/* ==============================
   Event
============================== */
select.addEventListener("change", () => {
  if (select.value) fetchCountry(select.value);
});

searchInput.addEventListener("keyup", e => {
  if (e.key === "Enter" && searchInput.value.trim() !== "") {
    fetchCountry(searchInput.value);
  }
});

/* ==============================
   Fetch country
============================== */
function fetchCountry(name) {
  if (landing) landing.style.display = "none";

  fetch(`https://restcountries.com/v3.1/name/${name}`)
    .then(res => res.json())
    .then(data => displayCountry(data[0]))
    .catch(() => {
      result.innerHTML = "<p>Country not found</p>";
      tourismSection.innerHTML = "";
    });
}

/* ==============================
   Display country info
============================== */
function displayCountry(c) {
  const currencies = c.currencies
    ? Object.values(c.currencies).map(cur => `${cur.name} (${cur.symbol || ""})`).join(", ")
    : "N/A";

  const languages = c.languages
    ? Object.values(c.languages).join(", ")
    : "N/A";

  const mapLink = c.latlng
    ? `https://www.google.com/maps?q=${c.latlng[0]},${c.latlng[1]}`
    : null;

  result.innerHTML = `
    <div class="card">
      <img src="${c.flags.png}" alt="Flag">
      <h2>${c.name.common}</h2>
      <table>
        <tr><td>Capital</td><td>${c.capital?.[0] || "N/A"}</td></tr>
        <tr><td>Region</td><td>${c.region}</td></tr>
        <tr><td>Population</td><td>${c.population.toLocaleString()}</td></tr>
        <tr><td>Currency</td><td>${currencies}</td></tr>
        <tr><td>Languages</td><td>${languages}</td></tr>
        ${
          mapLink
            ? `<tr><td>Map</td><td><a href="${mapLink}" target="_blank">Google Map</a></td></tr>`
            : ""
        }
      </table>
    </div>
  `;

  displayTourism(c.name.common);
}

/* ==============================
   Tourism data
============================== */
const tourismData = {
  Thailand: {
    capital: "Bangkok",
    places: ["Grand Palace", "Wat Arun", "Chatuchak Market"],
    foods: ["Pad Thai", "Tom Yum Goong", "Mango Sticky Rice"],
    transport: "BTS, MRT, Taxi, Boat",
    culture: "Thai temples, traditional festivals, street food culture"
  },

  Japan: {
    capital: "Tokyo",
    places: ["Shibuya Crossing", "Tokyo Tower", "Senso-ji"],
    foods: ["Ramen", "Sushi", "Takoyaki"],
    transport: "JR Train, Subway",
    culture: "Anime culture, cherry blossom festivals"
  },

  France: {
    capital: "Paris",
    places: ["Eiffel Tower", "Louvre Museum", "Seine River"],
    foods: ["Croissant", "Baguette", "Macaron"],
    transport: "Metro, Bus",
    culture: "Art museums, fashion, café culture"
  },

  "United Kingdom": {
    capital: "London",
    places: ["Big Ben", "London Eye", "British Museum"],
    foods: ["Fish and Chips", "Afternoon Tea"],
    transport: "Underground, Bus",
    culture: "Royal heritage, theatre"
  },

  Italy: {
    capital: "Rome",
    places: ["Colosseum", "Vatican City"],
    foods: ["Pizza", "Pasta"],
    transport: "Metro, Walking",
    culture: "Ancient Roman history"
  },

  Spain: {
    capital: "Madrid",
    places: ["Royal Palace", "Prado Museum"],
    foods: ["Paella", "Tapas"],
    transport: "Metro, Bus",
    culture: "Flamenco, art"
  },

  Germany: {
    capital: "Berlin",
    places: ["Brandenburg Gate", "Berlin Wall"],
    foods: ["Sausage", "Pretzel"],
    transport: "U-Bahn, S-Bahn",
    culture: "Modern history"
  },

  "South Korea": {
    capital: "Seoul",
    places: ["Gyeongbokgung Palace", "Myeongdong"],
    foods: ["Kimchi", "Bibimbap"],
    transport: "Subway, Bus",
    culture: "K-pop, palaces"
  },

  China: {
    capital: "Beijing",
    places: ["Forbidden City", "Great Wall"],
    foods: ["Peking Duck"],
    transport: "Subway",
    culture: "Ancient civilization"
  },

  "United States": {
    capital: "Washington, D.C.",
    places: ["White House", "Lincoln Memorial"],
    foods: ["Burger", "BBQ"],
    transport: "Metro",
    culture: "National history"
  }
};

/* ==============================
   Display tourism
============================== */
function displayTourism(countryName) {
  const tourism = tourismData[countryName];

  if (!tourism) {
    tourismSection.innerHTML = "";
    return;
  }

  tourismSection.innerHTML = `
    <div class="card">
      <h2>🏙 ${tourism.capital}</h2>
      <p><strong>📍 Places:</strong> ${tourism.places.join(", ")}</p>
      <p><strong>🍜 Foods:</strong> ${tourism.foods.join(", ")}</p>
      <p><strong>🚆 Transport:</strong> ${tourism.transport}</p>
      <p><strong>🎭 Culture:</strong> ${tourism.culture}</p>
    </div>
  `;
}

/* ==============================
   Landing page
============================== */
window.onload = () => {
  if (landing) landing.style.display = "block";
  result.innerHTML = "";
  tourismSection.innerHTML = "";
};
