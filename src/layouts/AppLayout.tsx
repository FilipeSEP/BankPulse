import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Activity, BarChart3, FileText, FlaskConical, GitBranch, Github, Info, LayoutDashboard, LineChart, Moon, PanelLeft, Scale, Sliders, Smile, Sun, User } from 'lucide-react'

export const NAV = [
  { title: 'Inteligência de negócios', items: [
    { to: '/', label: 'Visão geral', icon: LayoutDashboard }, { to: '/reclamacoes', label: 'Reclamações', icon: FileText },
    { to: '/comparativo', label: 'Comparativo bancário', icon: Scale }, { to: '/experiencia', label: 'Experiência do consumidor', icon: Smile }] },
  { title: 'Ciência de dados', items: [
    { to: '/exploratoria', label: 'Análise exploratória', icon: BarChart3 }, { to: '/modelo', label: 'Modelo preditivo', icon: LineChart },
    { to: '/simulador', label: 'Simulador de resolução', icon: Sliders }] },
  { title: 'Projeto', items: [
    { to: '/pipeline', label: 'Pipeline de dados', icon: GitBranch }, { to: '/metodologia', label: 'Metodologia', icon: FlaskConical },
    { to: '/sobre', label: 'Sobre o projeto', icon: Info }] },
]

export default function AppLayout() {
  const [dark, setDark] = useState(() => localStorage.getItem('bp-theme') === 'dark')
  const [collapsed, setCollapsed] = useState(false)
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('bp-theme', dark ? 'dark' : 'light') }, [dark])
  return (
    <div className="flex min-h-screen">
      <aside className={`sticky top-0 flex h-screen shrink-0 flex-col border-r transition-[width] duration-200 ${collapsed ? 'w-[68px]' : 'w-64'}`} style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2 font-semibold">
            <span className="grid h-7 w-7 place-items-center rounded-lg text-white" style={{ background: 'var(--accent)' }}><Activity size={16} /></span>
            {!collapsed && <span>BankPulse</span>}
          </div>
          {!collapsed && <button aria-label="Recolher menu" onClick={() => setCollapsed(true)} className="muted"><PanelLeft size={18} /></button>}
        </div>
        {collapsed && <button aria-label="Expandir menu" onClick={() => setCollapsed(false)} className="muted mx-auto mb-2"><PanelLeft size={18} /></button>}
        <nav className="nav flex-1 space-y-5 overflow-y-auto px-3 py-2">
          {NAV.map(g => (
            <div key={g.title}>
              {!collapsed && <p className="muted mb-1 px-2 text-[11px] font-medium uppercase tracking-wider">{g.title}</p>}
              {g.items.map(i => (
                <NavLink key={i.to} to={i.to} end title={i.label} className={({ isActive }) => (isActive ? 'active' : '')}>
                  <i.icon size={17} />{!collapsed && <span>{i.label}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="nav space-y-1 border-t p-3" style={{ borderColor: 'var(--border)' }}>
          <a href="#" onClick={e => { e.preventDefault(); setDark(!dark) }} role="button" title="Alternar tema">{dark ? <Sun size={17} /> : <Moon size={17} />}{!collapsed && <span>{dark ? 'Tema claro' : 'Tema escuro'}</span>}</a>
          <a href="https://filipesep.github.io/portfolio/" target="_blank" rel="noreferrer" title="Desenvolvedor"><User size={17} />{!collapsed && <span>Filipe Gabriel Viana</span>}</a>
          <a href="#" onClick={e => e.preventDefault()} title="Repositório (em breve)"><Github size={17} />{!collapsed && <span>Repositório (em breve)</span>}</a>
          {!collapsed && <p className="muted px-2 pt-1 text-[11px]">Versão demonstrativa 0.1</p>}
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="muted border-b px-6 py-2 text-xs" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>Ambiente demonstrativo — dados simulados.</div>
        <main><Outlet /></main>
      </div>
    </div>
  )
}
