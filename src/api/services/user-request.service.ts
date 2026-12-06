import apiClient from '../client';
import { USER_REQUEST_ENDPOINTS } from '../endpoints';

export type UserRequestType = 'summary_requested' | 'order';

export interface AddUserRequestBody {
  user_email: string;
  req_meta: string;
  req_type: UserRequestType;
  extras?: Record<string, unknown>;
}

export interface UserRequest extends AddUserRequestBody {
  _id: string;
  req_id: string;
  // Epoch time in milliseconds
  requested_at: number;
}

export interface ListUserRequestsRequestBody {
  page?: number;
  limit?: number;
}

// requested_at is returned pre-formatted as DD-MM-YYYY:HH:MM
export interface UserRequestListItem extends Omit<UserRequest, 'requested_at'> {
  requested_at: string;
}

export interface ListUserRequestsData {
  requests: UserRequestListItem[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface UserRequestErrorResponse {
  error: string;
}

export type AddUserRequestResponse = UserRequest | UserRequestErrorResponse;

export type ListUserRequestsResponse = ListUserRequestsData | UserRequestErrorResponse;

export const isUserRequestError = <T>(response: T | UserRequestErrorResponse): response is UserRequestErrorResponse =>
  typeof response === 'object' && response !== null && 'error' in response;

export const addUserRequest = async (body: AddUserRequestBody): Promise<AddUserRequestResponse> => {
  const { data } = await apiClient.post<AddUserRequestResponse>(USER_REQUEST_ENDPOINTS.add, body);

  return data;
};

export const listUserRequests = async (body: ListUserRequestsRequestBody = {}): Promise<ListUserRequestsResponse> => {
  const { data } = await apiClient.post<ListUserRequestsResponse>(USER_REQUEST_ENDPOINTS.list, body);

  return data;
};
