# Turab Al-Dhahab Automation — v1.6.0

A mobile-friendly Progressive Web App with separate Simulated, Paper Trading and locked Live Trading workspaces.

## Included
- BUY/SELL, MIS/CNC, Market/Limit orders.
- ₹ Amount Mode and Share Price Mode; Mode 1 and Mode 2 SL advancement; whole-point trailing.
- Separate per-mode funds, positions, pending orders and order history. Existing browser storage keys and existing balances/history are preserved.
- New workspaces start with ₹10,00,000. Existing saved workspaces retain their stored funds; no automatic reset is performed.
- Voice Alerts only (no beep/audio oscillator), with ON/OFF and 0–100 volume. Simulated mode uses higher-pitch speech, Paper mode lower-pitch speech, and Live mode a higher-pitch profile. Actual voice identity depends on voices installed by the device/browser; a specific child/male/female voice cannot be guaranteed on every Android device.
- Contact Us links: email, Telegram and Facebook; Presented by: Turabi.
- Separate Backend Server and Broker connection indicators; broker-native SL capability is displayed separately.
- Service-worker cache version updated; old app caches are removed only when their names use this app's `turab-al-dhahab-` prefix.

## Paper backend contract required by this frontend
`GET /api/market/quotes?broker=navia|angelone|other&symbols=...`

The JSON response must include:
```json
{
  "backendConnected": true,
  "brokerConnected": true,
  "brokerNativeSLAvailable": true,
  "timestamp": "ISO-8601 timestamp",
  "quotes": { "RELIANCE": { "ltp": 1454.06 } }
}
```

`backendConnected` and `brokerConnected` must be independently verified by the server. The quote timestamp must be current (not future-dated and no more than 10 seconds old). Paper order placement is blocked unless both connection flags are true and quote data remains fresh. Market Paper orders use the latest accepted broker quote rather than a manually typed entry price. The backend must repeat all authorization, connection, risk and order checks atomically when processing any future broker order request.

## Important limitations — not live-trading ready
- This ZIP does not include a deployed backend, broker credentials, authenticated Navia/Angel One adapters, or real market data service. Therefore Paper Trading remains blocked until a real backend implements the contract above.
- Browser-side position monitoring is not server-side SL. Existing Paper positions are not protected while the browser/device is offline. Broker-native SL and server-side monitoring/reconciliation are not implemented by this static ZIP.
- Live Trading remains locked. Do not use this build to place real orders.
- Futures/Options contract master, strike/expiry selection, secure user/admin accounts, global signal execution, server-side advertisements and failover infrastructure require separate backend implementation and testing; they are not claimed as implemented here.
- Simulated prices are illustrative/random and are not NSE/BSE market quotes. Margin is a simplified notional estimate.
- Voice pitch profiles are best-effort only; voice availability and gender/age characteristics vary by Android/browser TTS installation.

## Tests
Run with Node.js:
```bash
node --check app.js
node logic-tests.js
```

## Contact
- Email: turabitrading@gmail.com
- Telegram: @Turabi123fab
- Facebook: https://www.facebook.com/share/1Hp8xQzWCi/

## Deploy
Upload the contents of this ZIP to the root of the existing `Turab-Al-Dhahab-Automation` repository. Keep the older `Turabi-Trade-Automation` and `Target-Trading-Automation` repositories untouched.
