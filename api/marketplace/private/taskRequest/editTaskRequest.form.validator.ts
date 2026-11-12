import {buildEditZodSchema} from "../../../../../core/helpers/schemaDefBuilder";
import {TaskRequestSchemaDef} from "./taskRequest.schema-def";

export function editTaskRequestFormSchema(
    languageCode: string,
    form: any = null,
    permissions: Record<string, unknown> = {},
    readPermissions: Record<string, unknown> = {},
) {
    return buildEditZodSchema(TaskRequestSchemaDef, languageCode, form, permissions, readPermissions);
}
