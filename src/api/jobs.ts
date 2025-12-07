import { HandshakeClient } from './client';
import { PagedResponse } from './api.types';
import { Job } from '../types/jobs.types';

class Jobs extends HandshakeClient {
  /**
   * Retrieve a list of Jobs
   * @returns A PagedResponse containing a list of jobs
   */
  public listJobs(): Promise<PagedResponse<Job>> {
    return this.get<PagedResponse<Job>>('/jobs');
  }
}

export { Jobs };
