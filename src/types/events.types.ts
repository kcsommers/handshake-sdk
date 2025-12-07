type Event = {
  id: number;
  name: string;
  start_date_time: string;
  end_date_time: string;
  type: string;
  medium: string;
  categories: string[];
  status: string;
  public: boolean;
  host_id: number;
  host_type: string;
  owner_id: number;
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
  is_registered: boolean;
  registered_at_date_time: string;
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
  labels: string[];
  updated_at: string;
};

export { Event, EventAttendance, EventEmployerEngagement, EventLabel };
