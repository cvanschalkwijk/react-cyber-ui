import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'

import { ButtonsDemo } from './pages/ButtonsDemo'
import { ComponentsLayout } from './pages/ComponentsLayout'
import { DataDemo } from './pages/DataDemo'
import { DateDemo } from './pages/DateDemo'
import { FeedbackDemo } from './pages/FeedbackDemo'
import { InputsDemo } from './pages/InputsDemo'
import { LayoutDemo } from './pages/LayoutDemo'
import { OverlaysDemo } from './pages/OverlaysDemo'

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<ComponentsLayout />}>
          <Route index element={<Navigate to="/buttons" replace />} />
          <Route path="buttons" element={<ButtonsDemo />} />
          <Route path="inputs" element={<InputsDemo />} />
          <Route path="feedback" element={<FeedbackDemo />} />
          <Route path="overlays" element={<OverlaysDemo />} />
          <Route path="data" element={<DataDemo />} />
          <Route path="layout" element={<LayoutDemo />} />
          <Route path="date" element={<DateDemo />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
