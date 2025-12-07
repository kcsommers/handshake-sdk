import { Employer } from "../types/employers.types";
import { PagedResponse } from "./api.types";
import { HandshakeClient } from "./client";

class Employers extends HandshakeClient {
  /**
   * Retrieve a list of Employers
   * @returns A PagedResponse containing a list of employers
   */
  public listEmployers(): Promise<PagedResponse<Employer>> {
    return this.get<PagedResponse<Employer>>("/employers");
  }
}

export { Employers };
