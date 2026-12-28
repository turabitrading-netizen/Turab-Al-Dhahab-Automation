# Turab Al-Dhahab Automation — v1.5.0

Mobile-friendly Progressive Web App for local paper-trading simulation.

## Branding
- TURAB AL-DHAHAB AUTOMATION · تُرَابُ الذَّهَبِ
- Dark emerald header/footer, bright green and white content panels, gold borders, maroon/gold typography.

## Trading features
- BUY/SELL, MIS/CNC, Market/Limit paper orders.
- ₹ Amount Mode and Share Price Mode.
- Two SL/TG strategies:
  - **Mode 1:** existing behavior — SL advances to T1, then T2, then T3.
  - **Mode 2:** after T1, SL moves to the midpoint between Entry and T1; after T2, to the midpoint between T1 and T2; after T3, to T3. Post-T3 trailing then continues.
- Trail Step is rounded to the nearest whole point. Examples: 10.2 → 10; 10.5 → 11; 10.8 → 11. Minimum is 1 point. In Amount Mode, the rounded total-profit step is converted by quantity.
- Daily Loss Limit validation and save; manual lock/unlock; manual close.
- Simulated prices are saved locally. Order history includes exit/slippage detail and CSV export.
- Audio cues for market fills, pending orders, limit fills, stop-loss closes and manual closes.
- Header ad placeholders only; no ad network or working global admin ad switch.

## Important limitations
- Simulation only. Prices are random illustrative values, not live NSE/BSE quotes.
- No Navia, Angel One, NSE or BSE connection. No real orders can be sent.
- SL exits use the current simulated quote when a stop is crossed; actual simulated exit may differ from the stop trigger.
- Discrete quote updates cannot reconstruct the exact intratick path.
- Margin is a simplified notional estimate, not broker margin. English/Hindi toggle is a placeholder.
- Existing local browser state is retained under `turabAlDhahabAutomation_v1`. The app does not automatically clear previous paper orders.

## Tests
Run with Node.js:
```bash
node --check app.js
node logic-tests.js
```

## Deploy
Upload the contents of this ZIP to the root of the existing `Turab-Al-Dhahab-Automation` repository. Keep the older repositories untouched. Configure GitHub Pages to deploy from `main` and `/ (root)`.


## v1.5.0 mode and broker adapter foundation
- Three independently stored workspaces: Simulated, Paper and Live (locked). Existing v1 local data is migrated only into Simulated Mode; it is not copied into Paper or Live.
- Paper Mode accepts quotes only from the configured secure backend endpoint: `GET /api/market/quotes?broker=navia|angelone|other&symbols=...`. Expected JSON (timestamp must be ISO-8601 and no older than 10 seconds): `{ "connected": true, "timestamp": "2026-12-28T16:50:00.000Z", "quotes": { "RELIANCE": { "ltp": 1450.25 }, "TCS": { "ltp": 3200.50 } } }`.
- Paper orders are virtual only. If the backend is missing, disconnected or returns no valid quotes, Paper order placement is blocked. No fake quote fallback is used in Paper Mode.
- Broker API credentials, OAuth/session tokens, static-IP handling and broker REST/WebSocket connections must be implemented server-side. Never put secrets in this static GitHub Pages app.
- Navia and Angel One are provider selections; `Other` is a generic adapter slot. This package does not include a deployed backend or broker credentials, so selecting a broker alone does not connect it.
- Live Mode is intentionally locked. This build does not place real orders and does not provide server-side SL protection. Do not enable real execution until a separately deployed and audited backend, broker order reconciliation, protective SL, network-loss recovery, duplicate-order controls, static-IP and applicable exchange/SEBI requirements have been implemented and tested.
- Paper SL/TG monitoring currently runs in the browser while the app is active. It is not a server-based stop-loss and will not protect positions while the app/device/network is offline.
- Each mode stores its own positions, pending orders, history, funds and P&L in browser storage.

### Backend integration contract (server work still required)
The backend must authenticate the user's broker account, maintain authorized quote streams, normalize quotes to the JSON contract above, timestamp each quote, reject stale data, and enforce user/account isolation. It must never return broker secrets to the browser. A later version must add server-side paper position monitoring and broker-native/protected live SL workflows before Live can be enabled.


### Official broker references
- Navia Trading API: https://navia.co.in/api
- Angel One SmartAPI market data WebSocket: https://smartapi.angelone.in/docs/MarketData
- Angel One SmartAPI orders and static-IP API key requirements: https://smartapi.angelone.in/docs/Orders
