import { HttpClient } from './http-client';
import { API_ENDPOINTS } from './api-endpoints';
import { PaginatorInfo } from '@/types';

export type AdminStory = {
  id: string;
  media_type: 'image' | 'video';
  media_url: string;
  thumbnail_url: string | null;
  duration_ms: number | null;
  caption: string | null;
  created_at: string | null;
  expires_at: string;
  view_count: number;
  status: 'published' | 'hidden';
  shop_id: number;
};

export type AdminStoryPaginator = PaginatorInfo<AdminStory>;

export type AdminStoryQuery = {
  page?: number;
  limit?: number;
  shop_id?: number;
  status?: 'published' | 'hidden';
  search?: string;
};

export const storyClient = {
  paginated: (params: AdminStoryQuery) =>
    HttpClient.get<AdminStoryPaginator>(API_ENDPOINTS.ADMIN_STORIES, params),
  hide: (id: string) =>
    HttpClient.patch<AdminStory>(`${API_ENDPOINTS.ADMIN_STORIES}/${id}/hide`, {}),
  delete: (id: string) =>
    HttpClient.delete<{ id: string }>(`${API_ENDPOINTS.ADMIN_STORIES}/${id}`),
};
