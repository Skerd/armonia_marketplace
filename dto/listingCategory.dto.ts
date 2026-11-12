import type {ListingCategoryDelivery} from "../api/marketplace/private/listingCategory/listingCategory.schema-def";

export type ListingCategorySimple = {
    _id: string;
    name: string;
    slug: string;
    delivery?: ListingCategoryDelivery;
};
