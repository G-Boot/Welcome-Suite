// Stands in for the client in a normal browser. Open dist/index.html (Creator) or dist/welcome-designer.html,
// and paste in the console: this file, then welcome-host.js, and then for example
//   ftOpenRoomWelcome('room', '<b>Hello</b> $nick<br>See <a href="https://example.org">the rules</a>')
// Nothing is kept after a reload. File fields do nothing here: the client answers chooseFile with ftFileChosen.
(() => {
  let state = '', rooms = '';
  window.app = {
    loadState: () => state,
    saveState: (json) => { state = json; return true; },
    loadRooms: () => rooms,
    saveRooms: (json) => { rooms = json; return true; },
    welcomeNotRead: (nothing) => console.warn(nothing ? 'The welcome could not be opened' : 'Some pictures could not be opened'),
    applyWelcome: (html) => {
      if (window.ftReplacesOther('room', window.current || '') && !confirm('Replace a welcome that is not a design?')) return 'Not changed';
      window.current = html;
      window.ftWelcomeApplied('room', html);
      return '';
    },
    saveWelcome: (name, json) => { console.log(name, json); return true; },
    chooseFile: (accept) => console.log('choose a file', accept)
  };
  window.ftBridgeReady();
  window.ftConfigure({ room: 'room', roomTheme: 'fxPro' });
})();
