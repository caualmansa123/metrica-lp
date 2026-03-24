// formulário
document.querySelector("form").addEventListener("submit", function(e){
e.preventDefault();
alert("Mensagem enviada!");
});

// acessibilidade

function aumentarFonte(){
document.body.style.fontSize = "larger";
}

function diminuirFonte(){
document.body.style.fontSize = "smaller";
}

const btnTopo = document.getElementById("topoBtn");

window.onscroll = function(){
if(document.documentElement.scrollTop > 200){
btnTopo.style.display = "block";
}else{
btnTopo.style.display = "none";
}
};

function voltarTopo(){
window.scrollTo({
top:0,
behavior:"smooth"
});
}