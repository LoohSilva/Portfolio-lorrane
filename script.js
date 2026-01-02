function startSlider() {
  console.log("Slider iniciado!");
}
startSlider();


startSlider();
window.addEventListener("resize", startSlider);

function toggleMenu() {
  const menu = document.getElementById("nav-menu");
  const overlay = document.getElementById("menu-overlay");

  menu.classList.toggle("active");
  overlay.classList.toggle("active");
}


document.addEventListener("DOMContentLoaded", function () {
  console.log("JavaScript carregado!");

  new Typed("#typing", {
      strings: ["Desenvolvedora Web.", "Desenvolvedora Front-End.", "Programadora."],
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 1500,
      loop: true,
      showCursor: true,
      cursorChar: "|",
  });
});




function toggleDescricao(indexProjeto) {
    projetos.forEach((projeto, i) => {
        const descricao = projeto.querySelector(".descricao");
        if (i === indexProjeto) {
            descricao.style.opacity = descricao.style.opacity === "1" ? "0" : "1";
        } else {
            descricao.style.opacity = "0"; 
        }
    });
}


prevBtn.addEventListener("click", () => {
    index = index > 0 ? index - 1 : projetos.length - 1;
    atualizarCarrossel();
});


nextBtn.addEventListener("click", () => {
    index = index < projetos.length - 1 ? index + 1 : 0;
    atualizarCarrossel();
});



function enviarWhatsApp() {

  var nome = document.getElementById("nome").value;
  var email = document.getElementById("email").value;
  var mensagem = document.getElementById("mensagem").value;

 
  var mensagemFinal = "Olá, meu nome é " + nome + ". Meu e-mail é " + email + ".\n\n" + "Mensagem: " + mensagem;

  var numeroWhatsApp = "55" + "21" + "966034883"; 

  var link = "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(mensagemFinal);


  window.open(link, "_blank");
}




