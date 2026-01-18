import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type PostStatus = 'draft' | 'scheduled' | 'published'

export interface Post {
  id: string
  pillarId: string
  caption: string
  hashtags: string
  scheduledDate: string // ISO date string
  scheduledTime: string // HH:mm format
  templateId: string | null
  status: PostStatus
  mediaUrl?: string // Future: uploaded media
  likes?: number // Engagement metrics for published posts
  comments?: number // Engagement metrics for published posts
  createdAt: string
  updatedAt: string
}

interface PostsStore {
  posts: Post[]
  addPost: (post: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>) => void
  updatePost: (id: string, updates: Partial<Post>) => void
  deletePost: (id: string) => void
  getPostById: (id: string) => Post | undefined
  getDrafts: () => Post[]
  getScheduled: () => Post[]
  getPublished: () => Post[]
}

export const usePostsStore = create<PostsStore>()(
  persist(
    (set, get) => ({
      posts: [],

      addPost: (postData) => {
        const now = new Date().toISOString()
        const newPost: Post = {
          ...postData,
          id: `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          createdAt: now,
          updatedAt: now,
        }
        set((state) => ({
          posts: [...state.posts, newPost],
        }))
      },

      updatePost: (id, updates) => {
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === id
              ? { ...post, ...updates, updatedAt: new Date().toISOString() }
              : post
          ),
        }))
      },

      deletePost: (id) => {
        set((state) => ({
          posts: state.posts.filter((post) => post.id !== id),
        }))
      },

      getPostById: (id) => {
        return get().posts.find((post) => post.id === id)
      },

      getDrafts: () => {
        return get().posts.filter((post) => post.status === 'draft')
      },

      getScheduled: () => {
        return get().posts
          .filter((post) => post.status === 'scheduled')
          .sort((a, b) => {
            const dateA = new Date(`${a.scheduledDate} ${a.scheduledTime}`)
            const dateB = new Date(`${b.scheduledDate} ${b.scheduledTime}`)
            return dateA.getTime() - dateB.getTime()
          })
      },

      getPublished: () => {
        return get().posts
          .filter((post) => post.status === 'published')
          .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      },
    }),
    {
      name: 'planoly-posts-storage',
    }
  )
)
