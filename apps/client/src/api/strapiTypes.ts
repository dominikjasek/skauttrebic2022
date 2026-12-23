/** Entities in the Strapi v4 response shape (Strapi 5 with v4 compatibility). */
export interface StrapiEntity<T> {
  id: number | string
  documentId?: string
  attributes: T
}

export type TroopItem = StrapiEntity<{
  name: string
  color?: string | null
  confidential?: boolean | null
}>

export type FileItem = StrapiEntity<{
  name: string
  url: string
  caption?: string | null
  previewUrl?: string | null
  formats?: unknown
}>
