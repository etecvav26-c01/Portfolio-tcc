export const cursos = {
  pecas: {
    titulo: "Peças do Xadrez",

    aulas: [
    {
    titulo: "Peão",

    conteudo: `
                <p>
                    O peão é a peça mais numerosa do xadrez.
                    Cada jogador começa a partida com oito peões.
                </p>

                <p>
                    Normalmente, o peão movimenta-se uma casa
                    para frente. Em seu primeiro movimento,
                    pode avançar duas casas.
                </p>

                <p>
                    Para capturar uma peça adversária,
                    o peão se movimenta uma casa na diagonal
                    para frente.
                </p>
            `,

    // Rei preto em e8 (4k3), Peão branco em e2 (4P3), Rei branco em e1 (4K3)
    fen: "4k3/8/8/8/8/8/4P3/4K3 w - - 0 1"
    },
      {
        titulo: "Torre",

        conteudo: `
                    <p>
                        A torre pode se movimentar qualquer quantidade
                        de casas na horizontal ou na vertical.
                    </p>

                    <p>
                        Ela não pode passar por cima de outras peças.
                    </p>

                    <p>
                        As torres são especialmente importantes
                        em posições abertas e no final da partida.
                    </p>
                `,

        fen: "7k/8/8/8/8/8/8/R3K3 w - - 0 1",
      },

      {
        titulo: "Bispo",

        conteudo: `
                    <p>
                        O bispo movimenta-se na diagonal e pode
                        percorrer várias casas de uma só vez.
                    </p>

                    <p>
                        Cada bispo permanece sempre na mesma cor
                        de casa em que começou a partida.
                    </p>
                `,

        fen: "7k/8/8/8/8/8/8/2B1K3 w - - 0 1",
      },

      {
        titulo: "Cavalo",

        conteudo: `
                    <p>
                        O cavalo possui um movimento diferente
                        das outras peças.
                    </p>

                    <p>
                        Ele se movimenta formando um "L":
                        duas casas em uma direção e uma casa
                        perpendicularmente.
                    </p>

                    <p>
                        É a única peça que pode saltar por cima
                        de outras peças.
                    </p>
                `,

        fen: "7k/8/8/8/8/8/8/1N2K3 w - - 0 1",
      },

      {
        titulo: "Dama",

        conteudo: `
                    <p>
                        A dama é a peça de maior valor relativo
                        do xadrez.
                    </p>

                    <p>
                        Ela combina os movimentos da torre e do bispo.
                    </p>

                    <p>
                        Portanto, pode se movimentar na horizontal,
                        vertical e diagonal.
                    </p>
                `,

        fen: "7k/8/8/8/8/8/8/3QK3 w - - 0 1",
      },

      {
        titulo: "Rei",

        conteudo: `
                    <p>
                        O rei é a peça mais importante do jogo.
                    </p>

                    <p>
                        Ele pode se movimentar uma casa
                        em qualquer direção.
                    </p>

                    <p>
                        O rei não pode se movimentar para uma casa
                        controlada por uma peça adversária.
                    </p>
                `,

        fen: "7k/8/8/8/8/8/8/4K3 w - - 0 1",
      },
    ],
  },

  xeque: {
    titulo: "Xeque e Xeque-mate",

    aulas: [
      {
        titulo: "O que é xeque?",

        conteudo: `
                    <p>
                        O xeque acontece quando o rei está sendo
                        diretamente atacado por uma peça adversária.
                    </p>

                    <p>
                        Quando o rei está em xeque, o jogador precisa
                        realizar uma jogada que elimine essa ameaça.
                    </p>
                `,

        fen: "6k1/8/8/8/8/8/6R1/6K1 b - - 0 1",
      },

      {
        titulo: "Xeque-mate",

        conteudo: `
                    <p>
                        O xeque-mate acontece quando o rei está em xeque
                        e não existe nenhuma jogada legal capaz de escapar
                        da ameaça.
                    </p>

                    <p>
                        O objetivo principal do xadrez é aplicar
                        xeque-mate no rei adversário.
                    </p>
                `,

        fen: "7k/6Q1/6K1/8/8/8/8/8 b - - 0 1",
      },
    ],
  },

  taticas: {
    titulo: "Táticas de Xadrez",

    aulas: [
      {
        titulo: "Garfo",

        conteudo: `
                    <p>
                        O garfo acontece quando uma única peça
                        ataca duas ou mais peças adversárias
                        ao mesmo tempo.
                    </p>

                    <p>
                        O cavalo é especialmente conhecido por
                        realizar garfos devido ao seu movimento.
                    </p>
                `,
        fen: "4k3/3q4/8/8/4N3/8/8/4K3 w - - 0 1"
      },

      {
        titulo: "Cravada",

        conteudo: `
                    <p>
                        A cravada acontece quando uma peça não pode
                        se movimentar porque atrás dela existe
                        uma peça mais importante.
                    </p>

                    <p>
                        Quando a peça protegida é o rei,
                        temos uma cravada absoluta.
                    </p>
                `,
        fen: "4r1k1/ppp2ppp/8/8/4b3/8/PPP2PPP/4R1K1 w - - 0 1"
      },

      {
        titulo: "Ataque descoberto",

        conteudo: `
                    <p>
                        O ataque descoberto acontece quando uma peça
                        se movimenta e revela o ataque de outra peça
                        que estava atrás dela.
                    </p>

                    <p>
                        Esse recurso pode criar ameaças simultâneas
                        e é bastante utilizado em combinações táticas.
                    </p>
                `,
        fen: "3qk3/8/8/8/8/3B4/8/3RK3 w - - 0 1"
      },
    ],
  },

  aberturas: {
    titulo: "Princípios de Abertura",

    aulas: [
      {
        titulo: "Controle do centro",

        conteudo: `
                    <p>
                        No início da partida, é importante disputar
                        o controle das casas centrais do tabuleiro.
                    </p>

                    <p>
                        As casas centrais permitem que as peças tenham
                        maior mobilidade e influência sobre o jogo.
                    </p>
                `,

        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
      },

      {
        titulo: "Desenvolvimento",

        conteudo: `
                    <p>
                        Desenvolver significa colocar as peças em casas
                        onde elas participem ativamente da partida.
                    </p>

                    <p>
                        Cavalos e bispos normalmente devem ser
                        desenvolvidos antes de movimentar várias vezes
                        a mesma peça.
                    </p>
                `,
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2"
      },

      {
        titulo: "Roque",

        conteudo: `
                    <p>
                        O roque é um movimento especial que envolve
                        o rei e uma das torres.
                    </p>

                    <p>
                        Ele permite colocar o rei em uma posição
                        geralmente mais segura e desenvolver a torre.
                    </p>
                `,
        fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R b KQkq - 0 5"
      },
    ],
  },
  estrategia: {
    titulo: "Estratégia e Planejamento",

    aulas: [
      {
        titulo: "Atividade das peças",
        conteudo: `
          <p>Uma peça ativa participa do jogo, controla casas importantes e cria ameaças. Uma peça mal posicionada pode ficar sem funções, mesmo que ainda esteja no tabuleiro.</p>
          <p><strong>Exemplo:</strong> um cavalo no centro normalmente controla mais casas do que um cavalo preso em um canto. Procure melhorar a pior peça antes de iniciar um ataque.</p>
          <p>Observe o tabuleiro e tente escolher casas nas quais suas peças tenham mais mobilidade.</p>
          <p>Veja que o cavalo de b1 ataa apenas 3 casas, enquanto se estivesse no centro atacaria 8 casas.</p>
        `,
        fen: "k7/8/8/8/8/8/8/1N5K w - - 0 1"
      },
      {
        titulo: "Colunas abertas",
        conteudo: `
          <p>Uma coluna aberta é aquela que não possui peões. Ela pode ser utilizada pelas torres para entrar na posição adversária.</p>
          <p><strong>Exemplo:</strong> colocar uma torre em uma coluna aberta permite pressionar casas e, em algumas posições, alcançar a sétima fileira.</p>
          <p>Procure colocar suas torres em colunas abertas ou semiabertas e evite deixá-las passivas atrás dos próprios peões.</p>
        `,
        fen: "1r5k/1ppppppp/8/8/8/8/1PPPPPPP/R6K w - - 0 1"
      },
      {
        titulo: "Casas fortes e postos avançados",
        conteudo: `
          <p>Uma casa forte é uma casa que pode ser ocupada por uma peça sem ser facilmente expulsa por peões adversários.</p>
          <p>Os cavalos costumam aproveitar muito bem os postos avançados, principalmente quando ficam centralizados e apoiados por peões.</p>
          <p><strong>Exemplo:</strong> um cavalo em d5 pode controlar casas importantes e criar ameaças em diferentes partes do tabuleiro. (Nessa posição famosa, o "Cavalo do Kasparov" está em d3, e controla o jogo todo)</p>
        `,
        fen: "2r1r3/3n1pk1/3P1qbp/8/Np4p1/1P1n1PP1/3Q2BP/1N1R1RK1 b - - 0 30"
      },
      {
        titulo: "Estrutura de peões",
        conteudo: `
          <p>A estrutura de peões é a forma como os peões estão organizados. Ela influencia o espaço, a mobilidade das peças e os planos de cada jogador.</p>
          <p>Peões dobrados ficam na mesma coluna; peões isolados não possuem peões vizinhos nas colunas ao lado; e peões passados não encontram peões adversários capazes de impedir seu avanço.</p>
          <p><strong>Exemplo:</strong> um peão passado pode se tornar uma ameaça importante no final, pois busca chegar à última fileira para ser promovido.</p>
        `,
        fen: "8/8/4k3/1PP5/8/8/8/7K w - - 0 1"
      },
      {
        titulo: "Criando um plano",
        conteudo: `
          <p>Um plano é uma sequência de ideias para melhorar a posição. Antes de jogar, observe a segurança dos reis, a atividade das peças, a estrutura de peões e as fraquezas do adversário.</p>
          <p><strong>Exemplo:</strong> se o adversário possui um peão isolado, você pode colocar uma torre na coluna correspondente e aumentar a pressão sobre ele.</p>
          <p>Não é necessário calcular dez jogadas em todas as posições. Comece identificando o principal elemento estratégico e escolha uma jogada que melhore sua posição.</p>
        `,
        fen: "4k3/7p/2p4p/1p2p3/4P2p/2P2PP1/8/4K3 w - - 0 1"
      }
    ]
  },

  finais: {
    titulo: "Finais de Partida",

    aulas: [
      {
        titulo: "O papel do rei no final",
        conteudo: `
          <p>No final, quando há menos peças no tabuleiro, o rei deixa de ser apenas uma peça que precisa ficar protegida. Ele se torna uma peça ativa.</p>
          <p>Procure centralizar o rei e aproximá-lo dos peões importantes. Um rei ativo pode apoiar o avanço dos próprios peões e impedir o avanço dos adversários.</p>
          <p><strong>Exemplo:</strong> em uma posição com poucos peões, aproximar o rei do centro pode ser mais importante do que realizar uma jogada distante com um peão. (O rei branco está mais ativo do que o rei preto na posição)</p>
        `,
        fen: "k7/8/8/8/4K3/8/8/8 w - - 0 1"
      },
      {
        titulo: "Oposição",
        conteudo: `
          <p>A oposição é uma situação em que os reis ficam frente a frente, separados por uma quantidade ímpar de casas, com casas entre eles.</p>
          <p>Ela é importante porque o jogador que não precisa mover pode, em determinadas posições, impedir a passagem do rei adversário.</p>
          <p><strong>Exemplo:</strong> em finais de rei e peão, conquistar a oposição pode permitir que o rei avance e ajude o peão a chegar à promoção. (Nesse caso, se for vez das brancas elas ganham a oposição,e se for a vez das negras elas ganham a oposição ao mover o rei na frente do rei branco)</p>
        `,
        fen: "8/8/8/8/3k4/8/4K3/8 w - - 0 1"
      },
      {
        titulo: "Peão passado e promoção",
        conteudo: `
          <p>Um peão passado não possui peões adversários à sua frente ou nas colunas vizinhas capazes de capturá-lo ou bloquear seu avanço.</p>
          <p>O objetivo é avançar o peão com o apoio do rei. Ao alcançar a última fileira, ele pode ser promovido, geralmente a uma dama.</p>
          <p><strong>Exemplo:</strong> antes de avançar um peão, confira se o rei adversário consegue alcançá-lo e se seu próprio rei pode protegê-lo.</p>
        `,
        fen: "8/8/8/4P3/4K3/8/8/k7 w - - 0 1"
      },
      {
        titulo: "Quadrado do peão",
        conteudo: `
          <p>O quadrado do peão é uma forma prática de avaliar se o rei adversário consegue alcançar um peão passado antes da promoção.</p>
          <p>Imagine um quadrado que vai da casa do peão até a casa de promoção, com a mesma distância para os lados. Se o rei adversário estiver fora desse quadrado e for sua vez de jogar, normalmente não conseguirá alcançar o peão apenas caminhando.</p>
          <p><strong>Exemplo:</strong> use essa regra para decidir se o rei precisa correr atrás do peão ou se pode buscar outro objetivo.</p>
        `,
        fen: "8/8/8/8/8/4P3/8/k6K w - - 0 1"
      },
      {
        titulo: "Finais de torre",
        conteudo: `
          <p>Os finais de torre aparecem com frequência e exigem atividade. Em muitos casos, uma torre ativa vale mais do que uma torre passiva defendendo peões.</p>
          <p>Procure colocar a torre atrás de peões passados, atacar peões fracos e manter o rei ativo. A torre também pode dar xeques laterais para dificultar o avanço do rei adversário.</p>
          <p><strong>Exemplo:</strong> uma torre atrás de um peão passado pode apoiá-lo durante o avanço e, ao mesmo tempo, limitar a atividade do adversário.</p>
        `,
        fen: "r6k/8/8/8/8/8/P7/R6K w - - 0 1"
      }
    ]
  },

};