const caixaPrincipal =
    document.querySelector(".caixaPrincipal");

const caixaPerguntas =
    document.querySelector(".caixaPerguntas");

const caixaAlternativas =
    document.querySelector(".caixaAlternativas");

const caixaResultado =
    document.querySelector(".caixaResultado");

const textoResultado =
    document.querySelector(".textoResultado");

const abertura =
    document.querySelector("#abertura");

const jogo =
    document.querySelector("#jogo");

const progresso =
    document.querySelector("#progresso");

const contador =
    document.querySelector("#contador");

const porcentagem =
    document.querySelector("#porcentagem");

const campoResposta =
    document.querySelector("#campoResposta");

const respostaTexto =
    document.querySelector("#respostaTexto");

const botaoEnviar =
    document.querySelector("#botaoEnviar");

const botaoReiniciar =
    document.querySelector("#botaoReiniciar");

const areaPergunta =
    document.querySelector("#areaPergunta");

const perfilResultado =
    document.querySelector("#perfilResultado");

const totalRespostas =
    document.querySelector("#totalRespostas");

const favoraveisIA =
    document.querySelector("#favoraveisIA");

const cautelosas =
    document.querySelector("#cautelosas");

const respostaUsuarioFinal =
    document.querySelector("#respostaUsuarioFinal");


/* =========================
   PERGUNTAS
========================= */

const perguntas = [

    {
        enunciado:
            "Assim que saiu da escola você se depara com uma nova tecnologia, um chat que consegue responder todas as dúvidas que uma pessoa pode ter, ele também gera imagens e áudios hiper-realistas. Qual o primeiro pensamento?",

        alternativas: [
            "Isso é assustador!",
            "Isso é maravilhoso!"
        ],

        tipo: [
            "cautelosa",
            "favoravel"
        ]
    },


    {
        enunciado:
            "Com a descoberta desta tecnologia, chamada Inteligência Artificial (IA), uma professora de tecnologia da escola decidiu fazer uma sequência de aulas sobre esta tecnologia. No fim de uma aula ela pede que você escreva um trabalho sobre o uso de IA em sala de aula. Qual atitude você toma?",

        alternativas: [
            "Utiliza uma ferramenta de busca na internet que utiliza IA para que ela ajude a encontrar informações relevantes para o trabalho e explique numa linguagem que facilite o entendimento.",

            "Escreve o trabalho com base nas conversas que teve com colegas, algumas pesquisas na internet e conhecimentos próprios sobre o tema."
        ],

        tipo: [
            "favoravel",
            "cautelosa"
        ]
    },


    {
        enunciado:
            "Após a elaboração do trabalho, a professora realizou um debate entre a turma para entender como foi realizada a pesquisa e escrita. Nessa conversa também foi levantado um ponto muito importante: como a IA impacta o trabalho do futuro. Nesse debate, como você se posiciona?",

        alternativas: [
            "Defende a ideia de que a IA pode criar novas oportunidades de emprego e melhorar habilidades humanas.",

            "Me preocupo com as pessoas que perderão seus empregos para máquinas e defendo a importância de proteger os trabalhadores."
        ],

        tipo: [
            "favoravel",
            "cautelosa"
        ]
    },


    {
        enunciado:
            "Ao final da discussão, você precisou criar uma imagem no computador que representasse o que pensa sobre IA. E agora?",

        alternativas: [
            "Criar uma imagem utilizando uma plataforma de design como o Paint.",

            "Criar uma imagem utilizando um gerador de imagem de IA."
        ],

        tipo: [
            "cautelosa",
            "favoravel"
        ]
    },


    {
        enunciado:
            "Você tem um trabalho em grupo de biologia para entregar na semana seguinte, o andamento do trabalho está um pouco atrasado e uma pessoa do seu grupo decidiu fazer com ajuda de uma IA. O problema é que o trabalho está totalmente igual ao do chat. O que você faz?",

        alternativas: [
            "Escrever comandos para o chat é uma forma de contribuir com o trabalho, por isso não é um problema utilizar o texto inteiro.",

            "O chat pode ser uma tecnologia muito avançada, mas é preciso manter a atenção pois toda máquina erra, por isso revisar o trabalho e contribuir com as perspectivas pessoais é essencial."
        ],

        tipo: [
            "favoravel",
            "cautelosa"
        ]
    }

];


let atual = 0;

let respostas = [];

let quantidadeFavoravel = 0;

let quantidadeCautelosa = 0;

let ultimaRespostaPersonalizada = "";


/* =========================
   MOSTRAR PERGUNTA
========================= */

function mostraPergunta() {

    perguntaAtual =
        perguntas[atual];


    // Reinicia animação

    areaPergunta.style.animation = "none";

    void areaPergunta.offsetWidth;

    areaPergunta.style.animation =
        "aparecerPergunta 0.5s ease";


    // Pergunta

    caixaPerguntas.textContent =
        perguntaAtual.enunciado;


    // Limpa alternativas

    caixaAlternativas.innerHTML = "";


    // Esconde campo personalizado

    campoResposta.classList.remove("mostrar");

    respostaTexto.value = "";


    // Contador

    contador.textContent =
        `Pergunta ${atual + 1} de ${perguntas.length}`;


    // Progresso

    const valorProgresso =
        ((atual + 1) / perguntas.length) * 100;


    progresso.style.width =
        `${valorProgresso}%`;


    porcentagem.textContent =
        `${Math.round(valorProgresso)}%`;


    mostraAlternativas();
}


/* =========================
   MOSTRAR ALTERNATIVAS
========================= */

