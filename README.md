# 📱 Simulador de Postagem (Consumo de API)

![Status do Projeto](https://img.shields.io/badge/Status-Concluído-success)
![Tecnologias](https://img.shields.io/badge/Tecnologias-HTML5%20|%20CSS3%20|%20JavaScript-blue)

## 📘 Sobre o Projeto

Este projeto foi desenvolvido como um desafio prático de Front-End, simulando a criação de um post em uma rede social (como LinkedIn ou Facebook). O grande objetivo da aplicação é realizar a integração entre a interface do usuário (HTML/CSS) e uma API externa utilizando JavaScript puro (Vanilla JS).

A aplicação permite que o usuário digite um título e um conteúdo, enviando esses dados via requisição `POST` para uma API aberta. Em seguida, a resposta da API é capturada e renderizada dinamicamente na tela do usuário.

## ✨ Funcionalidades

* **Criação de Posts:** Formulário intuitivo para inserção de título e conteúdo.
* **Comunicação com API:** Consumo da API aberta *JSONPlaceholder* utilizando o método `fetch` (`POST`).
* **Renderização Dinâmica:** Manipulação do DOM para exibir os dados retornados do servidor na tela (Feed).
* **Feedback Visual (UX/UI):** * Botão de "Loading" animado durante o envio da requisição para evitar múltiplos cliques.
  * *Toast Notifications* (Avisos flutuantes) informando se o post foi publicado com sucesso ou se houve erro.
* **Acessibilidade & Semântica:** Uso de tags HTML5 estruturais (`<main>`, `<section>`, `<article>`) e atributos adequados (labels, focus).

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura e semântica da página.
* **CSS3:** Estilização, layout (Flexbox), variáveis (`:root`), e animações.
* **JavaScript (ES6+):** Seleção de elementos, escuta de eventos (`submit`), prevenção de comportamento padrão (`preventDefault()`), montagem de objetos em JSON e consumo de API (promises com `.then()` e `.catch()`).

## 🚀 Como executar o projeto

1. Faça o clone deste repositório na sua máquina local:
   ```bash
   git clone https://github.com/NatBaracho/posting--page.git
   ```
2. Abra o arquivo `index.htm` no navegador. É preciso estar conectado à internet, por causa da API.

## 👤 Autor

**Natã Baracho** · [LinkedIn](https://www.linkedin.com/in/nat%C3%A3-baracho-7a997934a) · [GitHub](https://github.com/NatBaracho)
