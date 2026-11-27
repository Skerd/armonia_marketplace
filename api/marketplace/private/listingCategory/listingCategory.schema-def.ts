import type {InferCreateForm, InferEditForm} from "../../../../../core/helpers/schemaDefBuilder";

/** Where the work happens: at the client's place (matched by distance) or online (matched anywhere, D143). */
export const listingCategoryDeliveries = ["onsite", "remote"] as const;
export type ListingCategoryDelivery = (typeof listingCategoryDeliveries)[number];

export const LISTING_CATEGORY_NAME_MAX = 128;

/** A platform service category's name in each panel language (D196); `name` is the English one. */
export const ListingCategoryNamesDef = {
    en: {type: "string", required: false, max: LISTING_CATEGORY_NAME_MAX},
    sq: {type: "string", required: false, max: LISTING_CATEGORY_NAME_MAX},
    de: {type: "string", required: false, max: LISTING_CATEGORY_NAME_MAX},
    fr: {type: "string", required: false, max: LISTING_CATEGORY_NAME_MAX},
    it: {type: "string", required: false, max: LISTING_CATEGORY_NAME_MAX},
} as const;

export const ListingCategorySchemaDef = {
    name: {type: "string", required: true, min: 1, max: LISTING_CATEGORY_NAME_MAX},
    names: {type: "embedded", required: false, items: ListingCategoryNamesDef},
    delivery: {type: "enum", required: true, options: listingCategoryDeliveries},
    parentListingCategory: {type: "objectId", required: false},
    order: {type: "number", required: false, min: 0},
} as const;

export type CreateListingCategoryFormType = InferCreateForm<typeof ListingCategorySchemaDef>;
export type EditListingCategoryFormType = InferEditForm<typeof ListingCategorySchemaDef>;
