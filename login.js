const form = document.querySelector('form')
const formLogin = document.querySelector('.form-login')
const formPassword = document.querySelector('.form-password')
const loginBtn = document.querySelector("button");

loginBtn.addEventListener("click", function() {
    window.location.href = "shop.html";
});

form.addEventListener('submit', function (event) {
    event.preventDefault()
    const loginFromstorage = localStorage.getItem('userLogin')
      const passwordFromstorage = localStorage.getItem('userPassword')
      if (formLogin.value == loginFromstorage && formPassword.value == passwordFromstorage) {
        alert('Success')
        form.sumbit( )
      } else {
        alert('Error. Something went wrong. Please try again')
      }
})

