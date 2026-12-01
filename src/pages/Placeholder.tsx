export default function Placeholder({ title }: { title: string }) {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="muted mt-2 max-w-xl text-sm">Esta página será implementada na próxima etapa do desenvolvimento do front-end, reutilizando a camada de serviços e a base sintética já disponíveis.</p>
    </div>
  )
}
