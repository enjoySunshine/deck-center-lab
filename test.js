const test = require('node:test');
const assert = require('node:assert');
const { center } = require('./');

test('the center of a square sits halfway across both axes', () => {
  const mark = center({
    type: 'Polygon',
    coordinates: [[[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]]]
  }, { properties: { name: 'mark' } });
  assert.deepEqual(mark.geometry.coordinates, [1, 1]);
  assert.equal(mark.properties.name, 'mark');
});
