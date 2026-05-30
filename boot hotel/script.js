document.addEventListener('DOMContentLoaded', () => {
  const habitaciones = [
    { nombre: "Suite Presidencial", precio: "450.000", img: "https://images.unsplash.com/photo-1618773928121-c32242e43f33?auto=format&fit=crop&q=80&w=800" },
    { nombre: "Habitación Deluxe", precio: "280.000", img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800" },
    { nombre: "Habitación Estándar", precio: "190.000", img: "https://images.unsplash.com/photo-1566665797739-1670de7a7837?auto=format&fit=crop&q=80&w=800" }
  ];

  const contenedor = document.getElementById('lista-habitaciones');
  
  contenedor.innerHTML = habitaciones.map(hab => `
    <div class="col-md-4">
      <div class="card h-100 shadow border-0">
        <img src="${hab.img}" class="card-img-top" alt="${hab.nombre}" style="height: 250px; object-fit: cover;">
        <div class="card-body text-center">
          <h5 class="card-title fw-bold">${hab.nombre}</h5>
          <p class="h5 text-brand mb-3">$${hab.precio}</p>
          <button class="btn btn-brand w-100 btn-reservar" data-nombre="${hab.nombre}">Reservar Ahora</button>
        </div>
      </div>
    </div>
  `).join('');

  contenedor.addEventListener('click', e => {
    if (e.target.classList.contains('btn-reservar')) {
      const nombre = e.target.dataset.nombre;
      window.open(`https://wa.me/573001234567?text=Hola, quiero reservar la ${nombre}`);
    }
  });
});