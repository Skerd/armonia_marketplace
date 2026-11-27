import type {InferCreateForm, InferEditForm} from "../../../../../core/helpers/schemaDefBuilder";

/** How many sections a company may pick under What we provide (D196); the taxonomy has 30. */
export const MARKETPLACE_CONFIG_BRANCHES_MAX = 30;

/**
 * A company's marketplace settings: one per company, like the car rental config (D142). `branches`: the top-level
 * service sections it works in ("What we provide", D196); its listing form offers only those, every category when empty.
 */
export const MarketplaceConfigSchemaDef = {
    listedOnPortal: {type: "boolean", required: false},
    currency:       {type: "objectId", required: true},
    branches:       {type: "objectIdArray", required: false, maxItems: MARKETPLACE_CONFIG_BRANCHES_MAX},
    /** Operator only (D143): how many providers one job reaches, and how many open jobs one buyer may have. */
    leadCap:        {type: "number", required: false, min: 1, max: 50},
    openJobLimit:   {type: "number", required: false, min: 1, max: 50},
} as const;

export type CreateMarketplaceConfigFormType = InferCreateForm<typeof MarketplaceConfigSchemaDef>;
export type EditMarketplaceConfigFormType = InferEditForm<typeof MarketplaceConfigSchemaDef>;
