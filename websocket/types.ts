import type {PublicTaskQuotes} from "../api/marketplace/public/shopTask/shopTask.types";

/** Live updates of the public task board (D172); the panel and the portal use the same codes. */
export const MarketplaceWebSocketMessageCodes = {
    /** A task's public state changed: posted, quoted, closed, reopened or awarded. Sent to the board and the task's room. */
    TASK_UPDATED: "TASK_UPDATED",
    /** A quote reached the buyer's own task. Sent to the buyer only. */
    TASK_QUOTE_RECEIVED: "TASK_QUOTE_RECEIVED",
} as const;

/** The broadcast room every board page listens on. */
export const TASK_BOARD_ROOM = "liveTaskBoard";

/** The broadcast room family of one task's page (`liveTask_<id>`). */
export const TASK_ROOM_FAMILY = "liveTask";

/** The broadcast room of one task's page. */
export function taskRoom(taskId: string): string {
    return `${TASK_ROOM_FAMILY}_${taskId}`;
}

/** What everyone may know of a task's change: the same as the public task (D172), never a quote's amount. */
export type TaskUpdatedPayload = {
    taskId: string;
    status: "open" | "closed" | "awarded";
    quotes: PublicTaskQuotes;
};

export type TaskQuoteReceivedPayload = {taskId: string};
