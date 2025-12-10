import { Events } from "../events";

export type SuperBatchCreatedEventData = {
  version: "v1";
  type: Events.SUPERBATCH_CREATED;
  superBatchId: string;
};

