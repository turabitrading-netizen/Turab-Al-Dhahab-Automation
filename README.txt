Turab Al-Dhahab Automation v1.7.2

Updates:
- Risk Calculation labels switch between Total Loss/Total Profit and Share Price when changing modes. Values are converted using entry price, quantity and trade side.
- Active Position SL/Target editing validates values against the current market price and saves the changes to local storage. The target stage is synchronized with the current price.
- CSV export uses UTF-8 BOM and CRLF row endings for improved spreadsheet compatibility.

Important:
- Live Trading remains locked.
- Paper Trading requires a verified secure backend and broker feed.
- Existing local trading history is not cleared by this update.
- CSV is a plain-text format and does not store spreadsheet cell borders or column widths; use spreadsheet gridlines or apply formatting after opening.
