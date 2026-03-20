<script>
  import { createEventDispatcher } from 'svelte';
  import { deleteProduct } from '../api.js';

  export let product;

  const dispatch = createEventDispatcher();

  const hitTarget = product.currentPrice && product.currentPrice <= product.targetPrice;

  function formatPrice(p) {
    return p != null ? `$${p.toFixed(2)}` : '—';
  }

  function formatDate(d) {
    if (!d) return 'Never';
    return new Date(d).toLocaleString();
  }

  async function remove() {
    if (!confirm(`Remove "${product.name}"?`)) return;
    await deleteProduct(product._id);
    dispatch('deleted');
  }
</script>

<div class="card" class:hit={hitTarget}>
  <div class="card-header">
    <div>
      <h2>{product.name}</h2>
      <span class="source">{product.currentSource ?? 'not checked yet'}</span>
    </div>
    <div class="price-block">
      <div class="current-price" class:hit={hitTarget}>
        {formatPrice(product.currentPrice)}
      </div>
      <div class="target">target: {formatPrice(product.targetPrice)}</div>
    </div>
  </div>

  {#if product.priceHistory?.length > 1}
    <div class="history-preview">
      {#each product.priceHistory.slice(-7) as point}
        <div class="history-point" title={formatDate(point.checkedAt)}>
          <span class="dot" style="height: {Math.max(4, 40 - point.price / 20)}px"></span>
          <span class="history-price">{formatPrice(point.price)}</span>
        </div>
      {/each}
    </div>
  {/if}

  <div class="card-footer">
    <span class="last-checked">Checked: {formatDate(product.lastChecked)}</span>
    <button class="delete-btn" on:click={remove}>Remove</button>
  </div>
</div>

<style>
  .card {
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    padding: 1.25rem;
    background: white;
    transition: border-color 0.2s;
  }

  .card.hit {
    border-color: #22c55e;
    background: #f0fdf4;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.75rem;
  }

  h2 {
    margin: 0 0 0.25rem;
    font-size: 1.1rem;
  }

  .source {
    font-size: 0.8rem;
    color: #888;
    text-transform: capitalize;
  }

  .price-block {
    text-align: right;
  }

  .current-price {
    font-size: 1.5rem;
    font-weight: bold;
    color: #333;
  }

  .current-price.hit {
    color: #16a34a;
  }

  .target {
    font-size: 0.8rem;
    color: #888;
  }

  .history-preview {
    display: flex;
    align-items: flex-end;
    gap: 6px;
    margin: 0.75rem 0;
    padding: 0.5rem 0;
    border-top: 1px solid #f0f0f0;
  }

  .history-point {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
  }

  .dot {
    display: block;
    width: 6px;
    background: #94a3b8;
    border-radius: 3px;
    min-height: 4px;
  }

  .history-price {
    font-size: 0.65rem;
    color: #aaa;
  }

  .card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.5rem;
  }

  .last-checked {
    font-size: 0.75rem;
    color: #aaa;
  }

  .delete-btn {
    font-size: 0.75rem;
    padding: 0.25rem 0.5rem;
    border: 1px solid #fca5a5;
    border-radius: 4px;
    background: white;
    color: #ef4444;
    cursor: pointer;
  }
</style>
