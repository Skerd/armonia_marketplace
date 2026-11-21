import type {PublicTask} from "../../public/shopTask/shopTask.types";
import type {TaskLeadQuote} from "../taskLead/taskLead.dto";
import type {TaskLeadStatus} from "../taskLead/taskLead.schema-def";

/** The caller's own lead on a task, if they have one: matched or from the board, with their quote (D172). */
export type TaskBoardOwnLead = {
    _id: string;
    status: TaskLeadStatus;
    bid?: TaskLeadQuote;
};

/** A task on the panel's task board: the public task (D172) and the caller's own lead and quote on it. */
export type TaskBoardTask = PublicTask & {myLead?: TaskBoardOwnLead};

export type TaskBoardResponse = {data: TaskBoardTask[]; total: number};
/** One task, unwrapped like a list route's `/single`. */
export type TaskBoardSingleResponse = TaskBoardTask;

/**
 * A company the signed-in portal user may quote for on a task (D172): one of their own, checked against their role
 * there, with that company's live quote on it, if any.
 */
export type TaskBoardPortalOption = {
    company: {_id: string; name: string};
    quote?: TaskLeadQuote;
};

export type TaskBoardPortalOptionsResponse = {data: TaskBoardPortalOption[]};
