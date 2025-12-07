type Event = {
  id: number;
  name: string;
  start_date_time: string;
  end_date_time: string;
  /** The type of event. */
  type: string;
  /** The medium of the event, e.g., "virtual" or "in-person". */
  medium: string;
  /** A list of categories associated with the event. */
  categories: string[];
  /** The status of the event, e.g., "published" or "draft". */
  status: string;
  /** Whether the event is public. */
  public: boolean;
  host_id: number;
  /** The type of host, e.g., "School" or "Employer". */
  host_type: string;
  owner_id: number;
  /** The type of owner, e.g., "School" or "Employer". */
  owner_type: string;
  career_center_id: number;
  career_center: string;
  location: string;
  address_line_one: string;
  address_line_two: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  state: string;
  zipcode: string;
  responsible_contact_first_name: string;
  responsible_contact_last_name: string;
  responsible_contact_email: string;
  survey_id: number;
  created_at: string;
  updated_at: string;
};

type EventAttendance = {
  id: number;
  student_id: number;
  event_id: number;
  /** Whether the student is registered for the event. */
  is_registered: boolean;
  registered_at_date_time: string;
  /** Whether the student has checked in to the event. */
  is_checked_in: boolean;
  checked_in_at_date_time: string;
  created_at: string;
  updated_at: string;
};

type EventEmployerEngagement = {
  event_id: number;
  employer_id: number;
  responsible_contact_first_name: string;
  responsible_contact_last_name: string;
  responsible_contact_email: string;
  created_at: string;
  updated_at: string;
};

type EventLabel = {
  event_id: number;
  /** A list of labels associated with the event. */
  labels: string[];
  updated_at: string;
};

export type { Event, EventAttendance, EventEmployerEngagement, EventLabel };
