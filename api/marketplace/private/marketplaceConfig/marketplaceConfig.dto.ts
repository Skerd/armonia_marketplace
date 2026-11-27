import type {DeletedData, LifeCycleData, OwnershipData} from "../../../../../core/types/shared.types";
import type {CurrencySimple} from "../../../../../core/dto/currency.dto";
import type {ListingCategorySimple} from "../../../../dto/listingCategory.dto";

export type MarketplaceConfig = DeletedData & OwnershipData & LifeCycleData & {
    _id: string;
    listedOnPortal: boolean;
    currency?: CurrencySimple;
    /** The service sections the company works in ("What we provide", D196), named in the reader's language. */
    branches: ListingCategorySimple[];
    /** This company operates the marketplace (D143): only it sees and uses `leadCap` and `openJobLimit`. */
    isOperator: boolean;
    leadCap?: number;
    openJobLimit?: number;
};
