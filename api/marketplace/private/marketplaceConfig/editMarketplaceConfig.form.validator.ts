import {buildEditZodSchema} from "../../../../../core/helpers/schemaDefBuilder";
import {MarketplaceConfigSchemaDef} from "./marketplaceConfig.schema-def";

export function editMarketplaceConfigFormSchema(languageCode: string, form: any = null, permissions: any = {}, readPermissions: any = {}) {
    return buildEditZodSchema(MarketplaceConfigSchemaDef, languageCode, form, permissions, readPermissions);
}
