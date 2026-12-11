import { ExternalLink, Play } from 'lucide-react'
import Modal from './Modal'

/** The film on the home page: YouTube id, title as on YouTube, and a local copy of its thumbnail. */
export const HOME_VIDEO = {
  id: 'mhk9IleaH2c',
  title: 'Clean water in 3 minutes, no power, no plumbing',
  thumbnail: '/images/video/hydrgel-film-thumb.webp',
}

/**
 * The film in a dialog.
 *
 * The embed is youtube-nocookie.com and it exists only while the dialog is
 * open, so YouTube sets no cookies for a visitor who never presses play. The
 * thumbnail is served from this site for the same reason.
 */
export function VideoModal({ autoplay, onClose }: { autoplay: boolean; onClose: () => void }) {
  const params = new URLSearchParams({ rel: '0', playsinline: '1' })
  if (autoplay) params.set('autoplay', '1')
  return (
    <Modal onClose={onClose} labelledBy="home-video-title" size="xl">
      {/* Fallback only: the player is sized to fit, but a scroll beats clipped controls. */}
      <div className="min-h-0 overflow-y-auto">
        <div className="px-6 pt-5 pb-4 pr-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-green-700">Watch the film</p>
          <h2 id="home-video-title" className="mt-1 text-xl sm:text-2xl font-bold text-gray-900 text-balance">
            {HOME_VIDEO.title}
          </h2>
        </div>

        {/*
          The panel is at most 92vh tall (85vh from sm) and does not scroll by
          itself, so on a short screen, such as a phone held sideways, a
          full-width 16:9 player would be cut off at the bottom. The width is
          capped so the height fits: the panel height less about 12rem for the
          title and the link row, times 16/9. The dark band fills the sides.
        */}
        <div className="bg-slate-950">
          <div className="relative mx-auto aspect-video w-[min(100%,calc((92vh_-_12rem)_*_16_/_9))] sm:w-[min(100%,calc((85vh_-_12rem)_*_16_/_9))]">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${HOME_VIDEO.id}?${params}`}
              title={`HYDRGEL film: ${HOME_VIDEO.title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>

        {/*
          On phones the dialog is a bottom sheet, and the cookie settings chip
          from public/ga-consent.js sits over its bottom-left corner. The extra
          bottom padding keeps the player's controls above the chip, and the
          link sits on the right, clear of it.
        */}
        <div className="px-6 pt-4 pb-10 sm:pb-4 flex justify-end">
          <a
            href={`https://www.youtube.com/watch?v=${HOME_VIDEO.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Watch on YouTube
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </Modal>
  )
}

/** A thumbnail of the film that opens the dialog. */
export function VideoThumbnail({ onPlay }: { onPlay: () => void }) {
  return (
    <figure>
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Play the film: ${HOME_VIDEO.title}`}
        className="group relative block w-full overflow-hidden rounded-2xl shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
      >
        <img
          src={HOME_VIDEO.thumbnail}
          alt=""
          width={1280}
          height={720}
          loading="lazy"
          className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span
          className="absolute inset-0 bg-slate-950/20 transition-colors group-hover:bg-slate-950/10"
          aria-hidden="true"
        />
        <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
            <Play className="h-7 w-7 translate-x-0.5 text-blue-600" fill="currentColor" />
          </span>
        </span>
      </button>
      <figcaption className="mt-3 text-sm text-gray-600">
        <span className="font-semibold text-gray-900">Watch the film:</span> {HOME_VIDEO.title}
      </figcaption>
    </figure>
  )
}
