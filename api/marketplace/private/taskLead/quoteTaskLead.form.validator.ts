import {buildCreateZodSchema} from "../../../../../core/helpers/schemaDefBuilder";
import {validateSingleForm} from "../../../../../core/utilities/zod/shared.validator";
import {QuoteTaskLeadSchemaDef} from "./taskLead.schema-def";

export function quoteTaskLeadFormSchema(languageCode: string, form: any = null) {
    return validateSingleForm(languageCode, form).extend(
        buildCreateZodSchema(QuoteTaskLeadSchemaDef, languageCode, form).shape,
    );
}
