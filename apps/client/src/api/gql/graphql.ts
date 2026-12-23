/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  /** A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar. */
  DateTime: any;
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: any;
};

export type BooleanFilterInput = {
  and?: InputMaybe<Array<InputMaybe<Scalars['Boolean']>>>;
  between?: InputMaybe<Array<InputMaybe<Scalars['Boolean']>>>;
  contains?: InputMaybe<Scalars['Boolean']>;
  containsi?: InputMaybe<Scalars['Boolean']>;
  endsWith?: InputMaybe<Scalars['Boolean']>;
  eq?: InputMaybe<Scalars['Boolean']>;
  eqi?: InputMaybe<Scalars['Boolean']>;
  gt?: InputMaybe<Scalars['Boolean']>;
  gte?: InputMaybe<Scalars['Boolean']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Boolean']>>>;
  lt?: InputMaybe<Scalars['Boolean']>;
  lte?: InputMaybe<Scalars['Boolean']>;
  ne?: InputMaybe<Scalars['Boolean']>;
  nei?: InputMaybe<Scalars['Boolean']>;
  not?: InputMaybe<BooleanFilterInput>;
  notContains?: InputMaybe<Scalars['Boolean']>;
  notContainsi?: InputMaybe<Scalars['Boolean']>;
  notIn?: InputMaybe<Array<InputMaybe<Scalars['Boolean']>>>;
  notNull?: InputMaybe<Scalars['Boolean']>;
  null?: InputMaybe<Scalars['Boolean']>;
  or?: InputMaybe<Array<InputMaybe<Scalars['Boolean']>>>;
  startsWith?: InputMaybe<Scalars['Boolean']>;
};

export type Clubroom = {
  __typename?: 'Clubroom';
  /** @deprecated Use root level fields instead */
  attributes: Clubroom;
  content?: Maybe<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: Clubroom;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  photos: Array<Maybe<UploadFile>>;
  photos_connection?: Maybe<UploadFileRelationResponseCollection>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  title?: Maybe<Scalars['String']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};


export type ClubroomPhotosArgs = {
  filters?: InputMaybe<UploadFileFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type ClubroomPhotos_ConnectionArgs = {
  filters?: InputMaybe<UploadFileFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type ClubroomInput = {
  content?: InputMaybe<Scalars['String']>;
  locale?: InputMaybe<Scalars['String']>;
  photos?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  title?: InputMaybe<Scalars['String']>;
};

export type CommentAuthor = {
  __typename?: 'CommentAuthor';
  avatar?: Maybe<Scalars['String']>;
  email: Scalars['String'];
  id?: Maybe<Scalars['ID']>;
  name: Scalars['String'];
};

/** User type which was the author of comment - Strapi built-in or generic */
export enum CommentAuthorType {
  Generic = 'GENERIC',
  Strapi = 'STRAPI'
}

export type CommentNested = {
  __typename?: 'CommentNested';
  approvalStatus?: Maybe<Scalars['String']>;
  author?: Maybe<CommentAuthor>;
  blocked?: Maybe<Scalars['Boolean']>;
  blockedThread?: Maybe<Scalars['Boolean']>;
  children?: Maybe<Array<Maybe<CommentNested>>>;
  content: Scalars['String'];
  createdAt?: Maybe<Scalars['String']>;
  documentId?: Maybe<Scalars['String']>;
  id?: Maybe<Scalars['ID']>;
  reactions?: Maybe<Array<Maybe<CommentReactionCount>>>;
  removed?: Maybe<Scalars['Boolean']>;
  threadOf?: Maybe<CommentSingle>;
  updatedAt?: Maybe<Scalars['String']>;
};

export type CommentReactionCount = {
  __typename?: 'CommentReactionCount';
  count: Scalars['Int'];
  slug: Scalars['String'];
};

export type CommentReactionsMetaEntry = {
  __typename?: 'CommentReactionsMetaEntry';
  counts: Array<Maybe<CommentReactionCount>>;
  documentId: Scalars['String'];
};

export type CommentSingle = {
  __typename?: 'CommentSingle';
  approvalStatus?: Maybe<Scalars['String']>;
  author?: Maybe<CommentAuthor>;
  blocked?: Maybe<Scalars['Boolean']>;
  blockedThread?: Maybe<Scalars['Boolean']>;
  content: Scalars['String'];
  createdAt?: Maybe<Scalars['String']>;
  documentId?: Maybe<Scalars['String']>;
  id?: Maybe<Scalars['ID']>;
  reactions?: Maybe<Array<Maybe<CommentReactionCount>>>;
  removed?: Maybe<Scalars['Boolean']>;
  threadOf?: Maybe<CommentSingle>;
  updatedAt?: Maybe<Scalars['String']>;
};

export type CommentsCommentFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<CommentsCommentFiltersInput>>>;
  approvalStatus?: InputMaybe<StringFilterInput>;
  authorAvatar?: InputMaybe<StringFilterInput>;
  authorEmail?: InputMaybe<StringFilterInput>;
  authorId?: InputMaybe<StringFilterInput>;
  authorName?: InputMaybe<StringFilterInput>;
  authorUser?: InputMaybe<UsersPermissionsUserFiltersInput>;
  blockReason?: InputMaybe<StringFilterInput>;
  blocked?: InputMaybe<BooleanFilterInput>;
  blockedThread?: InputMaybe<BooleanFilterInput>;
  content?: InputMaybe<StringFilterInput>;
  createdAt?: InputMaybe<DateTimeFilterInput>;
  id?: InputMaybe<IdFilterInput>;
  isAdminComment?: InputMaybe<BooleanFilterInput>;
  locale?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<CommentsCommentFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<CommentsCommentFiltersInput>>>;
  publishedAt?: InputMaybe<DateTimeFilterInput>;
  related?: InputMaybe<StringFilterInput>;
  removed?: InputMaybe<BooleanFilterInput>;
  updatedAt?: InputMaybe<DateTimeFilterInput>;
};

export type ComponentHomepageHomeImage = {
  __typename?: 'ComponentHomepageHomeImage';
  /** @deprecated Use root level fields instead */
  attributes: ComponentHomepageHomeImage;
  background_color?: Maybe<Scalars['String']>;
  /** @deprecated Use root level fields instead */
  data: ComponentHomepageHomeImage;
  id: Scalars['ID'];
  photo: UploadFile;
  text?: Maybe<Scalars['String']>;
  text_color?: Maybe<Scalars['String']>;
};

export type ComponentHomepageHomeImageFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<ComponentHomepageHomeImageFiltersInput>>>;
  background_color?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<ComponentHomepageHomeImageFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<ComponentHomepageHomeImageFiltersInput>>>;
  text?: InputMaybe<StringFilterInput>;
  text_color?: InputMaybe<StringFilterInput>;
};

export type ComponentHomepageHomeImageInput = {
  background_color?: InputMaybe<Scalars['String']>;
  id?: InputMaybe<Scalars['ID']>;
  photo?: InputMaybe<Scalars['ID']>;
  text?: InputMaybe<Scalars['String']>;
  text_color?: InputMaybe<Scalars['String']>;
};

export type ComponentHomepageTroop = {
  __typename?: 'ComponentHomepageTroop';
  age_gender_information: Scalars['String'];
  /** @deprecated Use root level fields instead */
  attributes: ComponentHomepageTroop;
  /** @deprecated Use root level fields instead */
  data: ComponentHomepageTroop;
  description: Scalars['String'];
  id: Scalars['ID'];
  logo: UploadFile;
  title: Scalars['String'];
};

export type ComponentHomepageTroopFiltersInput = {
  age_gender_information?: InputMaybe<StringFilterInput>;
  and?: InputMaybe<Array<InputMaybe<ComponentHomepageTroopFiltersInput>>>;
  description?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<ComponentHomepageTroopFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<ComponentHomepageTroopFiltersInput>>>;
  title?: InputMaybe<StringFilterInput>;
};

export type ComponentHomepageTroopInput = {
  age_gender_information?: InputMaybe<Scalars['String']>;
  description?: InputMaybe<Scalars['String']>;
  id?: InputMaybe<Scalars['ID']>;
  logo?: InputMaybe<Scalars['ID']>;
  title?: InputMaybe<Scalars['String']>;
};

export type ComponentMenuItem = {
  __typename?: 'ComponentMenuItem';
  /** @deprecated Use root level fields instead */
  attributes: ComponentMenuItem;
  /** @deprecated Use root level fields instead */
  data: ComponentMenuItem;
  id: Scalars['ID'];
  items?: Maybe<Array<Maybe<ComponentMenuItem2>>>;
  label: Scalars['String'];
  link?: Maybe<Scalars['String']>;
  newTab?: Maybe<Scalars['Boolean']>;
};


export type ComponentMenuItemItemsArgs = {
  filters?: InputMaybe<ComponentMenuItem2FiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type ComponentMenuItem2 = {
  __typename?: 'ComponentMenuItem2';
  /** @deprecated Use root level fields instead */
  attributes: ComponentMenuItem2;
  /** @deprecated Use root level fields instead */
  data: ComponentMenuItem2;
  id: Scalars['ID'];
  label: Scalars['String'];
  link?: Maybe<Scalars['String']>;
  newTab?: Maybe<Scalars['Boolean']>;
};

export type ComponentMenuItem2FiltersInput = {
  and?: InputMaybe<Array<InputMaybe<ComponentMenuItem2FiltersInput>>>;
  label?: InputMaybe<StringFilterInput>;
  link?: InputMaybe<StringFilterInput>;
  newTab?: InputMaybe<BooleanFilterInput>;
  not?: InputMaybe<ComponentMenuItem2FiltersInput>;
  or?: InputMaybe<Array<InputMaybe<ComponentMenuItem2FiltersInput>>>;
};

export type ComponentMenuItem2Input = {
  id?: InputMaybe<Scalars['ID']>;
  label?: InputMaybe<Scalars['String']>;
  link?: InputMaybe<Scalars['String']>;
  newTab?: InputMaybe<Scalars['Boolean']>;
};

export type ComponentMenuItemFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<ComponentMenuItemFiltersInput>>>;
  items?: InputMaybe<ComponentMenuItem2FiltersInput>;
  label?: InputMaybe<StringFilterInput>;
  link?: InputMaybe<StringFilterInput>;
  newTab?: InputMaybe<BooleanFilterInput>;
  not?: InputMaybe<ComponentMenuItemFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<ComponentMenuItemFiltersInput>>>;
};

