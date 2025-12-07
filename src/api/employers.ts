import { employers as mockEmployers } from "../faker/employers.faker";
import { Employer } from "../types/employers.types";
import { PagedResponse } from "./api.types";
import { HandshakeClient } from "./client";

class Employers extends HandshakeClient {
  /**
   * Retrieve a list of Employers
   * @returns A PagedResponse containing a list of employers
   */
  public list(): Promise<PagedResponse<Employer>> {
    if (this.mock) {
      return Promise.resolve({
        data: mockEmployers,
        meta: {
          prev_cursor: null,
          next_cursor: null,
        },
      });
    }
    return this.get<PagedResponse<Employer>>("/employers");
  }
}

export { Employers };
