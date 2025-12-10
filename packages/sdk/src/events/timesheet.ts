import { Events } from "../events";

export type TimesheetCreatedEventData = {
  version: "v1";
  type: Events.TIMESHEET_CREATED;
  timesheetId: string;
};

