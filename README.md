# Backend — Turabi Smart Automation v1.8.17

This backend package version is aligned with the v1.8.17 frontend source release. Broker adapters remain interface stubs; this release does not claim live broker connectivity, real order execution, or broker-native SL support.

## v1.8.17
The frontend automatically enables and starts the existing Ambient Sound whenever Live Trading Mode is selected. The existing user OFF and volume controls remain available. No broker adapter or backend execution capability was added.

## Retained v1.8.16 risk behavior
Daily Profit Limit enforcement remains as documented in the main README: Unlimited disables the cap; a saved custom cap closes open positions and cancels pending orders when reached, then holds the risk lock until reset.
