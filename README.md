# Vitória Imóveis — Site Alto Tietê

Site estático (HTML/CSS/JS puro, sem build) com os empreendimentos do Alto Tietê
(Mogi das Cruzes, Suzano, Arujá, Poá e Ferraz de Vasconcelos), cada um com renda
ideal e exemplo de simulação, além de um simulador rápido por renda.

## Como ver o site

Basta abrir `index.html` no navegador (não precisa de servidor nem instalação).

## Estrutura

```
index.html        estrutura da página
css/style.css      estilos e paleta de cores
js/data.js         dados dos empreendimentos (EXEMPLO — trocar pelos reais)
js/script.js       renderização dos cards, filtros e simulador
img/               fotos dos empreendimentos (a adicionar)
```

## Como atualizar com dados reais

Os empreendimentos atuais em `js/data.js` são **exemplos** para mostrar a
estrutura do site. Para cada empreendimento real, é só substituir (ou enviar
pra Claude ajustar):

- nome, cidade, tipo, descrição
- foto (hoje é um emoji de placeholder; pode virar uma imagem em `img/`)
- preço "a partir de"
- renda ideal recomendada
- exemplo de simulação (valor do imóvel, entrada, número de parcelas e valor da parcela)

Os textos e links de "Sobre mim" e "Contato" (WhatsApp, Instagram, e-mail)
também estão como placeholder em `index.html` e devem ser trocados pelos reais.

## Número de WhatsApp

A seção "Quer comprar seu imóvel?" tem um formulário que, ao ser enviado,
abre o WhatsApp já com os dados da pessoa preenchidos (nome, WhatsApp,
cidade de interesse, renda e mensagem). O botão de WhatsApp da seção de
Contato usa o mesmo número.

Hoje esse número está como placeholder em `js/script.js`, na constante
`WHATSAPP_NUMERO`. Troque pelo número real (DDI 55 + DDD + número, só
dígitos, ex: `"5511912345678"`).
