const tap = document.querySelector('.box-poster')
const balanceOfHtml = document.querySelector('.box-balance')
const cardBtn = document.querySelector('.box-card-buy')
const myAudio = document.getElementById('myAudio')
const myImage = document.getElementById('myImage')

let balanceOfJs = 0

myImage.addEventListener('click', function() {
    const sound = new Audio('/thud-sound-effect-405470 (1).mp3')
    sound.play()
})

tap.addEventListener('click', function(){
    balanceOfJs++
    balanceOfHtml.textContent = `${balanceOfJs} $`
})

cardBtn.addEventListener('click',function(){
    const priceFromhtml = cardBtn.previousElementSibling.textContent
    if (balanceOfJs>=priceFromhtml) {
        balanceOfJs = balanceOfJs - priceFromhtml
        balanceOfHtml.textContent = `${balanceOfJs}$`
        alert('purschase was succesfull')
        cardBtn.setAttribute('disabled', '')
        cardBtn.textContent = "out of stock"
    } else {
        alert(`You don't have money, If you want to buy this product, you need ${priceFromhtml-balanceOfJs} $`)
    } 
})
