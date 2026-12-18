document.addEventListener('DOMContentLoaded', function () {
  const formulario = document.querySelector(".formualrio");
  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const select = document.getElementById("tema");

  formulario.addEventListener('submit',function (evento) {
    evento.preventDefault();
    const datos ={
      nombre: nombre.value,
      email: email.value,
      tema: select.value
    };
    console.log(datos);
  })

});

window.GPUExternalTexture.datosEnviados(datos);




