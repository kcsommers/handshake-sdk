import { faker } from "@faker-js/faker";
import { Job } from "../types/jobs.types";

const jobs: Job[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: faker.person.jobTitle(),
  employer_id: faker.number.int({ min: 1, max: 20 }),
  start_date_time: faker.date.future().toISOString(),
  employment_type: faker.helpers.arrayElement([
    "Full-Time",
    "Part-Time",
    "Internship",
    "Contract",
  ]),
  type: faker.helpers.arrayElement(["Job", "Internship"]),
  pay_rate: `${faker.number.int({ min: 15, max: 100 })}/hour`,
  remote: faker.datatype.boolean(),
  external_url: faker.internet.url(),
  on_site: faker.datatype.boolean(),
  hybrid: faker.datatype.boolean(),
  archived: faker.datatype.boolean(),
  duration: faker.helpers.arrayElement(["3 months", "6 months", "1 year"]),
  salary_type: faker.helpers.arrayElement(["Annual", "Hourly"]),
  min_salary: faker.number.int({ min: 40000, max: 80000 }),
  max_salary: faker.number.int({ min: 80000, max: 150000 }),
  salary_has_upper_bound: true,
  salary_format: "range",
  salary_currency: "USD",
  pay_schedule: "Annual Salary",
  is_salary_disclosed: true,
  created_at: faker.date.past().toISOString(),
  updated_at: faker.date.recent().toISOString(),
}));

export { jobs };
