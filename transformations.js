function toCamelCase(str) {
  if (!str) return ""

  return normalize(str)
    .split(/\s+/)
    .map((word, index) =>
      index === 0
        ? word
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join('')
}

function toPascalCase(str) {
  if (!str) return ""

  return normalize(str)
    .split(/\s+/)
    .map((word) =>
      word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join('')
}

function toSnakeCase(str) {
  if (!str) return ""

  return normalize(str)
    .split(/\s+/)
    .join('_')
}

function toScreamingSnakeCase(str) {
  if (!str) return ""

  return normalize(str)
    .split(/\s+/)
    .map((word) =>
      word.toUpperCase()
    )
    .join('_')
}

function toKebabCase(str) {
  if (!str) return ""

  return normalize(str)
    .split(/\s+/)
    .join('-')
}

function toTrainCase(str) {
  if (!str) return ""

  return normalize(str)
    .split(/\s+/)
    .map((word) =>
      word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join('-')
}

function toTitleCase(str) {
  if (!str) return ""

  return normalize(str)
    .split(/\s+/)
    .map((word) =>
      word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(' ')
}

function toSentenceCase(str) {
  if (!str) return ""

  return normalize(str)
    .split(/\s+/)
    .map((word, index) =>
      index === 0
        ? word.charAt(0).toUpperCase() + word.slice(1)
        : word
    )
    .join(' ')
}

function toUpperCase(str) {
  if (!str) return ""

  return str.toUpperCase()
}

function toLowerCase(str) {
  if (!str) return ""

  return str.toLowerCase()
}

function toDotCase(str) {
  if (!str) return ""

  return normalize(str)
    .split(/\s+/)    
    .join('.')
}

function toPathCase(str) {
  if (!str) return ""

  return normalize(str)
    .split(/\s+/)    
    .join('/')
}

function normalize(str) {
  return str
    .replace(/[_\-\.\/]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .toLowerCase()
}

module.exports = {
  toCamelCase,
  toPascalCase,
  toSnakeCase,
  toScreamingSnakeCase,
  toKebabCase,
  toTrainCase,
  toTitleCase,
  toSentenceCase,
  toUpperCase,
  toLowerCase,
  toDotCase,
  toPathCase
}