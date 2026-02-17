# Specification

## Summary
**Goal:** Build a fast, mobile-responsive invoice generator with a simple dashboard, an invoice creation flow, PDF download, and local (browser) invoice history—no login and no email sending.

**Planned changes:**
- Create a clean, white-and-blue dashboard/landing screen with a prominent “Create Invoice” CTA and a list of saved invoices.
- Implement an invoice creation form for company details (including logo upload), client details, auto-generated invoice number, invoice/due dates, currency selector (INR/USD), and editable multi-line items.
- Add real-time calculations for subtotal, configurable tax %, tax amount, and total with selected currency formatting.
- Provide an invoice preview screen/modal that matches the PDF output and includes all entered invoice data and logo.
- Generate and download a print-ready PDF entirely client-side (no email UI or backend endpoints for sending).
- Implement local invoice history stored in the browser with actions: view/preview, duplicate (new auto-generated invoice number), and delete.
- Ensure minimal network dependency, no authentication/paywall UI, and all user-facing text in English.

**User-visible outcome:** Users can create invoices on a modern dashboard-driven UI, preview them, download them as PDFs, and manage a local history (view, duplicate, delete) entirely in the browser without accounts or email sending.
