import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const location = useLocation()

  return (
    <header style={{ backgroundColor: '#2B02FF', padding: '10px 0' }}>
      <div style={{
        maxWidth: '1200px',
        margin: 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Use o ícone pizza.ico para a navbar; se preferir usar PNG/SVG, mova um arquivo em /public/img e atualize o src */}
        <img src="/pizza.ico/pizza.ico" alt="Logo Pizzaria Bella Forno" aria-label="Logo da Pizzaria" style={{ width: '9%', marginLeft: '50px' }} />
        <nav>
          <ul style={{
            listStyle: 'none',
            display: 'flex',
            gap: '40px',
            margin: 0,
            padding: 0
          }}>
            <li><Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '21px' }}>
              Home
            </Link></li>
            <li><Link to="/produtos" style={{ color: 'white', textDecoration: 'none', fontSize: '21px' }}>
              Produtos
            </Link></li>
            <li><Link to="/contato" style={{ color: 'white', textDecoration: 'none', fontSize: '21px' }}>
              Contatos
            </Link></li>
            <li><Link to="/encomendas" style={{
              color: 'white',
              textDecoration: 'none',
              fontSize: '21px',
              fontWeight: location.pathname === '/encomendas' ? 'bold' : 'normal'
            }}>
              Encomendas
            </Link></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}