import type {ListingCategoryDelivery} from "../api/marketplace/private/listingCategory/listingCategory.schema-def";

/** A platform service category as a reference (D196): `name` is in the reader's language, the only one sent. */
export type ListingCategorySimple = {
    _id: string;
    name: string;
    slug: string;
    delivery?: ListingCategoryDelivery;
};

/** What the server reads of a referenced category to name it in the reader's language; `names` never leaves the server. */
export type ListingCategorySimpleSource = ListingCategorySimple & {
    names?: {en?: string; sq?: string; de?: string; fr?: string; it?: string};
};
