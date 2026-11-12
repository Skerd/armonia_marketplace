import type {InferCreateForm, InferEditForm} from "../../../../../core/helpers/schemaDefBuilder";

/** Where the work happens: at the client's place (matched by distance) or online (matched anywhere, D143). */
export const listingCategoryDeliveries = ["onsite", "remote"] as const;
export type ListingCategoryDelivery = (typeof listingCategoryDeliveries)[number];

export const ListingCategorySchemaDef = {
    name: {type: "string", required: true},
    delivery: {type: "enum", required: true, options: listingCategoryDeliveries},
    parentListingCategory: {type: "objectId", required: false},
    order: {type: "number", required: false, min: 0},
} as const;

export type CreateListingCategoryFormType = InferCreateForm<typeof ListingCategorySchemaDef>;
export type EditListingCategoryFormType = InferEditForm<typeof ListingCategorySchemaDef>;
