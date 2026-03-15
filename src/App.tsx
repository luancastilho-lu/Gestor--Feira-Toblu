import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'

import Layout from './components/Layout'
import Index from './pages/Index'
import Editions from './pages/Editions'
import Contacts from './pages/Contacts'
import Brands from './pages/Brands'
import BrandDetail from './pages/BrandDetail'
import Inscriptions from './pages/Inscriptions'
import Users from './pages/Users'
import NotFound from './pages/NotFound'

const App = () => (
  <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          <Route path="/edicoes" element={<Editions />} />
          <Route path="/contatos" element={<Contacts />} />
          <Route path="/marcas" element={<Brands />} />
          <Route path="/marcas/:id" element={<BrandDetail />} />
          <Route path="/inscricoes" element={<Inscriptions />} />
          <Route path="/usuarios" element={<Users />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </BrowserRouter>
)

export default App
