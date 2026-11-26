# Test Plan: Mini Checkout

## 1. Scope & Objectives
Verify that the single-page checkout (`index.html`, `app.js`) accurately calculates line and order totals, validates required inputs without losing customer data, and prevents duplicate order confirmations.

## 2. Prioritized Checkout Risks
| Priority | Risk | Impact | Mitigation / Coverage |
| --- | --- | --- | --- |
| **P0 (Critical)** | Incorrect line total or order total calculation | Customer overcharged or undercharged | Automated Playwright test (`quantity change updates the exact line total and order total`) |
| **P0 (Critical)** | Duplicate order confirmation on rapid double-click | Customer confused or double-billed | `orderPlaced` state guard + button disabled on submit; verified manually |
| **P1 (High)** | Checkout allowed with empty cart or blank required field | Invalid/incomplete orders | Validation blocks submit and shows inline error; automated + manual tests |
| **P1 (High)** | Customer-entered cart/form data lost after validation error | Poor UX, abandoned checkout | State preserved in DOM/JS on validation failure; verified in automated test |

## 3. Automated Browser Tests (`tests/checkout.spec.js`)
- **TC-AUTO-01**: Successful checkout produces a single confirmation with an `ORD-XXXXXX` reference.
- **TC-AUTO-02**: Missing required field (`Full name`) blocks checkout, shows validation error, and preserves cart items and total.
- **TC-AUTO-03**: Quantity change (`+` button and adding a second product) updates the exact line total and order total.
- **TC-AUTO-04**: Empty cart blocks checkout, shows validation error, and preserves entered name.
- **TC-AUTO-05**: Rapid double-click on **Place order** produces only one confirmation and disables the button.

## 4. Manual Test Cases & Results

### TC-MAN-01: Empty Cart Checkout Attempt
- **Priority:** P1 (High)
- **Preconditions:** Fresh page load (`http://127.0.0.1:4173`), cart is empty (`$0.00`).
- **Steps:**
  1. Leave cart empty.
  2. Enter `Ada Lovelace` in **Full name**.
  3. Click **Place order**.
- **Expected Result:** Checkout is blocked, validation message *"Your cart is empty. Add at least one item before placing an order."* is displayed, no confirmation appears, and the entered name is preserved.
- **Actual Result:** Pass — Validation message appeared immediately, no confirmation was rendered, and `Ada Lovelace` remained in the input field.

### TC-MAN-02: Rapid Double-Click on Place Order
- **Priority:** P0 (Critical)
- **Preconditions:** Fresh page load, 1x Brass Fountain Pen (`$28.00`) in cart, `Ada Lovelace` entered in **Full name**.
- **Steps:**
  1. Rapidly double-click **Place order**.
- **Expected Result:** Only one order confirmation is displayed with a single `ORD-XXXXXX` reference, and the button becomes disabled (`Order placed`).
- **Actual Result:** Pass — Only one confirmation banner appeared, button was disabled immediately after the first click, and no duplicate reference was generated.

## 5. Defects Found
No defects were found during automated or manual testing.
