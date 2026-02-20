# Delivery Window Booking Page

A lightweight, zero-backend booking page for customers to select delivery time windows. Designed for use with Dispatch Science and DataBridge integrations.

## How It Works

1. A DataBridge script generates a booking URL with an encoded token containing order details and available time slots
2. The customer clicks the link (sent via email) and sees a branded booking page
3. They select a delivery window and confirm
4. The page POSTs their selection to a DataBridge webhook endpoint
5. The webhook handler updates the DS order with the selected delivery window

**No backend. No database. No third-party scheduling service. No monthly fees.**

## Project Structure

```
delivery-booking/
├── index.html          ← The booking page (serves all tenants)
├── demo.html           ← Internal tool to generate test booking URLs
├── config/
│   ├── default.json    ← Fallback branding config
│   └── speedyship.json ← Example tenant config
├── logos/
│   └── speedyship.svg  ← Example tenant logo
└── README.md
```

## Adding a New Tenant

1. Create `config/{tenant-id}.json` (copy `default.json` as a template)
2. Add your logo to `logos/` (SVG or PNG, recommended height: 44px)
3. Push to GitHub — live in ~30 seconds

## Tenant Config Options

| Field | Type | Description |
|-------|------|-------------|
| `tenantId` | string | Unique tenant identifier |
| `companyName` | string | Company display name |
| `logo` | string | Path to logo file (relative to repo root) |
| `primaryColor` | string | Primary brand color (hex) |
| `accentColor` | string | Button/highlight color (hex) |
| `backgroundColor` | string | Page background color |
| `cardColor` | string | Card background color |
| `textColor` | string | Primary text color |
| `textMuted` | string | Secondary text color |
| `headerText` | string | Main heading on booking page |
| `subHeaderText` | string | Subheading text |
| `confirmationTitle` | string | Title shown after successful booking |
| `confirmationText` | string | Message shown after successful booking |
| `expiredTitle` | string | Title for expired links |
| `expiredText` | string | Message for expired links |
| `errorTitle` | string | Title for error state |
| `errorText` | string | Message for error state |
| `buttonText` | string | Text on the confirm button |
| `footerText` | string | Footer message |
| `showAddress` | boolean | Show delivery address on page |
| `showOrderId` | boolean | Show order ID on page |
| `dateFormat` | string | `MM/DD/YYYY` or `DD/MM/YYYY` |
| `font` | string | Google Font name (auto-loaded) |
| `borderRadius` | string | Card corner radius (e.g., `12px`) |

## URL Token Format

The booking URL contains a base64-encoded JSON payload:

```
https://yourusername.github.io/delivery-booking/?t={base64_token}
```

**Token payload:**

```json
{
  "tenantId": "speedyship",
  "orderId": "SS-85657",
  "name": "Jane Doe",
  "address": "123 Main St, Toronto, ON",
  "callback": "https://speedyship.dsapp.io/integration/webhook/abc123",
  "expiresAt": "2026-02-22T23:59:59Z",
  "slots": [
    { "label": "Morning",   "start": "2026-02-21T08:00:00Z", "end": "2026-02-21T12:00:00Z" },
    { "label": "Afternoon", "start": "2026-02-21T12:00:00Z", "end": "2026-02-21T16:00:00Z" },
    { "label": "Evening",   "start": "2026-02-21T16:00:00Z", "end": "2026-02-21T20:00:00Z" }
  ]
}
```

## Callback Payload

When the customer confirms, the page POSTs JSON to the callback URL:

```json
{
  "orderId": "SS-85657",
  "tenantId": "speedyship",
  "name": "Jane Doe",
  "address": "123 Main St, Toronto, ON",
  "selectedSlot": {
    "label": "Morning",
    "start": "2026-02-21T08:00:00Z",
    "end": "2026-02-21T12:00:00Z"
  },
  "bookedAt": "2026-02-20T15:30:00Z"
}
```

## Testing

Open `demo.html` to generate test booking URLs without needing to encode tokens manually.

## Hosting

This is a static site — host it anywhere:

- **GitHub Pages** (free): Push to repo, enable in Settings → Pages
- **Netlify** (free): Drag and drop the folder
- **Any static host**: Just upload the files
