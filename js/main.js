// Récupération du select et formulaire
const selectCity = document.getElementById('city-select');
const form = document.getElementById('weather-form');

// Remplissage dynamique du menu déroulant
villesSenegal.forEach(ville => {
  const option = document.createElement('option');
  option.value = `${ville.lat},${ville.lon}`;
  option.textContent = ville.nom;
  selectCity.appendChild(option);
});

function getWeatherIcon(weather) {
  // Associe un pictogramme à chaque type de météo
  switch (weather) {
    case "clearday": return "☀️";
    case "clearnight": return "🌙";
    case "pcloudyday": return "🌤️";
    case "pcloudynight": return "☁️";
    case "cloudy": return "☁️";
    case "humid": return "💧";
    case "lightrainday": return "🌦️";
    case "lightrainnight": return "🌧️";
    case "rain": return "🌧️";
    case "snow": return "❄️";
    case "ts": return "⛈️";
    default: return "🌡️";
  }
}

// Fonction pour afficher les prévisions dans la page
function afficherPrevisions(data) {
  const container = document.getElementById('forecast-container');
  container.innerHTML = '';

  if (!data || !data.dataseries || !Array.isArray(data.dataseries)) {
    container.innerHTML = "<p>Aucune prévision disponible.</p>";
    return;
  }

  // Limite à 7 jours
  data.dataseries.slice(0, 7).forEach(day => {
    const dateStr = day.date ? day.date.toString() : '';
    const jour = dateStr.slice(-2);
    const mois = dateStr.slice(4, 6);

    const weatherIcon = getWeatherIcon(day.weather);

    const jourDiv = document.createElement('div');
    jourDiv.classList.add('weather-day');

    jourDiv.innerHTML = `
      <div style="font-size:2.2em;">${weatherIcon}</div>
      <h4>${jour}/${mois}</h4>
      <p>Température : ${day.temp2m !== undefined ? day.temp2m + "°C" : "?"}</p>
      <p>Météo : ${day.weather || "?"}</p>
      <p>Humidité : ${day.rh2m !== undefined ? day.rh2m + "%" : "?"}</p>
    `;

    container.appendChild(jourDiv);
  });
}

// Gestion du submit du formulaire
form.addEventListener('submit', event => {
  event.preventDefault();

  const coords = selectCity.value;
  if (!coords) {
    alert('Veuillez choisir une ville');
    return;
  }

  const [lat, lon] = coords.split(',');

  const url = `http://www.7timer.info/bin/api.pl?lon=${lon}&lat=${lat}&product=civil&output=json`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      console.log(data); // <-- Ajoute ceci
      afficherPrevisions(data);
    })
    .catch(err => {
      console.error('Erreur:', err);
      alert('Erreur lors de la récupération des données météo.');
    });
});
