import Layout from '@/components/layouts/admin';
import DataPanel from '@/components/page/data-panel';
import ErrorMessage from '@/components/ui/error-message';
import Loader from '@/components/ui/loader/loader';
import Button from '@/components/ui/button';
import { adminOnly } from '@/utils/auth-utils';
import { useState } from 'react';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import {
  useAdminStoriesQuery,
  useDeleteStoryMutation,
  useHideStoryMutation,
} from '@/data/story';

export default function StoriesPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<'published' | 'hidden' | ''>('');
  const { stories, paginatorInfo, loading, error } = useAdminStoriesQuery({
    page,
    limit: 15,
    status: status || undefined,
  });
  const hideStory = useHideStoryMutation();
  const deleteStory = useDeleteStoryMutation();

  if (loading) return <Loader text="Loading stories..." />;
  if (error) return <ErrorMessage message={error.message} />;

  return (
    <div className="min-w-0 max-w-full space-y-6 overflow-hidden">
      <DataPanel
        className="mb-0"
        title="Shop stories"
        toolbar={
          <div className="flex gap-2">
            <Button
              size="small"
              variant={status === '' ? 'normal' : 'outline'}
              onClick={() => {
                setStatus('');
                setPage(1);
              }}
            >
              All
            </Button>
            <Button
              size="small"
              variant={status === 'published' ? 'normal' : 'outline'}
              onClick={() => {
                setStatus('published');
                setPage(1);
              }}
            >
              Published
            </Button>
            <Button
              size="small"
              variant={status === 'hidden' ? 'normal' : 'outline'}
              onClick={() => {
                setStatus('hidden');
                setPage(1);
              }}
            >
              Hidden
            </Button>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-body">
                <th className="px-4 py-3">Preview</th>
                <th className="px-4 py-3">Shop</th>
                <th className="px-4 py-3">Caption</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Views</th>
                <th className="px-4 py-3">Expires</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {stories.map((story) => (
                <tr key={story.id} className="border-b align-top">
                  <td className="px-4 py-3">
                    {story.thumbnail_url || story.media_url ? (
                      // Story media is already a public URL from the API.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={story.thumbnail_url || story.media_url}
                        alt=""
                        className="h-16 w-12 rounded object-cover"
                      />
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="px-4 py-3">{story.shop_id}</td>
                  <td className="px-4 py-3">{story.caption || '—'}</td>
                  <td className="px-4 py-3">{story.status}</td>
                  <td className="px-4 py-3">{story.view_count}</td>
                  <td className="px-4 py-3">{story.expires_at}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {story.status !== 'hidden' ? (
                        <Button
                          size="small"
                          variant="outline"
                          loading={hideStory.isLoading}
                          onClick={() => hideStory.mutate(story.id)}
                        >
                          Hide
                        </Button>
                      ) : null}
                      <Button
                        size="small"
                        variant="outline"
                        loading={deleteStory.isLoading}
                        onClick={() => {
                          if (window.confirm('Delete this story?')) {
                            deleteStory.mutate(story.id);
                          }
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {stories.length === 0 ? (
                <tr>
                  <td className="px-4 py-6 text-body" colSpan={7}>
                    No stories found.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
        {paginatorInfo && paginatorInfo.last_page > 1 ? (
          <div className="flex items-center justify-end gap-2 px-4 py-3">
            <Button
              size="small"
              variant="outline"
              disabled={page <= 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              Previous
            </Button>
            <span className="text-sm text-body">
              Page {paginatorInfo.current_page} of {paginatorInfo.last_page}
            </span>
            <Button
              size="small"
              variant="outline"
              disabled={page >= paginatorInfo.last_page}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </Button>
          </div>
        ) : null}
      </DataPanel>
    </div>
  );
}

StoriesPage.authenticate = {
  permissions: adminOnly,
};
StoriesPage.Layout = Layout;

export const getStaticProps = async ({ locale }: any) => ({
  props: {
    ...(await serverSideTranslations(locale || 'en', ['common', 'table'])),
  },
});
