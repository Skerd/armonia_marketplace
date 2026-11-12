import type {InferCreateForm} from "../../../../../core/helpers/schemaDefBuilder";

/** Where a lead stands for its provider (D143): set by the matching and the lead's own actions only. */
export const taskLeadStatuses = ["new", "viewed", "quoted", "declined", "won", "lost", "expired"] as const;
export type TaskLeadStatus = (typeof taskLeadStatuses)[number];

/** A provider's quote on a lead: the bid it places on the job, in the job's currency (D143). */
export const QuoteTaskLeadSchemaDef = {
    amount:       {type: "number", required: true, min: 0},
    proposal:     {type: "string", required: true, max: 5000},
    deliveryDays: {type: "number", required: true, min: 0},
} as const;

export type QuoteTaskLeadFormType = InferCreateForm<typeof QuoteTaskLeadSchemaDef> & {_id: string};
