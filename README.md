# Turab Al-Dhahab Automation — v1.3.0

A mobile-friendly Progressive Web App for **local paper-trading simulation**. This is a separate project and does not overwrite the older Turabi Trade Automation or Target Trading Automation repositories.

## Branding
- TURAB AL-DHAHAB AUTOMATION · تُرَابُ الذَّهَبِ
- Deep emerald green and metallic gold theme.

## Included in v1.3.0
- BUY/SELL, MIS/CNC, Market/Limit paper orders.
- Two risk modes only: ₹ Amount Mode and Share Price Mode.
- T1/T2/T3 stop advancement; post-T3 trailing for BUY and SELL.
- Decimal Trail Step support (0.01 increments); changing modes applies the relevant default without repeatedly overwriting the user's current value.
- Daily Loss Limit validation and save; the input is not overwritten while being edited.
- Manual lock/unlock and Manual Close.
- Simulated market prices are saved and restored with the local paper-trading state to avoid a quote reset on refresh.
- Order history details for closed trades: targets reached, best favorable / worst adverse price, SL trigger, actual simulated exit, estimated slippage and exit reason. CSV export includes these fields. Older history entries are left unchanged; unavailable historical details are not fabricated.
- Audio cues: one tone for a Market fill, two tones for a pending Limit order, three tones for a Limit fill, two low tones for an SL close, and a separate two-tone Manual Close cue. Audio starts after the browser's first user interaction, subject to device/browser audio settings.
- Reserved advertisement placeholders on both sides of the header title. No ad network is connected.
- Versioned service-worker cache to refresh the updated app assets.

## Important advertisement control limitation
This static GitHub Pages build only reserves the ad positions. It does **not** include a working global Master ON/OFF switch. To ensure only the owner can change the ad state while all public users receive the same setting, the app needs authenticated admin access and a server-side setting (for example, a properly configured Firebase or Supabase backend). A client-side switch or localStorage value would be user-editable and is not secure. No passwords, API secrets, or backend credentials are embedded in this ZIP.

## Important trading limitations
- Simulation only. Prices are random illustrative values, not live NSE/BSE quotes.
- No Navia, Angel One, NSE, or BSE connection exists. No real orders can be sent.
- SL exits use the current simulated quote when a stop is crossed. The difference between the SL trigger and simulated exit is recorded as slippage. This is not a promise of exact live execution.
- Since the simulator receives discrete price updates, it cannot reconstruct the exact intratick path between updates.
- Margin is a simplified notional estimate, not broker margin. The English/Hindi toggle remains a placeholder.

## Tests
Run with Node.js:
```bash
node --check app.js
node logic-tests.js
```

## Deploy
Upload the contents of this ZIP to the root of the existing `Turab-Al-Dhahab-Automation` repository and keep the older repositories untouched. GitHub Pages should serve from `main` and `/ (root)`.
