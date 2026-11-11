import {registerRefSelects, type RefSelectConfig} from "../../../core/database/filter/refSelectRegistry";

/**
 * Mongoose `ref` name → select endpoint for the marketplace models. `schemaToTableConfig` copies `apiUrl` onto
 * objectId filters, and the filter builder renders those as ApiSelect. Keys must match `model("Name")`.
 */
export const MARKETPLACE_REF_SELECTS: Record<string, RefSelectConfig> = {
    Booking: {apiUrl: "/api/marketplace/booking/select"},
    Dispute: {apiUrl: "/api/marketplace/dispute/select"},
    Listing: {apiUrl: "/api/marketplace/listing/select"},
    ListingAddOn: {apiUrl: "/api/marketplace/listingAddOn/select"},
    ListingCategory: {apiUrl: "/api/marketplace/listingCategory/select"},
    ListingFlag: {apiUrl: "/api/marketplace/listingFlag/select"},
    ListingPackage: {apiUrl: "/api/marketplace/listingPackage/select"},
    MarketplaceBid: {apiUrl: "/api/marketplace/bid/select"},
    Order: {apiUrl: "/api/marketplace/order/select"},
    Promotion: {apiUrl: "/api/marketplace/promotion/select"},
    ProviderProfile: {apiUrl: "/api/marketplace/providerProfile/select"},
    Review: {apiUrl: "/api/marketplace/review/select"},
    TaskRequest: {apiUrl: "/api/marketplace/taskRequest/select"},
};

export function registerMarketplaceRefSelects(): void {
    registerRefSelects(MARKETPLACE_REF_SELECTS);
}

/** Side-effect: Maestro `addModelData` snapshots table configs at model import. */
registerMarketplaceRefSelects();
