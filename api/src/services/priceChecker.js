import Product from '../models/Product.js';
import { fetchAsinPrice, searchBuyBoxPrice } from './sources/rainforest.js';
import { searchSlickDeals } from './sources/slickdeals.js';
import { sendPriceAlert } from './mailer.js';

async function checkSource(source) {
  if (source.type === 'rainforest') {
    if (source.asin) {
      return fetchAsinPrice(source.asin, source.retailer);
    } else if (source.searchTerm) {
      return searchBuyBoxPrice(source.searchTerm, source.retailer);
    }
  }
  if (source.type === 'slickdeals') {
    return searchSlickDeals(source.keyword);
  }
  return null;
}

export async function checkAllProducts() {
  const products = await Product.find({ active: true });
  console.log(`Checking prices for ${products.length} products...`);

  for (const product of products) {
    let lowestResult = null;

    for (const source of product.sources) {
      try {
        const result = await checkSource(source);
        if (result?.price && (!lowestResult || result.price < lowestResult.price)) {
          lowestResult = result;
        }
      } catch (err) {
        console.error(`Source check failed for ${product.name} (${source.type}):`, err.message);
      }
    }

    if (!lowestResult) continue;

    const { price, source, url } = lowestResult;
    const previousPrice = product.currentPrice;

    product.currentPrice = price;
    product.currentSource = source;
    product.lastChecked = new Date();
    product.priceHistory.push({ price, source, url });

    // Check target price alert
    const hitTarget = price <= product.targetPrice;

    // Check percentage drop alert
    const hitPercentDrop =
      product.percentDropAlert &&
      previousPrice &&
      ((previousPrice - price) / previousPrice) * 100 >= product.percentDropAlert;

    if ((hitTarget || hitPercentDrop) && !product.alertSent) {
      await sendPriceAlert(product, lowestResult);
      product.alertSent = true;
    }

    // Reset alertSent if price goes back up above target (so we alert again on next drop)
    if (price > product.targetPrice && product.alertSent) {
      product.alertSent = false;
    }

    await product.save();
    console.log(`${product.name}: $${price} (${source})`);
  }
}
