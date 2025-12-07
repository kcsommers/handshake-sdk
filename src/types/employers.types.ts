type Employer = {
  id: number;
  name: string;
  description: string;
  email: string;
  duns_number: string;
  size: string;
  phone: string;
  website: string;
  address: string;
  address_line_one: string;
  address_line_two: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  state: string;
  zipcode: string;
  industry_id: number;
  affiliations_parent_employer_ids: number[];
  is_suspended: boolean;
  created_at: string;
  updated_at: string;
};

type EmployerLabel = {
  employer_id: number;
  labels: string[];
  updated_at: string;
};

export { Employer, EmployerLabel };
