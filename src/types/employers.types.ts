type Employer = {
  id: number;
  name: string;
  description: string;
  email: string;
  /** The employer's Dun & Bradstreet number. */
  duns_number: string;
  /** The size of the employer, e.g., "1-10 employees". */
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
  /** A list of parent employer IDs for this employer's affiliations. */
  affiliations_parent_employer_ids: number[];
  /** Whether the employer is suspended. */
  is_suspended: boolean;
  created_at: string;
  updated_at: string;
};

type EmployerLabel = {
  employer_id: number;
  /** A list of labels associated with the employer. */
  labels: string[];
  updated_at: string;
};

export type { Employer, EmployerLabel };
