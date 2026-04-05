# Cardápio Digital QA

Projeto desenvolvido com foco em testes de software (QA), utilizando um template Bootstrap de restaurante para simular um sistema real de pedidos online.

---

## Sobre o projeto

Este projeto foi construído a partir de um template Bootstrap pronto, adaptado para integrar com uma API fake (JSON Server) e permitir a execução de testes automatizados com Playwright.

A proposta é simular um cenário real onde um QA precisa validar o funcionamento de um sistema mesmo sem ter desenvolvido a aplicação desde o início.

---

## Objetivo

* Praticar testes em aplicações com comportamento real
* Validar integração entre frontend e API
* Trabalhar com dados dinâmicos (cardápio)
* Desenvolver testes automatizados com Playwright

---

## Tecnologias utilizadas

* HTML, CSS, JavaScript
* Bootstrap (template base)
* JSON Server (API fake)
* Playwright (testes automatizados)

---

## Estrutura do projeto

```id="b2ng2d"
frontend/   → interface do restaurante (template Bootstrap adaptado)
backend/    → API fake com dados do cardápio (db.json)
tests/      → testes automatizados com Playwright
```

---

## Como rodar o projeto

### 1. Clonar repositório

```id="qgdls7"
git clone https://github.com/QJDSilva/cardapio-digital-test.git
```

---

### 2. Rodar API fake

```id="xzzrdb"
cd backend
json-server --watch db.json
```

A API ficará disponível em:

```id="u55qrd"
http://localhost:3000/cardapio
```

---

### 3. Rodar o frontend

Abrir o arquivo `index.html` com Live Server (VS Code)

---

### 4. Executar os testes

```id="k7rhgn"
npx playwright test
```

---

## Exemplos de testes implementados

* Verificar se os itens do cardápio são exibidos na interface
* Validar carregamento de dados via API
* Testar visibilidade de elementos
* Tratar cenários com elementos duplicados

---

## Aprendizados

* Integração entre frontend e backend (API fake)
* Testes assíncronos
* Uso de locators no Playwright
* Identificação de problemas reais como:

  * atraso no carregamento de dados
  * elementos duplicados na interface
  * falhas de conexão com API

---

## Sobre

Projeto desenvolvido com foco em evolução na área de QA, aplicando testes em cenários próximos ao mercado real.
