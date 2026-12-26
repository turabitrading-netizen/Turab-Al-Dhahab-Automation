# Turab Al-Dhahab Automation — v1.2.1

A separate, mobile-friendly Progressive Web App for **local paper-trading simulation**. It is independent of the original Turabi Trade Automation and the Target-Trading-Automation repository. It uses its own localStorage key (`targetTradingAutomation_v2`).

## Branding
- English brand: **TURAB AL-DHAHAB AUTOMATION**
- Arabic: **تُرَابُ الذَّهَبِ**
- Tagline: **PRECISION • DISCIPLINE • AUTOMATION**
- Visual theme: deep emerald green with metallic gold accents.

## Files
- `index.html` — dashboard and order forms
- `styles.css` — responsive emerald/gold interface
- `app.js` — local paper-trading simulator
- `manifest.json`, `sw.js`, `icon.svg` — PWA installation and offline cache
- `logic-tests.js` — calculation and trading-rule tests

## Included
- BUY/SELL and MIS/CNC paper orders.
- Market orders fill at the current simulated quote.
- Limit BUY fills at/below the limit; Limit SELL fills at/above the limit. Other limit orders remain pending and can be cancelled.
- Exactly two risk modes: `₹ Amount Mode` and `Share Price Mode`; no percentage mode.
- SL and T1/T2/T3 levels are calculated from the actual fill price. A pending order stores a snapshot of its risk settings, so changing the form while it waits does not change that order's risk plan.
- Amount Mode uses total-position rupee risk/profit thresholds. Share Price BUY targets ascend; Share Price SELL targets descend.
- At each target, SL advances to that target. T3 does not close the position. Post-T3 trailing uses ₹10 additional total-position profit per step in Amount Mode, or 3 price points per step in Share Price Mode.
- Mirrored BUY/SELL logic, stop-loss exits, and a Manual Close control for every open position.
- Daily loss limit, manual lock/unlock, estimated available margin, realized/unrealized P&L.
- Searchable order history, date filters, 10 rows per page, and CSV export.
- Local device persistence and versioned offline cache.

## Critical limitations
- **Paper simulation only.** Prices are randomly simulated illustrative values, not live NSE/BSE market data.
- No Navia, Angel One, NSE, or BSE connection exists. The app cannot send real orders.
- Margin is a simplified notional estimate, not actual broker MIS/CNC margin.
- The English/Hindi toggle remains a placeholder; full Hindi translation is not implemented.
- This build is not a trading recommendation or a production-grade execution system. Test all flows in a browser before use.

## Test
Run with Node.js:
```bash
node --check app.js
node logic-tests.js
```

## Deploy
Upload the contents of this ZIP to the root of the **new** `Turab-Al-Dhahab-Automation` GitHub repository, then enable GitHub Pages from `main` and `/ (root)`. Keep the older repositories unchanged.


## Release note — v1.2.1
- Repacked as a clean release ZIP with a new service-worker cache version.
- Preserves the validated BUY/SELL target-order rules and directional SL checks in `calculateConfig()`.


## Release note — v1.2.2
- Uses a new app-specific localStorage key (`turabAlDhahabAutomation_v1`).
- Existing records from the older Target Trading Automation app are no longer loaded into this app. The old browser-stored data is not deleted.
- Service-worker cache version bumped to v1.2.2 to refresh deployed assets.


## Release note — v1.2.3
- Fixed Daily Loss Limit input being reset during periodic dashboard refresh while the user was typing.
- Daily Loss Limit now validates positive numeric values, persists to local storage, and restores safely on reload.
- Added tests for limit validation and the loss-lock threshold.
- Service-worker cache version bumped to v1.2.3.
