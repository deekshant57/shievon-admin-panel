import { useMutation, useQuery, useQueryClient } from 'react-query';
import { toast } from 'react-toastify';
import { API_ENDPOINTS } from './client/api-endpoints';
import {
  AdminStoryPaginator,
  AdminStoryQuery,
  storyClient,
} from './client/story';

export const useAdminStoriesQuery = (params: AdminStoryQuery) => {
  const { data, error, isLoading } = useQuery<AdminStoryPaginator, Error>(
    [API_ENDPOINTS.ADMIN_STORIES, params],
    () => storyClient.paginated(params),
    { keepPreviousData: true },
  );

  return {
    stories: data?.data ?? [],
    paginatorInfo: data,
    loading: isLoading,
    error,
  };
};

export const useHideStoryMutation = () => {
  const queryClient = useQueryClient();
  return useMutation(storyClient.hide, {
    onSuccess: () => {
      toast.success('Story hidden');
    },
    onSettled: () => {
      queryClient.invalidateQueries(API_ENDPOINTS.ADMIN_STORIES);
    },
  });
};

export const useDeleteStoryMutation = () => {
  const queryClient = useQueryClient();
  return useMutation(storyClient.delete, {
    onSuccess: () => {
      toast.success('Story deleted');
    },
    onSettled: () => {
      queryClient.invalidateQueries(API_ENDPOINTS.ADMIN_STORIES);
    },
  });
};
