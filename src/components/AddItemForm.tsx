import { useState } from 'react'
import { useItemsContext } from '../context/ItemsContext'
import type { SyntheticEvent } from 'react'

const UNITS = ["unidades", "kg", "g", "litros", "botellas", "paquetes", "cajas", "latas", "bolsas"]

function AddItemForm() {
  const { addItem } = useItemsContext()

  const [name, setName] = useState("")
  const [quantity, setQuantity] = useState("")
  const [unit, setUnit] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    setSuccess("")

    const trimmedName = name.trim()
    if (trimmedName === "") {
      setError("Escribe qué quieres comprar.")
      return
    }

    let parsedQuantity: number | undefined = undefined
    if (quantity !== "") {
      parsedQuantity = Number(quantity)
      if (Number.isNaN(parsedQuantity) || parsedQuantity <= 0) {
        setError("La cantidad debe ser un número mayor que 0.")
        return
      }
    }

    if (unit !== "" && parsedQuantity === undefined) {
      setError("Si eliges una unidad, escribe también la cantidad.")
      return
    }

    setSaving(true)

    try {
      await addItem(trimmedName, parsedQuantity, unit === "" ? undefined : unit)

      setError("")
      setSuccess("Añadido: " + trimmedName)
      setName("")
      setQuantity("")
      setUnit("")
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-4 bg-white rounded-lg border border-gray-200">
      <label htmlFor="item-name" className="text-2xl font-bold">
        ¿Qué quieres comprar?
      </label>
      <input
        id="item-name"
        type="text"
        value={name}
        onChange={function (event) { setName(event.target.value) }}
        placeholder="Por ejemplo: leche"
        className="text-xl p-3 border-2 border-gray-300 rounded-lg"
      />

            <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="number"
          value={quantity}
          onChange={function (event) { setQuantity(event.target.value) }}
          placeholder="Cantidad (opcional)"
          min="0"
          step="any"
          aria-label="Cantidad (opcional)"
          className="w-full sm:w-1/2 text-xl p-3 border-2 border-gray-300 rounded-lg"
        />
        <select
          value={unit}
          onChange={function (event) { setUnit(event.target.value) }}
          aria-label="Unidad (opcional)"
          className="w-full sm:w-1/2 text-xl p-3 border-2 border-gray-300 rounded-lg bg-white"
        >
          <option value="">Unidad (opcional)</option>
          {UNITS.map(function (u) {
            return <option key={u} value={u}>{u}</option>
          })}
        </select>
      </div>

      {error !== "" && <p className="text-lg text-red-600">{error}</p>}
      {success !== "" && <p className="text-lg text-green-700">{success}</p>}

      <button
        type="submit"
        disabled={saving}
        className="text-2xl font-bold bg-blue-600 text-white p-4 rounded-lg disabled:bg-gray-400"
      >
        {saving ? "Añadiendo..." : "Añadir"}
      </button>
    </form>
  )
}

export default AddItemForm