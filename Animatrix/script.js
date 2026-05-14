// ======================================
// ANIMEHUB - SCRIPT COMPLETO
// ======================================

// ARRAY DE OBJETOS

const animes = [

{
nome: "Dragon Ball Z",
genero: "Ação",
nota: 9.7,
censura: 12,
episodios: 291,
linkImagem: "img/dbz.jpg",
resumo: "Goku protege a Terra contra inimigos extremamente poderosos.",
curiosidade: "Dragon Ball Z popularizou os animes no Brasil."
},

{
nome: "Dragon Ball Super",
genero: "Ação",
nota: 9.2,
censura: 10,
episodios: 131,
linkImagem: "img/dbs.jpg",
resumo: "Goku enfrenta deuses e guerreiros de outros universos.",
curiosidade: "O Instinto Superior virou febre mundial."
},

{
nome: "Dragon Ball GT",
genero: "Aventura",
nota: 8.0,
censura: 10,
episodios: 64,
linkImagem: "img/dbgt.jpg",
resumo: "Goku volta a ser criança e viaja pelo universo.",
curiosidade: "GT significa Grand Tour."
},

{
nome: "One Piece",
genero: "Aventura",
nota: 9.9,
censura: 14,
episodios: 1100,
linkImagem: "img/onepiece.jpg",
resumo: "Luffy quer se tornar o Rei dos Piratas.",
curiosidade: "É o mangá mais vendido da história."
},

{
nome: "Naruto",
genero: "Ação",
nota: 8.9,
censura: 12,
episodios: 720,
linkImagem: "img/naruto.jpg",
resumo: "Naruto sonha em virar Hokage.",
curiosidade: "O anime marcou gerações."
},

{
nome: "Attack on Titan",
genero: "Drama",
nota: 9.4,
censura: 18,
episodios: 89,
linkImagem: "img/aot.jpg",
resumo: "Humanos lutam contra Titãs gigantes.",
curiosidade: "O final dividiu opiniões no mundo."
},

{
nome: "Demon Slayer",
genero: "Ação",
nota: 9.1,
censura: 16,
episodios: 55,
linkImagem: "img/demonslayer.webp",
resumo: "Tanjiro luta para salvar sua irmã.",
curiosidade: "O filme bateu recordes no Japão."
},

{
nome: "Jujutsu Kaisen",
genero: "Sobrenatural",
nota: 9.0,
censura: 16,
episodios: 47,
linkImagem: "img/jujustu.jpg",
resumo: "Yuji entra no mundo das maldições.",
curiosidade: "Gojo virou fenômeno mundial."
},

{
nome: "Death Note",
genero: "Suspense",
nota: 9.3,
censura: 16,
episodios: 37,
linkImagem: "img/deathnote.jpg",
resumo: "Light encontra um caderno mortal.",
curiosidade: "É estudado em debates sobre justiça."
},

{
nome: "Ben 10",
genero: "Aventura",
nota: 8.5,
censura: 10,
episodios: 230,
linkImagem: "img/ben10.jpg",
resumo: "Ben encontra o Omnitrix e vira heróis alienígenas.",
curiosidade: "Marcou uma geração inteira."
},

{
nome: "Bleach",
genero: "Ação",
nota: 8.8,
censura: 14,
episodios: 366,
linkImagem: "img/bleach.jpg",
resumo: "Ichigo ganha poderes de Shinigami.",
curiosidade: "Bleach voltou anos depois com nova temporada."
},

{
nome: "Tokyo Ghoul",
genero: "Terror",
nota: 8.7,
censura: 18,
episodios: 48,
linkImagem: "img/tokyoghoul.webp",
resumo: "Kaneki se torna metade ghoul após um acidente.",
curiosidade: "A abertura Unravel virou um clássico."
},

{
nome: "Hunter x Hunter",
genero: "Aventura",
nota: 9.4,
censura: 14,
episodios: 148,
linkImagem: "img/hunterxhunter.jpg",
resumo: "Gon parte em busca de seu pai Hunter.",
curiosidade: "Possui um dos sistemas de poderes mais elogiados."
},

{
nome: "Fullmetal Alchemist",
genero: "Fantasia",
nota: 9.5,
censura: 14,
episodios: 64,
linkImagem: "img/fullmetal.webp",
resumo: "Dois irmãos usam alquimia para recuperar seus corpos.",
curiosidade: "É considerado um dos melhores animes já feitos."
},

{
nome: "Chainsaw Man",
genero: "Ação",
nota: 8.9,
censura: 18,
episodios: 12,
linkImagem: "img/chainsawman.webp",
resumo: "Denji se funde com um demônio motosserra.",
curiosidade: "A animação impressionou o mundo inteiro."
}

];

// ======================================
// FUNÇÃO PRINCIPAL
// ======================================

function mostrarAnimes(){

// PEGANDO O CATALOGO

const catalogo =
document.getElementById("catalogo");

// LIMPANDO

catalogo.innerHTML = "";

// PEGANDO IDADE

let idade =
document.getElementById("idadeUsuario").value;

// VALIDAÇÃO

if(idade === ""){

alert("Selecione sua idade!");

return;

}

// PERCORRENDO ARRAY

animes.forEach(anime => {

// OPERADOR TERNÁRIO

let classificacao =

anime.nota >= 9

? "🔥 Obra-Prima"

: "⭐ Muito Bom";

// PORTA LÓGICA &&

let premium =

anime.nota > 9 &&
anime.episodios > 100

? "premium"

: "";

// CENSURA

let restrito =

idade < anime.censura;

// CRIANDO CARD

catalogo.innerHTML += `

<div class="card ${premium}">

    ${
        restrito

        ?

        `<div class="restrito">
            🔞 Conteúdo Restrito
        </div>`

        :

        `

        <!-- IMAGEM -->

        <div class="anime-img">

            <img src="${anime.linkImagem}"
            alt="${anime.nome}">

            <!-- OVERLAY -->

            <div class="overlay-anime">

                <h2>${anime.nome}</h2>

            </div>

            <!-- NOTA -->

            <div class="badge-nota">

                ⭐ ${anime.nota}

            </div>

        </div>

        `
    }

    <!-- CONTEUDO -->

    <div class="conteudo">

        <p class="genero">

            🎭 ${anime.genero}

        </p>

        <p class="nota">

            ${classificacao}

        </p>

        ${
            restrito

            ?

            `<p class="restrito">
                Resumo indisponível para menores.
            </p>`

            :

            `<p>${anime.resumo}</p>`
        }

        <!-- CURIOSIDADE -->

        <div class="curiosidade">

            <strong>
                💡 Você Sabia?
            </strong>

            <p>

                ${anime.curiosidade}

            </p>

        </div>

    </div>

</div>

`;

});

// SCROLL SUAVE

catalogo.scrollIntoView({

behavior: "smooth"

});

}