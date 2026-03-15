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
import InscriptionDetail from './pages/InscriptionDetail'
import Curation from './pages/Curation'
import CurationDetail from './pages/CurationDetail'
import PublicInscription from './pages/PublicInscription'
import Users from './pages/Users'
import NotFound from './pages/NotFound'

const App = () => (
  <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Routes>
        <Route path="/inscricao" element={<PublicInscription />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          <Route path="/edicoes" element={<Editions />} />
          <Route path="/contatos" element={<Contacts />} />
          <Route path="/marcas" element={<Brands />} />
          <Route path="/marcas/:id" element={<BrandDetail />} />
          <Route path="/inscricoes" element={<Inscriptions />} />
          <Route path="/inscricoes/:id" element={<InscriptionDetail />} />
          <Route path="/curadoria" element={<Curation />} />
          <Route path="/curadoria/:id" element={<CurationDetail />} />
          <Route path="/usuarios" element={<Users />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </BrowserRouter>
)

export default App
