import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <div className="flex flex-col gap-4 text-center">
      <h2 className="text-4xl font-bold">404</h2>
      <p className="text-xl">Esta página no existe.</p>
      <Link to="/" className="text-xl text-blue-600 underline">
        Volver al inicio
      </Link>
    </div>
  )
}

export default NotFoundPage