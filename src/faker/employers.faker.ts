import { faker } from "@faker-js/faker";
import { Employer } from "../types/employers.types";

const employers: Employer[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: faker.company.name(),
  description: faker.company.catchPhrase(),
  email: faker.internet.email(),
  duns_number: faker.string.numeric(9),
  size: faker.helpers.arrayElement([
    "1-10 employees",
    "11-50 employees",
    "51-200 employees",
    "201-500 employees",
    "501-1000 employees",
    "1001-5000 employees",
    "5001+ employees",
  ]),
  phone: faker.phone.number(),
  website: faker.internet.url(),
  address: faker.location.streetAddress(),
  address_line_one: faker.location.streetAddress(),
  address_line_two: faker.location.secondaryAddress(),
  city: faker.location.city(),
  country: faker.location.country(),
  latitude: faker.location.latitude(),
  longitude: faker.location.longitude(),
  state: faker.location.state(),
  zipcode: faker.location.zipCode(),
  industry_id: faker.number.int({ min: 1, max: 50 }),
  affiliations_parent_employer_ids: [faker.number.int({ min: 1, max: 100 })],
  is_suspended: faker.datatype.boolean(),
  created_at: faker.date.past().toISOString(),
  updated_at: faker.date.recent().toISOString(),
}));

export { employers };
