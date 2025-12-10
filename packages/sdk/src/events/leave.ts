import { Events } from "../events";

export type LeaveRequestCreatedEventData = {
  version: "v1";
  type: Events.LEAVE_REQUEST_SUBMITTED;
  leaveRequestId: string;
};

export type LeaveRequestApprovedEventData = {
  version: "v1";
  type: Events.LEAVE_REQUEST_APPROVED;
  leaveRequestId: string;
};

