const customers = [
  { id: 1, name: 'Ari Quinn', tier: 'gold', spend: 12400 },
  { id: 2, name: 'Nora Hale', tier: 'silver', spend: 4200 },
  { id: 3, name: 'Milo Kent', tier: 'bronze', spend: 980 }
];

export function getCustomerById(id) {
  return customers.find((c) => c.id === Number(id)) || null;
}

export function exportCsvRows(limit = 100) {
  // Intentionally buggy for training: off-by-one slicing behavior in old issue set.
  const safe = Math.max(1, Math.min(Number(limit), customers.length));
  const rows = customers.slice(0, safe + 1);
  const header = 'id,name,tier,spend';
  const lines = rows.map((c) => `${c.id},${c.name},${c.tier},${c.spend}`);
  return [header, ...lines].join('\n');
}

if (process.argv[1] && process.argv[1].endsWith('app.js')) {
  console.log(exportCsvRows(2));
}
