// Run with the local Realtime Database emulator and a demo project only.
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';

const host = process.env.FIREBASE_DATABASE_EMULATOR_HOST || '127.0.0.1:9000';
assert.match(host, /^(localhost|127[.]0[.]0[.]1):[0-9]+$/);
const url = (path) => 'http://' + host + '/' + path + '.json?ns=demo-ceeyem-default-rtdb';
let passed = 0;
async function check(expected, method, path, data, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  const response = await fetch(url(path), { method, headers, body: JSON.stringify(data) });
  const result = await response.text();
  assert.equal(response.status, expected, method + ' /' + path + ' returned ' + response.status + ' ' + result.slice(0, 180));
  passed++;
}

const id = () => randomBytes(15).toString('base64url');
const createdAt = new Date().toISOString();
const email = 'sample@example.org';
const phone = '0000000000';
const city = 'Kozhikode';
const order = {
  orderNumber: 'CYM-123456',
  customer: { name: 'Sample', phone, street: 'Sample road', city, pincode: '673001',
    deliverySlot: 'Tomorrow Morning (7:00 AM - 10:00 AM)', paymentMethod: 'UPI / Card on Cold Delivery' },
  items: [{ productId: 'test', name: 'Item', weight: '200g', quantity: 2, unitPrice: 349 }],
  bundles: [], subtotal: 698, status: 'pending_cold_dispatch', createdAt
};
const inquiry = { businessName: 'Cafe', contactName: 'Example', email, phone, city,
  businessType: 'Restaurant', estimatedMonthlyKg: '50-100 kg', notes: '', createdAt };
const newsletter = { email, createdAt };
for (const path of ['', 'erp', 'erp/state', 'erp/state/sales', 'partnership/v2_state',
  'partnership/v2_state/privateNotes', 'storefront', 'staffAccess/visitor', 'unknown']) {
  await check(401, 'GET', path);
  await check(401, 'PUT', path, { data: true });
}
for (const [name, submission] of [
  ['newsletter', newsletter], ['wholesale_inquiries', inquiry], ['orders', order],
  ['orders', { ...order, items: [], bundles: [{ id: 'box', name: 'Box', quantity: 1, price: 698 }] }]
]) {
  const collection = 'storefront/' + name;
  const path = collection + '/' + id();
  await check(200, 'PUT', path, submission);
  await check(401, 'GET', collection);
  await check(401, 'GET', path);
  await check(401, 'GET', path + '/createdAt');
  await check(401, 'PUT', path, submission);
  await check(401, 'PATCH', path, { createdAt });
  await check(401, 'DELETE', path);
  await check(401, 'PUT', collection + '/' + id(), { ...submission, extra: true });
  await check(401, 'PUT', collection + '/bad-key', submission);
}
for (const partial of [
  { status: 'paid' }, { subtotal: -1 }, { items: [] }, { customer: { name: 'Incomplete' } },
  { customer: { ...order.customer, private: 1 } }, { items: [{ ...order.items[0], quantity: -1 }] },
  { items: { 0: order.items[0], 100: order.items[0] } }, { items: [{ ...order.items[0], extra: true }] }
]) await check(401, 'PUT', 'storefront/orders/' + id(), { ...order, ...partial });
await check(401, 'PUT', 'storefront/newsletter/' + id(), { ...newsletter, email: 'invalid' });
await check(401, 'PUT', 'storefront/wholesale_inquiries/' + id(), { ...inquiry, notes: 'a'.repeat(2001) });
await check(401, 'PATCH', '', { ['storefront/newsletter/' + id()]: newsletter, 'erp/state/other': true });
console.log(passed + ' database rule checks passed');
