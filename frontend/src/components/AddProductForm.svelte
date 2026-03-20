<script>
  import { createEventDispatcher } from 'svelte';
  import { addProduct } from '../api.js';

  const dispatch = createEventDispatcher();

  let name = '';
  let targetPrice = '';
  let percentDropAlert = '';
  let amazonSearch = '';
  let slickdealsKeyword = '';
  let saving = false;

  async function submit() {
    if (!name || !targetPrice) return;

    const sources = [];
    if (amazonSearch) {
      sources.push({ type: 'rainforest', searchTerm: amazonSearch, retailer: 'amazon' });
    }
    if (slickdealsKeyword) {
      sources.push({ type: 'slickdeals', keyword: slickdealsKeyword });
    }

    saving = true;
    await addProduct({
      name,
      targetPrice: parseFloat(targetPrice),
      percentDropAlert: percentDropAlert ? parseFloat(percentDropAlert) : undefined,
      sources,
    });
    saving = false;
    dispatch('added');
  }
</script>

<form on:submit|preventDefault={submit}>
  <h3>Track a Product</h3>

  <label>
    Product name (for your reference)
    <input bind:value={name} placeholder="e.g. Google Pixel 10" required />
  </label>

  <label>
    Target price ($)
    <input type="number" bind:value={targetPrice} min="0" step="0.01" placeholder="350" required />
  </label>

  <label>
    Alert on % drop (optional)
    <input type="number" bind:value={percentDropAlert} min="1" max="99" placeholder="10" />
  </label>

  <fieldset>
    <legend>Sources</legend>

    <label>
      Amazon search term
      <input bind:value={amazonSearch} placeholder="Google Pixel 10 unlocked" />
    </label>

    <label>
      SlickDeals keyword
      <input bind:value={slickdealsKeyword} placeholder="Pixel 10" />
    </label>
  </fieldset>

  <button type="submit" disabled={saving || !name || !targetPrice}>
    {saving ? 'Saving...' : 'Start Tracking'}
  </button>
</form>

<style>
  form {
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    padding: 1.25rem;
    background: #fafafa;
    margin-bottom: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  h3 {
    margin: 0;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    font-size: 0.9rem;
    color: #555;
  }

  input {
    padding: 0.4rem 0.6rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 0.95rem;
  }

  fieldset {
    border: 1px solid #e0e0e0;
    border-radius: 6px;
    padding: 0.75rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  legend {
    font-size: 0.85rem;
    color: #888;
    padding: 0 0.25rem;
  }

  button[type='submit'] {
    align-self: flex-start;
    padding: 0.5rem 1.25rem;
    border: none;
    border-radius: 6px;
    background: #2563eb;
    color: white;
    font-size: 0.95rem;
    cursor: pointer;
  }

  button:disabled {
    opacity: 0.5;
    cursor: default;
  }
</style>
