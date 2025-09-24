const supabase = supabase.createClient('https://fzsrteedktezqstzaijk.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ6c3J0ZWVka3RlenFzdHphaWprIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3MjY1MzksImV4cCI6MjA3NDMwMjUzOX0.nqNs4hEtQABAPeMi6tXsXBeqnIf3lmgMxz49CpTQosI');

async function loadInventory() {
  const { data, error } = await supabase
    .from('inventory')
    .select('stock_quantity, low_stock_alert, last_restocked_at, product_id, products(name)')
    .order('last_restocked_at', { ascending: false });

  const table = document.querySelector("#inventory-table tbody");
  if (data) {
    table.innerHTML = data.map(item => `
      <tr>
        <td>${item.products?.name || 'N/A'}</td>
        <td>${item.stock_quantity}</td>
        <td>${item.low_stock_alert}</td>
        <td>${new Date(item.last_restocked_at).toLocaleString()}</td>
      </tr>
    `).join("");
  }
}

loadInventory();
