# Ludo Crown
Arabic-first original Ludo game. TypeScript + React + Next.js, local multiplayer (same device) and three bot difficulty settings. Classic, quick, master, team rules, local persistence, cryptographic dice. No accounts, online play, matchmaking, purchases, or server-authoritative play. Rules are described in-app and are original variants, not guaranteed identical to Ludo STAR.

Node 22.16+ required. Run npm install, npm test, npm run dev. Production: npm run build then npm start. Browser E2E and production build still need verification; tests are not proof of zero defects.

## V2 visuals
Six actual CSS 3D cube faces, 2.6-second roll and result hold; 400ms per token step; rotated board so player red is bottom-right, illustrated avatars, four theme choices, route preview, capture and castle particles, victory confetti. Uses CSS/SVG/React, no WebGL dependencies. Browser visual and production build verification required.

Bundled IBM Plex Sans Arabic and original SVG lobby art. Single legal move previews automatically on touch devices.
