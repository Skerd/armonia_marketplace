import type {Media} from "../../../../../core/types";
import type {DeletedData, OwnershipData, LifeCycleData} from "../../../../../core/types/shared.types";
import type {CurrencySimple} from "../../../../../core/dto/currency.dto";
import type {CountrySimple} from "../../../../../core/dto/country.dto";
import type {StateSimple} from "../../../../../core/dto/state.dto";
import type {CitySimple} from "../../../../../core/dto/city.dto";
import type {SimpleUser} from "../../../../../core/dto/user.dto";
import type {ListingCategorySimple} from "../../../../dto/listingCategory.dto";
import type {Bid} from "../bid/bid.dto";
import type {Order} from "../order/order.dto";

export type TaskRequest = DeletedData & OwnershipData & LifeCycleData & {
    _id: string;
    requester?: SimpleUser;
    name: string;
    title: string;
    description: string;
    category?: ListingCategorySimple;
    /** "Up to"; absent = open budget. */
    budgetMax?: number;
    currency?: CurrencySimple;
    address?: {
        street?: string;
        postalCode?: string;
        country?: CountrySimple;
        state?: StateSimple;
        city?: CitySimple;
        latitude?: number;
        longitude?: number;
    };
    expiresAt?: string;
    status: "open" | "closed" | "awarded";
    mainImage?: Media;
    imageGallery?: Media[];
    videoGallery?: Media[];
    /** Hidden from the public by the platform after a report (D191); its staff still see it. */
    hiddenByPlatform?: boolean;
    bidCount?: number;
    /**
     * Its bids and the order it led to, newest first, on the panel single read only (task request hub); each list is
     * absent when the caller may not read that model.
     */
    bids?: Bid[];
    orders?: Order[];
};

/**
 * A quote as its buyer sees it (D143): the pro, their company and the listing the job matched, with its rating, so
 * quotes from different companies can be compared.
 */
export type BuyerJobQuote = Bid & {
    bidderCompany?: {_id: string; name: string};
    listing?: {_id: string; title: string; avgRating?: number; reviewCount?: number};
};

/** Storefront account view of the caller's own task request; the single route adds its quotes. */
export type BuyerTaskRequest = Omit<TaskRequest, "bids" | "orders"> & {
    bids?: BuyerJobQuote[];
};

/** `PUT /api/marketplace/taskRequest/createMine`: the new job and how many providers it reached (D143). */
export type CreateMyTaskRequestResponse = {data: {_id: string; notified: number}};
