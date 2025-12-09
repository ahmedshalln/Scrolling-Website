let stars = document.getElementById('stars');
let nouvil = document.getElementById('nouvil');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');

window.onscroll = function() {
    let value = this.scrollY;
    stars.style.left = value * 2 + 'px'
    moon.style.top = value * 3 + 'px'
    mountains3.style.top = value * 1.5 + 'px'
    mountains4.style.top = value * 2 + 'px'
    river.style.top = value + 'px'
    boat.style.top = value  + 'px'//impotrant
    boat.style.left = value * 3 + 'px'
        nouvil.style.fontSize = value + 'px'
        if (value >= 67) {
            nouvil.style.fontSize = 67 + 'px'
            nouvil.style.position = 'fixed'
            if(value >= 420){
                nouvil.style.display = 'none'
            }else {
                nouvil.style.display = 'block'
            }
            if(value >= 127){
            document.querySelector('.main-img').style.background = 'linear-gradient( #376281, #10001f)'
            } else {
            document.querySelector('.main-img').style.background = 'linear-gradient( #200016, #10001f)'
        }
    }
}