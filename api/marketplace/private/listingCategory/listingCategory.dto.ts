import type {DeletedData, OwnershipData, LifeCycleData, RequestableData} from "../../../../../core/types/shared.types";
import type {ListingCategorySimple} from "../../../../dto/listingCategory.dto";
import type {ListingCategoryDelivery} from "./listingCategory.schema-def";

/**
 * A platform service category (D196): `name` is in the reader's language. Only the single read, which the edit form
 * loads, adds `names` with every language; lists and references send the one name.
 */
export type ListingCategory = OwnershipData & DeletedData & LifeCycleData & RequestableData & {
    _id: string;
    name: string;
    names?: {en?: string; sq?: string; de?: string; fr?: string; it?: string};
    slug: string;
    delivery: ListingCategoryDelivery;
    parentListingCategory?: ListingCategorySimple;
    order: number;
};
