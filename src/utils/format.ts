import type { Complaint, CountPoint, Kpis, MonthPoint } from '../types'
export const fmtInt = (n: number) => n.toLocaleString('pt-BR')
export const fmtPct = (n: number) => (n * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%'
export const fmtDec = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1, minimumFractionDigits: 1 })
export const fmtDate = (iso: string) => iso.split('-').reverse().join('/')
const rate = (rows: Complaint[]) => { const ev = rows.filter(c => c.status !== 'nao_avaliada'); return ev.length ? ev.filter(c => c.status === 'resolvida').length / ev.length : 0 }
const mean = (a: number[]) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0)
export function kpis(rows: Complaint[]): Kpis {
  const rr = rate(rows)
  return { total: rows.length, resolutionRate: rr, unresolvedRate: rows.some(c => c.status !== 'nao_avaliada') ? 1 - rr : 0,
    avgRating: mean(rows.filter(c => c.rating).map(c => c.rating!)), avgResponseDays: mean(rows.map(c => c.responseDays)) }
}
export function monthly(rows: Complaint[]): MonthPoint[] {
  const g: Record<string, Complaint[]> = {}
  rows.forEach(c => (g[c.openedAt.slice(0, 7)] ??= []).push(c))
  return Object.keys(g).sort().map(k => ({ month: k.slice(5) + '/' + k.slice(2, 4), total: g[k].length, resolutionRate: +(rate(g[k]) * 100).toFixed(1) }))
}
export function countBy(rows: Complaint[], key: 'category' | 'institution'): CountPoint[] {
  const g: Record<string, number> = {}
  rows.forEach(c => (g[c[key]] = (g[c[key]] ?? 0) + 1))
  return Object.entries(g).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value)
}
