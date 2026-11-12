import {buildCreateZodSchema} from "../../../../../core/helpers/schemaDefBuilder";
import {TaskRequestSchemaDef} from "./taskRequest.schema-def";

export function createTaskRequestFormSchema(languageCode: string, form: any = null) {
    return buildCreateZodSchema(TaskRequestSchemaDef, languageCode, form);
}
