export default function Alerta({ children, tipo = 'info' }) {
  const estilos = {
    info: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    error: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  }

  return (
    <div
      className={`rounded-lg p-4 text-sm font-medium ${estilos[tipo] ?? estilos.info}`}
    >
      {children}
    </div>
  )
}