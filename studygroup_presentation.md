(This document was originally intended for a study group context.)

# PRESENTATION

**Breve Apresentação:** Boa tarde a todos! Meu nome é Enzo e
esta é minha apresentação da MovieAPI, que desenvolvi
para a sprint atual do grupo de estudos para a AGES.
O projeto foi desenvolvido com enfoque em organização de
código e separação de responsabilidades, simulando a
estrutura de uma API real mesmo antes da introdução da
camada HTTP com Express.js.

A abordagem escolhida foi priorizar arquitetura e clareza,
modelando entidades, validação e operações de CRUD de forma
modular e reutilizável.

---

**Estrutura da entrega:** Esta entrega da sprint é separada
em múltiplos módulos dentro do diretório *src*:

* *app.js -* Este arquivo funciona como o núcleo da aplicação,
  onde estão definidas todas as operações principais (CRUD de
  filmes e reviews), atuando como uma camada de serviço.

* *models/ -* Contém a definição das entidades do sistema
  (*movie*, *review* e uma entidade base), representando a
  estrutura dos dados manipulados.

* *parser/parser.js -* Responsável por transformar dados
  de entrada em entidades válidas, garantindo consistência
  na criação e atualização dos objetos.

* *schemas/schemas.js -* Define as regras de validação dos
  dados, assegurando que os campos obrigatórios e formatos
  sejam respeitados.

* *lists/ -* Contém arquivos JSON que representam dados
  persistidos simulados, utilizados como base para testes
  ou inicialização.

* *index.js -* Ponto de entrada do projeto, responsável por
  inicializar a aplicação.

* *test.js -* Arquivo utilizado para validar o comportamento
  das funções implementadas.

* *PRESENTATION -* Este arquivo foi construído com o intuito
  de apresentar o projeto desenvolvido durante a sprint.

---

# QUESTIONS

**Motivação:** Esta seção será dedicada à resposta de
algumas questões que podem ser pertinentes ao espectador.

---

**(Q1)** Usaste IA em alguma parte do projeto, se sim, onde
e por quê?

**R:**

---

**(Q2)** Poderia explicar como a API funciona por trás da
cortina?

**R:**

---

**(Q3)** Por que estruturaste o projeto dessa forma?

**R:**

---

**(Q4)** Qual foi seu maior desafio durante o desenvolvimento
desse projeto?

**R:**

---

**(Q5)** Existe alguma regra de negócio implementada?

**R:** Não especificamente. O projeto não foca em regras de
negócio complexas, apenas garante o registro e a consulta
correta de filmes e reviews. O objetivo principal foi a
estrutura e não o domínio.
