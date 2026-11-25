import type {DeletedData, OwnershipData, LifeCycleData, TableResponse} from "../../../../../core/types/shared.types";
import type {SimpleUser} from "../../../../../core/dto/user.dto";
import type {OrderWithTaskOrListing} from "../../../../dto/order.dto";
import type {DisputeStatus} from "./dispute.schema-def";

export type Dispute = OwnershipData & DeletedData & LifeCycleData & {
    _id: string;
    order?: OrderWithTaskOrListing;
    initiator?: SimpleUser;
    reason: string;
    status: DisputeStatus;
    resolution?: string;
    /** Only on the marketplace operator's list (D191): the caller is an admin of the operator and decides it. */
    canDecide?: boolean;
};

export type DisputeListResponse = TableResponse<Dispute>;

/** Whether the session company is the marketplace operator, which decides every dispute, and the caller one of its admins (D191). */
export type DisputeAccessResponse = {data: {isOperator: boolean; canDecide: boolean}};
