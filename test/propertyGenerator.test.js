const assert = require('assert');
const { generatePropertySnippet } = require('../src/propertyGenerator');

const cases = [
  {
    name: 'generates a public property from a private field',
    input: 'private MyClass _myClass;',
    expected: 'public MyClass MyClass => _myClass;'
  },
  {
    name: 'supports readonly fields',
    input: 'private readonly MyClass _myClass;',
    expected: 'public MyClass MyClass => _myClass;'
  },
  {
    name: 'handles fields with leading underscores',
    input: 'private string _name;',
    expected: 'public string Name => _name;'
  },
  {
    name: 'handles fields preceded by attributes',
    input: '[SerializeField] private SceneReference _sceneReference;',
    expected: 'public SceneReference SceneReference => _sceneReference;'
  }
];

for (const testCase of cases) {
  const property = generatePropertySnippet(testCase.input);
  assert.strictEqual(property, testCase.expected, testCase.name);
}
