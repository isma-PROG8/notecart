import { useItemsContext } from '../context/ItemsContext'
import { buildShareText } from '../utils/buildShareText'

function ShareWhatsAppButton() {
  const { items } = useItemsContext()

  if (items.length === 0) {
    return null
  }

  function handleShare() {
    const text = buildShareText(items)
    const url = 'https://wa.me/?text=' + encodeURIComponent(text)
    window.open(url, '_blank')
  }

  return (
    <button
      onClick={handleShare}
      className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg border-2 border-green-600 bg-white p-4 text-2xl font-bold text-green-700"
    >
      Enviar por WhatsApp
      <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
        <path
          d="M12 3C6.5 3 2 6.8 2 11.5c0 2.4 1.2 4.6 3.1 6.1L4 21l4-2.1c1.2.4 2.6.6 4 .6 5.5 0 10-3.8 10-8.5S17.5 3 12 3z"
          fill="currentColor"
        />
        <circle cx="8" cy="11.5" r="1.3" fill="#ffffff" />
        <circle cx="12" cy="11.5" r="1.3" fill="#ffffff" />
        <circle cx="16" cy="11.5" r="1.3" fill="#ffffff" />
      </svg>
    </button>
  )
}

export default ShareWhatsAppButton