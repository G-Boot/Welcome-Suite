const {test} = require('node:test');
const assert = require('node:assert/strict');
const W = require('../src/creator/templates.js');

test('Wrapping mixed words keeps emoji and Indic joiners intact beside Arabic and Syriac', () => {
  const t = W.templates.find(t => t.id === 'garden');
  for (const script of ['مرحبا','ܫܠܡܐ','می\u200cروم']) {
    for (const glyph of ['👩🏽‍💻','👨‍👩‍👧‍👦','क्‍ष']) {
      const body = script.repeat(4) + glyph + script.repeat(4) + '$nick' + 'W'.repeat(80);
      const draft = {...W.newDraft(t),body};
      for (const [html,expected] of [[W.generate(t,draft),body],[W.generateChat(t,draft),body.replace('$nick','Guest')]]) {
        assert.ok(html.includes(glyph),glyph);
        assert.ok(html.includes(script.repeat(4)));
        assert.ok(html.replaceAll('\u200b','').includes(expected));
        assert.ok(!html.includes('W'.repeat(80)));
      }
    }
  }
});
