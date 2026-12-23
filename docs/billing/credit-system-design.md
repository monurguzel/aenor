# AENOR credit purchases — custom quantity

## Design
Keep the existing AENOR app shell and shadcn components. Replace the three fixed package cards with two cards: the left card contains a labelled numeric quantity input (1–1,000), shortcuts (100, 300, 500, 1,000), and the pricing rule. The right card contains an always-visible order summary: quantity, base price, discount, and total in USD. On small screens the cards stack. Invalid input clears the quote and disables the draft action. The order summary announces updates to assistive technology. Only an organization administrator can save a draft. Keep the existing generation-cost examples, legal links and purchase history.

## Pricing
Six credits cost USD 1 before discount. Each complete block of 100 credits receives 10% off; any remaining credits are full price. There is no cumulative percentage discount or discount on the remainder. Limit each order to 1–1,000 whole credits. Calculate the subtotal and final total in integer cents, rounding the final amount once to the nearest cent. The displayed discount is the difference. Examples: 6 = $1.00, 100 = $15.00, 355 = $54.17 (base $59.17 less $5.00), 1,000 = $150.00.

The input suggests a quantity only. The server validates the range and calculates the authoritative price rather than trusting client-supplied amount, currency or discount. Use the stable custom package identifier and refresh the existing custom draft for the same organization. Preserve older orders. Existing generation-debit calculations, credit balances and legacy Clerk plans are unchanged. No database migration is needed.

There is no live checkout: only a draft can be saved. No card collection, external payment endpoint, or credit grant. Before enabling payment, verify model economics, tax and fees, merchant approval, refund/reversal handling, support and policies. A future provider adapter must verify Oceanpayment notification authenticity, merchant/order ID, amount, currency, successful captured status and provider transaction ID before calling the settlement service. Settlement remains atomic and replay-safe.

The repository's Paper/Mobbin integrations were not available in this workspace. This written design follows the existing original AENOR interface and uses its existing shadcn components.
