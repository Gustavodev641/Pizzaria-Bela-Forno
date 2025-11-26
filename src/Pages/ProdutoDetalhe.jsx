import { useSearchParams } from 'react-router-dom'

export default function ProdutoDetalhe() {
  const [searchParams] = useSearchParams()
  const nome = searchParams.get('nome') || 'Produto'
  const imagem = searchParams.get('imagem') || '/img/pizza_mussarela.jpg'
  const descricao = searchParams.get('descricao') || 'Descrição não disponível.'

  return (
    <main style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
        padding: '40px',
        maxWidth: '500px',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#2B02FF', marginBottom: '20px' }}>{nome}</h1>
        <img src={imagem} alt={nome} style={{ width: '100%', borderRadius: '12px', marginBottom: '20px' }} />
        <p style={{ fontSize: '1.2em', color: '#444', lineHeight: '1.6' }}>{descricao}</p>
      </div>
    </main>
  )
}