const supabase = supabase.createClient('https://fzsrteedktezqstzaijk.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ6c3J0ZWVka3RlenFzdHphaWprIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3MjY1MzksImV4cCI6MjA3NDMwMjUzOX0.nqNs4hEtQABAPeMi6tXsXBeqnIf3lmgMxz49CpTQosI');

async function loadSales() {
  const { data, error } = await supabase
    .from("invoices")
    .select("invoice_number, total_amount, status, created_at, customers(name)")
    .order("created_at", { ascending: false });

  const table = document.querySelector("#sales-table tbody");
  table.innerHTML = data.map(inv => `
    <tr>
      <td>${inv.invoice_number}</td>
      <td>${inv.customers?.name || 'Walk-in'}</td>
      <td>${inv.total_amount}</td>
      <td>${inv.status}</td>
      <td>${new Date(inv.created_at).toLocaleString()}</td>
    </tr>
  `).join("");
}

loadSales();
