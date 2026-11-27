'use strict';

(() => {
  const byId = id => document.getElementById(id);
  const products = window.FRIDAY_PRODUCTS;
  const search = byId('search');
  const category = byId('category');
  const merchant = byId('merchant');
  const discount = byId('discount');
  const sort = byId('sort');
  const rows = byId('products');
  const pane = byId('slip');
  const narrow = matchMedia('(max-width: 760px)');
  const selected = { catalogue: '', pocket: '' };
  const listScroll = { catalogue: 0, pocket: 0 };
  let scope = 'catalogue';
  let mobileDetail = false;
  let multiOnly = false;
  let giftPercent = 100;
  let active;
  let noticeTimer;
  let chipSelection;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  function addChoices(select, values) {
    for (const value of [...new Set(values)].sort()) select.add(new Option(value, value));
  }
  addChoices(category, products.map(product => product.category));
  addChoices(merchant, products.flatMap(product => product.offers.map(offer => offer.store)));

  const listPath = section => section === 'pocket' ? '#/pocket' : '#/';
  function readRoute() {
    const parts = location.hash.slice(2).split('/');
    const pocket = parts[0] === 'pocket';
    return { scope: pocket ? 'pocket' : 'catalogue', id: pocket || parts[0] === 'deal' ? (parts[1] || '') : '' };
  }
  function filters(pocket) {
    return { search: pocket ? '' : search.value, category: pocket ? '' : category.value, merchant: pocket ? '' : merchant.value,
      discount: pocket ? '' : discount.value, sort: sort.value };
  }
  function filterChips(current, pocket) {
    const area = byId('active-filters');
    const chosen = [
      ['search', current.search.trim()],
      ['category', current.category],
      ['merchant', current.merchant],
      ['discount', current.discount && current.discount + '%+ off']
    ].filter(([, label]) => label);
    area.hidden = pocket || chosen.length === 0;
    const key = JSON.stringify([chosen, multiOnly]);
    if (key === chipSelection) return;
    chipSelection = key;
    const buttons = chosen.map(([field, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.remove = field;
      button.setAttribute('aria-label', 'Remove filter ' + label);
      button.textContent = label + ' ×';
      return button;
    });
    if (chosen.length && chosen.length + Number(multiOnly) > 1) {
      const clear = document.createElement('button');
      clear.type = 'button';
      clear.className = 'clear-all';
      clear.dataset.clear = 'all';
      clear.textContent = 'Clear all';
      buttons.push(clear);
    }
    area.replaceChildren(...buttons);
  }
  function setEmpty(pocket) {
    byId('empty-title').textContent = pocket ? 'Your slip pocket is empty' : 'No matching products';
    byId('empty-copy').textContent = pocket ? 'Choose “Clip slip” on a price slip to keep it here.' : 'Try a shorter model name or clear your filters.';
    byId('empty-action').textContent = pocket ? 'Browse the product index' : 'Clear filters';
  }
  function focusListItem() {
    const target = rows.querySelector('[aria-current]') || byId('empty-action');
    target.focus({ preventScroll: true });
  }

  function showIndexControls(pocket, count) {
    const saved = SlipPocket.size();
    const noun = pocket ? 'clipped slip' : 'product';
    const heading = pocket ? 'Slip pocket' : 'Product index';
    byId('filters').hidden = pocket;
    byId('index-heading').textContent = heading;
    byId('count').textContent = count + ' ' + noun + (count === 1 ? '' : 's');
    byId('multi').hidden = pocket;
    byId('multi').setAttribute('aria-pressed', String(multiOnly));
    const pocketButton = byId('pocket');
    pocketButton.setAttribute('aria-pressed', String(pocket));
    const action = pocket ? 'Return to the product index' : 'Open slip pocket';
    pocketButton.setAttribute('aria-label', action + ', ' + saved + ' clipped');
    const buttonText = narrow.matches ? ['Pocket', 'All deals'] : ['Slip pocket', 'All products'];
    byId('pocket-label').textContent = buttonText[pocket ? 1 : 0];
    byId('pocket-count').hidden = pocket;
    byId('pocket-count').textContent = saved;
    byId('empty').hidden = count > 0;
    if (count === 0) setEmpty(pocket);
    rows.hidden = count === 0;
    byId('slip-column').hidden = count === 0;
    byId('back').textContent = pocket ? '← Slip pocket' : '← All products';
    byId('back').href = listPath(scope);
  }

  function display() {
    const route = readRoute();
    const pocket = route.scope === 'pocket';
    const selection = filters(pocket);
    const eligible = pocket ? products.filter(p => SlipPocket.has(p.id))
      : (multiOnly ? products.filter(p => p.offers.length > 1) : products);
    const matches = PriceBook.searchProducts(eligible, selection);
    const linked = matches.find(item => item.product.id === route.id);
    const remembered = selected[route.scope];
    const next = linked || matches.find(item => item.product.id === remembered) || matches[0];
    const nextDetail = narrow.matches && Boolean(linked);
    const enteringDetail = nextDetail && (!mobileDetail || route.scope !== scope || active?.product !== next?.product);
    const returningToList = !nextDetail && mobileDetail && route.scope === scope && narrow.matches;
    const reading = pane.contains(document.activeElement) || rows.contains(document.activeElement);
    if (route.id && !linked) history.replaceState(null, '', listPath(route.scope));
    scope = route.scope;
    mobileDetail = nextDetail;
    selected[scope] = next?.product.id || '';
    const title = linked ? linked.product.name : (pocket ? 'Slip pocket' : 'Black Friday deals');
    document.title = title + ' · Friday Price Slip';
    document.body.dataset.page = nextDetail ? 'detail' : 'list';
    document.body.dataset.scope = scope;
    showIndexControls(pocket, matches.length);
    filterChips(selection, pocket);
    SlipViews.renderIndex(rows, matches, selected[scope], pocket);
    SlipReceipt.show(pane, next, giftPercent);
    active = next;
    if (enteringDetail) {
      byId('slip-title').focus({ preventScroll: true });
      window.scrollTo(0, 0);
    } else if (returningToList) {
      focusListItem();
      window.scrollTo(0, listScroll[scope]);
    } else if (reading && document.activeElement === document.body) {
      if (nextDetail) byId('slip-title').focus({ preventScroll: true });
      else focusListItem();
    }
    window.__shotReady = true;
  }

  function openProduct(id) {
    if (!mobileDetail) listScroll[scope] = window.scrollY;
    const from = readRoute();
    if (from.id !== id) history.pushState({ fromList: !from.id }, '', SlipViews.pathFor(id, scope === 'pocket'));
    display();
    if (!narrow.matches) rows.querySelector('[aria-current]')?.focus({preventScroll: true});
  }
  function showCollection(next) {
    if (!mobileDetail) listScroll[scope] = window.scrollY;
    history.pushState(null, '', listPath(next));
    display();
    byId('index-heading').focus({ preventScroll: true });
    window.scrollTo(0, listScroll[next]);
  }
  function clearFilters(all) {
    if (all) { search.value = ''; category.value = ''; multiOnly = false; }
    merchant.value = '';
    discount.value = '';
    display();
  }
  function notify(message) {
    clearTimeout(noticeTimer);
    byId('notice').textContent = message;
    noticeTimer = setTimeout(() => { byId('notice').textContent = ''; }, 2500);
  }
  function sendStubToPocket(from, amount) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
    const pocket = byId('pocket').getBoundingClientRect();
    if (pocket.top < 0 || pocket.bottom > innerHeight || from.top < 0 || from.bottom > innerHeight) return;
    const stub = document.createElement('span');
    stub.className = 'flying-slip';
    stub.setAttribute('aria-hidden', 'true');
    stub.textContent = PriceBook.money(amount);
    document.body.append(stub);
    const position = (rect, scale, tilt) => `translate(${rect.left + rect.width / 2}px, ${rect.top + rect.height / 2}px) translate(-50%, -50%) rotate(${tilt}deg) scale(${scale})`;
    const animation = stub.animate([
      { transform: position(from, 1, -7), opacity: 1 },
      { transform: position(pocket, .4, 7), opacity: 0 }
    ], { duration: 380, easing: 'cubic-bezier(.35,.08,.32,1)', fill: 'both' });
    animation.onfinish = animation.oncancel = () => stub.remove();
  }
  function clipActive() {
    if (!active) return;
    const { id, name } = active.product;
    const from = byId('clip').getBoundingClientRect();
    const amount = active.best.price;
    const added = SlipPocket.toggle(id);
    display();
    if (active?.product.id === id) {
      byId('clip').focus({preventScroll: true});
    } else if (!mobileDetail) {
      (rows.querySelector('[aria-current]') || byId('empty-action')).focus({preventScroll: true});
    }
    if (added) sendStubToPocket(from, amount);
    notify(added ? name + (SlipPocket.persisted(id) ? ' clipped to your pocket.' : ' clipped for this visit.') : name + ' removed from your pocket.');
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('a, button');
    if (!target || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (target.dataset.product) { event.preventDefault(); openProduct(target.dataset.product); return; }
    if (target.classList.contains('skip-link')) {
      event.preventDefault();
      (mobileDetail ? byId('slip-title') : byId('results')).focus();
      return;
    }
    switch (target.id) {
      case 'clip': clipActive(); return;
      case 'pocket': showCollection(scope === 'pocket' ? 'catalogue' : 'pocket'); return;
      case 'multi': multiOnly = !multiOnly; display(); return;
      case 'empty-action': if (scope === 'pocket') showCollection('catalogue'); else clearFilters(true); return;
      case 'back':
        event.preventDefault();
        if (history.state?.fromList) history.back();
        else { history.replaceState(null, '', listPath(scope)); display(); }
        return;
      case 'home':
        event.preventDefault();
        selected.catalogue = ''; listScroll.catalogue = 0; sort.value = 'featured';
        history.replaceState(null, '', '#/'); clearFilters(true); window.scrollTo(0, 0); return;
    }
    if (target.dataset.clear) clearFilters(target.dataset.clear === 'all');
    if (target.dataset.remove) {
      const field = byId(target.dataset.remove);
      field.value = '';
      display();
      field.focus();
    }
  });
  search.addEventListener('input', display);
  for (const field of [category, merchant, discount, sort]) field.addEventListener('change', display);
  byId('filters').addEventListener('submit', event => { event.preventDefault(); search.blur(); display(); });
  pane.addEventListener('input', event => {
    if (event.target.id !== 'gift-range' || !active) return;
    giftPercent = Number(event.target.value);
    SlipReceipt.setGiftValue(giftPercent);
  });
  window.addEventListener('hashchange', display);
  window.addEventListener('slippocketchange', display);
  narrow.addEventListener('change', display);
  display();
})();
