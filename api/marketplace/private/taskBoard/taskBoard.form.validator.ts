import {z} from "zod";
import {isEnumZod, isIntegerZod, isObjectIdZod, stringMaxLengthZod, trimmedZod} from "../../../../../core/helpers/zodBuilder";

/** Online work or work done on site, as the shared categories say (D144). */
export const TASK_BOARD_DELIVERIES = ["onsite", "remote"] as const;
export type TaskBoardDelivery = (typeof TASK_BOARD_DELIVERIES)[number];

export const TASK_BOARD_PAGE_MAX = 50;

/** The panel's task board (D172): the open public tasks, a page at a time, narrowed like the portal's board. */
export type TaskBoardFormType = {
    search?: string;
    /** A category of the shared tree; its sub-categories are included. */
    category?: string;
    delivery?: TaskBoardDelivery;
    offset?: number;
    limit?: number;
};

export function taskBoardFormSchema(languageCode: string, form: any = null) {
    return z.object({
        search: trimmedZod(stringMaxLengthZod(form?.["searchLabel"] ?? "search", 200, languageCode)).optional(),
        category: isObjectIdZod(form?.["categoryLabel"] ?? "category", languageCode).optional(),
        delivery: isEnumZod(form?.["deliveryLabel"] ?? "delivery", TASK_BOARD_DELIVERIES, TASK_BOARD_DELIVERIES.join(", "), languageCode).optional(),
        offset: isIntegerZod(form?.["offsetLabel"] ?? "offset", languageCode, {min: 0, max: 100000}).optional(),
        limit: isIntegerZod(form?.["limitLabel"] ?? "limit", languageCode, {min: 1, max: TASK_BOARD_PAGE_MAX}).optional(),
    });
}
