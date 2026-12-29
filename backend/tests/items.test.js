const { test, mock } = require('node:test');
const assert = require('node:assert/strict');
const Item = require('../models/Item');
const items = require('../controllers/item.controller');
const { getDashboard } = require('../controllers/dashboard.controller');

function response() {
  return {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(value) { this.body = value; return this; },
  };
}

const report = {
  itemName: 'Test notebook', description: 'Blue cover', reportType: 'Lost',
  category: 'Books', location: 'Library', reportDate: '2026-12-01',
  studentName: 'Test Student', rollNumber: 'TEST', contactEmail: 'test@example.com',
};

test('schema defaults and required fields', async () => {
  const item = new Item(report);
  await item.validate();
  assert.equal(item.status, 'Open');
  assert.equal(Item.collection.name, 'items');
  const invalid = new Item({ ...report, reportType: 'Unknown', category: 'Unknown', status: 'Unknown' });
  const error = invalid.validateSync();
  for (const field of ['reportType', 'category', 'status']) assert.ok(error.errors[field]);
  assert.ok(new Item({}).validateSync().errors.itemName);
});

test('creation always starts Open', async () => {
  const create = mock.method(Item, 'create', async (value) => value);
  try {
    const res = response();
    await items.createItem({ body: { ...report, status: 'Returned' } }, res);
    assert.equal(res.statusCode, 201);
    assert.equal(res.body.status, 'Open');
  } finally { create.mock.restore(); }
});

test('missing reports return 404', async () => {
  for (const [method, handler] of [
    ['findById', items.getItemById],
    ['findByIdAndUpdate', items.updateItem],
    ['findByIdAndDelete', items.deleteItem],
  ]) {
    const stub = mock.method(Item, method, async () => null);
    try {
      const res = response();
      await handler({ params: { id: 'test' }, body: { status: 'Claimed' } }, res);
      assert.equal(res.statusCode, 404);
    } finally { stub.mock.restore(); }
  }
});

test('dashboard requests counts for each required group', async () => {
  const filters = [];
  const count = mock.method(Item, 'countDocuments', async (filter) => {
    filters.push(filter);
    return filters.length;
  });
  try {
    const res = response();
    await getDashboard({}, res);
    assert.deepEqual(filters, [undefined, { reportType: 'Lost' }, { reportType: 'Found' }, { status: 'Open' }, { status: 'Returned' }]);
    assert.deepEqual(res.body, { total: 1, lost: 2, found: 3, open: 4, returned: 5 });
  } finally { count.mock.restore(); }
});
