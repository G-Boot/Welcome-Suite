'use strict';
// The old combined app used one browser key and one desktop bridge. Read
// that snapshot as a fallback, leaving it intact for the other app to import.
function workspaceState(app) {
  if (!['creator','designer'].includes(app)) throw Error('Unknown welcome application');
  const key = 'filetopia-welcome-' + app + '-v1';
  const legacy = 'filetopia-welcome-studio-v1';
  const readHost = host => JSON.parse(String(host.loadState?.() || '{}')) || {};
  return {
    key,
    read(storage) {
      return storage.getItem(key) ?? storage.getItem(legacy);
    },
    fromHost(host) {
      const shared = readHost(host);
      const data = shared.workspaces?.[app] ?? shared;
      return data.drafts || data.defaults ? JSON.stringify(data) : null;
    },
    write(state, host, storage) {
      if (typeof host?.saveState !== 'function') {
        storage.setItem(key, JSON.stringify(state));
        return;
      }
      // A host can serve both WebViews from one state file. Read the other
      // workspace at save time so an open editor can't write back a stale copy.
      const shared = readHost(host);
      shared.workspaces = {...shared.workspaces, [app]: state};
      if (!host.saveState(JSON.stringify(shared))) throw Error('Could not save desktop state');
    }
  };
}
if (typeof module !== 'undefined') module.exports = workspaceState;
