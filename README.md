# marketplace Module (Armonia)

Contracts of the Arpeggio services marketplace: schema-defs, DTOs, form validators and static texts (notification types, exceptions, default roles) for listings, task requests, bids, services orders and their milestones, deliveries, revisions, bookings, reviews and disputes.

The runtime lives in maestro at `maestro/modules/marketplace/`; the UI in sinfonia at `sinfonia/src/modules/marketplace/`. Depends on `core` and `finance` only (D142).

## Status

Being moved out of eCommerce (roadmap P11, D142). Until P11.2 lands, the contracts still live in `armonia/src/modules/eCommerce/api/eCommerceMarketplace`.
