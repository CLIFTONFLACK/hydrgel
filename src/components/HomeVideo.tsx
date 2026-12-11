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

/**
 * A compact card that opens the film: a small thumbnail beside the title.
 *
 * It sits under the three steps in How it works. A full-width thumbnail there
 * made the text column 730 px tall beside a 512 px diagram, and pushed the
 * section past one screen. At this size the column matches the diagram.
 */
export function VideoThumbnail({ onPlay }: { onPlay: () => void }) {
  return (
    <button
      type="button"
      onClick={onPlay}
      className="group flex w-full items-center gap-4 sm:gap-5 rounded-2xl border border-gray-200 bg-white p-3 text-left transition-shadow duration-200 hover:border-blue-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
    >
      <span className="relative w-[45%] sm:w-56 flex-shrink-0 overflow-hidden rounded-xl">
        <img
          src={HOME_VIDEO.thumbnail}
          alt=""
          width={1280}
          height={720}
          loading="lazy"
          className="block w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-slate-950/20" aria-hidden="true">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
            <Play className="h-5 w-5 translate-x-0.5 text-blue-600" fill="currentColor" />
          </span>
        </span>
      </span>
      <span className="min-w-0 pr-2">
        <span className="block text-xs font-semibold uppercase tracking-wider text-green-700">Watch the film</span>
        <span className="mt-1 block font-semibold text-gray-900 leading-snug">{HOME_VIDEO.title}</span>
        <span className="mt-2 hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 group-hover:text-blue-700">
          Play the film
          <Play className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
        </span>
      </span>
    </button>
  )
}
