import { useState } from 'react'
import type { SyntheticEvent } from 'react'
import { useListContext } from '../context/ListContext'

function ListCode() {
  const { code, joinList, createNewList } = useListContext()

  const [copied, setCopied] = useState(false)
  const [showJoin, setShowJoin] = useState(false)
  const [joinCode, setJoinCode] = useState("")
  const [error, setError] = useState("")
  const [working, setWorking] = useState(false)

  async function handleShare() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(function () {
      setCopied(false)
    }, 2000)
  }

  function handleOpenJoin() {
    setShowJoin(true)
    setJoinCode("")
    setError("")
  }

  function handleCancelJoin() {
    setShowJoin(false)
    setError("")
  }

  async function handleJoin(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()

    if (joinCode.trim() === "") {
      setError("Escribe el código de la lista.")
      return
    }

    setWorking(true)

    try {
      await joinList(joinCode)
      setShowJoin(false)
      setError("")
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    } finally {
      setWorking(false)
    }
  }

  async function handleNewList() {
    const confirmed = window.confirm("¿Seguro que quieres empezar una lista nueva? Dejarás de ver la lista actual.")

    if (!confirmed) {
      return
    }

    setWorking(true)

    try {
      await createNewList()
      setError("")
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    } finally {
      setWorking(false)
    }
  }

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-lg">
          Código de esta lista: <strong className="rounded-md bg-white px-2 py-1 text-xl tracking-widest text-gray-900">{code}</strong>
        </span>
        <button onClick={handleShare} className="rounded-lg bg-white px-4 py-2 text-lg font-bold text-blue-600">
          {copied ? "¡Copiado!" : "Compartir"}
        </button>
      </div>

      {showJoin ? (
        <form onSubmit={handleJoin} className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={joinCode}
            onChange={function (event) {
              setJoinCode(event.target.value)
            }}
            placeholder="Código"
            maxLength={6}
            className="w-32 rounded-lg bg-white px-3 py-2 text-lg uppercase tracking-widest text-gray-900"
          />
          <button type="submit" disabled={working} className="rounded-lg bg-yellow-400 px-4 py-2 text-lg font-bold text-gray-900 disabled:bg-gray-300">
            {working ? "Uniendo..." : "Unirme"}
          </button>
          <button type="button" onClick={handleCancelJoin} className="rounded-lg bg-red-600 px-4 py-2 text-lg font-bold text-white">
            Cancelar
          </button>
        </form>
      ) : (
        <button onClick={handleOpenJoin} className="rounded-lg border-2 border-white px-4 py-2 text-lg">
          Unirme a una lista
        </button>
      )}

      <button onClick={handleNewList} disabled={working} className="rounded-lg border-2 border-white px-4 py-2 text-lg disabled:opacity-50">
        Crear lista nueva
      </button>

      {error !== "" && (
        <p className="rounded-lg bg-white px-3 py-2 text-lg font-bold text-red-600">{error}</p>
      )}
    </div>
  )
}

export default ListCode