function mostraAlternativas() {

    perguntaAtual.alternativas.forEach(
        (alternativa, indice) => {

            const botao =
                document.createElement("button");


            botao.textContent =
                alternativa;


            botao.addEventListener(
                "click",
                () => {

                    registrarResposta(
                        alternativa,
                        perguntaAtual.tipo[indice]
                    );

                }
            );


            caixaAlternativas.appendChild(
                botao
            );

        }
    );


    // =========================
    // RESPOSTA PERSONALIZADA
    // =========================

    const botaoPersonalizado =
        document.createElement("button");


    botaoPersonalizado.textContent =
        "✎ Quero escrever minha própria resposta";


    botaoPersonalizado.addEventListener(
        "click",
        () => {

            campoResposta.classList.add(
                "mostrar"
            );

            respostaTexto.focus();

        }
    );


    caixaAlternativas.appendChild(
        botaoPersonalizado
    );
}


/* =========================
   REGISTRAR RESPOSTA
========================= */

function registrarResposta(
    resposta,
    tipo
) {

    console.log(
        "Resposta escolhida:",
        resposta
    );


    respostas.push({
        pergunta: atual,
        resposta: resposta,
        tipo: tipo
    });


    // Atualiza pontuação

    if (tipo === "favoravel") {

        quantidadeFavoravel++;

    }


    if (tipo === "cautelosa") {

        quantidadeCautelosa++;

    }


    proximaPergunta();
}


/* =========================
   RESPOSTA PERSONALIZADA
========================= */

botaoEnviar.addEventListener(
    "click",
    () => {

        const resposta =
            respostaTexto.value.trim();


        // Impede resposta vazia

        if (resposta === "") {

            respostaTexto.focus();

            respostaTexto.style.borderColor =
                "#ff4d8d";

            return;
        }


        respostaTexto.style.borderColor =
            "";


        console.log(
            "Resposta personalizada:",
            resposta
        );


        respostas.push({
            pergunta: atual,
            resposta: resposta,
            tipo: "personalizada"
        });


        ultimaRespostaPersonalizada =
            resposta;


        proximaPergunta();

    }
);


/* =========================
   PRÓXIMA PERGUNTA
========================= */

function proximaPergunta() {

    atual++;


    if (atual < perguntas.length) {

        mostraPergunta();

    } else {

        mostraResultado();

    }

}


/* =========================
   RESULTADO
========================= */

function mostraResultado() {

    // Esconde perguntas

    areaPergunta.style.display =
        "none";


    campoResposta.classList.remove(
        "mostrar"
    );


    // Completa progresso

    progresso.style.width =
        "100%";


    porcentagem.textContent =
        "100%";


    contador.textContent =
        "Missão concluída";


    // Mostra resultado

    caixaResultado.style.display =
        "block";


    // Estatísticas

    totalRespostas.textContent =
        respostas.length;


    favoraveisIA.textContent =
        quantidadeFavoravel;


    cautelosas.textContent =
        quantidadeCautelosa;


    // Descobre perfil

    const perfil =
        descobrirPerfil();


    perfilResultado.textContent =
        perfil.nome;


    textoResultado.textContent =
        perfil.descricao;


    // Mostra resposta personalizada

    if (ultimaRespostaPersonalizada !== "") {

        respostaUsuarioFinal.textContent =
            `"${ultimaRespostaPersonalizada}"`;

    } else {

        respostaUsuarioFinal.textContent =
            "Você escolheu apenas alternativas predefinidas nesta missão.";

    }

}


/* =========================
   DESCOBRIR PERFIL
========================= */

function descobrirPerfil() {

    const diferenca =
        quantidadeFavoravel -
        quantidadeCautelosa;


    // Muitas escolhas favoráveis

    if (quantidadeFavoravel >= 4) {

        return {

            nome:
                "O VISIONÁRIO",

            descricao:
                "Você enxerga a Inteligência Artificial como uma grande oportunidade de transformação. Suas escolhas mostram abertura para novas tecnologias e confiança no potencial da IA para mudar a forma como aprendemos, trabalhamos e criamos."

        };

    }


    // Muitas escolhas cautelosas

    if (quantidadeCautelosa >= 4) {

        return {

            nome:
                "O CAUTELOSO",

            descricao:
                "Você reconhece o potencial da Inteligência Artificial, mas prefere analisar seus impactos antes de adotá-la completamente. Suas escolhas mostram preocupação com os riscos, com as pessoas e com a necessidade de manter limites."

        };

    }


    // Mais favoráveis

    if (diferenca > 0) {

        return {

            nome:
                "O EXPLORADOR",

            descricao:
                "Você demonstra curiosidade e interesse pelas possibilidades da Inteligência Artificial. Ao mesmo tempo, suas escolhas mostram que ainda considera importante avaliar como essa tecnologia será utilizada."

        };

    }


    // Mais cautelosas ou empate

    return {

        nome:
            "O EQUILIBRADO",

        descricao:
            "Você procura encontrar um equilíbrio entre inovação e responsabilidade. Suas escolhas mostram que acredita no potencial da Inteligência Artificial, mas entende que o futuro da tecnologia precisa continuar sendo guiado por pessoas."

    };

}


/* =========================
   REINICIAR
========================= */

botaoReiniciar.addEventListener(
    "click",
    () => {

        location.reload();

    }
);


/* =========================
   ABERTURA
========================= */

// 3 segundos de abertura

setTimeout(
    () => {

        // Começa a desaparecer

        abertura.classList.add(
            "sumir"
        );


        // Espera a animação terminar

        setTimeout(
            () => {

                abertura.style.display =
                    "none";


                jogo.classList.add(
                    "aparecer"
                );


                // Primeira pergunta

                mostraPergunta();

            },
            800
        );

    },
    3000
);
