# ZATCA E-Invoicing Wave 25: Who Is Covered and How to Prepare by 1 February 2027

**Wave 25 of Saudi Arabia's e-invoicing Phase 2 covers every business whose VAT-taxable revenue exceeded SAR 187,500 in any of the years 2022, 2023, 2024 or 2025. These businesses must integrate their invoicing system with the Fatoora platform by 1 February 2027.**

The threshold is lower than in earlier waves, so it reaches small shops and offices that never had to integrate before. If you still issue invoices by hand or from Word or Excel, the problem is older than this wave: Phase 1 ended that practice on 4 December 2021.

## Are you in Wave 25?

Check your VAT returns for the four years and ask one question: did taxable revenue exceed SAR 187,500 in at least one of them?

- **Yes:** you meet the criterion, even if revenue fell afterwards.
- **No:** you are not in this wave, but Phase 1 requirements (generating and storing e-invoices) still apply to taxpayers subject to e-invoicing.
- **Not sure:** ask your accountant and check for notices from ZATCA, which informs targeted taxpayers directly.

## What changes between the two phases?

| Item | Phase 1: Generation | Phase 2: Integration |
| --- | --- | --- |
| Requirement | Issue and store invoices electronically | Also send them to Fatoora through a technical integration |
| Format | Electronic, from a compliant solution | XML, or PDF/A-3 with embedded XML |
| UUID | Not mandated | Mandatory |
| Invoice hash | Not mandated | Mandatory, linking each invoice to the previous one |
| Registering the solution with the platform | Not required | Required before sending |

A paper invoice that has been scanned or photographed is not an e-invoice in either phase.

## Tax invoices and simplified invoices take different routes

This point is easy to miss when choosing software:

- **Tax invoice (business to business):** sent to the platform first for clearance. The platform adds its stamp and QR code, then you share the invoice with the buyer. If the integration is down, delivery stops.
- **Simplified tax invoice (business to consumer):** handed to the customer immediately, then reported to the platform within 24 hours of issue. Here your own system applies the stamp.

If you issue both, make sure the software supports both routes and not only point of sale.

## A 7-step preparation plan

1. **Confirm you are covered** from your returns and ZATCA's notice.
2. **List every source of invoices:** accounting, point of sale, online store and manual invoices. Each needs a solution.
3. **Ask your software vendor in writing:** does it support Phase 2, in which version, and what does the upgrade cost?
4. **Clean your data:** customer VAT numbers, addresses, item names and tax rates. The platform validates invoice data, so gaps can mean rejection.
5. **Register the solution on Fatoora** and test sending before the deadline.
6. **Train whoever issues invoices** on what to do when one is rejected or the internet drops.
7. **Run in parallel for at least a week** before the deadline.

For the training step, read [how to train employees on a new system without stopping work](/en/articles/train-employees-new-system).

## Upgrade your software or replace it?

- **Upgrade** if the vendor confirms Phase 2 support in writing and the software already suits your business.
- **Replace it with ready-made software** if your work is standard and the vendor gives no clear date.
- **Consider a custom system** if invoices come from several systems or your document cycle is unusual. Do not start a large custom project weeks before a deadline, though: integrate with a ready-made solution first, then build calmly. The full comparison is in [custom accounting system or ready-made software](/en/articles/custom-vs-ready-accounting).

## What about fines?

When Phase 1 launched in 2021, ZATCA announced fines starting at SAR 5,000 for not issuing e-invoices and SAR 10,000 for deleting or amending them after issue, with a warning first for other violations such as a missing QR code. Penalties have been revised since, so check the current schedule on ZATCA's website and do not rely on quoted figures, including these.

## Summary

Check your revenue for the four years, then ask your vendor for a written answer this week. If you are considering a system built around how you work, read [when ready-made software is enough and when you need your own system](/en/articles/custom-vs-ready-accounting) or [contact us](/en/contact). This article is for general awareness and does not replace advice from your accountant or tax adviser.

## References

- [Wave 25 announcement, ZATCA](https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx)
- [E-invoicing roll-out phases, ZATCA](https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx)
- [E-invoicing detailed guideline (PDF), ZATCA](https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-Invoicing_Detailed__Guideline.pdf)
- [Phase 1 violations and fines, 2021, ZATCA](https://zatca.gov.sa/en/MediaCenter/News/Pages/E-invoicing-Violations-Fines.aspx)
