// app/lib/store.js

const globalStore = globalThis.__PASTEBIN_STORE__ || {
  pastes: new Map(),
};

globalThis.__PASTEBIN_STORE__ = globalStore;

export function savePaste(id, content) {
  globalStore.pastes.set(id, {
    content,
    createdAt: Date.now(),
  });
}

export function getPaste(id) {
  return globalStore.pastes.get(id);
}
