# marketplace Module (Armonia)

Contracts of the Arpeggio services marketplace: schema-defs, DTOs, form validators and static texts (notification types, exceptions, default roles) for listings, task requests, bids, services orders and their milestones, deliveries, revisions, bookings, reviews, disputes, and the company's `MarketplaceConfig`.

The runtime lives in maestro at `maestro/modules/marketplace/`; the UI in sinfonia at `sinfonia/src/modules/marketplace/`. Depends on `core` and `finance` only (D142).

## Layout

```
marketplace/
├── api/marketplace/private/<resource>/   # schema-def, DTO, create/edit validators (URLs /api/marketplace/*)
├── api/marketplace/public/               # shopMarketplace (public listing/provider types), servicesConfig
├── database/filter/refSelect.ts          # Mongoose ref → select endpoint (registerMarketplaceRefSelects)
├── dto/                                  # Simple DTOs other records embed
└── helpers/static/                       # notificationTypes, exceptions, defaultRoles (5 locales)
```
