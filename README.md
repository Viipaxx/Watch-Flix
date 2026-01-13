# 🎬 Projeto Filmes

Aplicação web desenvolvida em **React** para listagem, visualização e gerenciamento de filmes favoritos.  
O projeto consome dados de uma API externa e utiliza **React Router** para navegação entre páginas.

## 📁 Estrutura do Projeto

```
src/
 ├─ assets/          # Imagens e gifs (ex: NotFound.gif)
 ├─ components/      # Componentes reutilizáveis
 ├─ pages/           # Páginas da aplicação
 │   ├─ Home
 │   ├─ Filme
 │   ├─ Favoritos
 │   └─ NotFound
 ├─ services/        # Serviços e configuração da API
 ├─ routes.js        # Definição das rotas
 ├─ App.js           # Componente principal
 ├─ index.js         # Ponto de entrada
 └─ index.css        # Estilos globais
```

## 🚀 Tecnologias Utilizadas

- React 19
- React Router DOM
- Axios
- React Toastify
- CSS
- Create React App

## ⚙️ Pré-requisitos

- Node.js (LTS recomendado)
- npm ou yarn

## ▶️ Como Executar o Projeto

Clone o repositório:

```bash
git clone <url-do-repositorio>
```

Entre na pasta do projeto:

```bash
cd projetofilmes
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

A aplicação ficará disponível em:

```
http://localhost:3000
```

## 📌 Funcionalidades

- Listagem de filmes
- Visualização de detalhes
- Sistema de favoritos
- Navegação por rotas
- Página 404 personalizada
- Notificações visuais

## 🛠️ Scripts Disponíveis

- npm start – inicia o projeto
- npm build – gera a build de produção
- npm test – executa os testes
- npm eject – expõe as configurações do CRA

## 📄 Licença

Projeto privado, desenvolvido para fins de estudo e prática com React.
