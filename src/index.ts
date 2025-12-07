import { Employers } from "./api/employers";
import { Jobs } from "./api/jobs";
import { Students } from "./api/students";

class HandshakeSDK {
  public students: Students;
  public jobs: Jobs;
  public employers: Employers;

  constructor(apiToken: string, baseURL?: string, mock: boolean = false) {
    this.students = new Students(apiToken, baseURL, mock);
    this.jobs = new Jobs(apiToken, baseURL, mock);
    this.employers = new Employers(apiToken, baseURL, mock);
  }
}

export { HandshakeSDK };
