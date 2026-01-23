// Url API endpoint users
const api = 'https://jsonplaceholder.typicode.com/users';

// 1. Botón para cargar datos
const btn = document.getElementById('cargarDatos');

// Contenedor para los resultados
const resultContainer = document.getElementById('resultado');

btn.addEventListener('click', () => {
  // 1.1 Instanciar objeto XHR (XML Http Request)
  // Client será como un mensajero que va a llevar nuestra petición
  const client = new XMLHttpRequest();
  resultContainer.innerHTML = '';

  // Al momento de empezar la carga, generamos un mensaje de espera
  // con el componente "spinner" de Bootstrap para dar feedback al usuario
  // Tambien se desactiva el botón para que no haga múltiples peticiones
  btn.disabled = true;

  resultContainer.innerHTML = `
    <div class="d-flex align-items-center">
      <strong role="status">Cargando...</strong>
      <div class="spinner-border ms-auto" aria-hidden="true"></div>
    </div>
`;

  // 1.2 Preparar la petición
  // Primer parámetro: Método HTTP (Get es para obtener información)
  // Segundo parámetro: La url a la que vamos a pedir datos (endpoint)
  client.open('GET', api);

  // 1.3 Definir qué hacer cuando el mensajero vuelva con la respuesta (evento load)
  client.onload = function () {
    console.log(client); // Veremos el objeto en consola para inspeccionarlo

    // 1.4 Verificar el status o codigo de estado de respuesta
    // 200 significaba exito (ok)
    if (client.status === 200) {
      const usuarios = JSON.parse(client.responseText);
      console.log(usuarios);
      resultContainer.innerHTML = '';

      usuarios.forEach((usuario) => {
        const card = `
        <div class="col-md-4 col-lg-3">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title">${usuario.username}</h5>
              <h6 class="card-subtitle mb-2 text-body-secondary">${usuario.name}</h6>
              <h6 class="card-subtitle mb-2 text-body-secondary">${usuario.email}</h6>
              <p class="card-text">${usuario.address.street} ${usuario.address.suite}, ${usuario.address.city}</p>
            </div>
          </div>
          </div>
        `;
        resultContainer.innerHTML += card;
      });
      btn.disabled = false;
    } else {
      // Si el status NO ES 200, manejamos el error
      console.error('Hubo un error al contactar al servidor');
    }
  };

  // 1.5 Enviar la petición
  // OJO: sin esta línea, la configuración anterior no sirve de nada
  setTimeout(() => {
    client.send();
  }, 2000);
});
