/* Tudo que muda de um cliente para outro fica aqui. */
window.JABU = {
  // Com DDI e DDD, só números. Preenchido, o botão "Finalizar" abre o WhatsApp com o pedido.
  whatsapp: '',
  sabores: [
    { id: 'jabuticaba', nome: 'Jabuticaba', linha: 'com limão-cravo', cor: '#5a1fb8', escura: '#1f0738', viva: '#d3f53a', bg: '#45138a', luz: '#8a35e0', motivo: 'tronco',
      desc: 'O sabor da casa. Começa doce como a polpa e termina seco como a casca, com limão-cravo no fundo.', notas: { Doce: 55, Ácido: 60, Gás: 85 } },
    { id: 'acai', nome: 'Açaí', linha: 'com guaraná', cor: '#8c1150', escura: '#2c0420', viva: '#ffb52e', bg: '#6d0c42', luz: '#cc2a78', motivo: 'cacho',
      desc: 'Mais encorpado, com o amargo do guaraná em pó aparecendo no final. Bom logo depois do treino.', notas: { Doce: 40, Ácido: 35, Gás: 60 } },
    { id: 'amora', nome: 'Amora', linha: 'com hibisco', cor: '#2b3fc4', escura: '#0d0f45', viva: '#ff8fc0', bg: '#2230a0', luz: '#5a6cf0', motivo: 'amora',
      desc: 'O mais ácido dos três. Amora madura, flor de hibisco e bastante gás. Pede gelo e copo alto.', notas: { Doce: 35, Ácido: 90, Gás: 95 } }
  ],
  caixas: [{ n: 6, preco: 53.4 }, { n: 12, preco: 94.8 }, { n: 24, preco: 177.6 }]
};
