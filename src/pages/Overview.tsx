import { useEffect, useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { getComplaints } from '../services/api'
import { CATEGORIES, INSTITUTIONS, REGIONS } from '../mocks/complaints'
import type { Complaint, Filters } from '../types'
import { countBy, fmtDec, fmtInt, fmtPct, kpis, monthly } from '../utils/format'

const tip = { contentStyle: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 } }
const axis = { stroke: 'var(--muted)', fontSize: 11, tickLine: false, axisLine: false } as const

function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <label className="muted flex min-w-0 flex-col gap-1 text-xs">{label}
      <select className="field w-full" value={value} onChange={e => onChange(e.target.value)}>
        <option value="todas">Todas</option>{options.map(o => <option key={o}>{o}</option>)}
      </select>
    </label>
  )
}
function Panel({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="card min-w-0 p-4 sm:p-5">
      <h2 className="text-sm font-semibold">{title}</h2>{note && <p className="muted text-xs">{note}</p>}
      <div className="mt-3 h-64">{children}</div>
    </section>
  )
}

export default function Overview() {
  const [f, setF] = useState<Filters>({ institution: 'todas', region: 'todas', category: 'todas' })
  const [rows, setRows] = useState<Complaint[] | null>(null)
  useEffect(() => { setRows(null); getComplaints(f).then(setRows) }, [f])
  const set = (k: keyof Filters) => (v: string) => setF({ ...f, [k]: v })
  const k = useMemo(() => rows && kpis(rows), [rows])
  const cards = k && [
    ['Total de reclamações', fmtInt(k.total)], ['Índice de resolução', fmtPct(k.resolutionRate)],
    ['Satisfação média', fmtDec(k.avgRating) + ' / 5'], ['Tempo médio de resposta', fmtDec(k.avgResponseDays) + ' dias'],
    ['Não resolvidas (avaliadas)', fmtPct(k.unresolvedRate)]]
  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Visão geral</h1>
        <p className="muted text-sm">Cenário de atendimento das instituições financeiras. Todos os valores são fictícios.</p>
      </header>
      <div className="card grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-4">
        <Select label="Instituição" value={f.institution} options={INSTITUTIONS} onChange={set('institution')} />
        <Select label="Região" value={f.region} options={REGIONS} onChange={set('region')} />
        <Select label="Categoria" value={f.category} options={CATEGORIES} onChange={set('category')} />
        <button className="field mt-auto" onClick={() => setF({ institution: 'todas', region: 'todas', category: 'todas' })}>Limpar filtros</button>
      </div>
      {!rows || !cards ? <p className="muted text-sm" role="status">Carregando dados demonstrativos…</p> : rows.length === 0 ? (
        <div className="card muted p-10 text-center text-sm">Nenhum registro para os filtros selecionados.</div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
            {cards.map(([l, v]) => (
              <div key={l} className="card p-4"><p className="muted text-xs">{l}</p><p className="mt-1 text-2xl font-semibold tracking-tight">{v}</p></div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <Panel title="Evolução mensal das reclamações">
              <ResponsiveContainer><BarChart data={monthly(rows)}><CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="month" {...axis} /><YAxis {...axis} /><Tooltip {...tip} /><Bar dataKey="total" name="Reclamações" fill="var(--accent)" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer>
            </Panel>
            <Panel title="Evolução do índice de resolução (%)" note="Entre reclamações avaliadas.">
              <ResponsiveContainer><LineChart data={monthly(rows)}><CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="month" {...axis} /><YAxis {...axis} domain={[0, 100]} /><Tooltip {...tip} /><Line dataKey="resolutionRate" name="Resolução (%)" stroke="var(--ok)" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer>
            </Panel>
            <Panel title="Principais motivos de reclamação">
              <ResponsiveContainer><BarChart data={countBy(rows, 'category')} layout="vertical"><XAxis type="number" {...axis} /><YAxis type="category" dataKey="name" width={130} {...axis} /><Tooltip {...tip} /><Bar dataKey="value" name="Reclamações" fill="var(--accent)" radius={[0, 4, 4, 0]} /></BarChart></ResponsiveContainer>
            </Panel>
            <Panel title="Distribuição por instituição" note="Volume absoluto não mede qualidade: as bases de clientes diferem.">
              <ResponsiveContainer><BarChart data={countBy(rows, 'institution')} layout="vertical"><XAxis type="number" {...axis} /><YAxis type="category" dataKey="name" width={140} {...axis} /><Tooltip {...tip} /><Bar dataKey="value" name="Reclamações" fill="var(--navy)" radius={[0, 4, 4, 0]} /></BarChart></ResponsiveContainer>
            </Panel>
          </div>
          <section className="card p-5">
            <h2 className="text-sm font-semibold">Insights executivos <span className="muted font-normal">(fictícios)</span></h2>
            <ul className="muted mt-2 list-disc space-y-1 pl-5 text-sm">
              <li>Exemplo: a categoria mais frequente na seleção atual é "{countBy(rows, 'category')[0].name}".</li>
              <li>Exemplo: reclamações não avaliadas ficam fora do índice de resolução, o que pode introduzir viés de seleção.</li>
            </ul>
          </section>
        </>
      )}
    </div>
  )
}