export type ComponentMenuItemInput = {
  id?: InputMaybe<Scalars['ID']>;
  items?: InputMaybe<Array<InputMaybe<ComponentMenuItem2Input>>>;
  label?: InputMaybe<Scalars['String']>;
  link?: InputMaybe<Scalars['String']>;
  newTab?: InputMaybe<Scalars['Boolean']>;
};

export type ComponentPersonCardKontakt = {
  __typename?: 'ComponentPersonCardKontakt';
  about?: Maybe<Scalars['String']>;
  /** @deprecated Use root level fields instead */
  attributes: ComponentPersonCardKontakt;
  /** @deprecated Use root level fields instead */
  data: ComponentPersonCardKontakt;
  email?: Maybe<Scalars['String']>;
  id: Scalars['ID'];
  name: Scalars['String'];
  nickname?: Maybe<Scalars['String']>;
  phone?: Maybe<Scalars['String']>;
  photo?: Maybe<UploadFile>;
  role?: Maybe<Scalars['String']>;
};

export type ComponentPersonCardKontaktFiltersInput = {
  about?: InputMaybe<StringFilterInput>;
  and?: InputMaybe<Array<InputMaybe<ComponentPersonCardKontaktFiltersInput>>>;
  email?: InputMaybe<StringFilterInput>;
  name?: InputMaybe<StringFilterInput>;
  nickname?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<ComponentPersonCardKontaktFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<ComponentPersonCardKontaktFiltersInput>>>;
  phone?: InputMaybe<StringFilterInput>;
  role?: InputMaybe<StringFilterInput>;
};

export type ComponentPersonCardKontaktInput = {
  about?: InputMaybe<Scalars['String']>;
  email?: InputMaybe<Scalars['String']>;
  id?: InputMaybe<Scalars['ID']>;
  name?: InputMaybe<Scalars['String']>;
  nickname?: InputMaybe<Scalars['String']>;
  phone?: InputMaybe<Scalars['String']>;
  photo?: InputMaybe<Scalars['ID']>;
  role?: InputMaybe<Scalars['String']>;
};

export type ComponentPersonCardTroop = {
  __typename?: 'ComponentPersonCardTroop';
  /** @deprecated Use root level fields instead */
  attributes: ComponentPersonCardTroop;
  contactCards?: Maybe<Array<Maybe<ComponentPersonCardKontakt>>>;
  /** @deprecated Use root level fields instead */
  data: ComponentPersonCardTroop;
  id: Scalars['ID'];
  name: Scalars['String'];
};


export type ComponentPersonCardTroopContactCardsArgs = {
  filters?: InputMaybe<ComponentPersonCardKontaktFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type ComponentPersonCardTroopFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<ComponentPersonCardTroopFiltersInput>>>;
  contactCards?: InputMaybe<ComponentPersonCardKontaktFiltersInput>;
  name?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<ComponentPersonCardTroopFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<ComponentPersonCardTroopFiltersInput>>>;
};

export type ComponentPersonCardTroopInput = {
  contactCards?: InputMaybe<Array<InputMaybe<ComponentPersonCardKontaktInput>>>;
  id?: InputMaybe<Scalars['ID']>;
  name?: InputMaybe<Scalars['String']>;
};

export type ComponentTotemLegend = {
  __typename?: 'ComponentTotemLegend';
  /** @deprecated Use root level fields instead */
  attributes: ComponentTotemLegend;
  audio: UploadFile;
  /** @deprecated Use root level fields instead */
  data: ComponentTotemLegend;
  id: Scalars['ID'];
  photo: UploadFile;
  title: Scalars['String'];
};

export type ComponentTotemLegendFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<ComponentTotemLegendFiltersInput>>>;
  not?: InputMaybe<ComponentTotemLegendFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<ComponentTotemLegendFiltersInput>>>;
  title?: InputMaybe<StringFilterInput>;
};

export type ComponentTotemLegendInput = {
  audio?: InputMaybe<Scalars['ID']>;
  id?: InputMaybe<Scalars['ID']>;
  photo?: InputMaybe<Scalars['ID']>;
  title?: InputMaybe<Scalars['String']>;
};

export type ComponentTotemTotemComment = {
  __typename?: 'ComponentTotemTotemComment';
  /** @deprecated Use root level fields instead */
  attributes: ComponentTotemTotemComment;
  /** @deprecated Use root level fields instead */
  data: ComponentTotemTotemComment;
  id: Scalars['ID'];
  name: Scalars['String'];
  text: Scalars['String'];
};

export type Contact = {
  __typename?: 'Contact';
  /** @deprecated Use root level fields instead */
  attributes: Contact;
  contactCards?: Maybe<Array<Maybe<ComponentPersonCardKontakt>>>;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: Contact;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  publishedAt?: Maybe<Scalars['DateTime']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};


