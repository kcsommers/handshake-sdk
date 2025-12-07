import { jobs as mockJobs } from "../faker/jobs.faker";
import { Job } from "../types/jobs.types";
import { PagedResponse } from "./api.types";
import { HandshakeClient } from "./client";

class Jobs extends HandshakeClient {
  /**
   * Retrieve a list of Jobs
   * @returns A PagedResponse containing a list of jobs
   */
  public list(): Promise<PagedResponse<Job>> {
    if (this.mock) {
      return Promise.resolve({
        data: mockJobs,
        meta: {
          prev_cursor: null,
          next_cursor: null,
        },
      });
    }
    return this.get<PagedResponse<Job>>("/jobs");
  }
}

export { Jobs };
