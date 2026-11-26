 const form = document.querySelector('#form');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre = form.nombre.value.trim();
  const apellido = form.apellido.value.trim();
  const cedula = form.cedula.value.trim();
  const nacionalidad = form.nacionalidad.value;
  const genero = form.genero.value;
  const colorFavorito = form.colorFavorito.value.trim();
  const comentario = form.comentario.value.trim();

  const checkboxesLenguajes = form.querySelectorAll('input[name="lenguajes"]');
  const lenguajesSeleccionados = [];

  for (let i = 0; i < checkboxesLenguajes.length; i++) {
    if (checkboxesLenguajes[i].checked) {
      lenguajesSeleccionados.push(checkboxesLenguajes[i].value);
    }
  }

  const datosRegistro = {
    nombre,
    apellido,
    cedula,
    nacionalidad,
    genero,
    lenguajes: lenguajesSeleccionados,
    color_favorito: colorFavorito,
    comentario,
  };

  console.log(datosRegistro);
});