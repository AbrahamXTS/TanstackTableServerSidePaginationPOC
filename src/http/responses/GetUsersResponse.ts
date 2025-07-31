export interface GetUsersResponse {
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  content: User[];
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
}
