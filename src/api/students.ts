import { HandshakeClient } from './client';
import { PagedResponse } from './api.types';
import { Student } from '../types/students.types';

class Students extends HandshakeClient {
  /**
   * Retrieve a list of Students
   * @returns A PagedResponse containing a list of students
   */
  public listStudents(): Promise<PagedResponse<Student>> {
    return this.get<PagedResponse<Student>>('/students');
  }
}

export { Students };
