import type {DeletedData, OwnershipData, LifeCycleData} from "../../../../../core/types/shared.types";
import type {ListingCategorySimple} from "../../../../dto/listingCategory.dto";
import type {ListingCategoryDelivery} from "./listingCategory.schema-def";

export type ListingCategory = OwnershipData & DeletedData & LifeCycleData & {
    _id: string;
    name: string;
    slug: string;
    delivery: ListingCategoryDelivery;
    parentListingCategory?: ListingCategorySimple;
    order: number;
};

/** `POST /api/marketplace/listingCategory/access`: whether the session company maintains the shared tree (D144). */
export type ListingCategoryAccessResponse = {data: {canManage: boolean}};
