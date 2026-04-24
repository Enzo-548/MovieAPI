const { readFileSync } = require('fs');
const path = require("path");

function format_file(filename) {
    if (typeof filename === "string") {
        const filePath = path.join(__dirname, "..", "lists", filename);
        try {
            const data = readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        } catch (err) {
            console.log("erro ao ler arquivo:", filename);
            return false;
        }
    }else {
    console.log("o arquivo:", filename, "não é uma string");
    return false;
  }
}

// ===============================
// Validador de tipo
// ===============================
function isValidType(value, type) {
  if (type === "array") return Array.isArray(value);
  if (type === "null") return value === null;
  return typeof value === type;
}

// ===============================
// Parser + Validador + Mapper
// ===============================
function parseToEntity(data, EntityClass, schema) {
  // ===============================
  // 1. VALIDAR DOMÍNIO (ENTRADAS)
  // ===============================

  // data deve ser objeto
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    throw new Error("data deve ser um objeto JSON válido");
  }

  // EntityClass deve ser função (classe)
  if (typeof EntityClass !== "function") {
    console.log("tipo de EntityClass: ", typeof EntityClass)
    throw new Error("EntityClass deve ser uma classe/construtor");
  }

  // schema deve ser objeto
  if (typeof schema !== "object" || schema === null || Array.isArray(schema)) {
    throw new Error("schema deve ser um objeto");
  }

  // schema não pode estar vazio
  if (Object.keys(schema).length === 0) {
    throw new Error("schema não pode ser vazio");
  }

  // validar tipos suportados no schema
  const allowedTypes = ["string", "number", "boolean", "object", "array", "null"];

  for (const key in schema) {
    if (!allowedTypes.includes(schema[key])) {
      throw new Error(`Tipo inválido no schema em '${key}': ${schema[key]}`);
    }
  }

  // ===============================
  // 2. INSTANCIAR
  // ===============================
  const instance = new EntityClass();

  // ===============================
  // 3. VALIDAR CAMPOS OBRIGATÓRIOS
  // ===============================
  for (const key in schema) {
    if (!(key in data)) {
      throw new Error(`Campo obrigatório ausente: ${key}`);
    }
  }

  // ===============================
  // 4. VALIDAR E ATRIBUIR
  // ===============================
  for (const key in data) {
    // campo permitido?
    if (!schema[key]) {
      throw new Error(`Campo desconhecido: ${key}`);
    }

    const expectedType = schema[key];
    const value = data[key];

    // tipo correto?
    if (!isValidType(value, expectedType)) {
      throw new Error(
        `Tipo inválido em '${key}': esperado ${expectedType}, recebido ${typeof value}`
      );
    }

    instance[key] = value;
  }

  return instance;
}

function parseToEntityField(data, EntityClass, schema) {
  const instance = new EntityClass();

  for (const key in data) {
    if (!schema[key]) {
      throw new Error(`Campo desconhecido: ${key}`);
    }

    const expectedType = schema[key];
    const value = data[key];

    if (!isValidType(value, expectedType)) {
      throw new Error(`Tipo inválido em '${key}'`);
    }

    instance[key] = value;
  }

  return instance;
}

// Exemplo:
// const data = JSON.parse(jsonString);
// const movie = parseToEntity(data, Movie, movieSchema);


module.exports = {
    format_file, parseToEntity, parseToEntityField
};