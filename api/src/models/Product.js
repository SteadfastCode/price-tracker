import mongoose from 'mongoose';

const pricePointSchema = new mongoose.Schema({
  price: Number,
  source: String,       // 'amazon', 'slickdeals', 'bestbuy', etc.
  url: String,
  checkedAt: { type: Date, default: Date.now },
});

const sourceSchema = new mongoose.Schema({
  type: { type: String, enum: ['rainforest', 'slickdeals'], required: true },
  // rainforest: ASIN or search term
  asin: String,
  searchTerm: String,
  retailer: { type: String, default: 'amazon' }, // for rainforest multi-retailer
  // slickdeals: RSS keyword
  keyword: String,
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  targetPrice: { type: Number, required: true },
  percentDropAlert: Number,         // optional: alert on X% drop from last seen
  sources: [sourceSchema],
  priceHistory: [pricePointSchema],
  currentPrice: Number,
  currentSource: String,
  lastChecked: Date,
  alertSent: { type: Boolean, default: false },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Product', productSchema);
