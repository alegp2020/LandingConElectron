document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('emailForm');
  const emailInput = document.getElementById('email');
  const nombreInput = document.getElementById('nombre');
  const feedback = document.getElementById('feedback');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const email = emailInput.value;
    const nombre = nombreInput.value;
    
    if (validateEmail(email)) {
        localStorage.setItem("email", email);
        localStorage.setItem("nombre", nombre);
        window.location.href = "gracias.html";
    } else {
        feedback.textContent = 'El email introducido no es válido';
        feedback.className = 'error';
    }
  });
});

function validateEmail(email) {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
    return regex.test(email)
}


document.addEventListener('DOMContentLoaded', function () {
    let mybutton = document.getElementById("arriba");

    window.onscroll = function() {scrollFunction()};

    function scrollFunction() {
      if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        mybutton.style.display = "block";
      } else {
        mybutton.style.display = "none";
      }
    }

    window.funcionarriba = function() {
      document.body.scrollTop = 0;
      document.documentElement.scrollTop = 0;
    }

   
});


