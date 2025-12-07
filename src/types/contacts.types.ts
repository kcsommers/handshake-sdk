type Contact = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  /** The job title of the contact. */
  title: string;
  employer_id: number;
  cell_phone: string;
  phone: string;
  /** The year the contact graduated, if they are an alumnus. */
  alum_year: number;
  /** The source from which the contact was created. */
  contact_source: string;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
};

export type { Contact };
