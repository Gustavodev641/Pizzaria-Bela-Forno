import { useNavigate } from 'react-router-dom'

const produtos = [
  { nome: "Pizza de Mussarela", img: "/img/pizza_mussarela.jpg", desc: "Pizza clássica com molho de tomate, mussarela de alta qualidade e orégano.", preco: "R$ 45,00" },
  { nome: "Pizza de Frango com Catupiry", img: "/img/pizza_frango_catupiry.jpg", desc: "Frango desfiado, catupiry cremoso, molho de tomate e um toque de milho.", preco: "R$ 52,00" },
  { nome: "Pizza de 4 Queijos", img: "/img/pizza_quatro_queijos.jpg", desc: "Mussarela, parmesão, provolone e gorgonzola, com molho de tomate.", preco: "R$ 55,00" },
  { nome: "Pizza de Calabresa com Cheddar", img: "/img/pizza_calabresa_cheddar.jpg", desc: "Calabresa fatiada, cheddar derretido, cebola e molho de tomate.", preco: "R$ 48,00" },
  { nome: "Pizza Portuguesa", img: "/img/pizza_portuguesa.jpg", desc: "Mussarela, presunto, ovo, cebola, tomate, azeitona e molho de tomate.", preco: "R$ 50,00" },
]

export default function Produtos() {
  const navigate = useNavigate()

  const abrirDetalhes = (p) => {
    navigate(`/produto?nome=${encodeURIComponent(p.nome)}&imagem=${encodeURIComponent(p.img)}&descricao=${encodeURIComponent(p.desc)}`)
  }

  return (
    <main style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}>
      <h2 style={{ textAlign: 'center', color: '#F54C25', fontSize: '2.8em', marginBottom: '40px' }}>Nossos Produtos</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '30px'
      }}>
        {produtos.map((p, i) => (
          <div key={i} onClick={() => abrirDetalhes(p)} style={{
            background: 'white',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
            <img src={p.img} alt={p.nome} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ color: '#2B02FF', margin: '0 0 10px' }}>{p.nome}</h3>
              <p style={{ color: '#333', fontSize: '0.95em' }}>{p.desc}</p>
              <div style={{ fontSize: '1.4em', color: '#F54C25', fontWeight: 'bold', marginTop: '10px' }}>{p.preco}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}