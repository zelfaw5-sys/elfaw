const assert = require('node:assert/strict');

const base = process.env.BASE_URL || 'http://127.0.0.1:3000';

async function request(method, path, expectedStatus, body) {
  const response = await fetch(base + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined
  });
  assert.equal(response.status, expectedStatus, `${method} ${path}`);
  console.log(`${method.padEnd(6)} ${path} -> ${response.status}`);
  return response;
}

async function verify() {
  console.log(`Marketplace API verification at ${base}\n`);
  const initial = await (await request('GET', '/api/products', 200)).json();
  assert.ok(initial.some((product) => product.name === 'Linen Midi Dress'), 'Run npm run seed first');
  const sample = {
    name: 'API Test Jacket', description: 'Temporary CRUD verification item.',
    price: 25.5, quantity: 3, category: 'Men'
  };
  const created = await request('POST', '/api/products', 201, sample);
  const item = await created.json();
  const path = '/api/products/' + item._id;
  try {
    assert.equal(created.headers.get('location'), path);
    assert.equal(item.name, sample.name);
    const fetched = await (await request('GET', path, 200)).json();
    assert.deepEqual(fetched, item);
    const update = { ...sample, price: 29.75, quantity: 8 };
    const changed = await (await request('PUT', path, 200, update)).json();
    assert.equal(changed.price, update.price);
    assert.equal(changed.quantity, update.quantity);
    const updated = await (await request('GET', path, 200)).json();
    assert.deepEqual(updated, changed);
    await request('POST', '/api/products', 400, { ...sample, quantity: -1 });
    await request('GET', '/api/products/invalid-id', 400);
    await request('DELETE', path, 204);
    await request('GET', path, 404);
  } finally {
    await fetch(base + path, { method: 'DELETE' });
  }
  const html = await (await request('GET', '/products', 200)).text();
  assert.match(html, /Linen Midi Dress/);
  assert.doesNotMatch(html, /API Test Jacket/);
  console.log('\nAll CRUD and EJS checks passed.');
}

verify().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
