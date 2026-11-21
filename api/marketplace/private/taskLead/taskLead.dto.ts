import type {Media} from "../../../../../core/types";
import type {DeletedData, OwnershipData, LifeCycleData} from "../../../../../core/types/shared.types";
import type {CurrencySimple} from "../../../../../core/dto/currency.dto";
import type {CountrySimple} from "../../../../../core/dto/country.dto";
import type {StateSimple} from "../../../../../core/dto/state.dto";
import type {CitySimple} from "../../../../../core/dto/city.dto";
import type {SimpleUser} from "../../../../../core/dto/user.dto";
import type {ListingCategorySimple} from "../../../../dto/listingCategory.dto";
import type {TaskLeadOrigin, TaskLeadStatus} from "./taskLead.schema-def";

/**
 * The job a lead points at, as its provider sees it before the award (D143): where (city level only), what, the
 * budget and photos. Street, postcode, exact pin and the buyer's identity are left out until the job is awarded.
 */
export type TaskLeadJob = {
    _id: string;
    name: string;
    title: string;
    description?: string;
    category?: ListingCategorySimple;
    /** "Up to"; absent = open budget. */
    budgetMax?: number;
    currency?: CurrencySimple;
    /** City level only; the street, postcode and pin only once the provider's quote won the job. */
    address?: {
        country?: CountrySimple;
        state?: StateSimple;
        city?: CitySimple;
        street?: string;
        postalCode?: string;
        latitude?: number;
        longitude?: number;
    };
    /** Before the award, where the job roughly is: a point moved from the real pin, shown as an area (D148). */
    approxPoint?: {latitude: number; longitude: number};
    /** The buyer, only once the provider's quote won the job, so they can arrange the work. */
    requester?: TaskLeadClient;
    status: "open" | "closed" | "awarded";
    expiresAt?: string;
    createdAt?: string;
    mainImage?: Media;
    imageGallery?: Media[];
};

/** The buyer's name and contact, shown to the provider whose quote won (D143). */
export type TaskLeadClient = {
    _id: string;
    name: string;
    surname?: string;
    username: string;
    phoneNumber?: string;
};

/** The quote a provider placed from the lead. */
export type TaskLeadQuote = {
    _id: string;
    amount: number;
    currency?: CurrencySimple;
    proposal: string;
    deliveryDays: number;
    status: "pending" | "accepted" | "rejected";
};

export type TaskLead = DeletedData & OwnershipData & LifeCycleData & {
    _id: string;
    name: string;
    status: TaskLeadStatus;
    /** Matched to the provider, or quoted from the task board (D172). */
    origin: TaskLeadOrigin;
    provider?: SimpleUser;
    /** The provider's listing that matched; a board lead has none. */
    listing?: {_id: string; title: string};
    /** Distance from the job's pin to the matched listing's pin; absent for online work. */
    distanceKm?: number;
    /** The job, under its reference field so the panel's field access applies (redacted); absent when it is gone. */
    taskRequest?: TaskLeadJob;
    /** The quote placed from this lead, under its reference field. */
    bid?: TaskLeadQuote;
};
