const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function getProducts() {
  const res = await fetch(`${BASE}/products`);
  return res.json();
}

export async function addProduct(data) {
  const res = await fetch(`${BASE}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateProduct(id, data) {
  const res = await fetch(`${BASE}/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteProduct(id) {
  await fetch(`${BASE}/products/${id}`, { method: 'DELETE' });
}

export async function triggerCheck() {
  const res = await fetch(`${BASE}/products/check`, { method: 'POST' });
  return res.json();
}
