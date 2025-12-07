type PagedResponse<T> = {
  data: T[];
  meta: {
    prev_cursor: string | null;
    next_cursor: string | null;
  };
};

type ApiError = {
  status: string;
  code: string;
  detail: string;
};

type ApiResponse<T> = {
  data: T;
};

export type { PagedResponse, ApiError, ApiResponse };