export type ContactContactCardsArgs = {
  filters?: InputMaybe<ComponentPersonCardKontaktFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type ContactInput = {
  contactCards?: InputMaybe<Array<InputMaybe<ComponentPersonCardKontaktInput>>>;
  locale?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
};

export type CreateComment = {
  author?: InputMaybe<CreateCommentAuthor>;
  content: Scalars['String'];
  relation: Scalars['String'];
  threadOf?: InputMaybe<Scalars['ID']>;
};

export type CreateCommentAuthor = {
  avatar?: InputMaybe<Scalars['String']>;
  email?: InputMaybe<Scalars['String']>;
  id: Scalars['ID'];
  name: Scalars['String'];
};

export type CreateReport = {
  commentId?: InputMaybe<Scalars['ID']>;
  content: Scalars['String'];
  reason?: InputMaybe<ReportReason>;
  relation: Scalars['String'];
};

export type DateTimeFilterInput = {
  and?: InputMaybe<Array<InputMaybe<Scalars['DateTime']>>>;
  between?: InputMaybe<Array<InputMaybe<Scalars['DateTime']>>>;
  contains?: InputMaybe<Scalars['DateTime']>;
  containsi?: InputMaybe<Scalars['DateTime']>;
  endsWith?: InputMaybe<Scalars['DateTime']>;
  eq?: InputMaybe<Scalars['DateTime']>;
  eqi?: InputMaybe<Scalars['DateTime']>;
  gt?: InputMaybe<Scalars['DateTime']>;
  gte?: InputMaybe<Scalars['DateTime']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']>>>;
  lt?: InputMaybe<Scalars['DateTime']>;
  lte?: InputMaybe<Scalars['DateTime']>;
  ne?: InputMaybe<Scalars['DateTime']>;
  nei?: InputMaybe<Scalars['DateTime']>;
  not?: InputMaybe<DateTimeFilterInput>;
  notContains?: InputMaybe<Scalars['DateTime']>;
  notContainsi?: InputMaybe<Scalars['DateTime']>;
  notIn?: InputMaybe<Array<InputMaybe<Scalars['DateTime']>>>;
  notNull?: InputMaybe<Scalars['Boolean']>;
  null?: InputMaybe<Scalars['Boolean']>;
  or?: InputMaybe<Array<InputMaybe<Scalars['DateTime']>>>;
  startsWith?: InputMaybe<Scalars['DateTime']>;
};

export type DeleteMutationResponse = {
  __typename?: 'DeleteMutationResponse';
  documentId: Scalars['ID'];
};

export enum Enum_Topbar_Type {
  Info = 'info',
  Upozorneni = 'upozorneni'
}

export type FileInfoInput = {
  alternativeText?: InputMaybe<Scalars['String']>;
  caption?: InputMaybe<Scalars['String']>;
  name?: InputMaybe<Scalars['String']>;
};

export type FloatFilterInput = {
  and?: InputMaybe<Array<InputMaybe<Scalars['Float']>>>;
  between?: InputMaybe<Array<InputMaybe<Scalars['Float']>>>;
  contains?: InputMaybe<Scalars['Float']>;
  containsi?: InputMaybe<Scalars['Float']>;
  endsWith?: InputMaybe<Scalars['Float']>;
  eq?: InputMaybe<Scalars['Float']>;
  eqi?: InputMaybe<Scalars['Float']>;
  gt?: InputMaybe<Scalars['Float']>;
  gte?: InputMaybe<Scalars['Float']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Float']>>>;
  lt?: InputMaybe<Scalars['Float']>;
  lte?: InputMaybe<Scalars['Float']>;
  ne?: InputMaybe<Scalars['Float']>;
  nei?: InputMaybe<Scalars['Float']>;
  not?: InputMaybe<FloatFilterInput>;
  notContains?: InputMaybe<Scalars['Float']>;
  notContainsi?: InputMaybe<Scalars['Float']>;
  notIn?: InputMaybe<Array<InputMaybe<Scalars['Float']>>>;
  notNull?: InputMaybe<Scalars['Boolean']>;
  null?: InputMaybe<Scalars['Boolean']>;
  or?: InputMaybe<Array<InputMaybe<Scalars['Float']>>>;
  startsWith?: InputMaybe<Scalars['Float']>;
};

export type GenericMorph = Clubroom | ComponentHomepageHomeImage | ComponentHomepageTroop | ComponentMenuItem | ComponentMenuItem2 | ComponentPersonCardKontakt | ComponentPersonCardTroop | ComponentTotemLegend | ComponentTotemTotemComment | Contact | Homepage | I18NLocale | Leader | LeaderMenu | MemberRegistration | PhotoGallery | Post | ReviewWorkflowsWorkflow | ReviewWorkflowsWorkflowStage | TopBar | Totem | Troop | TroopContact | UploadFile | UploadFolder | UsersPermissionsPermission | UsersPermissionsRole | UsersPermissionsUser;

export type Homepage = {
  __typename?: 'Homepage';
  about: Scalars['String'];
  /** @deprecated Use root level fields instead */
  attributes: Homepage;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: Homepage;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  images?: Maybe<Array<Maybe<ComponentHomepageHomeImage>>>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  troops?: Maybe<Array<Maybe<ComponentHomepageTroop>>>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};


export type HomepageImagesArgs = {
  filters?: InputMaybe<ComponentHomepageHomeImageFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type HomepageTroopsArgs = {
  filters?: InputMaybe<ComponentHomepageTroopFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type HomepageInput = {
  about?: InputMaybe<Scalars['String']>;
  images?: InputMaybe<Array<InputMaybe<ComponentHomepageHomeImageInput>>>;
  locale?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  troops?: InputMaybe<Array<InputMaybe<ComponentHomepageTroopInput>>>;
};

export type I18NLocale = {
  __typename?: 'I18NLocale';
  /** @deprecated Use root level fields instead */
  attributes: I18NLocale;
  code?: Maybe<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: I18NLocale;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  name?: Maybe<Scalars['String']>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};

export type I18NLocaleEntityResponseCollection = {
  __typename?: 'I18NLocaleEntityResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<I18NLocale>;
  /** @deprecated Use the `pageInfo` field instead */
  meta: ResponseCollectionMeta;
  nodes: Array<I18NLocale>;
  pageInfo: Pagination;
};

export type I18NLocaleFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<I18NLocaleFiltersInput>>>;
  code?: InputMaybe<StringFilterInput>;
  createdAt?: InputMaybe<DateTimeFilterInput>;
  documentId?: InputMaybe<IdFilterInput>;
  name?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<I18NLocaleFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<I18NLocaleFiltersInput>>>;
  publishedAt?: InputMaybe<DateTimeFilterInput>;
  updatedAt?: InputMaybe<DateTimeFilterInput>;
};

export type IdFilterInput = {
  and?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  between?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  contains?: InputMaybe<Scalars['ID']>;
  containsi?: InputMaybe<Scalars['ID']>;
  endsWith?: InputMaybe<Scalars['ID']>;
  eq?: InputMaybe<Scalars['ID']>;
  eqi?: InputMaybe<Scalars['ID']>;
  gt?: InputMaybe<Scalars['ID']>;
  gte?: InputMaybe<Scalars['ID']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  lt?: InputMaybe<Scalars['ID']>;
  lte?: InputMaybe<Scalars['ID']>;
  ne?: InputMaybe<Scalars['ID']>;
  nei?: InputMaybe<Scalars['ID']>;
  not?: InputMaybe<IdFilterInput>;
  notContains?: InputMaybe<Scalars['ID']>;
  notContainsi?: InputMaybe<Scalars['ID']>;
  notIn?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  notNull?: InputMaybe<Scalars['Boolean']>;
  null?: InputMaybe<Scalars['Boolean']>;
  or?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  startsWith?: InputMaybe<Scalars['ID']>;
};

export type IdentifyCommentAuthor = {
  id: Scalars['ID'];
};

export type IntFilterInput = {
  and?: InputMaybe<Array<InputMaybe<Scalars['Int']>>>;
  between?: InputMaybe<Array<InputMaybe<Scalars['Int']>>>;
  contains?: InputMaybe<Scalars['Int']>;
  containsi?: InputMaybe<Scalars['Int']>;
  endsWith?: InputMaybe<Scalars['Int']>;
  eq?: InputMaybe<Scalars['Int']>;
  eqi?: InputMaybe<Scalars['Int']>;
  gt?: InputMaybe<Scalars['Int']>;
  gte?: InputMaybe<Scalars['Int']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Int']>>>;
  lt?: InputMaybe<Scalars['Int']>;
  lte?: InputMaybe<Scalars['Int']>;
  ne?: InputMaybe<Scalars['Int']>;
  nei?: InputMaybe<Scalars['Int']>;
  not?: InputMaybe<IntFilterInput>;
  notContains?: InputMaybe<Scalars['Int']>;
  notContainsi?: InputMaybe<Scalars['Int']>;
  notIn?: InputMaybe<Array<InputMaybe<Scalars['Int']>>>;
  notNull?: InputMaybe<Scalars['Boolean']>;
  null?: InputMaybe<Scalars['Boolean']>;
  or?: InputMaybe<Array<InputMaybe<Scalars['Int']>>>;
  startsWith?: InputMaybe<Scalars['Int']>;
};

export type JsonFilterInput = {
  and?: InputMaybe<Array<InputMaybe<Scalars['JSON']>>>;
  between?: InputMaybe<Array<InputMaybe<Scalars['JSON']>>>;
  contains?: InputMaybe<Scalars['JSON']>;
  containsi?: InputMaybe<Scalars['JSON']>;
  endsWith?: InputMaybe<Scalars['JSON']>;
  eq?: InputMaybe<Scalars['JSON']>;
  eqi?: InputMaybe<Scalars['JSON']>;
  gt?: InputMaybe<Scalars['JSON']>;
  gte?: InputMaybe<Scalars['JSON']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['JSON']>>>;
  lt?: InputMaybe<Scalars['JSON']>;
  lte?: InputMaybe<Scalars['JSON']>;
  ne?: InputMaybe<Scalars['JSON']>;
  nei?: InputMaybe<Scalars['JSON']>;
  not?: InputMaybe<JsonFilterInput>;
  notContains?: InputMaybe<Scalars['JSON']>;
  notContainsi?: InputMaybe<Scalars['JSON']>;
  notIn?: InputMaybe<Array<InputMaybe<Scalars['JSON']>>>;
  notNull?: InputMaybe<Scalars['Boolean']>;
  null?: InputMaybe<Scalars['Boolean']>;
  or?: InputMaybe<Array<InputMaybe<Scalars['JSON']>>>;
  startsWith?: InputMaybe<Scalars['JSON']>;
};

export type Leader = {
  __typename?: 'Leader';
  /** @deprecated Use root level fields instead */
  attributes: Leader;
  content?: Maybe<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: Leader;
  documentId: Scalars['ID'];
  files: Array<Maybe<UploadFile>>;
  files_connection?: Maybe<UploadFileRelationResponseCollection>;
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  publishedAt?: Maybe<Scalars['DateTime']>;
  title?: Maybe<Scalars['String']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};


export type LeaderFilesArgs = {
  filters?: InputMaybe<UploadFileFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type LeaderFiles_ConnectionArgs = {
  filters?: InputMaybe<UploadFileFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type LeaderInput = {
  content?: InputMaybe<Scalars['String']>;
  files?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  locale?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  title?: InputMaybe<Scalars['String']>;
};

export type LeaderMenu = {
  __typename?: 'LeaderMenu';
  /** @deprecated Use root level fields instead */
  attributes: LeaderMenu;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: LeaderMenu;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  items?: Maybe<Array<Maybe<ComponentMenuItem>>>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};


export type LeaderMenuItemsArgs = {
  filters?: InputMaybe<ComponentMenuItemFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type LeaderMenuInput = {
  items?: InputMaybe<Array<InputMaybe<ComponentMenuItemInput>>>;
  locale?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
};

export type MemberRegistration = {
  __typename?: 'MemberRegistration';
  /** @deprecated Use root level fields instead */
  attributes: MemberRegistration;
  content?: Maybe<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: MemberRegistration;
  documentId: Scalars['ID'];
  files: Array<Maybe<UploadFile>>;
  files_connection?: Maybe<UploadFileRelationResponseCollection>;
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  publishedAt?: Maybe<Scalars['DateTime']>;
  title?: Maybe<Scalars['String']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
  visible?: Maybe<Scalars['Boolean']>;
};


export type MemberRegistrationFilesArgs = {
  filters?: InputMaybe<UploadFileFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type MemberRegistrationFiles_ConnectionArgs = {
  filters?: InputMaybe<UploadFileFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type MemberRegistrationInput = {
  content?: InputMaybe<Scalars['String']>;
  files?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  locale?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  title?: InputMaybe<Scalars['String']>;
  visible?: InputMaybe<Scalars['Boolean']>;
};

export type ModerateCommentInput = {
  id: Scalars['ID'];
  relation: Scalars['String'];
};

export type Mutation = {
  __typename?: 'Mutation';
  approveComment: CommentSingle;
  blockComment: CommentSingle;
  blockCommentThread: CommentSingle;
  /** Change user password. Confirm with the current password. */
  changePassword?: Maybe<UsersPermissionsLoginPayload>;
  createPost?: Maybe<Post>;
  createReviewWorkflowsWorkflow?: Maybe<ReviewWorkflowsWorkflow>;
  createReviewWorkflowsWorkflowStage?: Maybe<ReviewWorkflowsWorkflowStage>;
  createTroop?: Maybe<Troop>;
  /** Create a new role */
  createUsersPermissionsRole?: Maybe<UsersPermissionsCreateRolePayload>;
  /** Create a new user */
  createUsersPermissionsUser: UsersPermissionsUserEntityResponse;
  deleteClubroom?: Maybe<DeleteMutationResponse>;
  deleteContact?: Maybe<DeleteMutationResponse>;
  deleteHomepage?: Maybe<DeleteMutationResponse>;
  deleteLeader?: Maybe<DeleteMutationResponse>;
  deleteLeaderMenu?: Maybe<DeleteMutationResponse>;
  deleteMemberRegistration?: Maybe<DeleteMutationResponse>;
  deletePhotoGallery?: Maybe<DeleteMutationResponse>;
  deletePost?: Maybe<DeleteMutationResponse>;
  deleteReviewWorkflowsWorkflow?: Maybe<DeleteMutationResponse>;
  deleteReviewWorkflowsWorkflowStage?: Maybe<DeleteMutationResponse>;
  deleteTopBar?: Maybe<DeleteMutationResponse>;
  deleteTotem?: Maybe<DeleteMutationResponse>;
  deleteTroop?: Maybe<DeleteMutationResponse>;
  deleteTroopContact?: Maybe<DeleteMutationResponse>;
  deleteUploadFile?: Maybe<UploadFile>;
  /** Delete an existing role */
  deleteUsersPermissionsRole?: Maybe<UsersPermissionsDeleteRolePayload>;
  /** Delete an existing user */
  deleteUsersPermissionsUser: UsersPermissionsUserEntityResponse;
  /** Confirm an email users email address */
  emailConfirmation?: Maybe<UsersPermissionsLoginPayload>;
  /** Request a reset password token */
  forgotPassword?: Maybe<UsersPermissionsPasswordPayload>;
  getCreateAbuseReport: Report;
  getCreateComment: CommentSingle;
  getRemoveComment: CommentSingle;
  getUpdateComment: CommentSingle;
  login: UsersPermissionsLoginPayload;
  /** Register a user */
  register: UsersPermissionsLoginPayload;
  rejectComment: CommentSingle;
  /** Reset user password. Confirm with a code (resetToken from forgotPassword) */
  resetPassword?: Maybe<UsersPermissionsLoginPayload>;
  resolveAbuseReport: Report;
  resolveAllAbuseReportsForComment: ReportsResolveBatch;
  resolveAllAbuseReportsForThread: ReportsResolveBatch;
  resolveCommentMultipleAbuseReports: ReportsResolveBatch;
  resolveMultipleAbuseReports: ReportsResolveBatch;
  unblockComment: CommentSingle;
  unblockCommentThread: CommentSingle;
  updateClubroom?: Maybe<Clubroom>;
  updateContact?: Maybe<Contact>;
  updateHomepage?: Maybe<Homepage>;
  updateLeader?: Maybe<Leader>;
  updateLeaderMenu?: Maybe<LeaderMenu>;
  updateMemberRegistration?: Maybe<MemberRegistration>;
  updatePhotoGallery?: Maybe<PhotoGallery>;
  updatePost?: Maybe<Post>;
  updateReviewWorkflowsWorkflow?: Maybe<ReviewWorkflowsWorkflow>;
  updateReviewWorkflowsWorkflowStage?: Maybe<ReviewWorkflowsWorkflowStage>;
  updateTopBar?: Maybe<TopBar>;
  updateTotem?: Maybe<Totem>;
  updateTroop?: Maybe<Troop>;
  updateTroopContact?: Maybe<TroopContact>;
  updateUploadFile: UploadFile;
  /** Update an existing role */
  updateUsersPermissionsRole?: Maybe<UsersPermissionsUpdateRolePayload>;
  /** Update an existing user */
  updateUsersPermissionsUser: UsersPermissionsUserEntityResponse;
};


export type MutationApproveCommentArgs = {
  input: ModerateCommentInput;
};


export type MutationBlockCommentArgs = {
  input: ModerateCommentInput;
};


export type MutationBlockCommentThreadArgs = {
  input: ModerateCommentInput;
};


export type MutationChangePasswordArgs = {
  currentPassword: Scalars['String'];
  password: Scalars['String'];
  passwordConfirmation: Scalars['String'];
};


export type MutationCreatePostArgs = {
  data: PostInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationCreateReviewWorkflowsWorkflowArgs = {
  data: ReviewWorkflowsWorkflowInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationCreateReviewWorkflowsWorkflowStageArgs = {
  data: ReviewWorkflowsWorkflowStageInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationCreateTroopArgs = {
  data: TroopInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationCreateUsersPermissionsRoleArgs = {
  data: UsersPermissionsRoleInput;
};


export type MutationCreateUsersPermissionsUserArgs = {
  data: UsersPermissionsUserInput;
};


export type MutationDeletePostArgs = {
  documentId: Scalars['ID'];
};


export type MutationDeleteReviewWorkflowsWorkflowArgs = {
  documentId: Scalars['ID'];
};


export type MutationDeleteReviewWorkflowsWorkflowStageArgs = {
  documentId: Scalars['ID'];
};


export type MutationDeleteTroopArgs = {
  documentId: Scalars['ID'];
};


export type MutationDeleteUploadFileArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteUsersPermissionsRoleArgs = {
  id: Scalars['ID'];
};


export type MutationDeleteUsersPermissionsUserArgs = {
  id: Scalars['ID'];
};


export type MutationEmailConfirmationArgs = {
  confirmation: Scalars['String'];
};


export type MutationForgotPasswordArgs = {
  email: Scalars['String'];
};


export type MutationGetCreateAbuseReportArgs = {
  input: CreateReport;
};


export type MutationGetCreateCommentArgs = {
  input: CreateComment;
};


export type MutationGetRemoveCommentArgs = {
  input: RemoveComment;
};


export type MutationGetUpdateCommentArgs = {
  input: UpdateComment;
};


export type MutationLoginArgs = {
  input: UsersPermissionsLoginInput;
};


export type MutationRegisterArgs = {
  input: UsersPermissionsRegisterInput;
};


export type MutationRejectCommentArgs = {
  input: ModerateCommentInput;
};


export type MutationResetPasswordArgs = {
  code: Scalars['String'];
  password: Scalars['String'];
  passwordConfirmation: Scalars['String'];
};


export type MutationResolveAbuseReportArgs = {
  input: ResolveAbuseReportInput;
};


export type MutationResolveAllAbuseReportsForCommentArgs = {
  input: ModerateCommentInput;
};


export type MutationResolveAllAbuseReportsForThreadArgs = {
  input: ModerateCommentInput;
};


export type MutationResolveCommentMultipleAbuseReportsArgs = {
  input: ResolveCommentMultipleAbuseReportsInput;
};


export type MutationResolveMultipleAbuseReportsArgs = {
  input: ResolveMultipleAbuseReportsInput;
};


export type MutationUnblockCommentArgs = {
  input: ModerateCommentInput;
};


export type MutationUnblockCommentThreadArgs = {
  input: ModerateCommentInput;
};


export type MutationUpdateClubroomArgs = {
  data: ClubroomInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateContactArgs = {
  data: ContactInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateHomepageArgs = {
  data: HomepageInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateLeaderArgs = {
  data: LeaderInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateLeaderMenuArgs = {
  data: LeaderMenuInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateMemberRegistrationArgs = {
  data: MemberRegistrationInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdatePhotoGalleryArgs = {
  data: PhotoGalleryInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdatePostArgs = {
  data: PostInput;
  documentId: Scalars['ID'];
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateReviewWorkflowsWorkflowArgs = {
  data: ReviewWorkflowsWorkflowInput;
  documentId: Scalars['ID'];
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateReviewWorkflowsWorkflowStageArgs = {
  data: ReviewWorkflowsWorkflowStageInput;
  documentId: Scalars['ID'];
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateTopBarArgs = {
  data: TopBarInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateTotemArgs = {
  data: TotemInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateTroopArgs = {
  data: TroopInput;
  documentId: Scalars['ID'];
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateTroopContactArgs = {
  data: TroopContactInput;
  status?: InputMaybe<PublicationStatus>;
};


export type MutationUpdateUploadFileArgs = {
  id: Scalars['ID'];
  info?: InputMaybe<FileInfoInput>;
};


export type MutationUpdateUsersPermissionsRoleArgs = {
  data: UsersPermissionsRoleInput;
  id: Scalars['ID'];
};


export type MutationUpdateUsersPermissionsUserArgs = {
  data: UsersPermissionsUserInput;
  id: Scalars['ID'];
};

export type Pagination = {
  __typename?: 'Pagination';
  page: Scalars['Int'];
  pageCount: Scalars['Int'];
  pageSize: Scalars['Int'];
  total: Scalars['Int'];
};

export type PaginationArg = {
  limit?: InputMaybe<Scalars['Int']>;
  page?: InputMaybe<Scalars['Int']>;
  pageSize?: InputMaybe<Scalars['Int']>;
  start?: InputMaybe<Scalars['Int']>;
};

export type PhotoGallery = {
  __typename?: 'PhotoGallery';
  /** @deprecated Use root level fields instead */
  attributes: PhotoGallery;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: PhotoGallery;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  publishedAt?: Maybe<Scalars['DateTime']>;
  troops?: Maybe<Array<Maybe<ComponentMenuItem>>>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};


export type PhotoGalleryTroopsArgs = {
  filters?: InputMaybe<ComponentMenuItemFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type PhotoGalleryInput = {
  locale?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  troops?: InputMaybe<Array<InputMaybe<ComponentMenuItemInput>>>;
};

export type Post = {
  __typename?: 'Post';
  /** @deprecated Use root level fields instead */
  attributes: Post;
  content: Scalars['String'];
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: Post;
  documentId: Scalars['ID'];
  files: Array<Maybe<UploadFile>>;
  files_connection?: Maybe<UploadFileRelationResponseCollection>;
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  public?: Maybe<Scalars['Boolean']>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  schedule_publish_at?: Maybe<Scalars['DateTime']>;
  title: Scalars['String'];
  troops: Array<Maybe<Troop>>;
  troops_connection?: Maybe<TroopRelationResponseCollection>;
  updatedAt?: Maybe<Scalars['DateTime']>;
  user_likes: Array<Maybe<UsersPermissionsUser>>;
  user_likes_connection?: Maybe<UsersPermissionsUserRelationResponseCollection>;
};


export type PostFilesArgs = {
  filters?: InputMaybe<UploadFileFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type PostFiles_ConnectionArgs = {
  filters?: InputMaybe<UploadFileFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type PostTroopsArgs = {
  filters?: InputMaybe<TroopFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type PostTroops_ConnectionArgs = {
  filters?: InputMaybe<TroopFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type PostUser_LikesArgs = {
  filters?: InputMaybe<UsersPermissionsUserFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type PostUser_Likes_ConnectionArgs = {
  filters?: InputMaybe<UsersPermissionsUserFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type PostFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<PostFiltersInput>>>;
  content?: InputMaybe<StringFilterInput>;
  createdAt?: InputMaybe<DateTimeFilterInput>;
  documentId?: InputMaybe<IdFilterInput>;
  not?: InputMaybe<PostFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<PostFiltersInput>>>;
  public?: InputMaybe<BooleanFilterInput>;
  publishedAt?: InputMaybe<DateTimeFilterInput>;
  schedule_publish_at?: InputMaybe<DateTimeFilterInput>;
  title?: InputMaybe<StringFilterInput>;
  troops?: InputMaybe<TroopFiltersInput>;
  updatedAt?: InputMaybe<DateTimeFilterInput>;
  user_likes?: InputMaybe<UsersPermissionsUserFiltersInput>;
};

export type PostInput = {
  content?: InputMaybe<Scalars['String']>;
  files?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  locale?: InputMaybe<Scalars['String']>;
  public?: InputMaybe<Scalars['Boolean']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  schedule_publish_at?: InputMaybe<Scalars['DateTime']>;
  title?: InputMaybe<Scalars['String']>;
  troops?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  user_likes?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
};

export type PostRelationResponseCollection = {
  __typename?: 'PostRelationResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<Post>;
  nodes: Array<Post>;
};

export enum PublicationFilter {
  HasPublishedVersion = 'HAS_PUBLISHED_VERSION',
  HasPublishedVersionDocument = 'HAS_PUBLISHED_VERSION_DOCUMENT',
  Modified = 'MODIFIED',
  NeverPublished = 'NEVER_PUBLISHED',
  NeverPublishedDocument = 'NEVER_PUBLISHED_DOCUMENT',
  PublishedWithoutDraft = 'PUBLISHED_WITHOUT_DRAFT',
  PublishedWithDraft = 'PUBLISHED_WITH_DRAFT',
  Unmodified = 'UNMODIFIED'
}

export enum PublicationStatus {
  Draft = 'DRAFT',
  Published = 'PUBLISHED'
}

export type Query = {
  __typename?: 'Query';
  clubroom?: Maybe<Clubroom>;
  contact?: Maybe<Contact>;
  findAllFlat?: Maybe<ResponseFindAll>;
  findAllInHierarchy: Array<Maybe<CommentNested>>;
  findAllPerAuthor?: Maybe<ResponseFindAllPerAuthor>;
  homepage?: Maybe<Homepage>;
  i18NLocale?: Maybe<I18NLocale>;
  i18NLocales: Array<Maybe<I18NLocale>>;
  i18NLocales_connection?: Maybe<I18NLocaleEntityResponseCollection>;
  leader?: Maybe<Leader>;
  leaderMenu?: Maybe<LeaderMenu>;
  me?: Maybe<UsersPermissionsMe>;
  memberRegistration?: Maybe<MemberRegistration>;
  reviewWorkflowsWorkflow?: Maybe<ReviewWorkflowsWorkflow>;
  reviewWorkflowsWorkflowStage?: Maybe<ReviewWorkflowsWorkflowStage>;
  reviewWorkflowsWorkflowStages: Array<Maybe<ReviewWorkflowsWorkflowStage>>;
  reviewWorkflowsWorkflowStages_connection?: Maybe<ReviewWorkflowsWorkflowStageEntityResponseCollection>;
  reviewWorkflowsWorkflows: Array<Maybe<ReviewWorkflowsWorkflow>>;
  reviewWorkflowsWorkflows_connection?: Maybe<ReviewWorkflowsWorkflowEntityResponseCollection>;
  topBar?: Maybe<TopBar>;
  totem?: Maybe<Totem>;
  troop?: Maybe<Troop>;
  troops: Array<Maybe<Troop>>;
  troops_connection?: Maybe<TroopEntityResponseCollection>;
  uploadFile?: Maybe<UploadFile>;
  uploadFiles: Array<Maybe<UploadFile>>;
  uploadFiles_connection?: Maybe<UploadFileEntityResponseCollection>;
  uploadFolder?: Maybe<UploadFolder>;
  uploadFolders: Array<Maybe<UploadFolder>>;
  uploadFolders_connection?: Maybe<UploadFolderEntityResponseCollection>;
  usersPermissionsRole?: Maybe<UsersPermissionsRole>;
  usersPermissionsRoles: Array<Maybe<UsersPermissionsRole>>;
  usersPermissionsRoles_connection?: Maybe<UsersPermissionsRoleEntityResponseCollection>;
  usersPermissionsUser?: Maybe<UsersPermissionsUser>;
  usersPermissionsUsers: Array<Maybe<UsersPermissionsUser>>;
  usersPermissionsUsers_connection?: Maybe<UsersPermissionsUserEntityResponseCollection>;
};


export type QueryClubroomArgs = {
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryContactArgs = {
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryFindAllFlatArgs = {
  filters?: InputMaybe<CommentsCommentFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  relation: Scalars['String'];
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type QueryFindAllInHierarchyArgs = {
  filters?: InputMaybe<CommentsCommentFiltersInput>;
  relation: Scalars['String'];
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type QueryFindAllPerAuthorArgs = {
  authorId: Scalars['Int'];
  authorType?: InputMaybe<CommentAuthorType>;
  filters?: InputMaybe<CommentsCommentFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type QueryHomepageArgs = {
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryI18NLocaleArgs = {
  documentId: Scalars['ID'];
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryI18NLocalesArgs = {
  filters?: InputMaybe<I18NLocaleFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryI18NLocales_ConnectionArgs = {
  filters?: InputMaybe<I18NLocaleFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryLeaderArgs = {
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryLeaderMenuArgs = {
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryMemberRegistrationArgs = {
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryReviewWorkflowsWorkflowArgs = {
  documentId: Scalars['ID'];
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryReviewWorkflowsWorkflowStageArgs = {
  documentId: Scalars['ID'];
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryReviewWorkflowsWorkflowStagesArgs = {
  filters?: InputMaybe<ReviewWorkflowsWorkflowStageFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryReviewWorkflowsWorkflowStages_ConnectionArgs = {
  filters?: InputMaybe<ReviewWorkflowsWorkflowStageFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryReviewWorkflowsWorkflowsArgs = {
  filters?: InputMaybe<ReviewWorkflowsWorkflowFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryReviewWorkflowsWorkflows_ConnectionArgs = {
  filters?: InputMaybe<ReviewWorkflowsWorkflowFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryTopBarArgs = {
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryTotemArgs = {
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryTroopArgs = {
  documentId: Scalars['ID'];
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryTroopsArgs = {
  filters?: InputMaybe<TroopFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryTroops_ConnectionArgs = {
  filters?: InputMaybe<TroopFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUploadFileArgs = {
  documentId: Scalars['ID'];
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUploadFilesArgs = {
  filters?: InputMaybe<UploadFileFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUploadFiles_ConnectionArgs = {
  filters?: InputMaybe<UploadFileFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUploadFolderArgs = {
  documentId: Scalars['ID'];
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUploadFoldersArgs = {
  filters?: InputMaybe<UploadFolderFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUploadFolders_ConnectionArgs = {
  filters?: InputMaybe<UploadFolderFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUsersPermissionsRoleArgs = {
  documentId: Scalars['ID'];
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUsersPermissionsRolesArgs = {
  filters?: InputMaybe<UsersPermissionsRoleFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUsersPermissionsRoles_ConnectionArgs = {
  filters?: InputMaybe<UsersPermissionsRoleFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUsersPermissionsUserArgs = {
  documentId: Scalars['ID'];
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUsersPermissionsUsersArgs = {
  filters?: InputMaybe<UsersPermissionsUserFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};


export type QueryUsersPermissionsUsers_ConnectionArgs = {
  filters?: InputMaybe<UsersPermissionsUserFiltersInput>;
  hasPublishedVersion?: InputMaybe<Scalars['Boolean']>;
  pagination?: InputMaybe<PaginationArg>;
  publicationFilter?: InputMaybe<PublicationFilter>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  status?: InputMaybe<PublicationStatus>;
};

export type RemoveComment = {
  author?: InputMaybe<IdentifyCommentAuthor>;
  id?: InputMaybe<Scalars['ID']>;
  relation: Scalars['String'];
};

export type Report = {
  __typename?: 'Report';
  content: Scalars['String'];
  createdAt?: Maybe<Scalars['String']>;
  id?: Maybe<Scalars['ID']>;
  reason?: Maybe<ReportReason>;
  related?: Maybe<CommentSingle>;
  updatedAt?: Maybe<Scalars['String']>;
};

/** Reason of abuse report */
export enum ReportReason {
  BadLanguage = 'BAD_LANGUAGE',
  Discrimination = 'DISCRIMINATION',
  Other = 'OTHER'
}

export type ReportsResolveBatch = {
  __typename?: 'ReportsResolveBatch';
  count: Scalars['Int'];
};

export type ResolveAbuseReportInput = {
  id: Scalars['ID'];
  relation: Scalars['String'];
  reportId: Scalars['Int'];
};

export type ResolveCommentMultipleAbuseReportsInput = {
  id: Scalars['ID'];
  relation: Scalars['String'];
  reportIds: Array<Scalars['Int']>;
};

export type ResolveMultipleAbuseReportsInput = {
  relation: Scalars['String'];
  reportIds: Array<Scalars['Int']>;
};

export type ResponseCollectionMeta = {
  __typename?: 'ResponseCollectionMeta';
  pagination: Pagination;
};

export type ResponseFindAll = {
  __typename?: 'ResponseFindAll';
  data: Array<Maybe<CommentSingle>>;
  meta?: Maybe<ResponseMeta>;
};

export type ResponseFindAllPerAuthor = {
  __typename?: 'ResponseFindAllPerAuthor';
  data: Array<Maybe<CommentSingle>>;
  meta?: Maybe<ResponseMeta>;
};

export type ResponseMeta = {
  __typename?: 'ResponseMeta';
  pagination?: Maybe<ResponsePagination>;
  reactions?: Maybe<Array<Maybe<CommentReactionsMetaEntry>>>;
};

export type ResponsePagination = {
  __typename?: 'ResponsePagination';
  limit?: Maybe<Scalars['Int']>;
  page?: Maybe<Scalars['Int']>;
  pageCount?: Maybe<Scalars['Int']>;
  pageSize?: Maybe<Scalars['Int']>;
  start?: Maybe<Scalars['Int']>;
  total?: Maybe<Scalars['Int']>;
};

export type ReviewWorkflowsWorkflow = {
  __typename?: 'ReviewWorkflowsWorkflow';
  /** @deprecated Use root level fields instead */
  attributes: ReviewWorkflowsWorkflow;
  contentTypes: Scalars['JSON'];
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: ReviewWorkflowsWorkflow;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  name: Scalars['String'];
  publishedAt?: Maybe<Scalars['DateTime']>;
  stageRequiredToPublish?: Maybe<ReviewWorkflowsWorkflowStage>;
  stages: Array<Maybe<ReviewWorkflowsWorkflowStage>>;
  stages_connection?: Maybe<ReviewWorkflowsWorkflowStageRelationResponseCollection>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};


export type ReviewWorkflowsWorkflowStagesArgs = {
  filters?: InputMaybe<ReviewWorkflowsWorkflowStageFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type ReviewWorkflowsWorkflowStages_ConnectionArgs = {
  filters?: InputMaybe<ReviewWorkflowsWorkflowStageFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type ReviewWorkflowsWorkflowEntityResponseCollection = {
  __typename?: 'ReviewWorkflowsWorkflowEntityResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<ReviewWorkflowsWorkflow>;
  /** @deprecated Use the `pageInfo` field instead */
  meta: ResponseCollectionMeta;
  nodes: Array<ReviewWorkflowsWorkflow>;
  pageInfo: Pagination;
};

export type ReviewWorkflowsWorkflowFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<ReviewWorkflowsWorkflowFiltersInput>>>;
  contentTypes?: InputMaybe<JsonFilterInput>;
  createdAt?: InputMaybe<DateTimeFilterInput>;
  documentId?: InputMaybe<IdFilterInput>;
  name?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<ReviewWorkflowsWorkflowFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<ReviewWorkflowsWorkflowFiltersInput>>>;
  publishedAt?: InputMaybe<DateTimeFilterInput>;
  stageRequiredToPublish?: InputMaybe<ReviewWorkflowsWorkflowStageFiltersInput>;
  stages?: InputMaybe<ReviewWorkflowsWorkflowStageFiltersInput>;
  updatedAt?: InputMaybe<DateTimeFilterInput>;
};

export type ReviewWorkflowsWorkflowInput = {
  contentTypes?: InputMaybe<Scalars['JSON']>;
  locale?: InputMaybe<Scalars['String']>;
  name?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  stageRequiredToPublish?: InputMaybe<Scalars['ID']>;
  stages?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
};

export type ReviewWorkflowsWorkflowStage = {
  __typename?: 'ReviewWorkflowsWorkflowStage';
  /** @deprecated Use root level fields instead */
  attributes: ReviewWorkflowsWorkflowStage;
  color?: Maybe<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: ReviewWorkflowsWorkflowStage;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  name?: Maybe<Scalars['String']>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
  workflow?: Maybe<ReviewWorkflowsWorkflow>;
};

export type ReviewWorkflowsWorkflowStageEntityResponseCollection = {
  __typename?: 'ReviewWorkflowsWorkflowStageEntityResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<ReviewWorkflowsWorkflowStage>;
  /** @deprecated Use the `pageInfo` field instead */
  meta: ResponseCollectionMeta;
  nodes: Array<ReviewWorkflowsWorkflowStage>;
  pageInfo: Pagination;
};

export type ReviewWorkflowsWorkflowStageFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<ReviewWorkflowsWorkflowStageFiltersInput>>>;
  color?: InputMaybe<StringFilterInput>;
  createdAt?: InputMaybe<DateTimeFilterInput>;
  documentId?: InputMaybe<IdFilterInput>;
  name?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<ReviewWorkflowsWorkflowStageFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<ReviewWorkflowsWorkflowStageFiltersInput>>>;
  publishedAt?: InputMaybe<DateTimeFilterInput>;
  updatedAt?: InputMaybe<DateTimeFilterInput>;
  workflow?: InputMaybe<ReviewWorkflowsWorkflowFiltersInput>;
};

export type ReviewWorkflowsWorkflowStageInput = {
  color?: InputMaybe<Scalars['String']>;
  locale?: InputMaybe<Scalars['String']>;
  name?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  workflow?: InputMaybe<Scalars['ID']>;
};

export type ReviewWorkflowsWorkflowStageRelationResponseCollection = {
  __typename?: 'ReviewWorkflowsWorkflowStageRelationResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<ReviewWorkflowsWorkflowStage>;
  nodes: Array<ReviewWorkflowsWorkflowStage>;
};

export type StringFilterInput = {
  and?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  between?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  contains?: InputMaybe<Scalars['String']>;
  containsi?: InputMaybe<Scalars['String']>;
  endsWith?: InputMaybe<Scalars['String']>;
  eq?: InputMaybe<Scalars['String']>;
  eqi?: InputMaybe<Scalars['String']>;
  gt?: InputMaybe<Scalars['String']>;
  gte?: InputMaybe<Scalars['String']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  lt?: InputMaybe<Scalars['String']>;
  lte?: InputMaybe<Scalars['String']>;
  ne?: InputMaybe<Scalars['String']>;
  nei?: InputMaybe<Scalars['String']>;
  not?: InputMaybe<StringFilterInput>;
  notContains?: InputMaybe<Scalars['String']>;
  notContainsi?: InputMaybe<Scalars['String']>;
  notIn?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  notNull?: InputMaybe<Scalars['Boolean']>;
  null?: InputMaybe<Scalars['Boolean']>;
  or?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  startsWith?: InputMaybe<Scalars['String']>;
};

export type TopBar = {
  __typename?: 'TopBar';
  /** @deprecated Use root level fields instead */
  attributes: TopBar;
  content?: Maybe<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: TopBar;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  publishedAt?: Maybe<Scalars['DateTime']>;
  type?: Maybe<Enum_Topbar_Type>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};

export type TopBarInput = {
  content?: InputMaybe<Scalars['String']>;
  locale?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  type?: InputMaybe<Enum_Topbar_Type>;
};

export type Totem = {
  __typename?: 'Totem';
  /** @deprecated Use root level fields instead */
  attributes: Totem;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: Totem;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  legend?: Maybe<Array<Maybe<ComponentTotemLegend>>>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};


export type TotemLegendArgs = {
  filters?: InputMaybe<ComponentTotemLegendFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type TotemInput = {
  legend?: InputMaybe<Array<InputMaybe<ComponentTotemLegendInput>>>;
  locale?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
};

export type Troop = {
  __typename?: 'Troop';
  /** @deprecated Use root level fields instead */
  attributes: Troop;
  color?: Maybe<Scalars['String']>;
  confidential?: Maybe<Scalars['Boolean']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: Troop;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  name: Scalars['String'];
  posts: Array<Maybe<Post>>;
  posts_connection?: Maybe<PostRelationResponseCollection>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  subscribed_users: Array<Maybe<UsersPermissionsUser>>;
  subscribed_users_connection?: Maybe<UsersPermissionsUserRelationResponseCollection>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};


export type TroopPostsArgs = {
  filters?: InputMaybe<PostFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type TroopPosts_ConnectionArgs = {
  filters?: InputMaybe<PostFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type TroopSubscribed_UsersArgs = {
  filters?: InputMaybe<UsersPermissionsUserFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type TroopSubscribed_Users_ConnectionArgs = {
  filters?: InputMaybe<UsersPermissionsUserFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type TroopContact = {
  __typename?: 'TroopContact';
  /** @deprecated Use root level fields instead */
  attributes: TroopContact;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: TroopContact;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  publishedAt?: Maybe<Scalars['DateTime']>;
  troop?: Maybe<Array<Maybe<ComponentPersonCardTroop>>>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};


export type TroopContactTroopArgs = {
  filters?: InputMaybe<ComponentPersonCardTroopFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type TroopContactInput = {
  locale?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  troop?: InputMaybe<Array<InputMaybe<ComponentPersonCardTroopInput>>>;
};

export type TroopEntityResponseCollection = {
  __typename?: 'TroopEntityResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<Troop>;
  /** @deprecated Use the `pageInfo` field instead */
  meta: ResponseCollectionMeta;
  nodes: Array<Troop>;
  pageInfo: Pagination;
};

export type TroopFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<TroopFiltersInput>>>;
  color?: InputMaybe<StringFilterInput>;
  confidential?: InputMaybe<BooleanFilterInput>;
  createdAt?: InputMaybe<DateTimeFilterInput>;
  documentId?: InputMaybe<IdFilterInput>;
  name?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<TroopFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<TroopFiltersInput>>>;
  posts?: InputMaybe<PostFiltersInput>;
  publishedAt?: InputMaybe<DateTimeFilterInput>;
  subscribed_users?: InputMaybe<UsersPermissionsUserFiltersInput>;
  updatedAt?: InputMaybe<DateTimeFilterInput>;
};

export type TroopInput = {
  color?: InputMaybe<Scalars['String']>;
  confidential?: InputMaybe<Scalars['Boolean']>;
  locale?: InputMaybe<Scalars['String']>;
  name?: InputMaybe<Scalars['String']>;
  posts?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  subscribed_users?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
};

export type TroopRelationResponseCollection = {
  __typename?: 'TroopRelationResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<Troop>;
  nodes: Array<Troop>;
};

export type UpdateComment = {
  author?: InputMaybe<IdentifyCommentAuthor>;
  content: Scalars['String'];
  id?: InputMaybe<Scalars['ID']>;
  relation: Scalars['String'];
};

export type UploadFile = {
  __typename?: 'UploadFile';
  alternativeText?: Maybe<Scalars['String']>;
  /** @deprecated Use root level fields instead */
  attributes: UploadFile;
  caption?: Maybe<Scalars['String']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: UploadFile;
  documentId: Scalars['ID'];
  ext?: Maybe<Scalars['String']>;
  focalPoint?: Maybe<Scalars['JSON']>;
  formats?: Maybe<Scalars['JSON']>;
  hash: Scalars['String'];
  height?: Maybe<Scalars['Int']>;
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  mime: Scalars['String'];
  name: Scalars['String'];
  previewUrl?: Maybe<Scalars['String']>;
  provider: Scalars['String'];
  provider_metadata?: Maybe<Scalars['JSON']>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  related?: Maybe<Array<Maybe<GenericMorph>>>;
  size: Scalars['Float'];
  updatedAt?: Maybe<Scalars['DateTime']>;
  url: Scalars['String'];
  width?: Maybe<Scalars['Int']>;
};

export type UploadFileEntityResponseCollection = {
  __typename?: 'UploadFileEntityResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<UploadFile>;
  /** @deprecated Use the `pageInfo` field instead */
  meta: ResponseCollectionMeta;
  nodes: Array<UploadFile>;
  pageInfo: Pagination;
};

export type UploadFileFiltersInput = {
  alternativeText?: InputMaybe<StringFilterInput>;
  and?: InputMaybe<Array<InputMaybe<UploadFileFiltersInput>>>;
  caption?: InputMaybe<StringFilterInput>;
  createdAt?: InputMaybe<DateTimeFilterInput>;
  documentId?: InputMaybe<IdFilterInput>;
  ext?: InputMaybe<StringFilterInput>;
  focalPoint?: InputMaybe<JsonFilterInput>;
  formats?: InputMaybe<JsonFilterInput>;
  hash?: InputMaybe<StringFilterInput>;
  height?: InputMaybe<IntFilterInput>;
  mime?: InputMaybe<StringFilterInput>;
  name?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<UploadFileFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<UploadFileFiltersInput>>>;
  previewUrl?: InputMaybe<StringFilterInput>;
  provider?: InputMaybe<StringFilterInput>;
  provider_metadata?: InputMaybe<JsonFilterInput>;
  publishedAt?: InputMaybe<DateTimeFilterInput>;
  size?: InputMaybe<FloatFilterInput>;
  updatedAt?: InputMaybe<DateTimeFilterInput>;
  url?: InputMaybe<StringFilterInput>;
  width?: InputMaybe<IntFilterInput>;
};

export type UploadFileRelationResponseCollection = {
  __typename?: 'UploadFileRelationResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<UploadFile>;
  nodes: Array<UploadFile>;
};

export type UploadFolder = {
  __typename?: 'UploadFolder';
  /** @deprecated Use root level fields instead */
  attributes: UploadFolder;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: UploadFolder;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  name: Scalars['String'];
  namePath?: Maybe<Scalars['String']>;
  parent?: Maybe<UploadFolder>;
  path: Scalars['String'];
  updatedAt?: Maybe<Scalars['DateTime']>;
};

export type UploadFolderEntityResponseCollection = {
  __typename?: 'UploadFolderEntityResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<UploadFolder>;
  /** @deprecated Use the `pageInfo` field instead */
  meta: ResponseCollectionMeta;
  nodes: Array<UploadFolder>;
  pageInfo: Pagination;
};

export type UploadFolderFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<UploadFolderFiltersInput>>>;
  children?: InputMaybe<UploadFolderFiltersInput>;
  createdAt?: InputMaybe<DateTimeFilterInput>;
  documentId?: InputMaybe<IdFilterInput>;
  name?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<UploadFolderFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<UploadFolderFiltersInput>>>;
  parent?: InputMaybe<UploadFolderFiltersInput>;
  path?: InputMaybe<StringFilterInput>;
  pathId?: InputMaybe<IntFilterInput>;
  updatedAt?: InputMaybe<DateTimeFilterInput>;
};

export type UsersPermissionsCreateRolePayload = {
  __typename?: 'UsersPermissionsCreateRolePayload';
  ok: Scalars['Boolean'];
};

export type UsersPermissionsDeleteRolePayload = {
  __typename?: 'UsersPermissionsDeleteRolePayload';
  ok: Scalars['Boolean'];
};

export type UsersPermissionsLoginInput = {
  identifier: Scalars['String'];
  password: Scalars['String'];
  provider?: Scalars['String'];
};

export type UsersPermissionsLoginPayload = {
  __typename?: 'UsersPermissionsLoginPayload';
  jwt?: Maybe<Scalars['String']>;
  user: UsersPermissionsMe;
};

export type UsersPermissionsMe = {
  __typename?: 'UsersPermissionsMe';
  blocked?: Maybe<Scalars['Boolean']>;
  confirmed?: Maybe<Scalars['Boolean']>;
  documentId: Scalars['ID'];
  email?: Maybe<Scalars['String']>;
  id: Scalars['ID'];
  role?: Maybe<UsersPermissionsMeRole>;
  username: Scalars['String'];
};

export type UsersPermissionsMeRole = {
  __typename?: 'UsersPermissionsMeRole';
  description?: Maybe<Scalars['String']>;
  id: Scalars['ID'];
  name: Scalars['String'];
  type?: Maybe<Scalars['String']>;
};

export type UsersPermissionsPasswordPayload = {
  __typename?: 'UsersPermissionsPasswordPayload';
  ok: Scalars['Boolean'];
};

export type UsersPermissionsPermission = {
  __typename?: 'UsersPermissionsPermission';
  action: Scalars['String'];
  /** @deprecated Use root level fields instead */
  attributes: UsersPermissionsPermission;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: UsersPermissionsPermission;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  publishedAt?: Maybe<Scalars['DateTime']>;
  role?: Maybe<UsersPermissionsRole>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};

export type UsersPermissionsPermissionFiltersInput = {
  action?: InputMaybe<StringFilterInput>;
  and?: InputMaybe<Array<InputMaybe<UsersPermissionsPermissionFiltersInput>>>;
  createdAt?: InputMaybe<DateTimeFilterInput>;
  documentId?: InputMaybe<IdFilterInput>;
  not?: InputMaybe<UsersPermissionsPermissionFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<UsersPermissionsPermissionFiltersInput>>>;
  publishedAt?: InputMaybe<DateTimeFilterInput>;
  role?: InputMaybe<UsersPermissionsRoleFiltersInput>;
  updatedAt?: InputMaybe<DateTimeFilterInput>;
};

export type UsersPermissionsPermissionRelationResponseCollection = {
  __typename?: 'UsersPermissionsPermissionRelationResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<UsersPermissionsPermission>;
  nodes: Array<UsersPermissionsPermission>;
};

export type UsersPermissionsRegisterInput = {
  email: Scalars['String'];
  password: Scalars['String'];
  username: Scalars['String'];
};

export type UsersPermissionsRole = {
  __typename?: 'UsersPermissionsRole';
  /** @deprecated Use root level fields instead */
  attributes: UsersPermissionsRole;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: UsersPermissionsRole;
  description?: Maybe<Scalars['String']>;
  documentId: Scalars['ID'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  name: Scalars['String'];
  permissions: Array<Maybe<UsersPermissionsPermission>>;
  permissions_connection?: Maybe<UsersPermissionsPermissionRelationResponseCollection>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  type?: Maybe<Scalars['String']>;
  updatedAt?: Maybe<Scalars['DateTime']>;
  users: Array<Maybe<UsersPermissionsUser>>;
  users_connection?: Maybe<UsersPermissionsUserRelationResponseCollection>;
};


export type UsersPermissionsRolePermissionsArgs = {
  filters?: InputMaybe<UsersPermissionsPermissionFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type UsersPermissionsRolePermissions_ConnectionArgs = {
  filters?: InputMaybe<UsersPermissionsPermissionFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type UsersPermissionsRoleUsersArgs = {
  filters?: InputMaybe<UsersPermissionsUserFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type UsersPermissionsRoleUsers_ConnectionArgs = {
  filters?: InputMaybe<UsersPermissionsUserFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type UsersPermissionsRoleEntityResponseCollection = {
  __typename?: 'UsersPermissionsRoleEntityResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<UsersPermissionsRole>;
  /** @deprecated Use the `pageInfo` field instead */
  meta: ResponseCollectionMeta;
  nodes: Array<UsersPermissionsRole>;
  pageInfo: Pagination;
};

export type UsersPermissionsRoleFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<UsersPermissionsRoleFiltersInput>>>;
  createdAt?: InputMaybe<DateTimeFilterInput>;
  description?: InputMaybe<StringFilterInput>;
  documentId?: InputMaybe<IdFilterInput>;
  name?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<UsersPermissionsRoleFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<UsersPermissionsRoleFiltersInput>>>;
  permissions?: InputMaybe<UsersPermissionsPermissionFiltersInput>;
  publishedAt?: InputMaybe<DateTimeFilterInput>;
  type?: InputMaybe<StringFilterInput>;
  updatedAt?: InputMaybe<DateTimeFilterInput>;
  users?: InputMaybe<UsersPermissionsUserFiltersInput>;
};

export type UsersPermissionsRoleInput = {
  description?: InputMaybe<Scalars['String']>;
  locale?: InputMaybe<Scalars['String']>;
  name?: InputMaybe<Scalars['String']>;
  permissions?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  type?: InputMaybe<Scalars['String']>;
  users?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
};

export type UsersPermissionsUpdateRolePayload = {
  __typename?: 'UsersPermissionsUpdateRolePayload';
  ok: Scalars['Boolean'];
};

export type UsersPermissionsUser = {
  __typename?: 'UsersPermissionsUser';
  /** @deprecated Use root level fields instead */
  attributes: UsersPermissionsUser;
  blocked?: Maybe<Scalars['Boolean']>;
  confirmed?: Maybe<Scalars['Boolean']>;
  createdAt?: Maybe<Scalars['DateTime']>;
  /** @deprecated Use root level fields instead */
  data: UsersPermissionsUser;
  documentId: Scalars['ID'];
  email: Scalars['String'];
  firstName: Scalars['String'];
  /** @deprecated Use `documentId` instead */
  id: Scalars['ID'];
  lastName?: Maybe<Scalars['String']>;
  nickName?: Maybe<Scalars['String']>;
  post_likes: Array<Maybe<Post>>;
  post_likes_connection?: Maybe<PostRelationResponseCollection>;
  provider?: Maybe<Scalars['String']>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  role?: Maybe<UsersPermissionsRole>;
  subscribing_troops: Array<Maybe<Troop>>;
  subscribing_troops_connection?: Maybe<TroopRelationResponseCollection>;
  updatedAt?: Maybe<Scalars['DateTime']>;
};


export type UsersPermissionsUserPost_LikesArgs = {
  filters?: InputMaybe<PostFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type UsersPermissionsUserPost_Likes_ConnectionArgs = {
  filters?: InputMaybe<PostFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type UsersPermissionsUserSubscribing_TroopsArgs = {
  filters?: InputMaybe<TroopFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


export type UsersPermissionsUserSubscribing_Troops_ConnectionArgs = {
  filters?: InputMaybe<TroopFiltersInput>;
  pagination?: InputMaybe<PaginationArg>;
  sort?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type UsersPermissionsUserEntityResponse = {
  __typename?: 'UsersPermissionsUserEntityResponse';
  data?: Maybe<UsersPermissionsUser>;
};

export type UsersPermissionsUserEntityResponseCollection = {
  __typename?: 'UsersPermissionsUserEntityResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<UsersPermissionsUser>;
  /** @deprecated Use the `pageInfo` field instead */
  meta: ResponseCollectionMeta;
  nodes: Array<UsersPermissionsUser>;
  pageInfo: Pagination;
};

export type UsersPermissionsUserFiltersInput = {
  and?: InputMaybe<Array<InputMaybe<UsersPermissionsUserFiltersInput>>>;
  blocked?: InputMaybe<BooleanFilterInput>;
  confirmed?: InputMaybe<BooleanFilterInput>;
  createdAt?: InputMaybe<DateTimeFilterInput>;
  documentId?: InputMaybe<IdFilterInput>;
  email?: InputMaybe<StringFilterInput>;
  firstName?: InputMaybe<StringFilterInput>;
  lastName?: InputMaybe<StringFilterInput>;
  nickName?: InputMaybe<StringFilterInput>;
  not?: InputMaybe<UsersPermissionsUserFiltersInput>;
  or?: InputMaybe<Array<InputMaybe<UsersPermissionsUserFiltersInput>>>;
  post_likes?: InputMaybe<PostFiltersInput>;
  provider?: InputMaybe<StringFilterInput>;
  publishedAt?: InputMaybe<DateTimeFilterInput>;
  role?: InputMaybe<UsersPermissionsRoleFiltersInput>;
  subscribing_troops?: InputMaybe<TroopFiltersInput>;
  updatedAt?: InputMaybe<DateTimeFilterInput>;
};

export type UsersPermissionsUserInput = {
  blocked?: InputMaybe<Scalars['Boolean']>;
  confirmationToken?: InputMaybe<Scalars['String']>;
  confirmed?: InputMaybe<Scalars['Boolean']>;
  email?: InputMaybe<Scalars['String']>;
  firstName?: InputMaybe<Scalars['String']>;
  lastName?: InputMaybe<Scalars['String']>;
  locale?: InputMaybe<Scalars['String']>;
  nickName?: InputMaybe<Scalars['String']>;
  password?: InputMaybe<Scalars['String']>;
  post_likes?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  provider?: InputMaybe<Scalars['String']>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  resetPasswordToken?: InputMaybe<Scalars['String']>;
  role?: InputMaybe<Scalars['ID']>;
  subscribing_troops?: InputMaybe<Array<InputMaybe<Scalars['ID']>>>;
  unsubscribeToken?: InputMaybe<Scalars['String']>;
  username?: InputMaybe<Scalars['String']>;
};

export type UsersPermissionsUserRelationResponseCollection = {
  __typename?: 'UsersPermissionsUserRelationResponseCollection';
  /** @deprecated Use `nodes` field instead */
  data: Array<UsersPermissionsUser>;
  nodes: Array<UsersPermissionsUser>;
};

export type GetClubroomDataQueryVariables = Exact<{ [key: string]: never; }>;


export type GetClubroomDataQuery = { __typename?: 'Query', clubroom?: { __typename?: 'Clubroom', data: { __typename?: 'Clubroom', attributes: { __typename?: 'Clubroom', title?: string | null, content?: string | null, photos?: { __typename?: 'UploadFileRelationResponseCollection', data: Array<{ __typename?: 'UploadFile', id: string, attributes: { __typename?: 'UploadFile', name: string, previewUrl?: string | null, url: string, formats?: any | null, caption?: string | null, width?: number | null, height?: number | null } }> } | null } } } | null };

export type GetContactCardsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetContactCardsQuery = { __typename?: 'Query', contact?: { __typename?: 'Contact', data: { __typename?: 'Contact', id: string, attributes: { __typename?: 'Contact', contactCards?: Array<{ __typename?: 'ComponentPersonCardKontakt', id: string, name: string, email?: string | null, about?: string | null, nickname?: string | null, phone?: string | null, role?: string | null, photo?: { __typename?: 'UploadFile', data: { __typename?: 'UploadFile', attributes: { __typename?: 'UploadFile', url: string } } } | null } | null> | null } } } | null };

export type HomepageQueryVariables = Exact<{ [key: string]: never; }>;


export type HomepageQuery = { __typename?: 'Query', homepage?: { __typename?: 'Homepage', data: { __typename?: 'Homepage', attributes: { __typename?: 'Homepage', about: string, images?: Array<{ __typename?: 'ComponentHomepageHomeImage', id: string, text?: string | null, background_color?: string | null, text_color?: string | null, photo: { __typename?: 'UploadFile', data: { __typename?: 'UploadFile', attributes: { __typename?: 'UploadFile', url: string, formats?: any | null } } } } | null> | null, troops?: Array<{ __typename?: 'ComponentHomepageTroop', title: string, age_gender_information: string, description: string, id: string, logo: { __typename?: 'UploadFile', data: { __typename?: 'UploadFile', attributes: { __typename?: 'UploadFile', url: string, formats?: any | null } } } } | null> | null } } } | null };

export type GetLeaderDataQueryVariables = Exact<{ [key: string]: never; }>;


export type GetLeaderDataQuery = { __typename?: 'Query', leader?: { __typename?: 'Leader', data: { __typename?: 'Leader', attributes: { __typename?: 'Leader', title?: string | null, content?: string | null, files?: { __typename?: 'UploadFileRelationResponseCollection', data: Array<{ __typename?: 'UploadFile', id: string, attributes: { __typename?: 'UploadFile', name: string, previewUrl?: string | null, url: string, formats?: any | null, caption?: string | null } }> } | null } } } | null };

export type GetMemberRegistrationDataQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMemberRegistrationDataQuery = { __typename?: 'Query', memberRegistration?: { __typename?: 'MemberRegistration', data: { __typename?: 'MemberRegistration', attributes: { __typename?: 'MemberRegistration', title?: string | null, content?: string | null, visible?: boolean | null, files?: { __typename?: 'UploadFileRelationResponseCollection', data: Array<{ __typename?: 'UploadFile', id: string, attributes: { __typename?: 'UploadFile', name: string, previewUrl?: string | null, url: string, formats?: any | null, caption?: string | null } }> } | null } } } | null };

export type CreateCommentMutationVariables = Exact<{
  relation: Scalars['String'];
  content: Scalars['String'];
}>;


export type CreateCommentMutation = { __typename?: 'Mutation', getCreateComment: { __typename?: 'CommentSingle', id?: string | null } };

export type DeleteCommentMutationVariables = Exact<{
  relation: Scalars['String'];
  id: Scalars['ID'];
}>;


export type DeleteCommentMutation = { __typename?: 'Mutation', getRemoveComment: { __typename?: 'CommentSingle', id?: string | null, removed?: boolean | null } };

export type GetCommentsQueryVariables = Exact<{
  relation: Scalars['String'];
}>;


export type GetCommentsQuery = { __typename?: 'Query', findAllFlat?: { __typename?: 'ResponseFindAll', data: Array<{ __typename?: 'CommentSingle', id?: string | null, content: string, blocked?: boolean | null, createdAt?: string | null, author?: { __typename?: 'CommentAuthor', id?: string | null, name: string, email: string, avatar?: string | null } | null } | null> } | null };

export type CreateTotemCommentMutationVariables = Exact<{
  relation: Scalars['String'];
  authorId: Scalars['ID'];
  authorName: Scalars['String'];
  content: Scalars['String'];
}>;


export type CreateTotemCommentMutation = { __typename?: 'Mutation', getCreateComment: { __typename?: 'CommentSingle', id?: string | null } };

export type GetTotemDataQueryVariables = Exact<{ [key: string]: never; }>;


export type GetTotemDataQuery = { __typename?: 'Query', totem?: { __typename?: 'Totem', data: { __typename?: 'Totem', attributes: { __typename?: 'Totem', legend?: Array<{ __typename?: 'ComponentTotemLegend', id: string, title: string, audio: { __typename?: 'UploadFile', data: { __typename?: 'UploadFile', attributes: { __typename?: 'UploadFile', url: string } } }, photo: { __typename?: 'UploadFile', data: { __typename?: 'UploadFile', id: string, attributes: { __typename?: 'UploadFile', caption?: string | null, formats?: any | null, url: string } } } } | null> | null } } } | null };

export type GetTotemDocumentIdQueryVariables = Exact<{ [key: string]: never; }>;


export type GetTotemDocumentIdQuery = { __typename?: 'Query', totem?: { __typename?: 'Totem', data: { __typename?: 'Totem', documentId: string } } | null };

export type ListTroopsQueryVariables = Exact<{ [key: string]: never; }>;


export type ListTroopsQuery = { __typename?: 'Query', troops?: { __typename?: 'TroopEntityResponseCollection', data: Array<{ __typename?: 'Troop', id: string, attributes: { __typename?: 'Troop', name: string, color?: string | null } }> } | null };


export const GetClubroomDataDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetClubroomData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"clubroom"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","alias":{"kind":"Name","value":"photos"},"name":{"kind":"Name","value":"photos_connection"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pagination"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"-1"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"previewUrl"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"formats"}},{"kind":"Field","name":{"kind":"Name","value":"caption"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}}]}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetClubroomDataQuery, GetClubroomDataQueryVariables>;
export const GetContactCardsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetContactCards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contact"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contactCards"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pagination"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"-1"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"about"}},{"kind":"Field","name":{"kind":"Name","value":"nickname"}},{"kind":"Field","name":{"kind":"Name","value":"phone"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"photo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetContactCardsQuery, GetContactCardsQueryVariables>;
export const HomepageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Homepage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"homepage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"images"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pagination"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"-1"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"photo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"formats"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"background_color"}},{"kind":"Field","name":{"kind":"Name","value":"text_color"}}]}},{"kind":"Field","name":{"kind":"Name","value":"about"}},{"kind":"Field","name":{"kind":"Name","value":"troops"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"age_gender_information"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"logo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"formats"}}]}}]}}]}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<HomepageQuery, HomepageQueryVariables>;
export const GetLeaderDataDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetLeaderData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"leader"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","alias":{"kind":"Name","value":"files"},"name":{"kind":"Name","value":"files_connection"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pagination"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"-1"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"previewUrl"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"formats"}},{"kind":"Field","name":{"kind":"Name","value":"caption"}}]}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetLeaderDataQuery, GetLeaderDataQueryVariables>;
export const GetMemberRegistrationDataDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetMemberRegistrationData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"memberRegistration"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"visible"}},{"kind":"Field","alias":{"kind":"Name","value":"files"},"name":{"kind":"Name","value":"files_connection"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pagination"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"-1"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"previewUrl"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"formats"}},{"kind":"Field","name":{"kind":"Name","value":"caption"}}]}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetMemberRegistrationDataQuery, GetMemberRegistrationDataQueryVariables>;
export const CreateCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"relation"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"content"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCreateComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"relation"},"value":{"kind":"Variable","name":{"kind":"Name","value":"relation"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"content"},"value":{"kind":"Variable","name":{"kind":"Name","value":"content"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<CreateCommentMutation, CreateCommentMutationVariables>;
export const DeleteCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"relation"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getRemoveComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"relation"},"value":{"kind":"Variable","name":{"kind":"Name","value":"relation"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"removed"}}]}}]}}]} as unknown as DocumentNode<DeleteCommentMutation, DeleteCommentMutationVariables>;
export const GetCommentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetComments"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"relation"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"findAllFlat"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relation"},"value":{"kind":"Variable","name":{"kind":"Name","value":"relation"}}},{"kind":"Argument","name":{"kind":"Name","value":"pagination"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"pageSize"},"value":{"kind":"IntValue","value":"1000"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"blocked"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"}}]}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]}}]} as unknown as DocumentNode<GetCommentsQuery, GetCommentsQueryVariables>;
export const CreateTotemCommentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateTotemComment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"relation"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"authorId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"authorName"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"content"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCreateComment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"relation"},"value":{"kind":"Variable","name":{"kind":"Name","value":"relation"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"content"},"value":{"kind":"Variable","name":{"kind":"Name","value":"content"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"author"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"authorId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"authorName"}}}]}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<CreateTotemCommentMutation, CreateTotemCommentMutationVariables>;
export const GetTotemDataDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetTotemData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totem"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"legend"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"audio"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"photo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"caption"}},{"kind":"Field","name":{"kind":"Name","value":"formats"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetTotemDataQuery, GetTotemDataQueryVariables>;
export const GetTotemDocumentIdDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetTotemDocumentId"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totem"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"documentId"}}]}}]}}]}}]} as unknown as DocumentNode<GetTotemDocumentIdQuery, GetTotemDocumentIdQueryVariables>;
export const ListTroopsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListTroops"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"troops"},"name":{"kind":"Name","value":"troops_connection"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"pagination"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"-1"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"data"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"attributes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"color"}}]}},{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]}}]} as unknown as DocumentNode<ListTroopsQuery, ListTroopsQueryVariables>;