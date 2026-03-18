// Call the dataTables jQuery plugin
$(document).ready(function () {
  cargarUsuarios();
  $('#usuarios').DataTable();
  actualizarEmailDelUsuario();




  function getHeaders() {
    return {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': localStorage.token
    }
  }

  function actualizarEmailDelUsuario() {
    document.getElementById('txt-email-usuario').outerHTML = localStorage.email;
  }

  async function cargarUsuarios() {


    const request = await fetch('api/usuarios', {
      method: 'GET',
      headers: getHeaders()
    })

    const usuarios = await request.json();


    let listadoHtml = '';
    for (let usuario of usuarios) {
      let usuarioHtml = `<tr><td>${usuario.id}</td><td>${usuario.nombre}</td><td>${usuario.email}</td><td>${usuario.telefono ? usuario.telefono : ""}</td><td><a href="#" data-id="${usuario.id}"   class="btn btn-danger btn-circle btn-sm"><i class="fas fa-trash"></i> </a></td></tr>`;
      listadoHtml += usuarioHtml;
    }

    document.querySelector('#usuarios tbody').outerHTML = listadoHtml;

  }

  async function eliminarUsuario(id) {
    if (confirm('Desea eliminar a usuario ?')) {
      const request = await fetch('api/usuarios/' + id, {
        method: 'DELETE',
        headers: getHeaders()
      })

    }
  }

  document.addEventListener('click', function (event) {
    const currentUser = event.target.closest('.btn.btn-danger.btn-circle.btn-sm')
    if (currentUser) {
      eliminarUsuario(currentUser.dataset.id)
    }

  })


});
