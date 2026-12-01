import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Activity, BarChart3, FileText, FlaskConical, GitBranch, Github, Info, LayoutDashboard, LineChart, Menu, Moon, PanelLeft, Scale, Sliders, Smile, Sun, User, X } from 'lucide-react'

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const desktopLabel = collapsed ? 'md:hidden' : ''
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('bp-theme', dark ? 'dark' : 'light') }, [dark])
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <header className="flex min-h-14 items-center justify-between border-b px-4 md:hidden" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-2 font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-lg text-white" style={{ background: 'var(--accent)' }}><Activity size={16} /></span>
          <span>BankPulse</span>
        </div>
        <button type="button" aria-controls="app-sidebar" aria-expanded={mobileMenuOpen} aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="muted grid size-11 place-items-center">
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>
      <aside id="app-sidebar" className={`${mobileMenuOpen ? 'flex' : 'hidden'} shrink-0 flex-col border-b md:sticky md:top-0 md:flex md:h-dvh md:border-r md:border-b-0 md:transition-[width] md:duration-200 ${collapsed ? 'md:w-[68px]' : 'md:w-64'}`} style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="hidden h-14 shrink-0 items-center justify-between px-4 md:flex">
          <div className="flex items-center gap-2 font-semibold">
            <span className="grid h-7 w-7 place-items-center rounded-lg text-white" style={{ background: 'var(--accent)' }}><Activity size={16} /></span>
            {!collapsed && <span>BankPulse</span>}
          </div>
          {!collapsed && <button aria-label="Recolher menu" onClick={() => setCollapsed(true)} className="muted"><PanelLeft size={18} /></button>}
        </div>
        {collapsed && <button aria-label="Expandir menu" onClick={() => setCollapsed(false)} className="muted mx-auto mb-2 hidden md:block"><PanelLeft size={18} /></button>}
        <nav className="nav flex-1 space-y-5 overflow-y-auto px-3 py-2">
          {NAV.map(g => (
            <div key={g.title}>
              <p className={`muted mb-1 px-2 text-[11px] font-medium uppercase tracking-wider ${desktopLabel}`}>{g.title}</p>
              {g.items.map(i => (
                <NavLink key={i.to} to={i.to} end aria-label={i.label} title={i.label} onClick={() => setMobileMenuOpen(false)} className={({ isActive }) => (isActive ? 'active' : '')}>
                  <i.icon size={17} /><span className={desktopLabel}>{i.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="nav space-y-1 border-t p-3" style={{ borderColor: 'var(--border)' }}>
          <a href="#" onClick={e => { e.preventDefault(); setDark(!dark) }} role="button" title="Alternar tema">{dark ? <Sun size={17} /> : <Moon size={17} />}<span className={desktopLabel}>{dark ? 'Tema claro' : 'Tema escuro'}</span></a>
          <a href="https://filipesep.github.io/portfolio/" target="_blank" rel="noreferrer" title="Desenvolvedor"><User size={17} /><span className={desktopLabel}>Filipe Viana</span></a>
          <a href="#" onClick={e => e.preventDefault()} title="Repositório (em breve)"><Github size={17} /><span className={desktopLabel}>Repositório (em breve)</span></a>
          <p className={`muted px-2 pt-1 text-[11px] ${desktopLabel}`}>Versão demonstrativa 0.1</p>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="muted border-b px-4 py-2 text-xs sm:px-6" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>Ambiente demonstrativo — dados simulados.</div>
        <main><Outlet /></main>
      </div>
    </div>
  )
}
