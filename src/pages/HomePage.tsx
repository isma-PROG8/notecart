import { Link } from 'react-router'
import ItemList from '../components/ItemList'
import AddItemForm from '../components/AddItemForm'
import ShareWhatsAppButton from '../components/ShareWhatsAppButton'

function HomePage() {
  return (
    <div className="flex flex-col gap-6">
              <AddItemForm />
      <ItemList showCheck={false} />
      <Link
        to="/shopping"
        className="block text-center text-2xl font-bold bg-green-600 text-white p-4 rounded-lg"
      >
        A COMPRAR
        <ShareWhatsAppButton />
      </Link>
    </div>
  )
}

export default HomePage