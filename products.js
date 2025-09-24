const supabase = supabase.createClient('https://fzsrteedktezqstzaijk.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ6c3J0ZWVka3RlenFzdHphaWprIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3MjY1MzksImV4cCI6MjA3NDMwMjUzOX0.nqNs4hEtQABAPeMi6tXsXBeqnIf3lmgMxz49CpTQosI');

async function loadCategories() {
  const { data, error } = await supabase.from('product_categories').select('*');
  const categorySelect = document.getElementById('category');
  data.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = cat.name;
    categorySelect.appendChild(opt);
  });
}

document.getElementById("product-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const payload = {
    name: form.name.value,
    description: form.description.value,
    sku: form.sku.value,
    barcode: form.barcode.value,
    category_id: form.category.value,
    type: form.type.value,
    buy_price: parseFloat(form.buy_price.value),
    sell_price: parseFloat(form.sell_price.value)
  };

  const { data, error } = await supabase.from("products").insert([payload]);
  if (error) alert("Error: " + error.message);
  else alert("Product added!");
});

loadCategories();
