function getFieldTypeAndName(line) {
  const trimmed = line.trim();
  const hasSupportedModifier = /^(private|protected)\b/.test(trimmed);

  if (!hasSupportedModifier) {
    const attributeMatch = trimmed.match(/^\[[^\]]+\]\s+(private|protected)\b/);
    if (!attributeMatch) {
      return null;
    }
  }

  const withoutAttribute = trimmed.replace(/^\[[^\]]+\]\s*/, '');
  const withoutAccessModifier = withoutAttribute.replace(/^(private|protected)\s+/, '');
  const withoutReadonly = withoutAccessModifier.replace(/^readonly\s+/, '');
  const match = withoutReadonly.match(/^([\w.<>?\[\],]+)\s+([A-Za-z_][A-Za-z0-9_]*)\s*;?$/);

  if (!match) {
    return null;
  }

  return {
    type: match[1].trim(),
    name: match[2].trim()
  };
}

function toPropertyName(fieldName) {
  return fieldName.replace(/^_+/, '').replace(/(^|_)([a-zA-Z])/g, (_, prefix, char) => char.toUpperCase());
}

function generatePropertySnippet(line) {
  const field = getFieldTypeAndName(line);
  if (!field) {
    return null;
  }

  const propertyName = toPropertyName(field.name);
  return `public ${field.type} ${propertyName} => ${field.name};`;
}

function getIndentation(line) {
  const match = line.match(/^\s*/);
  return match ? match[0] : '';
}

module.exports = {
  generatePropertySnippet,
  getFieldTypeAndName,
  getIndentation,
  toPropertyName
};
