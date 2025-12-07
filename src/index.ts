import { HandshakeClient } from "./api/client";
import { Employers } from "./api/employers";
import { Jobs } from "./api/jobs";
import { Students } from "./api/students";

class Handshake {
  public students: Students;
  public jobs: Jobs;
  public employers: Employers;

  constructor(apiToken: string, baseURL?: string) {
    const client = new HandshakeClient(apiToken, baseURL);
    this.students = new Students(apiToken, baseURL);
    this.jobs = new Jobs(apiToken, baseURL);
    this.employers = new Employers(apiToken, baseURL);
  }
}

export { Handshake };
