export interface maincomment {
  comments: Comment[]
  total: number
  skip: number
  limit: number
}

export interface Commentt {
  id: number
  body: string
  postId: number
  likes: number
  user: User
}

export interface User {
  id: number
  username: string
  fullName: string
}
