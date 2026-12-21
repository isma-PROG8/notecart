import ListCode from './ListCode'

function Header() {
  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="flex items-center text-3xl font-bold" aria-label="NoteCart">
  N<img src="/favicon.svg" alt="" className="ml-0.5 -mr-1.5 h-8 w-8 translate-y-1.5" />teCart
           </h1>
          <p className="text-lg">Tu lista de la compra, siempre contigo</p>
        </div>
        <ListCode />
      </div>
    </header>
  )
}

export default Header