import axios from 'axios';

const BASE_URL = 'https://api.rainforestapi.com/request';

/**
 * Search for a product and return the Buy Box price.
 * @param {string} searchTerm
 * @param {string} retailer - 'amazon', 'bestbuy', 'target', etc.
 */
export async function searchBuyBoxPrice(searchTerm, retailer = 'amazon') {
  const params = {
    api_key: process.env.RAINFOREST_API_KEY,
    type: 'search',
    amazon_domain: retailer === 'amazon' ? 'amazon.com' : undefined,
    retailer: retailer !== 'amazon' ? retailer : undefined,
    search_term: searchTerm,
  };

  const { data } = await axios.get(BASE_URL, { params });
  const topResult = data.search_results?.[0];
  if (!topResult) return null;

  return {
    price: topResult.price?.value ?? topResult.buybox_winner?.price?.value ?? null,
    url: topResult.link,
    asin: topResult.asin,
    title: topResult.title,
    source: retailer,
  };
}

/**
 * Fetch Buy Box price for a known ASIN.
 */
export async function fetchAsinPrice(asin, retailer = 'amazon') {
  const params = {
    api_key: process.env.RAINFOREST_API_KEY,
    type: 'product',
    asin,
    amazon_domain: 'amazon.com',
  };

  const { data } = await axios.get(BASE_URL, { params });
  const product = data.product;
  if (!product) return null;

  return {
    price: product.buybox_winner?.price?.value ?? null,
    url: product.link,
    asin: product.asin,
    title: product.title,
    source: retailer,
  };
}
