import { useEffect, useState } from 'react';
import { Film, Image as ImageIcon, Plus, Users, Video, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LEADERSHIP_GALLERY, type GalleryMediaItem } from '../data/profile';

const STORAGE_KEY = 'cm_portfolio_custom_media_v1';

function isValidMediaUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function Leadership() {
  const [customItems, setCustomItems] = useState<GalleryMediaItem[]>([]);
  const [lightboxItem, setLightboxItem] = useState<GalleryMediaItem | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryMediaItem['category']>('Creative Media');
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [mediaUrl, setMediaUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [toolsText, setToolsText] = useState('Canva, Blender, CapCut');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCustomItems(parsed);
        }
      }
    } catch {
      // Ignore storage parsing issues
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        setAddOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allItems = [...LEADERSHIP_GALLERY, ...customItems];

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedTitle = title.trim();
    const trimmedCaption = caption.trim();
    const trimmedUrl = mediaUrl.trim();

    if (trimmedTitle.length < 3) {
      setFormError('Please enter a descriptive title (at least 3 characters).');
      return;
    }
    if (!isValidMediaUrl(trimmedUrl)) {
      setFormError('Please enter a valid http:// or https:// image or video URL.');
      return;
    }

    const newItem: GalleryMediaItem = {
      id: `custom_${Date.now().toString(36)}`,
      title: trimmedTitle,
      category,
      caption: trimmedCaption || 'Added to Leadership & Creative Work showcase.',
      tools: toolsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      mediaType,
      imageSrc: mediaType === 'image' ? trimmedUrl : undefined,
      videoSrc: mediaType === 'video' ? trimmedUrl : undefined,
    };

    const next = [...customItems, newItem];
    setCustomItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }

    setTitle('');
    setMediaUrl('');
    setCaption('');
    setAddOpen(false);
  };

  return (
    <section id="leadership" className="scroll-mt-24 border-t border-slate-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#38BDF8]">
              05 · Leadership &amp; Creative Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Community, Direction &amp; AI Media.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex min-h-10 w-fit items-center gap-2 rounded-lg border border-slate-700 bg-[#0D1422] px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8] whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>Add Image or Video</span>
          </button>
        </div>

        {/* Visual Gallery Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {allItems.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setLightboxItem(item)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D1422] transition-colors duration-200 hover:border-[#38BDF8]/45 cursor-pointer"
            >
              {item.mediaType === 'image' && item.imageSrc ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070B14]">
                  <img
                    src={item.imageSrc}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1422] via-transparent to-transparent"
                  />
                </div>
              ) : item.mediaType === 'video' && item.videoSrc ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070B14]">
                  <video
                    src={item.videoSrc}
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-[#070B14] p-7">
                  <div
                    aria-hidden="true"
                    className="studio-grid pointer-events-none absolute inset-0 opacity-75"
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="font-mono text-xs text-[#38BDF8]">{item.category}</span>
                    {item.category === 'Leadership' ? (
                      <Users className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                    ) : (
                      <Film className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                    )}
                  </div>
                  <div className="relative">
                    {item.metric && (
                      <p className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                        {item.metric}
                      </p>
                    )}
                    <p className="mt-2 max-w-sm text-xs text-[#94A3B8]">
                      Click to view details or expand this showcase entry.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                  <span className="text-[#38BDF8]">{item.category}</span>
                  {item.metric && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.metric}</span>
                    </>
                  )}
                </div>

                <h3 className="mt-2 font-display text-lg font-semibold text-[#F8FAFC] transition-colors group-hover:text-[#38BDF8]">
                  {item.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                  {item.caption}
                </p>

                <div className="mt-4 border-t border-slate-800/70 pt-3.5 font-mono text-xs text-[#94A3B8]">
                  {item.tools.join(' · ')}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0D1422] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close media viewer"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#070B14]/90 text-[#F8FAFC] hover:border-[#38BDF8] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {lightboxItem.mediaType === 'image' && lightboxItem.imageSrc && (
                <div className="aspect-[4/3] w-full bg-[#070B14]">
                  <img
                    src={lightboxItem.imageSrc}
                    alt={lightboxItem.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              {lightboxItem.mediaType === 'video' && lightboxItem.videoSrc && (
                <div className="aspect-video w-full bg-[#070B14]">
                  <video
                    src={lightboxItem.videoSrc}
                    controls
                    playsInline
                    className="h-full w-full object-contain"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                  <span className="text-[#38BDF8]">{lightboxItem.category}</span>
                  {lightboxItem.metric && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{lightboxItem.metric}</span>
                    </>
                  )}
                </div>
                <h3 id="lightbox-title" className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
                  {lightboxItem.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {lightboxItem.caption}
                </p>
                <p className="mt-4 font-mono text-xs text-[#F8FAFC]/80">
                  {lightboxItem.tools.join(' · ')}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Media Modal */}
      <AnimatePresence>
        {addOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAddOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-media-heading"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0D1422] p-6 sm:p-7 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <h3 id="add-media-heading" className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Add Gallery Image or Video
                </h3>
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
                  aria-label="Close modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-slate-800 hover:text-[#F8FAFC] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleAddMedia} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="media-title" className="block text-xs font-medium text-[#94A3B8]">
                    Title
                  </label>
                  <input
                    id="media-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. AI Campaign Poster or Workshop Highlight"
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="media-category" className="block text-xs font-medium text-[#94A3B8]">
                      Category
                    </label>
                    <select
                      id="media-category"
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as GalleryMediaItem['category'])
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3 py-2.5 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
                    >
                      <option value="Creative Media">Creative Media</option>
                      <option value="Workshops">Workshops</option>
                      <option value="Leadership">Leadership</option>
                      <option value="AI Production">AI Production</option>
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#94A3B8]">Media Type</span>
                    <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg border border-slate-800 bg-[#070B14] p-1">
                      <button
                        type="button"
                        onClick={() => setMediaType('image')}
                        className={`inline-flex items-center justify-center gap-1 rounded-md py-1.5 text-xs font-medium cursor-pointer ${
                          mediaType === 'image'
                            ? 'bg-[#38BDF8] text-[#070B14]'
                            : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                        }`}
                      >
                        <ImageIcon className="h-3.5 w-3.5" />
                        <span>Image</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMediaType('video')}
                        className={`inline-flex items-center justify-center gap-1 rounded-md py-1.5 text-xs font-medium cursor-pointer ${
                          mediaType === 'video'
                            ? 'bg-[#38BDF8] text-[#070B14]'
                            : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                        }`}
                      >
                        <Video className="h-3.5 w-3.5" />
                        <span>Video</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="media-url" className="block text-xs font-medium text-[#94A3B8]">
                    Direct Media URL (HTTPS)
                  </label>
                  <input
                    id="media-url"
                    type="url"
                    required
                    value={mediaUrl}
                    onChange={(e) => setMediaUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="media-caption" className="block text-xs font-medium text-[#94A3B8]">
                    Caption
                  </label>
                  <textarea
                    id="media-caption"
                    rows={2}
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Brief description of the workshop, poster, or video..."
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="media-tools" className="block text-xs font-medium text-[#94A3B8]">
                    Tools Used (comma separated)
                  </label>
                  <input
                    id="media-tools"
                    type="text"
                    value={toolsText}
                    onChange={(e) => setToolsText(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#070B14] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p className="text-xs text-rose-400" role="alert">
                    {formError}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setAddOpen(false)}
                    className="min-h-10 rounded-lg px-4 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-10 rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#070B14] hover:bg-[#7DD3FC] cursor-pointer"
                  >
                    Add to Gallery
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
