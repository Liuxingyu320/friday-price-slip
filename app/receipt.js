'use strict';

const SlipReceipt = (() => {
  const { template, put, setTime, storeCount, sameQuotes } = SlipViews;
  const { discount, money, giftAdjustedCost } = PriceBook;
  let active;
  let paper;

  function makePaper(product) {
    const page = template('receipt-template');
    put(page, '#slip-title', product.name);
    put(page, '.slip-category', product.category);
    put(page, '.model-code', product.code);
    const prefix = product.billing || product.license ? '' : 'New · ';
    put(page, '.variant', prefix + product.variant);
    if (product.terms) {
      const terms = page.querySelector('.billing-terms');
      terms.hidden = false;
      terms.textContent = product.terms;
    }
    if (product.sourceUrl) {
      const attribution = page.querySelector('.published-source');
      attribution.hidden = false;
      const link = attribution.querySelector('a');
      link.href = product.sourceUrl;
      link.textContent = product.priceSource;
    }
    page.querySelector('.plate .art').classList.add('art-' + product.art);
    if (!product.offers.some(offer => offer.gift > 0)) page.querySelector('.gift-tool').remove();
    return page;
  }

  function markClipped(product) {
    const clip = paper.querySelector('#clip');
    const pressed = String(SlipPocket.has(product.id));
    if (clip.getAttribute('aria-pressed') === pressed) return;
    const saved = pressed === 'true';
    clip.setAttribute('aria-pressed', pressed);
    clip.setAttribute('aria-label', (saved ? 'Unclip ' : 'Clip ') + product.name);
    put(clip, '[aria-hidden]', saved ? '✓' : '✂︎');
    put(clip, '.clip-label', saved ? 'Clipped' : 'Clip slip');
  }

  function quoteAmounts(offer, billing) {
    const hasReference = Number.isFinite(offer.reference) && offer.reference > 0;
    const reduced = hasReference && offer.price < offer.reference;
    const cash = PriceBook.charge(offer.price, billing);
    const reference = hasReference ? PriceBook.charge(offer.reference, billing) : 'Not listed';
    const percentage = reduced ? discount(offer) + '% off' : '';
    const saving = reduced ? money(offer.reference - offer.price) + ' (' + percentage + ')' :
      (hasReference ? 'No cash discount' : 'Not listed');
    const giftCard = offer.gift ? money(offer.gift) : '';
    const caption = giftCard ? '+ ' + giftCard + ' Apple Gift Card' :
      (reduced ? offer.basis + ' ' + reference + ' · ' + percentage : 'Listed price');
    return { cash, referenceLabel: hasReference ? offer.basis : 'Reference price', reference, saving, giftCard, caption };
  }

  function storeComparison(offer, amounts, match) {
    const item = template('offer-row-template');
    item.firstElementChild.href = offer.url;
    put(item, '.offer-shop', offer.store);
    put(item, '.offer-numbers b', amounts.cash);
    put(item, '.offer-numbers > span', amounts.caption);
    put(item, '.visually-hidden', 'Open ' + offer.store + ' in a new tab');
    const difference = item.querySelector('.difference');
    if (match.offers.length === 1) {
      difference.remove();
    } else {
      const extra = offer.price - match.best.price;
      difference.classList.add(extra === 0 ? 'at-low' : 'above-low');
      difference.textContent = extra === 0 ? (match.tied.length > 1 ? 'Tied low' : 'Lowest') : '+' + money(extra);
    }
    return item;
  }

  function storeSource(offer, amounts) {
    const item = template('source-quote-template');
    const source = item.querySelector('a');
    source.href = offer.url;
    source.textContent = offer.store + ' ↗';
    source.setAttribute('aria-label', 'Open the checked quote at ' + offer.store + ' in a new tab');
    setTime(item.querySelector('time'), offer.checked);
    put(item, '.source-cash', amounts.cash);
    put(item, '.reference-label', amounts.referenceLabel);
    put(item, '.source-reference', amounts.reference);
    put(item, '.source-saving', amounts.saving);
    if (amounts.giftCard) put(item, '.source-card dd', amounts.giftCard);
    else item.querySelector('.source-card').remove();
    return item;
  }

  function quoteTables(match) {
    const rows = document.createDocumentFragment();
    const sources = document.createDocumentFragment();
    for (const offer of match.offers) {
      const amounts = quoteAmounts(offer, match.product.billing);
      rows.append(storeComparison(offer, amounts, match));
      sources.append(storeSource(offer, amounts));
    }
    paper.querySelector('.offers').replaceChildren(rows);
    paper.querySelector('.sources').replaceChildren(sources);
    const single = match.offers.length === 1;
    paper.querySelector('.offer-table').classList.toggle('single', single);
    paper.querySelector('.difference-title').hidden = single;
    const billing = match.product.billing;
    const label = billing === 'year' ? 'Annual charge' : billing === 'month' ? 'Monthly charge' : (single ? 'Cash price' : 'Lowest cash price');
    put(paper, '.price-label', label);
    put(paper, '.big-price', money(match.best.price));
  }

  function priceNotes({ product, offers, tied, best }) {
    const filtered = offers.length < product.offers.length;
    const more = paper.querySelector('.all-offers');
    more.hidden = !filtered;
    if (filtered) more.textContent = 'See all ' + storeCount(product.offers.length) + ' for this model →';
    let verdict = 'Single-store quote from ' + best.store;
    if (tied.length > 1) verdict = tied.map(offer => offer.store).join(' & ') + ' tie for lowest';
    else if (offers.length > 1) verdict = 'Lowest at ' + best.store + ' · ' + storeCount(offers.length) + ' checked';
    else if (filtered) verdict = 'Only offer matching your filters';
    put(paper, '.lead-copy p', verdict);

    const higher = offers.find(offer => offer.price > best.price);
    let explanation = '';
    if (higher) explanation = money(higher.price - best.price) + ' less upfront than ' + higher.store + ' for the same configuration.';
    else if (tied.length > 1) explanation = 'All listed stores show the same cash price.';
    else if (best.reference > best.price) explanation = best.store + ' lists ' + money(best.reference - best.price) + ' off its ' + money(best.reference) + ' reference price.';
    const note = paper.querySelector('.price-note');
    note.hidden = !explanation;
    note.textContent = explanation;
    const latest = offers.reduce((last, offer) => last > offer.checked ? last : offer.checked, best.checked);
    setTime(paper.querySelector('.receipt-foot time'), latest);
  }

  function setGiftValue(percent) {
    const offers = active?.offers || [];
    const gift = offers.find(offer => offer.gift > 0);
    if (!gift) return;
    const range = paper.querySelector('#gift-range');
    range.value = String(percent);
    range.setAttribute('aria-valuetext', percent + '% of the gift card');
    put(paper, '#gift-value', percent + '%');
    const effective = giftAdjustedCost(gift, percent);
    put(paper, '#gift-result strong', money(effective));
    const alternative = offers.find(offer => offer.store !== gift.store);
    let caption = 'Cash due at ' + gift.store + ' ' + money(gift.price) + '.';
    if (alternative) {
      const delta = effective - alternative.price;
      caption = delta === 0 ? 'Ties ' + alternative.store + '’s cash price.' :
        money(Math.abs(delta)) + (delta > 0 ? ' above ' : ' below ') + alternative.store + '’s cash price.';
    }
    put(paper, '#gift-result small', caption);
  }

  // Keep native disclosures and the slider mounted while this model is open.
  // A store filter changes the quotes on the paper, not the reader's place.
  function show(container, next, percent) {
    if (!next) {
      container.replaceChildren();
      active = paper = null;
      return;
    }
    const changed = !sameQuotes(active, next);
    if (active?.product !== next.product) {
      paper = makePaper(next.product);
      container.replaceChildren(paper);
    }
    active = next;
    markClipped(next.product);
    if (!changed) return;
    quoteTables(next);
    priceNotes(next);
    const card = next.offers.find(offer => offer.gift > 0);
    const tool = paper.querySelector('.gift-tool');
    if (!tool) return;
    tool.hidden = !card;
    if (card) {
      put(tool, 'summary span', money(card.gift) + ' card');
      setGiftValue(percent);
    }
  }

  return { show, setGiftValue };
})();
