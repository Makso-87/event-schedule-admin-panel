import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar.This scalar is serialized to a string in ISO 8601 format and parsed from a string in ISO 8601 format. */
  DateTimeISO: { input: any; output: any; }
};

export type CreateEventCategoryInput = {
  color: Scalars['String']['input'];
  description: Scalars['String']['input'];
  name: Scalars['String']['input'];
};

export type CreateEventInput = {
  categoryId: Scalars['String']['input'];
  endDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
  endTime?: InputMaybe<Scalars['String']['input']>;
  lent?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  place: Scalars['String']['input'];
  startDate: Scalars['DateTimeISO']['input'];
  startTime?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
};

export type CreateUserInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  middleName: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type DeleteEventCategoryInput = {
  ids: Array<Scalars['String']['input']>;
};

export type DeleteEventsInput = {
  ids: Array<Scalars['String']['input']>;
};

export type Event = {
  __typename?: 'Event';
  category: EventCategory;
  categoryId: Scalars['String']['output'];
  createdAt: Scalars['DateTimeISO']['output'];
  deletedAt: Scalars['DateTimeISO']['output'];
  endDate?: Maybe<Scalars['DateTimeISO']['output']>;
  endTime?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  lent?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  place: Scalars['String']['output'];
  startDate: Scalars['DateTimeISO']['output'];
  startTime?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTimeISO']['output'];
  url?: Maybe<Scalars['String']['output']>;
};

export type EventCategory = {
  __typename?: 'EventCategory';
  color: Scalars['String']['output'];
  createdAt: Scalars['DateTimeISO']['output'];
  deletedAt: Scalars['DateTimeISO']['output'];
  description: Scalars['String']['output'];
  events?: Maybe<Array<Event>>;
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  updatedAt: Scalars['DateTimeISO']['output'];
};

export type EventFilterInput = {
  categoryId?: InputMaybe<Scalars['String']['input']>;
  categoryIds?: InputMaybe<Array<Scalars['String']['input']>>;
  dateFrom?: InputMaybe<Scalars['String']['input']>;
  dateTo?: InputMaybe<Scalars['String']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
};

/** Поле для сортировки событий */
export enum EventSortField {
  Category = 'CATEGORY',
  CreatedAt = 'CREATED_AT',
  Name = 'NAME',
  Place = 'PLACE',
  StartDate = 'START_DATE'
}

export type EventSortInput = {
  direction?: SortDirection;
  field: EventSortField;
};

export type EventsResponse = {
  __typename?: 'EventsResponse';
  events: Array<Event>;
  total: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type LoginInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  createCategory: EventCategory;
  createEvent: Event;
  createUser: User;
  deleteCategories: Array<Scalars['String']['output']>;
  deleteEvents: Array<Scalars['String']['output']>;
  deleteUsers: Array<Scalars['String']['output']>;
  login: Scalars['String']['output'];
  updateCategory: EventCategory;
  updateEvent: Event;
};


export type MutationCreateCategoryArgs = {
  input: CreateEventCategoryInput;
};


export type MutationCreateEventArgs = {
  input: CreateEventInput;
};


export type MutationCreateUserArgs = {
  input: CreateUserInput;
};


export type MutationDeleteCategoriesArgs = {
  input: DeleteEventCategoryInput;
};


export type MutationDeleteEventsArgs = {
  input: DeleteEventsInput;
};


export type MutationDeleteUsersArgs = {
  input: UsersDeleteInput;
};


export type MutationLoginArgs = {
  input: LoginInput;
};


export type MutationUpdateCategoryArgs = {
  input: UpdateEventCategoryInput;
};


export type MutationUpdateEventArgs = {
  input: UpdateEventInput;
};

export type PaginationInput = {
  skip?: Scalars['Int']['input'];
  take?: Scalars['Int']['input'];
};

export type Query = {
  __typename?: 'Query';
  categories: Array<EventCategory>;
  events: Array<Event>;
  me: User;
  searchEvents: EventsResponse;
  users: Array<User>;
};


export type QuerySearchEventsArgs = {
  filter?: InputMaybe<EventFilterInput>;
  pagination?: InputMaybe<PaginationInput>;
  sort?: InputMaybe<EventSortInput>;
};

/** Направление сортировки */
export enum SortDirection {
  Asc = 'ASC',
  Desc = 'DESC'
}

export type UpdateEventCategoryInput = {
  color: Scalars['String']['input'];
  description: Scalars['String']['input'];
  id: Scalars['String']['input'];
  name: Scalars['String']['input'];
};

export type UpdateEventInput = {
  categoryId?: InputMaybe<Scalars['String']['input']>;
  endDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
  endTime?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['String']['input'];
  lent?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  place?: InputMaybe<Scalars['String']['input']>;
  startDate?: InputMaybe<Scalars['DateTimeISO']['input']>;
  startTime?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
};

