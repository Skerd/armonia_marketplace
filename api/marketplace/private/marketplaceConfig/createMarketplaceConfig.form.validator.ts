import {buildCreateZodSchema} from "../../../../../core/helpers/schemaDefBuilder";
import {MarketplaceConfigSchemaDef} from "./marketplaceConfig.schema-def";

export function createMarketplaceConfigFormSchema(languageCode: string, form: any = null) {
    return buildCreateZodSchema(MarketplaceConfigSchemaDef, languageCode, form);
}
