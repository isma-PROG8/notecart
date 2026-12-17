interface ProgressBarProps {
  total: number;
  done: number;
}

function ProgressBar({ total, done }: ProgressBarProps) {
  const remaining = total - done
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)

  let message = "¡Ya lo tienes todo!"
  if (remaining === 1) {
    message = "Te falta 1 producto"
  } else if (remaining > 1) {
    message = "Te faltan " + remaining + " productos"
  }

  return (
    <div className="flex flex-col gap-2 p-4 bg-white rounded-lg border border-gray-200">
      <p className="text-xl font-bold">{message}</p>
      <div className="h-4 w-full rounded-full bg-gray-200">
        <div className="h-4 rounded-full bg-green-600" style={{ width: percent + "%" }} />
      </div>
    </div>
  )
}

export default ProgressBar