import Parser from 'rss-parser';

const parser = new Parser();

/**
 * Search SlickDeals RSS for the lowest-priced deal matching a keyword.
 * Returns null if no deals found.
 */
export async function searchSlickDeals(keyword) {
  const encoded = encodeURIComponent(keyword);
  const url = `https://slickdeals.net/newsearch.php?mode=frontpage&searcharea=deals&q=${encoded}&rss=1`;

  const feed = await parser.parseURL(url);
  if (!feed.items?.length) return null;

  // Parse price from title — SlickDeals titles typically include "$X" or "X% off"
  const pricePattern = /\$(\d+(?:\.\d{2})?)/;
  let lowestPrice = null;
  let lowestItem = null;

  for (const item of feed.items) {
    const match = item.title?.match(pricePattern);
    if (match) {
      const price = parseFloat(match[1]);
      if (lowestPrice === null || price < lowestPrice) {
        lowestPrice = price;
        lowestItem = item;
      }
    }
  }

  if (!lowestItem) return null;

  return {
    price: lowestPrice,
    url: lowestItem.link,
    title: lowestItem.title,
    source: 'slickdeals',
  };
}
