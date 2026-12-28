# Terra de Vera Cruz

Jogo de estratégia por turnos na história do Brasil, de 1500 a 1889, em pixel art. Roda inteiro no navegador, num arquivo só (`index.html`), sem instalar nada.

**Jogar:** https://cfelipeguerra.github.io/terra-de-vera-cruz-game/

## O que o jogo tem

- 6 nações: portugueses, espanhóis e holandeses, e os povos Tupinambá, Potiguara e Guarani, cada uma com líderes históricos documentados à escolha.
- Mapa hexagonal do território brasileiro, com biomas, rios e jazidas de ouro.
- Eventos históricos de 1530 a 1889.
- Diplomacia, estudos, maravilhas e personagens históricas.
- Iluminação em WebGL: ciclo de dia e noite, vilas e aldeias acesas à noite, água com ondulação e brilhos, relevo sombreado pelo sol (dá para desligar no Menu).
- Guia em cada partida nova: pop-up com os primeiros passos, passo a passo opcional e dicas que aparecem na hora certa, sempre com "O que fazer" e "Como fazer". Tudo pode ser fechado ou desligado no Menu.
- Interface compacta no celular, em pé ou deitado.
- Multijogador com salas protegidas por senha (até 6 pessoas, uma vez de cada), com conexão direta entre os navegadores.

## Multijogador

1. No menu principal, vá em **Nova partida → Multijogadores**.
2. Crie uma sala com senha e mande aos amigos o código da sala (ou o link direto) e a senha.
3. A partida roda no navegador de quem criou a sala. Se essa pessoa fechar o jogo, a sala pausa até ela voltar.

Os jogadores se encontram pelo servidor público do PeerJS. Algumas redes de empresa ou escola bloqueiam esse tipo de conexão.

## História e fontes

Eventos, líderes, maravilhas e personagens foram conferidos nas fontes listadas em **Créditos**, dentro do jogo. Números, bônus e posições iniciais são regras do jogo, não dados históricos. Os retratos dos líderes são interpretações em pixel art. Os estandartes dos povos indígenas são símbolos criados para o jogo.
- Trilha original e efeitos sonoros gerados na hora pelo navegador (Web Audio), com música e efeitos ligados ou desligados em separado no Menu.
- Mapa grande (51 × 66 casas) com 24 povos independentes, ou clássico (34 × 44), à escolha em cada partida.
- Cada estudo tem uma ilustração em pixel art.
- Resumo histórico com fonte para cada um dos 24 povos independentes (ao tocar na aldeia ou em Menu, Povos do mapa).

## Testes

`node testes/guia.js ph por` percorre o guia e as dicas (`ph`, `ls` ou `pc`, e a nação). Precisa do Playwright. `node testes/som.js` mede o volume da música e de cada efeito. `node testes/mapa.js sim|velho|tela` simula partidas, abre partidas antigas (precisa do HTML da versão 15 como terceiro argumento) e confere o mapa e os estudos. `node testes/povos.js` confere as posições e os textos dos povos. `node testes/capa.js` refaz a imagem de prévia do link (`capa.png`) e os ícones.
