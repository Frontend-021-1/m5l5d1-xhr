const api = 'https://pokeapi.co/api/v2/pokemon/pikachu/';
const pokemonContainer = document.getElementById('pokemon');
const tableBody = document.getElementById('tableBody');

// 1. Instancia XHR
const client = new XMLHttpRequest();

// 2. Abrir (configurar el método y URL)
client.open('GET', api); // Petición preparada

// 3. Escuchar: definimos que hacer cuando lleguen los datos
client.onload = () => {
  if (client.status === 200) {
    const pikachu = JSON.parse(client.responseText);
    console.log(pikachu);

    const card = `
        <div class="card" style="width: 18rem;">
          <img src="${pikachu.sprites.other['official-artwork'].front_shiny}" class="card-img-top" alt="Imagen de Pikachu">
          <div class="card-body">
            <h5 class="card-title text-capitalize text-center">${pikachu.name}</h5>
          </div>
        </div>
    `;

    pikachu.stats.forEach((stat) => {
      const row = `
        <tr>
          <th scope="row">${stat.stat.name}</th>
          <td>${stat.base_stat}</td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });

    pokemonContainer.innerHTML = card;
  } else {
    console.error('Hubo un error buscando a Pikachu');
  }
};

// 4. Enviar: disparar la petición
client.send();

const botonGeo = document.getElementById('geoButton');
const mapLink = document.querySelector('#map-link');

const options = {
  enableHighAccuracy: true,
  timeout: 5000,
  maximumAge: 0,
};

const success = (pos) => {
  console.log(pos);
  const crd = pos.coords;

  // Se almacena el objeto en localStorage. Es importante guardarlo como cadena de texto json, por eso JSON.stringify
  localStorage.setItem('userPosition', JSON.stringify(crd));

  console.log('Tu posición actual es:');
  console.log(`Latitud : ${crd.latitude}`);
  console.log(`Longitud: ${crd.longitude}`);

  // Podemos mostrar en el mapa de openstreetmap nuestra ubicación
  mapLink.href = `https://www.openstreetmap.org/#map=18/${crd.latitude}/${crd.longitude}`;
  mapLink.textContent = `Latitud: ${crd.latitude} °, Longitud: ${crd.longitude} °`;
};

const error = (err) => {
  console.warn(`ERROR(${err.code}): ${err.message}`);
};

botonGeo.addEventListener('click', () => {
  // Si es que coordenadas del usuario existen en el localStorage, las recuperamos y mostramos por consola
  mapLink.textContent = '';
  mapLink.textContent = '';
  if (localStorage.getItem('userPosition')) {
    // Para obtener los datos del localStorage hay que buscarlo por su clave
    // Luego para poder manipularlo con JS, lo transformamos a objeto JS con JSON.parse
    const crd = JSON.parse(localStorage.getItem('userPosition'));
    mapLink.href = `https://www.openstreetmap.org/#map=18/${crd.latitude}/${crd.longitude}`;
    mapLink.textContent = `Latitud: ${crd.latitude} °, Longitud: ${crd.longitude} °`;

    console.log(
      `El usuario ya visitó la página anteriormente. Coordenadas:\nAltitud: ${crd.altitude}\nLatitud: ${crd.latitude}\nLongitud: ${crd.longitude}`,
    );
  } else {
    // Si coordenadas no existen en localStorage, se buscan con la API de geolocalizacion
    console.log('Usuario nuevo, guardando sus coordenadas');
    navigator.geolocation.getCurrentPosition(success, error, options);
  }
});
