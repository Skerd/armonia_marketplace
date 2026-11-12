import type {InferCreateForm, InferEditForm} from "../../../../../core/helpers/schemaDefBuilder";

/** A company's marketplace settings: one per company, like the car rental config (D142). */
export const MarketplaceConfigSchemaDef = {
    listedOnPortal: {type: "boolean", required: false},
    currency:       {type: "objectId", required: true},
    /** Operator only (D143): how many providers one job reaches, and how many open jobs one buyer may have. */
    leadCap:        {type: "number", required: false, min: 1, max: 50},
    openJobLimit:   {type: "number", required: false, min: 1, max: 50},
} as const;

export type CreateMarketplaceConfigFormType = InferCreateForm<typeof MarketplaceConfigSchemaDef>;
export type EditMarketplaceConfigFormType = InferEditForm<typeof MarketplaceConfigSchemaDef>;
