import ListCode from './ListCode'

function Header() {
  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">NoteCart</h1>
          <p className="text-lg">Tu lista de la compra, siempre contigo</p>
        </div>
        <ListCode />
      </div>
    </header>
  )
}

export default Header