export type User = {
  __typename?: 'User';
  createdAt: Scalars['DateTimeISO']['output'];
  deletedAt: Scalars['DateTimeISO']['output'];
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  id: Scalars['String']['output'];
  lastName: Scalars['String']['output'];
  middleName: Scalars['String']['output'];
  password: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  updatedAt: Scalars['DateTimeISO']['output'];
};

export type UsersDeleteInput = {
  ids: Array<Scalars['String']['input']>;
};

export type CreateCategoryMutationVariables = Exact<{
  input: CreateEventCategoryInput;
}>;


export type CreateCategoryMutation = { __typename?: 'Mutation', createCategory: { __typename?: 'EventCategory', id: string, name: string, color: string } };

export type CreateEventMutationVariables = Exact<{
  input: CreateEventInput;
}>;


export type CreateEventMutation = { __typename?: 'Mutation', createEvent: { __typename?: 'Event', id: string, name: string, startDate: any, endDate?: any | null, startTime?: string | null, endTime?: string | null, place: string, url?: string | null, lent?: string | null, category: { __typename?: 'EventCategory', id: string, name: string, color: string } } };

export type DeleteCategoriesMutationVariables = Exact<{
  input: DeleteEventCategoryInput;
}>;


export type DeleteCategoriesMutation = { __typename?: 'Mutation', deleteCategories: Array<string> };

export type DeleteEventsMutationVariables = Exact<{
  input: DeleteEventsInput;
}>;


export type DeleteEventsMutation = { __typename?: 'Mutation', deleteEvents: Array<string> };

export type LoginMutationVariables = Exact<{
  input: LoginInput;
}>;


export type LoginMutation = { __typename?: 'Mutation', login: string };

export type UpdateCategoryMutationVariables = Exact<{
  input: UpdateEventCategoryInput;
}>;


export type UpdateCategoryMutation = { __typename?: 'Mutation', updateCategory: { __typename?: 'EventCategory', id: string, name: string, description: string, color: string } };

export type UpdateEventMutationVariables = Exact<{
  input: UpdateEventInput;
}>;


export type UpdateEventMutation = { __typename?: 'Mutation', updateEvent: { __typename?: 'Event', id: string, name: string, startDate: any, startTime?: string | null, endTime?: string | null, place: string, url?: string | null, lent?: string | null, category: { __typename?: 'EventCategory', id: string, name: string, color: string } } };

export type CategoriesQueryVariables = Exact<{ [key: string]: never; }>;


export type CategoriesQuery = { __typename?: 'Query', categories: Array<{ __typename?: 'EventCategory', id: string, name: string, color: string, description: string, events?: Array<{ __typename?: 'Event', id: string, name: string }> | null }> };

export type EventsQueryVariables = Exact<{ [key: string]: never; }>;


export type EventsQuery = { __typename?: 'Query', events: Array<{ __typename?: 'Event', id: string, name: string, startDate: any, startTime?: string | null, endTime?: string | null, place: string, url?: string | null, lent?: string | null, createdAt: any, category: { __typename?: 'EventCategory', id: string, name: string, color: string } }> };

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { __typename?: 'Query', me: { __typename?: 'User', id: string, firstName: string, middleName: string, lastName: string, email: string, phone: string } };

export type SearchEventsQueryVariables = Exact<{
  filter?: InputMaybe<EventFilterInput>;
  sort?: InputMaybe<EventSortInput>;
  pagination?: InputMaybe<PaginationInput>;
}>;


export type SearchEventsQuery = { __typename?: 'Query', searchEvents: { __typename?: 'EventsResponse', total: number, totalPages: number, events: Array<{ __typename?: 'Event', id: string, name: string, startDate: any, startTime?: string | null, endTime?: string | null, place: string, url?: string | null, lent?: string | null, createdAt: any, category: { __typename?: 'EventCategory', id: string, name: string, color: string } }> } };

export type UsersQueryVariables = Exact<{ [key: string]: never; }>;


export type UsersQuery = { __typename?: 'Query', users: Array<{ __typename?: 'User', id: string, firstName: string, middleName: string, lastName: string, phone: string, email: string, password: string }> };


export const CreateCategoryDocument = gql`
    mutation CreateCategory($input: CreateEventCategoryInput!) {
  createCategory(input: $input) {
    id
    name
    color
  }
}
    `;
export type CreateCategoryMutationFn = Apollo.MutationFunction<CreateCategoryMutation, CreateCategoryMutationVariables>;
export type CreateCategoryMutationResult = Apollo.MutationResult<CreateCategoryMutation>;
export type CreateCategoryMutationOptions = Apollo.BaseMutationOptions<CreateCategoryMutation, CreateCategoryMutationVariables>;
export const CreateEventDocument = gql`
    mutation CreateEvent($input: CreateEventInput!) {
  createEvent(input: $input) {
    id
    name
    startDate
    endDate
    startTime
    endTime
    place
    url
    lent
    category {
      id
      name
      color
    }
  }
}
    `;
