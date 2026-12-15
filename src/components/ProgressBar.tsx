interface ProgressBarProps {
  total: number;
  done: number;
}

function ProgressBar({ total, done }: ProgressBarProps) {
  const remaining = total - done
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <div className="flex flex-col gap-2 p-4 bg-white rounded-lg border border-gray-200">
      <p className="text-xl font-bold">
        {remaining === 0 ? "¡Ya lo tienes todo!" : "Te faltan " + remaining + " productos"}
      </p>
      <div className="w-full h-6 bg-gray-200 rounded-full">
        <div className="h-6 bg-green-600 rounded-full" style={{ width: percent + "%" }}></div>
      </div>
    </div>
  )
}

export default ProgressBar