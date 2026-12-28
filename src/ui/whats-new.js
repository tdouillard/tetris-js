// Registers <hub-changelog>: the version line at the bottom of the start screen and its "What's new" panel.
// The element is a copy of the Hub kit's (vendor/hub-kit/, not edited by hand). It is an ES module, so this file is
// loaded with <script type="module"> in index.html; the game's classic scripts do not need it.

import { HubChangelog } from '../../vendor/hub-kit/elements/changelog.js';

if (!customElements.get('hub-changelog')) {
    customElements.define('hub-changelog', HubChangelog);
}
