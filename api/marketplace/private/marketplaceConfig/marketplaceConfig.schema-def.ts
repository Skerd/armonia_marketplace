import type {InferCreateForm, InferEditForm} from "../../../../../core/helpers/schemaDefBuilder";

/** A company's marketplace settings: one per company, like the car rental config (D142). */
export const MarketplaceConfigSchemaDef = {
    listedOnPortal: {type: "boolean", required: false},
    currency:       {type: "objectId", required: true},
} as const;

export type CreateMarketplaceConfigFormType = InferCreateForm<typeof MarketplaceConfigSchemaDef>;
export type EditMarketplaceConfigFormType = InferEditForm<typeof MarketplaceConfigSchemaDef>;
