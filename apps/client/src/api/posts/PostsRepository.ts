import { useApiCall, IApiCall } from '~/src/api/lib/apiCall'
import {
  CreateCommentDocument,
  DeleteCommentDocument,
  GetCommentsDocument,
} from '~/src/api/gql/graphql'
import { FileItem, TroopItem } from '~/src/api/strapiTypes'
import { GraphQLClient } from 'graphql-request'
import { useGraphqlRequestClient } from '~/src/api/lib/graphqlRequestClient'

export interface StrapiUser {
  attributes: {
    createdAt: string
    firstname: string
    lastname: string
    preferedLanguage: string
    updatedAt: string
    username: string
  }
  id: number
}

export interface Post {
  id: number
  documentId: string
  attributes: {
    title: string
    content: string
    files: { data: FileItem[] | null }
    troops: { data: TroopItem[] | null }
    schedule_publish_at: string | null
    createdAt: string
    updatedAt: string
    publishedAt: string
    public: boolean
    createdBy: { data: StrapiUser }
    updatedBy: { data: StrapiUser }
  }
}

interface Pagination {
  page: number
  pageSize: number
  pageCount: number
  total: number
}

interface Metadata {
  pagination: Pagination}

interface PostsResponse {
  data: Post[]
  meta: Metadata
}

interface PostsRequest {
  troopIds?: number[]
  pagination: {
    page: number
    pageSize: number
  }
}

interface PostResponse {
  data: Post
  meta: Metadata
}

class PostsRepository {
  constructor(
      private readonly fetch: IApiCall,
      private readonly graphqlRequestClient: GraphQLClient
  ) {}

  getPosts = async ( { troopIds, pagination }: PostsRequest): Promise<PostsResponse> => {
    let filterString = ''

    if (troopIds?.length) {
      filterString = troopIds?.reduce((prev, curr, i) => `${prev}&filters[troops][id][$in][${i}]=${curr}`, '')
    }

    let paginationString = ''
    if (pagination) {
      paginationString = `&pagination[page]=${pagination.page}&pagination[pageSize]=${pagination.pageSize}`
    }

    return (await this.fetch(`/posts?sort[0]=createdAt:desc&populate=*${filterString}${paginationString}`)).data as PostsResponse
  }

  /**
   * @param postId documentId of the post, or a numeric id from links created before Strapi 5
   */
  getPost = async (postId: string): Promise<PostResponse> => {
    if (/^\d+$/.test(postId)) {
      const response = (await this.fetch(`/posts?filters[id][$eq]=${postId}&populate=*`)).data as PostsResponse
      return { data: response.data[0], meta: response.meta }
    }
    return (await this.fetch(`/posts/${encodeURIComponent(postId)}?populate=*`)).data as PostResponse
  }

  getComments = async (postDocumentId: string) => {
    return await this.graphqlRequestClient.request(GetCommentsDocument, { relation: `api::post.post:${postDocumentId}` })
  }

  createComment = async (postDocumentId: string, commentContent: string) => {
    return await this.graphqlRequestClient.request(CreateCommentDocument, { relation: `api::post.post:${postDocumentId}`, content: commentContent })
  }

  deleteComment = async (postDocumentId: string, commentId: string) => {
    return await this.graphqlRequestClient.request(DeleteCommentDocument, { relation: `api::post.post:${postDocumentId}`, id: commentId })
  }

}

export const usePostsRepository = () => {
  const apiCall = useApiCall()
  const graphqlClient = useGraphqlRequestClient()

  return new PostsRepository(apiCall, graphqlClient)
}
