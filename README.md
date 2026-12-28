# Turab Al-Dhahab Automation — v1.4.0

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
