const form = document.querySelector('form')
const formLogin = document.querySelector('.form-login')
const formPassword = document.querySelector('.form-password')

form.addEventListener('submit', function (event) {
    event.preventDefault()
    alert('success')
    localStorage.setItem('userLogin', formLogin.value)
    localStorage.setItem('userPassword', formPassword.value)
    form.submit()

})
