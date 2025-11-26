import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Produtos from './pages/Produtos'
import ProdutoDetalhe from './pages/ProdutoDetalhe'
import Contato from './pages/Contato'
import Encomendas from './pages/Encomendas'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/produto" element={<ProdutoDetalhe />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/encomendas" element={<Encomendas />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App