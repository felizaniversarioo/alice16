const botao = document.getElementById("botao");

botao.addEventListener("click", function() {

    const simbo = ["🎉", "🥳", "🎁", "🎈", "💖", "🎉"];

    for (let i = 0; i < 20; i++) {

        const coracao = document.createElement("div");

        coracao.innerHTML =
            simbo[Math.floor(Math.random() * simbo.length)];

        coracao.classList.add("coracao");

        coracao.style.left = Math.random() * 100 + "vw";

        coracao.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        coracao.style.fontSize =
            (15 + Math.random() * 30) + "px";

        document.body.appendChild(coracao);

        setTimeout(function() {
            coracao.remove();
        }, 5000);
    }

});

function Mais() {
    let conteudo = document.getElementById("maisConteudo");

    if (conteudo.style.display === "none") {
        conteudo.style.display = "block";
    } else {
        conteudo.style.display = "none";
    }
}