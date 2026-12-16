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




