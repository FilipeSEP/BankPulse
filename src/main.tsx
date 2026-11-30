import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import AppLayout from './layouts/AppLayout'
import Overview from './pages/Overview'
import Placeholder from './pages/Placeholder'
import { NAV } from './layouts/AppLayout'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Overview />} />
          {NAV.flatMap(g => g.items).filter(i => i.to !== '/').map(i => (
            <Route key={i.to} path={i.to} element={<Placeholder title={i.label} />} />
          ))}
        </Route>
      </Routes>
    </HashRouter>
  </React.StrictMode>
)
