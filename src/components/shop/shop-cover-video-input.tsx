import { CloseIcon } from '@/components/icons/close-icon';
import { UploadIcon } from '@/components/icons/upload-icon';
import Loader from '@/components/ui/loader/loader';
import { uploadClient } from '@/data/client/upload';
import classNames from 'classnames';
import { useTranslation } from 'next-i18next';
import { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';

const VIDEO_ACCEPT = {
  'video/mp4': ['.mp4'],
  'video/webm': ['.webm'],
  'video/quicktime': ['.mov'],
};
const MAX_SIZE = 100 * 1024 * 1024; // 100MB, matches POST /attachments/videos

export type ShopCoverVideoValue = {
  url: string;
  /** Present after a fresh upload; omitted when hydrating from cover_image.video. */
  id?: number;
};

type ShopCoverVideoInputProps = {
  value?: ShopCoverVideoValue | null;
  onChange: (value: ShopCoverVideoValue | null) => void;
  disabled?: boolean;
};

/**
 * Single shop-banner video picker. Uploads through POST /attachments/videos
 * and keeps { id, url } so shop create/update can send cover_video_id.
 * Removing a video only clears the shop field; vendors cannot DELETE /attachments/videos/:id.
 */
export default function ShopCoverVideoInput({
  value,
  onChange,
  disabled,
}: ShopCoverVideoInputProps) {
  const { t } = useTranslation();
  const [preview, setPreview] = useState<ShopCoverVideoValue | null>(
    value ?? null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPreview(value ?? null);
  }, [value]);

  const { getRootProps, getInputProps } = useDropzone({
    accept: VIDEO_ACCEPT,
    multiple: false,
    maxSize: MAX_SIZE,
    maxFiles: 1,
    disabled: disabled || loading,
    onDrop: async (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (!file) return;
      setError(null);
      setLoading(true);
      try {
        const items = await uploadClient.uploadVideos([file]);
        const uploaded = items[0];
        if (!uploaded?.url || uploaded.id == null) {
          throw new Error('Upload did not return a video id');
        }
        const next = { id: uploaded.id, url: uploaded.url };
        setPreview(next);
        onChange(next);
      } catch (err: any) {
        setError(
          err?.response?.data?.message ||
            err?.message ||
            t('error-upload-failed') ||
            'Upload failed',
        );
      } finally {
        setLoading(false);
      }
    },
    onDropRejected: (fileRejections) => {
      fileRejections.forEach((rejection) => {
        rejection.errors?.forEach((e) => {
          if (e.code === 'file-too-large') {
            setError(
              t('error-file-too-large') || 'File is too large (max 100MB)',
            );
          } else if (e.code === 'file-invalid-type') {
            setError(
              t('error-invalid-file-type') ||
                'Invalid file type (mp4, webm, mov only)',
            );
          }
        });
      });
    },
  });

  return (
    <section className="upload">
      {preview?.url ? (
        <div className="relative overflow-hidden rounded border border-border-200 bg-gray-100">
          <video
            src={preview.url}
            className="h-44 w-full object-contain"
            controls
            muted
            playsInline
            preload="metadata"
          />
          {!disabled ? (
            <button
              type="button"
              className="absolute right-2 top-2 inline-flex items-center gap-1 rounded bg-red-600 px-2 py-1 text-xs text-light"
              onClick={() => {
                setError(null);
                setPreview(null);
                onChange(null);
              }}
            >
              <CloseIcon width={10} height={10} />
              {t('form:shop-cover-video-remove')}
            </button>
          ) : null}
        </div>
      ) : (
        <div
          {...getRootProps({
            className: classNames(
              'relative flex h-36 cursor-pointer flex-col items-center justify-center rounded border-2 border-dashed border-border-base focus:border-accent-400 focus:outline-none',
              disabled || loading
                ? 'pointer-events-none select-none bg-[#EEF1F4] opacity-80'
                : 'cursor-pointer',
            ),
          })}
        >
          {!disabled ? <input {...getInputProps()} /> : null}
          {loading ? (
            <Loader simple={true} className="h-6 w-6" />
          ) : (
            <>
              <UploadIcon className="text-muted-light" />
              <p className="mt-4 text-center text-sm text-body">
                <span className="font-semibold text-accent">
                  {t('form:shop-cover-video-upload')}
                </span>
                <br />
                <span className="text-xs text-body">
                  mp4, webm, mov. Max 100MB.
                </span>
              </p>
            </>
          )}
        </div>
      )}
      {error ? (
        <p className="mt-3 text-center text-sm text-red-600">{error}</p>
      ) : null}
    </section>
  );
}
