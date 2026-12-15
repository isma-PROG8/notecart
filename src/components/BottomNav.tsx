import { NavLink } from 'react-router'

function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 flex bg-white border-t-2 border-gray-200">
      <NavLink
        to="/"
        end
        className={function ({ isActive }) {
          return isActive ? "flex-1 flex flex-col items-center p-3 text-blue-600 font-bold" : "flex-1 flex flex-col items-center p-3 text-gray-500"
        }}
      >
        <span className="text-3xl">🏠</span>
        <span className="text-lg">Inicio</span>
      </NavLink>
      <NavLink
        to="/shopping"
        className={function ({ isActive }) {
          return isActive ? "flex-1 flex flex-col items-center p-3 text-blue-600 font-bold" : "flex-1 flex flex-col items-center p-3 text-gray-500"
        }}
      >
        <span className="text-3xl">🛒</span>
        <span className="text-lg">Compra</span>
      </NavLink>
      <NavLink
        to="/history"
        className={function ({ isActive }) {
          return isActive ? "flex-1 flex flex-col items-center p-3 text-blue-600 font-bold" : "flex-1 flex flex-col items-center p-3 text-gray-500"
        }}
      >
        <span className="text-3xl">📋</span>
        <span className="text-lg">Historial</span>
      </NavLink>
    </nav>
  )
}

export default BottomNav