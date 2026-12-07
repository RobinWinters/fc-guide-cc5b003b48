'use strict';
(function () {
  const NAME = 'live-fit-fc-db';
  const VERSION = 1;
  const stores = {
    clients: null,
    consultations: 'clientId',
    sessions: 'clientId',
    plans: 'clientId',
    followups: 'clientId',
    outbox: 'status'
  };

  function open() {
    if (!('indexedDB' in window) || !window.indexedDB) return Promise.resolve(null);
    return new Promise(resolve => {
      let request;
      try { request = indexedDB.open(NAME, VERSION); } catch (error) { resolve(null); return; }
      request.onupgradeneeded = () => {
        const db = request.result;
        for (const [store, index] of Object.entries(stores)) {
          const objectStore = db.objectStoreNames.contains(store)
            ? request.transaction.objectStore(store)
            : db.createObjectStore(store, {keyPath: 'id'});
          if (index && !objectStore.indexNames.contains(index)) objectStore.createIndex(index, index, {unique: false});
        }
      };
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => db.close();
        resolve(db);
      };
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    });
  }

  const dbPromise = open();
  const ready = dbPromise.then(Boolean).catch(() => false);

  function transaction(store, mode, operation) {
    return dbPromise.then(db => {
      if (!db) throw Error('IndexedDB unavailable');
      return new Promise((resolve, reject) => {
        let request;
        try {
          const tx = db.transaction(store, mode);
          request = operation(tx.objectStore(store));
          tx.oncomplete = () => resolve(request && 'result' in request ? request.result : undefined);
          tx.onerror = () => reject(tx.error || Error('IndexedDB transaction failed'));
          tx.onabort = () => reject(tx.error || Error('IndexedDB transaction aborted'));
        } catch (error) { reject(error); }
      });
    });
  }
  function id() { return crypto.randomUUID(); }
  async function put(store, object) {
    const record = {...object};
    if (!record.id) record.id = id();
    await transaction(store, 'readwrite', objectStore => objectStore.put(record));
    return record;
  }
  function get(store, key) { return transaction(store, 'readonly', objectStore => objectStore.get(key)); }
  function all(store) { return transaction(store, 'readonly', objectStore => objectStore.getAll()); }
  function byClient(store, clientId) { return transaction(store, 'readonly', objectStore => objectStore.index('clientId').getAll(clientId)); }
  function remove(store, key) { return transaction(store, 'readwrite', objectStore => objectStore.delete(key)); }
  function queuedOutbox() { return transaction('outbox', 'readonly', objectStore => objectStore.index('status').getAll('queued')); }

  window.FCDB = {ready, put, get, all, byClient, remove, queuedOutbox};
}());
