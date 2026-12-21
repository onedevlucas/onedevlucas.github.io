# Admin game

The button in Settings requests the game with the in-memory Operations Control session. The Worker checks the session through its service binding before returning the board. The iframe runs with an opaque origin.

To update the game, copy the standalone game HTML to `private-board.html` in this folder, then deploy this folder's Wrangler config using the signed-in BORail Cloudflare account. The HTML is a private text module in the Worker bundle and is excluded from Git. Keep the game and its assets out of GitHub Pages.
