// Call the dataTables jQuery plugin
$(document).ready(function () {
  async function iniciarSesion() {
    let datos = {};
    datos.email = document.getElementById("txtEmail").value;
    datos.password = document.getElementById("txtPassword").value;

    const response = await fetch('api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datos)
    });

    const data = await response.text();
    console.log(data);
    
    if (data != 'FAIL') {
      localStorage.token = data;
      localStorage.email = datos.email;
      window.location.href = "usuarios.html"
    }
    else{
    console.error("Error al iniciar sesion, Por favor intente nuevaFmente")

    }
  }

  document.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault();
    iniciarSesion();
    console.log('enviando..')
  })

});
