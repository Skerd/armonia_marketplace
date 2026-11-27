import {isBooleanZod, isObjectIdZod} from "../../../../../core/helpers/zodBuilder";
import {withSelectFormValidator} from "../../../../../core/utilities/zod/shared.validator";

export function listingCategorySelectFormSchema(languageCode: string, form: any = null) {
    return withSelectFormValidator(languageCode, form, {
        excludeCategoryId: isObjectIdZod(form?.["excludeCategoryIdLabel"] ?? "excludeCategoryId", languageCode).optional(),
        topLevel: isBooleanZod(form?.["topLevelLabel"] ?? "topLevel", languageCode).optional(),
        inCompanyBranches: isBooleanZod(form?.["inCompanyBranchesLabel"] ?? "inCompanyBranches", languageCode).optional(),
    })
}
