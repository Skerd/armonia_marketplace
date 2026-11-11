import type {DeletedData, LifeCycleData, OwnershipData} from "../../../../../core/types/shared.types";
import type {CurrencySimple} from "../../../../../core/dto/currency.dto";

export type MarketplaceConfig = DeletedData & OwnershipData & LifeCycleData & {
    _id: string;
    listedOnPortal: boolean;
    currency?: CurrencySimple;
};
