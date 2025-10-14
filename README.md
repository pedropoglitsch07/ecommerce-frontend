# E-commerce - Frontend

Interface de usuário para o e-commerce desenvolvida com Angular.

## Características

- Catálogo de produtos dinâmico
- Carrinho de compras com persistência
- Checkout com formulário de validação
- Design responsivo e profissional
- Integração com API REST

## Tecnologias

- Angular 17+
- TypeScript
- RxJS
- CSS3

## Como Rodar Localmente

### Pré-requisitos
- Node.js instalado
- Angular CLI instalado

### Instalação

1. Clone o repositório
```bash
git clone seu-repo-url
cd ecommerce-frontend
```

2. Instale as dependências
```bash
npm install
```

3. Inicie o servidor de desenvolvimento
```bash
ng serve
```

Acesse `http://localhost:4200` no navegador.

## Estrutura do Projeto
```
ecommerce-frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── product-list/
│   │   │   ├── cart/
│   │   │   └── checkout/
│   │   ├── services/
│   │   │   ├── product.service.ts
│   │   │   └── cart.service.ts
│   │   └── app.routes.ts
│   └── styles.css
└── package.json
```

## Como Usar

1. **Home** - Veja todos os produtos disponíveis
2. **Adicionar ao Carrinho** - Clique no botão para adicionar produtos
3. **Carrinho** - Veja os itens e ajuste quantidades
4. **Checkout** - Preencha seus dados e finalize a compra

## Build para Produção
```bash
ng build --configuration production
```

## Autor

Pedro - Desenvolvedor em formação

## Licença

MIT