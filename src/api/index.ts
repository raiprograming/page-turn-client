// Barrel export for the API layer. Import from `src/api` throughout the
// app instead of reaching into individual files directly.

export { default as apiClient } from './client';
export * from './endpoints';
export * from './types';
export * as authService from './services/auth.service';
export * as hyperParameterService from './services/hyper-parameters.service';
export * as assetService from './services/asset.service';
export * as newsService from './services/news.service';
export * as bookService from './services/book.service';
export * as userRequestService from './services/user-request.service';
export type {
  AddUserRequestBody,
  AddUserRequestResponse,
  UserRequest,
  UserRequestListItem,
  ListUserRequestsData,
  ListUserRequestsRequestBody,
  ListUserRequestsResponse,
  UserRequestType,
  UserRequestErrorResponse,
} from './services/user-request.service';
export type {
  AddBookRequestBody,
  AddOrUpdateBookPageRequestBody,
  Book,
  BookCategoryRating,
  BookDetails,
  BookErrorResponse,
  BookImage,
  BookPage,
  DeleteBookPageRequestBody,
  DeleteBookRequestBody,
  ListBooksRequestBody,
} from './services/book.service';
export type { HyperParameterOption } from './services/hyper-parameters.service';
export type {
  NewsAddResponse,
  NewsDeleteResponse,
  NewsErrorResponse,
  NewsImage,
  NewsListItem,
  NewsListRequestBody,
  NewsRequestBody,
} from './services/news.service';
