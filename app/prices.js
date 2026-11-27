'use strict';

// Work in integer cents. Gift cards never reduce a shop's cash price.
const PriceBook = (() => {
  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'America/New_York' });
  const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'America/New_York' });
  const money = cents => currency.format(cents / 100);
  const charge = (cents, billing) => money(cents) + (billing === 'year' ? '/yr' : billing === 'month' ? '/mo' : '');
  const giftAdjustedCost = (offer, percent) => offer.price - Math.round(offer.gift * percent / 100);
  const discount = offer => offer.reference ? Math.round((offer.reference - offer.price) * 100 / offer.reference) : null;
  const checkedAt = iso => {
    const instant = new Date(iso);
    return date.format(instant) + ' · ' + time.format(instant) + ' ET';
  };
  const searchable = text => text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

  function matchesSearch(product, query) {
    const words = searchable(query).split(/\s+/).filter(Boolean);
    const terms = searchable([product.name, product.variant, product.code, product.category, ...product.offers.map(o => o.store)].join(' '));
    const compact = terms.replaceAll(' ', '');
    return words.every(word => terms.includes(word) || compact.includes(word));
  }

  function compareOffers(offers) {
    const sorted = [...offers].sort((a, b) => a.price - b.price);
    const best = sorted[0];
    return { offers: sorted, best, tied: sorted.filter(offer => offer.price === best.price) };
  }

  function searchProducts(products, filters) {
    const matches = [];
    for (const product of products) {
      if (filters.category && product.category !== filters.category) continue;
      if (!matchesSearch(product, filters.search)) continue;
      const included = product.offers.filter(offer => (
        (!filters.merchant || offer.store === filters.merchant) &&
        (!filters.discount || discount(offer) >= Number(filters.discount))
      ));
      if (included.length) matches.push({ product, ...compareOffers(included) });
    }
    const featured = ['airpods-pro-3', 'keychron-k10-he', 'macbook-air-m5-midnight', 'typingmind-premium', 'purevoltage-bolt-16', 'sony-wh-1000xm6'];
    const featureRank = match => {
      const position = featured.indexOf(match.product.id);
      return position === -1 ? featured.length : position;
    };
    const ordering = {
      featured: (a, b) => featureRank(a) - featureRank(b),
      price: (a, b) => a.best.price - b.best.price,
      saving: (a, b) => (discount(b.best) ?? 0) - (discount(a.best) ?? 0),
      stores: (a, b) => b.offers.length - a.offers.length
    };
    if (ordering[filters.sort]) matches.sort(ordering[filters.sort]);
    return matches;
  }
  return { money, charge, discount, checkedAt, giftAdjustedCost, searchProducts };
})();
