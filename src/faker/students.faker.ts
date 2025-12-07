import { faker } from "@faker-js/faker";
import { Student } from "../types/students.types";

const students: Student[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  username: faker.internet.username(),
  first_name: faker.person.firstName(),
  last_name: faker.person.lastName(),
  middle_name: faker.person.middleName(),
  preferred_name: faker.person.firstName(),
  is_archived: faker.datatype.boolean(),
  institution_email: faker.internet.email(),
  ethnicity: faker.helpers.arrayElement([
    "Asian",
    "Black or African American",
    "Hispanic or Latino",
    "White",
    "Other",
  ]),
  gender: faker.helpers.arrayElement([
    "Male",
    "Female",
    "Non-binary",
    "Prefer not to say",
  ]),
  is_activated: faker.datatype.boolean(),
  status: faker.helpers.arrayElement(["active", "inactive"]),
  colleges: [faker.company.name()],
  majors: [faker.person.jobArea()],
  minors: [faker.person.jobArea()],
  school_year: faker.helpers.arrayElement([
    "Freshman",
    "Sophomore",
    "Junior",
    "Senior",
  ]),
  card_id: faker.string.uuid(),
  is_profile_completed: faker.datatype.boolean(),
  profile_completion_date: faker.date.past().toISOString(),
  primary_education_level: "Bachelors",
  primary_cumulative_gpa: faker.number.float({
    min: 2.0,
    max: 4.0,
  }),
  education_ids: [faker.number.int({ min: 1, max: 100 })],
  created_at: faker.date.past().toISOString(),
  updated_at: faker.date.recent().toISOString(),
}));

export { students };
