import type {PortalSeller} from "../../../../../core/api/portal/public/portal/portal.dto";
import type {TaskLeadJob} from "../../private/taskLead/taskLead.dto";

/** How a task is going, as everyone may see it (D172): how many quotes and their average, never one quote's amount. */
export type PublicTaskQuotes = {
    count: number;
    /** The average price of the quotes, in the task's currency; absent while there are none. */
    average?: number;
};

/**
 * A task on the public task board (D172): what a provider sees of a job before the award (D143, D148), so city level
 * only and the approximate area, with the quotes' count and average. Street, postcode, exact pin and the buyer never.
 */
export type PublicTask = Omit<TaskLeadJob, "requester" | "address"> & {
    address?: Pick<NonNullable<TaskLeadJob["address"]>, "country" | "state" | "city">;
    quotes: PublicTaskQuotes;
};

/**
 * One task's page (D172): the task, the board it is posted on (the operator, with its site like any seller), and the
 * companies that sent a quote still in play, by name and site only, never with what they asked.
 */
export type ShopTaskResponse = {data: PublicTask & {seller?: PortalSeller; quotedBy: PortalSeller[]}};
