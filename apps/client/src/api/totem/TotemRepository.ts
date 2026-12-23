import { GraphQLClient } from 'graphql-request'
import { useGraphqlRequestClient } from '~/src/api/lib/graphqlRequestClient'
import { CreateTotemCommentDocument, GetCommentsDocument, GetTotemDataDocument, GetTotemDocumentIdDocument } from '~/src/api/gql/graphql'

class TotemRepository {
  private commentsRelationPromise: Promise<string> | null = null
  constructor(private readonly graphqlRequestClient: GraphQLClient) {}

  // Comments are linked to the totem by its documentId (Strapi 5)
  private getCommentsRelation = () => {
    if (!this.commentsRelationPromise) {
      this.commentsRelationPromise = this.graphqlRequestClient.request(GetTotemDocumentIdDocument)
        .then((result) => `api::totem.totem:${result.totem?.data?.documentId}`)
        .catch((err) => {
          this.commentsRelationPromise = null
          throw err
        })
    }
    return this.commentsRelationPromise
  }

  fetchTotemData = async () => {
    return await this.graphqlRequestClient.request(GetTotemDataDocument)
  }

  getComments = async () => this.graphqlRequestClient.request(GetCommentsDocument, { relation: await this.getCommentsRelation() })

  createComment = async (params: {commentContent: string, authorName: string}) =>
    this.graphqlRequestClient.request(CreateTotemCommentDocument, { relation: await this.getCommentsRelation(), content: params.commentContent, authorId: String(Math.floor(Math.random() * 1000000)), authorName: params.authorName }, {
      // strapi comments plugin has weird behaviour, authorization token has higher priority even if parameter name is passed. This ensures that we don't send authorization token to comments so that name can be taken
      Authorization: ''
    })

}

export const useTotemRepository = () => {
  const graphqlClient = useGraphqlRequestClient()
  return new TotemRepository(graphqlClient)
}
