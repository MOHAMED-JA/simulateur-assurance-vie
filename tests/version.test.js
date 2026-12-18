'use strict';
/* La version du service worker et les « ?v= » des fichiers de index.html doivent concorder */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

test('les fichiers CSS et JS de la page portent le numéro de version du service worker', () => {
  const racine = path.join(__dirname, '..');
  const sw = fs.readFileSync(path.join(racine, 'sw.js'), 'utf8');
  const html = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
  const version = (sw.match(/var VERSION = 'simulateur-av-v(\d+)'/) || [])[1];
  assert.ok(version, 'VERSION introuvable dans sw.js');
  const locaux = [...html.matchAll(/(?:href|src)="((?:assets|js)\/[^"]+\.(?:css|js)(?:\?[^"]*)?)"/g)].map((m) => m[1]);
  assert.ok(locaux.length > 20);
  const fautifs = locaux.filter((u) => !u.endsWith('?v=' + version));
  assert.deepStrictEqual(fautifs, [], 'fichiers sans ?v=' + version);
});
