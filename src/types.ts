// src/types.ts
export interface Post {
  objectId: string;
  title: string;
  author: string;
  content: string;
  publishedDate: number | Date; // Backendless bisa mengembalikan timestamp atau Date object
}

export interface PostForm {
  title: string;
  author: string;
  content: string;
  publishedDate?: Date;
  objectId?: string;
}
