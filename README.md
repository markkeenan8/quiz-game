# Kop IQ
Run node server.js with Node 24, then visit http://localhost:3000. SQLite stores guest state in quiz.db. Keep this file private. Run node export.js to generate the browser-only KopIQ.html edition. It includes the answers and saves locally.

Edit game.js to expand the 14-question rotation. Each entry contains topic, prompt, then 1x, 2x and 3x groups separated internally by pipes, with aliases after colons. Avoid changing the order during a live round. This is a prototype, without account recovery, admin tools, rate limits or leagues.
