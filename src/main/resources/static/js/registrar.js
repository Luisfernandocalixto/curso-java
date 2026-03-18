// Call the dataTables jQuery plugin
$(document).ready(function () {
  async function registrarUsuario() {
    let datos = {};
    datos.nombre = document.getElementById("txtNombre").value;
    datos.apellido = document.getElementById("txtApellido").value;
    datos.email = document.getElementById("txtEmail").value;
    datos.password = document.getElementById("txtPassword").value;
    datos.repetirPassword = document.getElementById("txtRepetirPassword").value;

    if (datos.repetirPassword != datos.password) {
      confirm("La contraseña no coincide");
    } else {
      const response = await fetch('api/usuarios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datos)
      })

      if (response.ok) confirm("Se ha registrado correctamente")
      if (!response.ok) confirm("Error al registrarse")
    }
  }

  document.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault();
    registrarUsuario();
    console.log('enviando..')
  })

});
