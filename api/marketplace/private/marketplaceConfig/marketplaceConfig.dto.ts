import type {DeletedData, LifeCycleData, OwnershipData} from "../../../../../core/types/shared.types";
import type {CurrencySimple} from "../../../../../core/dto/currency.dto";
import type {ListingCategorySimple} from "../../../../dto/listingCategory.dto";

export type MarketplaceConfig = DeletedData & OwnershipData & LifeCycleData & {
    _id: string;
    listedOnPortal: boolean;
    currency?: CurrencySimple;
    /** The service sections the company works in ("What we provide", D196), named in the reader's language. */
    branches: ListingCategorySimple[];
    /**
     * Set on the single read: the session company is the platform company (D197), whose settings are the portal's job settings
     * (`leadCap`, `openJobLimit`) and nothing else.
     */
    isPlatform?: boolean;
    leadCap?: number;
    openJobLimit?: number;
};
