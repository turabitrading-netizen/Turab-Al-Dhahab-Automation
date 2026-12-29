Turab Al-Dhahab Automation v1.7.3

Changes from v1.7.2:
- Retained dynamic Risk Calculation labels for Amount Mode and Share Price Mode.
- Improved Edit Active Position save flow, validation feedback, and state persistence.
- Excel-compatible .xls export includes the complete trade-detail columns with visible cell borders, alternating rows, and readable wrapping. This is an Excel-readable HTML workbook, not a native .xlsx file.
- Voice alerts replace queued speech with the latest alert to avoid stale/stacked announcements.
- Removed the 2,000-record truncation so existing and future local Order History records are retained.
- Preserved separate Simulated and Paper Trading storage keys and existing records.

Important:
- Existing browser localStorage is not cleared or migrated destructively.
- Live Trading remains locked.
- Paper Trading still requires a verified secure backend, broker connection, and fresh feed.
- Share Price Mode labels were already present in v1.7.2; they remain in this release.
- Pending-order execution rules and funds calculations were not changed in this maintenance release. They still require runtime scenario testing against your chosen test cases.
