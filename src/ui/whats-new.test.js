// The version line and the "What's new" panel, with the real package.json and CHANGELOG.md.
// Nothing here names a version: the expected values are read from the two files.

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import './whats-new.js';

// Paths from the project root, where npm runs the tests.
const read = (path) => readFileSync(resolve(process.cwd(), path), 'utf8');

const pkg = JSON.parse(read('package.json'));
// The newest version is the first "## x.y.z - date" heading of the changelog.
const topVersion = /^## (\d+\.\d+\.\d+) - \d{4}-\d{2}-\d{2}$/m.exec(read('CHANGELOG.md'))[1];

describe('<hub-changelog> in the game', () => {
    let line;

    beforeEach(() => {
        // The element fetches src="CHANGELOG.md" relative to the page: serve the real file for that URL.
        vi.stubGlobal('fetch', async (url) => new Response(read(String(url)), { status: 200 }));
        document.body.innerHTML = '<div id="menu"><hub-changelog id="app-version" app-id="tetris-js" src="CHANGELOG.md"></hub-changelog></div>';
        line = document.getElementById('app-version');
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        document.body.innerHTML = '';
        document.documentElement.classList.remove('hub-changelog-open');
        localStorage.clear();
    });

    it('is defined once, by the game module', () => {
        expect(customElements.get('hub-changelog')).toBeDefined();
    });

    it('shows the version of package.json, when the attribute arrives after the element', () => {
        line.setAttribute('version', pkg.version);
        expect(line.querySelector('.hub-changelog-text').textContent).toContain(pkg.version);
    });

    it('opens with the newest entry of CHANGELOG.md, and Escape closes it with the focus back on the line', async () => {
        line.setAttribute('version', pkg.version);
        line.querySelector('.hub-changelog-line').click();

        await vi.waitFor(() => expect(document.querySelector('.hub-changelog-heading')).not.toBeNull());
        expect(document.querySelector('.hub-changelog-panel')).not.toBeNull();
        expect(document.querySelector('.hub-changelog-heading').textContent).toContain(topVersion);
        expect(document.documentElement.classList.contains('hub-changelog-open')).toBe(true);

        document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));

        expect(document.querySelector('.hub-changelog-panel')).toBeNull();
        expect(document.documentElement.classList.contains('hub-changelog-open')).toBe(false);
        expect(document.activeElement).toBe(line.querySelector('.hub-changelog-line'));
    });
});
