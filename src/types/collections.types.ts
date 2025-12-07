type Collection = {
  id: number;
  /** The name of the collection. */
  name: string;
  /** A list of employer IDs belonging to this collection. */
  employer_ids: number[];
  /** A list of job IDs belonging to this collection. */
  job_ids: number[];
  /** A list of event IDs belonging to this collection. */
  event_ids: number[];
  /** A list of career fair IDs belonging to this collection. */
  career_fair_ids: number[];
  created_at: string;
  updated_at: string;
};

export type { Collection };
