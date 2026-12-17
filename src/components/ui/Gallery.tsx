'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  initiative: 'childcare' | 'akshya_patra' | 'mission_2040';
}

interface EditorialGalleryProps {
  items: GalleryPhoto[];
  showFilters?: boolean;
}

type FilterKey = 'all' | GalleryPhoto['initiative'];

export function EditorialGallery({
  items,
  showFilters = true,
}: EditorialGalleryProps) {
  const t = useTranslations('Gallery');
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    filter === 'all'
      ? items
      : items.filter((item) => item.initiative === filter);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'all', label: t('all') },
    { key: 'childcare', label: t('childcare') },
    { key: 'akshya_patra', label: t('akshyaPatra') },
    { key: 'mission_2040', label: t('mission2040') },
  ];

  const activePhoto = activeIndex !== null ? filteredItems[activeIndex] : null;

  return (
    <div>
      {showFilters ? (
        <div
          role="tablist"
          aria-label="Gallery filter"
          className="mb-8 flex flex-wrap gap-2 border-b border-border pb-4"
        >
          {filters.map((f) => {
            const isSelected = filter === f.key;
            return (
              <button
                key={f.key}
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setFilter(f.key);
                  setActiveIndex(null);
                }}
                className={cn(
                  'cursor-pointer rounded-sm px-4 py-2 text-sm font-medium transition-colors',
                  isSelected
                    ? 'bg-teal text-ivory'
                    : 'bg-paper text-navy hover:bg-sage/60'
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => (
          <figure key={item.id} className="group">
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-md border border-border bg-sage/30 text-left"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
            {item.caption ? (
              <figcaption className="mt-2.5 text-sm text-ink-muted">
                {item.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>

      <AnimatePresence>
        {activePhoto ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-4"
            onClick={closeLightbox}
          >
            <div
              className="relative max-h-[90vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t('closeLightbox')}
                className="absolute -top-11 right-0 cursor-pointer p-2 text-ivory hover:text-gold"
              >
                <X className="h-6 w-6" />
              </button>

              <motion.div
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-navy"
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </motion.div>

              {activePhoto.caption ? (
                <p className="mt-3 text-center text-sm text-ivory/90">
                  {activePhoto.caption}
                </p>
              ) : null}

              {filteredItems.length > 1 ? (
                <div className="mt-4 flex justify-center gap-4">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={t('previousImage')}
                    className="cursor-pointer rounded-sm border border-ivory/30 p-2 text-ivory hover:border-gold hover:text-gold"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={t('nextImage')}
                    className="cursor-pointer rounded-sm border border-ivory/30 p-2 text-ivory hover:border-gold hover:text-gold"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
