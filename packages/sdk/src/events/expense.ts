import { Events } from "../events";

export type ExpenseClaimCreatedEventData = {
  version: "v1";
  type: Events.EXPENSE_CLAIM_SUBMITTED;
  expenseClaimId: string;
};

export type ExpenseClaimApprovedEventData = {
  version: "v1";
  type: Events.EXPENSE_CLAIM_APPROVED;
  expenseClaimId: string;
};

