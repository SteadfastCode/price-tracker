<script>
  import { onMount } from 'svelte';
  import { getProducts, triggerCheck } from './api.js';
  import ProductCard from './components/ProductCard.svelte';
  import AddProductForm from './components/AddProductForm.svelte';

  let products = [];
  let loading = true;
  let checking = false;
  let showAddForm = false;

  async function load() {
    loading = true;
    products = await getProducts();
    loading = false;
  }

  async function runCheck() {
    checking = true;
    await triggerCheck();
    await load();
    checking = false;
  }

  onMount(load);
</script>

<main>
  <header>
    <h1>Price Tracker</h1>
    <div class="actions">
      <button on:click={() => (showAddForm = !showAddForm)}>
        {showAddForm ? 'Cancel' : '+ Add Product'}
      </button>
      <button on:click={runCheck} disabled={checking}>
        {checking ? 'Checking...' : 'Check Now'}
      </button>
    </div>
  </header>

  {#if showAddForm}
    <AddProductForm on:added={() => { showAddForm = false; load(); }} />
  {/if}

  {#if loading}
    <p class="status">Loading...</p>
  {:else if products.length === 0}
    <p class="status">No products tracked yet. Add one to get started.</p>
  {:else}
    <div class="product-grid">
      {#each products as product (product._id)}
        <ProductCard {product} on:deleted={load} on:updated={load} />
      {/each}
    </div>
  {/if}
</main>

<style>
  main {
    max-width: 900px;
    margin: 0 auto;
    padding: 2rem 1rem;
    font-family: system-ui, sans-serif;
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 2rem;
  }

  h1 {
    margin: 0;
    font-size: 1.75rem;
  }

  .actions {
    display: flex;
    gap: 0.75rem;
  }

  button {
    padding: 0.5rem 1rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    cursor: pointer;
    background: white;
  }

  button:disabled {
    opacity: 0.5;
    cursor: default;
  }

  .status {
    color: #666;
    text-align: center;
    margin-top: 3rem;
  }

  .product-grid {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
</style>
