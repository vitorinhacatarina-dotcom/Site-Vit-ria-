/*
  DADOS DOS EMPREENDIMENTOS
  ---------------------------------------------------
  Tudo aqui embaixo é EXEMPLO, só pra estrutura do site
  ficar de pé e você já ver funcionando.

  Quando você mandar as fotos e informações reais de cada
  empreendimento, é só substituir os campos abaixo (ou pedir
  pra eu fazer isso pra você).

  Campos de cada empreendimento:
  - id: identificador único (texto sem espaço)
  - nome: nome do empreendimento
  - cidade: uma das 5 cidades (precisa ser IGUAL ao texto dos filtros)
  - tipo: "Residencial" ou "Comercial"
  - destaque: texto curto tipo "Lançamento", "Últimas unidades" (ou "" se não tiver)
  - descricao: frase curta sobre o empreendimento
  - fotoEmoji: um emoji/ícone usado no lugar da foto por enquanto
  - precoDesde: preço "a partir de" (número)
  - rendaIdeal: renda mensal ideal recomendada (número)
  - simulacao: exemplo de simulação de financiamento
      - valorImovel, entrada, entradaPercent, parcelas, valorParcela
*/

const empreendimentos = [
  {
    id: "mogi-jardim-palmeiras",
    nome: "Residencial Jardim das Palmeiras",
    cidade: "Mogi das Cruzes",
    tipo: "Residencial",
    destaque: "Lançamento",
    descricao: "Apartamentos de 2 e 3 dormitórios perto do centro de Mogi.",
    fotoEmoji: "🏢",
    precoDesde: 320000,
    rendaIdeal: 6200,
    simulacao: {
      valorImovel: 320000,
      entrada: 64000,
      entradaPercent: 20,
      parcelas: 180,
      valorParcela: 1850,
    },
  },
  {
    id: "suzano-vista-verde",
    nome: "Residencial Vista Verde",
    cidade: "Suzano",
    tipo: "Residencial",
    destaque: "Últimas unidades",
    descricao: "Condomínio com área verde, ótimo custo-benefício em Suzano.",
    fotoEmoji: "🌳",
    precoDesde: 260000,
    rendaIdeal: 4900,
    simulacao: {
      valorImovel: 260000,
      entrada: 39000,
      entradaPercent: 15,
      parcelas: 200,
      valorParcela: 1420,
    },
  },
  {
    id: "aruja-bosque-real",
    nome: "Condomínio Bosque Real",
    cidade: "Arujá",
    tipo: "Residencial",
    destaque: "",
    descricao: "Casas em condomínio fechado, ideal para quem busca segurança e espaço.",
    fotoEmoji: "🌲",
    precoDesde: 410000,
    rendaIdeal: 8100,
    simulacao: {
      valorImovel: 410000,
      entrada: 82000,
      entradaPercent: 20,
      parcelas: 160,
      valorParcela: 2350,
    },
  },
  {
    id: "poa-villa-poa",
    nome: "Edifício Villa Poá",
    cidade: "Poá",
    tipo: "Residencial",
    destaque: "",
    descricao: "Apartamentos compactos, próximos à estação, ótimos para locação.",
    fotoEmoji: "🚉",
    precoDesde: 240000,
    rendaIdeal: 4400,
    simulacao: {
      valorImovel: 240000,
      entrada: 24000,
      entradaPercent: 10,
      parcelas: 180,
      valorParcela: 1280,
    },
  },
  {
    id: "ferraz-nova-ferraz",
    nome: "Residencial Nova Ferraz",
    cidade: "Ferraz de Vasconcelos",
    tipo: "Residencial",
    destaque: "Entrada facilitada",
    descricao: "Opção de entrada em Ferraz de Vasconcelos, bom para primeira compra.",
    fotoEmoji: "🏠",
    precoDesde: 210000,
    rendaIdeal: 3700,
    simulacao: {
      valorImovel: 210000,
      entrada: 21000,
      entradaPercent: 10,
      parcelas: 200,
      valorParcela: 1050,
    },
  },
];
