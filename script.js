
function carregar(){
    var titulo = document.getElementById('titulo')
  var msg = document.getElementById('msg')
var img = document.getElementById('imagem')  
var data = new Date()
var hora = data.getHours()
msg.innerHTML=`agora são ${hora} horas`


if(hora >=0 && hora <12){
    msg.innerHTML=`bom dia ☀️! agora são ${hora} horas`
    img.src='img/manha.png'
    document.body.style.background ='#e2cd9f'
    titulo.style.color='black'
    
}else if(hora >= 12 && hora < 18){
    msg.innerHTML=`boa tarde 🌤️!  são ${hora} horas`
    img.src='img/tarde.png'
    document.body.style.background='#b9846f'
    titulo.style.color='white'
}else{
    msg.innerHTML=`boa noite 🌙!  são ${hora} horas`
    img.src = 'img/noite.png'
    document. body.style.background='#515154'
    titulo.style.color='gray'

}
}
