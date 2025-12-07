import { Job } from "../types/jobs.types";
import { PagedResponse } from "./api.types";
import { HandshakeClient } from "./client";

class Jobs extends HandshakeClient {
  /**
   * Retrieve a list of Jobs
   * @returns A PagedResponse containing a list of jobs
   */
  public listJobs(): Promise<PagedResponse<Job>> {
    return this.get<PagedResponse<Job>>("/jobs");
  }
}

export { Jobs };
