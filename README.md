# 🎬 MovieAPI

## 📌 Overview

Uma API de gerenciamento de filmes e reviews construída com **Node.js** e organizada em camadas.
O projeto implementa operações de CRUD em memória, com validação via schemas e parsing estruturado de entidades.

> ⚠️ **Observação:** Esta API não reforça nenhuma regra de negócio específica além do registro e consulta corretos de filmes e reviews.
> O foco do projeto é estrutural (arquitetura, organização e operações tipo REST), e não domínio real de aplicação.

---

## 🚀 Features

* CRUD completo de filmes
* CRUD completo de reviews
* Associação de reviews a filmes
* Atualização parcial (**PATCH-like**) e total (**PUT-like**)
* Sistema de validação com schemas
* Parser para construção de entidades

---

## 🧪 Testando com Postman

Para facilitar os testes das requisições, utilize o Postman.

### 1. Baixar o Postman

Acesse o site oficial e instale localmente:
https://www.postman.com/downloads/

---

### 2. Importar workspace público

Você pode acessar diretamente o workspace já configurado:

```text id="z4n9ya"
https://www.postman.com/enzo-1684597/sprint-3-creatus/collection/43926719-c14d1797-db3c-455c-9232-ca933fcc9eda?action=share&source=copy-link&creator=43926719
```

No Postman:

1. Clique em **"Import"**
2. Cole o link ou importe a collection
3. O workspace aparecerá automaticamente com todas as rotas prontas

---

### 3. Executar requisições

> ⚠️ **Importante:** Inicie a aplicação com Node.js antes de enviar qualquer requisição.

```bash id="y3x2mc"
node index.js
```

Após isso:

* Selecione uma request (ex: **Create Movie**)
* Clique em **Send**
* Visualize a resposta no painel inferior

---

## 📂 Estrutura de Pastas

```bash id="9x7p2k"
Sprint-3/
├── index.js
├── package.json
├── README.md
├── test.js
└── src/
    ├── app.js
    ├── lists/
    │   ├── movie_list.json
    │   └── review_list.json
    ├── models/
    │   ├── entity.js
    │   ├── movie.js
    │   └── review.js
    ├── parser/
    │   └── parser.js
    └── schemas/
        └── schemas.js
```

---

## ⚙️ Tutorial de Execução

### 1. Clonar o projeto

```bash id="h2z6yt"
git clone <url-do-repositorio>
cd Sprint-3
```

---

### 2. Instalar dependências

```bash id="j5k1qf"
npm install
```

---

### 3. Executar o projeto

```bash id="3v8r7n"
node index.js
```

---

### 4. Executar testes

```bash id="1m0c9a"
node test.js
```

---

## 📬 Guia de Rotas (Lógica Interna)

> ⚠️ Este projeto ainda não expõe rotas HTTP com Express.
> As “rotas” abaixo representam as funções disponíveis no módulo `app.js`.

---

### 🎥 Filmes

#### Criar filme

```js id="v1n8tb"
createMovie(data)
```

```json id="z7q4bx"
{
  "name": "Inception",
  "desc": "Dream within a dream",
  "director": "Christopher Nolan",
  "year": 2010,
  "genre": "Sci-Fi"
}
```

---

#### Buscar filme por ID

```js id="6p9c1r"
getMovie(id)
```

---

#### Atualizar parcialmente (PATCH)

```js id="r8y2mn"
updateMovie(id, data)
```

---

#### Substituir completamente (PUT)

```js id="k2d7qw"
putMovie(id, data)
```

---

#### Deletar filme

```js id="b4w9fs"
deleteMovie(id)
```

---

### ⭐ Reviews

#### Criar review

```js id="u3t8kp"
createReview(data)
```

```json id="n6c2lz"
{
  "movieId": 1,
  "rating": 5,
  "comment": "Excelente filme!"
}
```

---

#### Buscar review por ID

```js id="d1f7qx"
getReview(id)
```

---

#### Atualizar parcialmente (PATCH)

```js id="s9g4mv"
updateReview(id, data)
```

---

#### Substituir completamente (PUT)

```js id="x5h2ra"
putReview(id, data)
```

---

#### Deletar review

```js id="q8j6zn"
deleteReview(id)
```

---

#### Buscar reviews por filme

```js id="p3k7df"
getReviewsByMovie(movieId)
```

---

### 🔗 Consulta combinada

#### Listar filmes com suas reviews

```js id="c2m8vy"
getMoviesWithReviews()
```

---

## 📄 Notes

Este projeto foi desenvolvido com foco em:

* Separação de responsabilidades (models, parser, schemas)
* Simulação de um backend antes da camada HTTP
* Clareza na implementação de operações tipo REST (GET, POST, PUT, PATCH, DELETE)

A camada de API com Express pode ser adicionada posteriormente reutilizando as funções de `app.js`.