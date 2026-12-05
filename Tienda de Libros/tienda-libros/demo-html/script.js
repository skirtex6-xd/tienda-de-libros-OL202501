const libros = [
  {
    "id": 1,
    "nombre": "Cien años de soledad",
    "autor": "Gabriel García Márquez",
    "precio": 18.5
  },
  {
    "id": 2,
    "nombre": "Don Quijote de la Mancha",
    "autor": "Miguel de Cervantes",
    "precio": 22.0
  },
  {
    "id": 3,
    "nombre": "Cuentos de barro",
    "autor": "Salarrué",
    "precio": 12.75
  },
  {
    "id": 4,
    "nombre": "Rayuela",
    "autor": "Julio Cortázar",
    "precio": 16.9
  },
  {
    "id": 5,
    "nombre": "La casa de los espíritus",
    "autor": "Isabel Allende",
    "precio": 15.25
  },
  {
    "id": 6,
    "nombre": "Pedro Páramo",
    "autor": "Juan Rulfo",
    "precio": 11.0
  }
];

let carrito = [];
const $ = (id) => document.getElementById(id);

function actualizar() {
  $('cantidad').textContent = carrito.length;
  $('total').textContent = '$' + carrito.reduce((s, l) => s + l.precio, 0).toFixed(2);
  $('vaciar').disabled = carrito.length === 0;
}

for (const libro of libros) {
  const tarjeta = document.createElement('article');
  tarjeta.innerHTML = `<h2>${libro.nombre}</h2><p class="autor">${libro.autor}</p>
    <p class="precio">$${libro.precio.toFixed(2)}</p><button type="button">Agregar al carrito</button>`;
  tarjeta.querySelector('button').onclick = () => { carrito.push(libro); actualizar(); };
  $('lista').appendChild(tarjeta);
}

$('vaciar').onclick = () => { carrito = []; actualizar(); };
actualizar();
