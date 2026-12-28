/**
 * Ponte entre o carrossel de demonstrações e a esfera do fundo.
 * É um objeto comum, fora do React: muda a cada quadro sem renderizar nada.
 */
export const reelFlow = {
  box: null, // o elemento do carrossel, só enquanto está na tela
  offset: 0, // quanto ele já andou, em larguras do quadro
};
