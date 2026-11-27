'use strict';

const SlipPocket = (() => {
  const prefix = 'friday-price-slip.v2.clip.';
  const known = new Set(window.FRIDAY_PRODUCTS.map(({ id }) => id));
  const saved = new Set();
  const visitOnly = new Map();
  let storage;

  function reflect(id, included) {
    if (included) saved.add(id);
    else saved.delete(id);
  }

  // A pending choice belongs to this tab. A later successful write to that
  // same key, here or in another tab, makes it durable again.
  function reconcile(id) {
    const onDisk = storage.getItem(prefix + id) === '1';
    if (visitOnly.get(id) === onDisk) visitOnly.delete(id);
    const included = visitOnly.get(id) ?? onDisk;
    const changed = included !== saved.has(id);
    reflect(id, included);
    return changed;
  }

  try {
    storage = window.localStorage;
    for (const id of known) reconcile(id);
  } catch {
    storage = null;
  }

  function toggle(id) {
    if (!known.has(id)) return false;
    const included = !saved.has(id);
    reflect(id, included);
    if (storage) {
      try {
        if (included) storage.setItem(prefix + id, '1');
        else storage.removeItem(prefix + id);
        visitOnly.delete(id);
        return included;
      } catch {
        // A full store can still remove a different, previously saved slip.
      }
    }
    visitOnly.set(id, included);
    return included;
  }

  window.addEventListener('storage', event => {
    if (!storage || event.storageArea !== storage) return;
    const key = event.key;
    if (key !== null && !key.startsWith(prefix)) return;
    const ids = key === null ? known : [key.slice(prefix.length)];
    let updated = false;
    try {
      for (const id of ids) {
        if (known.has(id) && reconcile(id)) updated = true;
      }
    } catch {
      // Keep the choices already available to this tab if a read fails.
    }
    if (updated) window.dispatchEvent(new Event('slippocketchange'));
  });

  return {
    toggle,
    has: id => saved.has(id),
    size: () => saved.size,
    persisted: id => Boolean(storage) && !visitOnly.has(id)
  };
})();
