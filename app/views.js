'use strict';

const SlipViews = (() => {
  const { money, discount, checkedAt } = PriceBook;
  const storeCount = count => count + (count === 1 ? ' store' : ' stores');
  const pathFor = (id, pocket) => (pocket ? '#/pocket/' : '#/deal/') + encodeURIComponent(id);

  function template(id) {
    return document.getElementById(id).content.firstElementChild.cloneNode(true);
  }

  function put(root, selector, text) {
    root.querySelector(selector).textContent = text;
  }

  function setTime(time, iso) {
    time.dateTime = iso;
    time.textContent = checkedAt(iso);
  }

  function priceOnIndex(row, offer, product) {
    const amount = cents => PriceBook.charge(cents, product.billing);
    put(row, '.row-price', amount(offer.price));
    const reference = row.querySelector('.reference');
    const hasReference = Number.isFinite(offer.reference) && offer.reference > 0;
    reference.textContent = hasReference ? 'Ref. ' + amount(offer.reference) : 'No reference listed';
    reference.title = hasReference
      ? offer.store + ' · ' + offer.basis + ' ' + money(offer.reference)
      : offer.store + ' lists no comparison price';
    const tag = row.querySelector('.discount-tag');
    const percent = discount(offer);
    if (percent > 0) {
      tag.textContent = percent + '% off';
      tag.title = offer.store + ' · ' + money(offer.reference - offer.price) + ' off its ' + offer.basis.toLowerCase() + ' price';
    } else if (offer.gift > 0) {
      tag.textContent = money(offer.gift) + ' card';
      tag.title = offer.store + ' gift card with ' + money(offer.price) + ' due at purchase';
    } else {
      tag.textContent = product.priceOnly ? 'Price only' : 'Listed price';
      tag.title = offer.store + ' · ' + money(offer.price) + ' cash price';
    }
    const time = row.querySelector('time');
    setTime(time, offer.checked);
    time.title = 'Quote checked at ' + offer.store + ' · ' + offer.checked;
  }

  function indexRow(match) {
    const { product, offers, tied } = match;
    const row = template('index-row-template');
    row.firstElementChild.dataset.product = product.id;
    row.querySelector('.art-tile').classList.add('tint-' + product.category.toLowerCase());
    row.querySelector('.art').classList.add('art-' + product.art);
    put(row, '.product-name', product.name);
    put(row, '.row-stores', tied.map(offer => offer.store).join(' · '));
    const available = product.offers.length;
    if (available > 1) {
      const label = offers.length === available ? storeCount(available) : offers.length + ' of ' + storeCount(available);
      put(row, '.store-count', ' / ' + label);
    }
    priceOnIndex(row, match.best, product);
    return row;
  }

  function sameQuotes(previous, next) {
    return Boolean(previous && next && previous.product === next.product &&
      previous.offers.length === next.offers.length &&
      previous.offers.every((offer, index) => offer === next.offers[index]));
  }

  // The model list keeps the links a keyboard or screen reader is using when
  // another tab clips a slip or the user returns to an unchanged filter.
  const indexEntries = new Map();
  function renderIndex(list, matches, selectedId, pocket) {
    const wanted = new Set(matches.map(match => match.product.id));
    for (const [id, entry] of indexEntries) {
      if (wanted.has(id)) continue;
      entry.row.remove();
      indexEntries.delete(id);
    }
    let position = list.firstElementChild;
    for (const match of matches) {
      const id = match.product.id;
      let entry = indexEntries.get(id);
      if (!entry || !sameQuotes(entry.match, match)) {
        const row = indexRow(match);
        if (entry) {
          if (position === entry.row) position = row;
          entry.row.replaceWith(row);
        }
        entry = { match, row };
        indexEntries.set(id, entry);
      }
      const link = entry.row.firstElementChild;
      link.href = pathFor(id, pocket);
      if (id === selectedId) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      entry.row.querySelector('.clip-flag').hidden = !SlipPocket.has(id);
      if (position !== entry.row) list.insertBefore(entry.row, position);
      position = entry.row.nextElementSibling;
    }
  }

  return { pathFor, renderIndex, template, put, setTime, storeCount, sameQuotes };
})();
