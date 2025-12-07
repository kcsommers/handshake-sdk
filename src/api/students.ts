import { students as mockStudents } from "../faker/students.faker";
import { Student } from "../types/students.types";
import { PagedResponse } from "./api.types";
import { HandshakeClient } from "./client";

class Students extends HandshakeClient {
  /**
   * Retrieve a list of Students
   * @returns A PagedResponse containing a list of students
   */
  public list(): Promise<PagedResponse<Student>> {
    if (this.mock) {
      return Promise.resolve({
        data: mockStudents,
        meta: {
          prev_cursor: null,
          next_cursor: null,
        },
      });
    }
    return this.get<PagedResponse<Student>>("/students");
  }
}

export { Students };
