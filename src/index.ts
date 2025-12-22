import { Employers } from "./api/employers";
import { Jobs } from "./api/jobs";
import { Students } from "./api/students";

class HandshakeSDK {
  public students: Students;
  public jobs: Jobs;
  public employers: Employers;

  constructor(apiToken: string, baseURL: string) {
    this.students = new Students({ token: apiToken, baseURL });
    this.jobs = new Jobs({ token: apiToken, baseURL });
    this.employers = new Employers({ token: apiToken, baseURL });
  }
}

export { HandshakeSDK };
