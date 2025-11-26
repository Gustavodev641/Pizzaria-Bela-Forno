import { useState } from 'react'
import { useEncomenda } from '../context/EncomendaContext'
import { motion, AnimatePresence } from 'framer-motion'
import styles from '../styles/Encomendas.module.css'

export default function Encomendas() {
  const { encomendas, adicionarEncomenda, removerEncomenda, carregarDaAPI } = useEncomenda()

  // Estados do formulário
  const [busca, setBusca] = useState('')
  const [nome, setNome] = useState('')
  const [endereco, setEndereco] = useState('')
  const [produto, setProduto] = useState('Pizza Margherita')
  const [quantidade, setQuantidade] = useState('')
  const [valorUnitario, setValorUnitario] = useState('')

  const formatarMoeda = (valor) => {
    return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nova = {
      nome: nome.trim(),
      endereco: endereco.trim(),
      produto,
      quantidade: Number(quantidade),
      valorUnitario: Number(valorUnitario),
      total: Number(quantidade) * Number(valorUnitario)
    }
    adicionarEncomenda(nova)
    // limpa formulário
    setNome('')
    setEndereco('')
    setQuantidade('')
    setValorUnitario('')
  }

  const encomendasFiltradas = encomendas.filter(e =>
    e.nome.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <main style={{ padding: '40px 20px', minHeight: '100vh' }}>
      {/* Formulário + Busca */}
      <div style={{ maxWidth: '900px', margin: '0 auto 40px' }}>
        <form onSubmit={handleSubmit} style={{
          background: 'white',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
          marginBottom: '30px'
        }}>
          <fieldset style={{ border: '2px solid #2B02FF', borderRadius: '12px', padding: '20px' }}>
            <legend style={{ color: '#2B02FF', fontWeight: 'bold', fontSize: '1.4em' }}>
              Nova Encomenda
            </legend>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <input type="text" placeholder="Nome do cliente" required value={nome}
                onChange={e => setNome(e.target.value)}
                style={{ padding: '12px', borderRadius: '6px', border: '1px solid #2B02FF' }} />

              <input type="text" placeholder="Endereço completo" required value={endereco}
                onChange={e => setEndereco(e.target.value)}
                style={{ padding: '12px', borderRadius: '6px', border: '1px solid #2B02FF' }} />

              <select value={produto} onChange={e => setProduto(e.target.value)}
                style={{ padding: '12px', borderRadius: '6px', border: '1px solid #2B02FF' }}>
                <option>Pizza Margherita</option>
                <option>Pizza Mussarela</option>
                <option>Pizza Nutela</option>
                <option>Pizza Frango com Catupiry</option>
                <option>Pizza 4 Queijos</option>
              </select>

              <input type="number" placeholder="Quantidade" min="1" required value={quantidade}
                onChange={e => setQuantidade(e.target.value)}
                style={{ padding: '12px', borderRadius: '6px', border: '1px solid #2B02FF' }} />

              <input type="number" step="0.01" placeholder="Valor unitário R$" required value={valorUnitario}
                onChange={e => setValorUnitario(e.target.value)}
                style={{ padding: '12px', borderRadius: '6px', border: '1px solid #2B02FF' }} />

              <button type="submit" style={{
                gridColumn: '1 / -1',
                background: '#2B02FF',
                color: 'white',
                padding: '14px',
                border: 'none',
                borderRadius: '6px',
                fontSize: '1.1em',
                cursor: 'pointer'
              }}>
                Adicionar Encomenda
              </button>
            </div>
          </fieldset>
        </form>

        {/* Busca + Botão API */}
        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Buscar por nome do cliente..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            style={{ flex: 1, minWidth: '250px', padding: '14px', fontSize: '1.1em', borderRadius: '8px', border: '2px solid #2B02FF' }}
          />
          <button onClick={carregarDaAPI} style={{
            padding: '14px 30px',
            background: '#2B02FF',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}>
            Chamar API
          </button>
        </div>

        {/* Tabela */}
        <div style={{ overflowX: 'auto', borderRadius: '12px', boxShadow: '0 8px 25px rgba(0,0,0,0.2)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
            <thead>
              <tr style={{ background: '#2B02FF', color: 'white' }}>
                <th style={{ padding: '15px' }}>Nome</th>
                <th style={{ padding: '15px' }}>Endereço</th>
                <th style={{ padding: '15px' }}>Produto</th>
                <th style={{ padding: '15px' }}>Qtde</th>
                <th style={{ padding: '15px' }}>Unitário</th>
                <th style={{ padding: '15px' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {encomendasFiltradas.map((e, i) => {
                  const invalido = isNaN(e.quantidade) || e.quantidade < 1 || e.valorUnitario <= 0
                  return (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -300 }}
                      transition={{ duration: 0.4 }}
                      onDoubleClick={() => removerEncomenda(i)}
                      style={{
                        background: invalido ? '#ff0000' : 'white',
                        color: invalido ? 'white' : 'black',
                        cursor: 'pointer'
                      }}
                      className={styles.linha}
                    >
                      <td style={{ padding: '12px', textAlign: 'center' }}>{e.nome}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{e.endereco}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{e.produto}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{e.quantidade}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>{formatarMoeda(e.valorUnitario)}</td>
                      <td style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold' }}>
                        {formatarMoeda(e.quantidade * e.valorUnitario)}
                      </td>
                    </motion.tr>
                  )
                })}
              </AnimatePresence>
            </tbody>
          </table>

          {encomendasFiltradas.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px', color: '#666', fontSize: '1.4em' }}>
              Ainda não há encomendas.<br />
              Adicione uma ou clique em "Chamar API" para carregar da sua API.
            </div>
          )}
        </div>
      </div>
    </main>
  )
}