export type CreateEventMutationFn = Apollo.MutationFunction<CreateEventMutation, CreateEventMutationVariables>;
export type CreateEventMutationResult = Apollo.MutationResult<CreateEventMutation>;
export type CreateEventMutationOptions = Apollo.BaseMutationOptions<CreateEventMutation, CreateEventMutationVariables>;
export const DeleteCategoriesDocument = gql`
    mutation deleteCategories($input: DeleteEventCategoryInput!) {
  deleteCategories(input: $input)
}
    `;
export type DeleteCategoriesMutationFn = Apollo.MutationFunction<DeleteCategoriesMutation, DeleteCategoriesMutationVariables>;
export type DeleteCategoriesMutationResult = Apollo.MutationResult<DeleteCategoriesMutation>;
export type DeleteCategoriesMutationOptions = Apollo.BaseMutationOptions<DeleteCategoriesMutation, DeleteCategoriesMutationVariables>;
export const DeleteEventsDocument = gql`
    mutation deleteEvents($input: DeleteEventsInput!) {
  deleteEvents(input: $input)
}
    `;
export type DeleteEventsMutationFn = Apollo.MutationFunction<DeleteEventsMutation, DeleteEventsMutationVariables>;
export type DeleteEventsMutationResult = Apollo.MutationResult<DeleteEventsMutation>;
export type DeleteEventsMutationOptions = Apollo.BaseMutationOptions<DeleteEventsMutation, DeleteEventsMutationVariables>;
export const LoginDocument = gql`
    mutation Login($input: LoginInput!) {
  login(input: $input)
}
    `;
export type LoginMutationFn = Apollo.MutationFunction<LoginMutation, LoginMutationVariables>;
export type LoginMutationResult = Apollo.MutationResult<LoginMutation>;
export type LoginMutationOptions = Apollo.BaseMutationOptions<LoginMutation, LoginMutationVariables>;
export const UpdateCategoryDocument = gql`
    mutation updateCategory($input: UpdateEventCategoryInput!) {
  updateCategory(input: $input) {
    id
    name
    description
    color
  }
}
    `;
export type UpdateCategoryMutationFn = Apollo.MutationFunction<UpdateCategoryMutation, UpdateCategoryMutationVariables>;
export type UpdateCategoryMutationResult = Apollo.MutationResult<UpdateCategoryMutation>;
export type UpdateCategoryMutationOptions = Apollo.BaseMutationOptions<UpdateCategoryMutation, UpdateCategoryMutationVariables>;
export const UpdateEventDocument = gql`
    mutation updateEvent($input: UpdateEventInput!) {
  updateEvent(input: $input) {
    id
    name
    startDate
    startTime
    endTime
    place
    url
    lent
    category {
      id
      name
      color
    }
  }
}
    `;
export type UpdateEventMutationFn = Apollo.MutationFunction<UpdateEventMutation, UpdateEventMutationVariables>;
export type UpdateEventMutationResult = Apollo.MutationResult<UpdateEventMutation>;
export type UpdateEventMutationOptions = Apollo.BaseMutationOptions<UpdateEventMutation, UpdateEventMutationVariables>;
export const CategoriesDocument = gql`
    query Categories {
  categories {
    id
    name
    color
    description
    events {
      id
      name
    }
  }
}
    `;
export type CategoriesQueryResult = Apollo.QueryResult<CategoriesQuery, CategoriesQueryVariables>;
export const EventsDocument = gql`
    query Events {
  events {
    id
    name
    startDate
    startTime
    endTime
    place
    url
    lent
    createdAt
    category {
      id
      name
      color
    }
  }
}
    `;
export type EventsQueryResult = Apollo.QueryResult<EventsQuery, EventsQueryVariables>;
export const MeDocument = gql`
    query Me {
  me {
    id
    firstName
    middleName
    lastName
    email
    phone
  }
}
    `;
export type MeQueryResult = Apollo.QueryResult<MeQuery, MeQueryVariables>;
export const SearchEventsDocument = gql`
    query SearchEvents($filter: EventFilterInput, $sort: EventSortInput, $pagination: PaginationInput) {
  searchEvents(filter: $filter, sort: $sort, pagination: $pagination) {
    total
    totalPages
    events {
      id
      name
      startDate
      startTime
      endTime
      place
      url
      lent
      createdAt
      category {
        id
        name
        color
      }
    }
  }
}
    `;
export type SearchEventsQueryResult = Apollo.QueryResult<SearchEventsQuery, SearchEventsQueryVariables>;
export const UsersDocument = gql`
    query Users {
  users {
    id
    firstName
    middleName
    lastName
    phone
    email
    password
  }
}
    `;
export type UsersQueryResult = Apollo.QueryResult<UsersQuery, UsersQueryVariables>;