import { createContext, useContext, useState } from 'react'
import axios from 'axios'

const EncomendaContext = createContext()

export function EncomendaProvider({ children }) {
  const [encomendas, setEncomendas] = useState([])

  const carregarDaAPI = async () => {
    try {
      const res = await axios.get('http://localhost:3000/encomendas_web')
      setEncomendas(res.data)
    } catch (err) {
      alert('Erro ao carregar encomendas da API')
    }
  }

  const adicionarEncomenda = (nova) => {
    setEncomendas([...encomendas, nova])
  }

  const removerEncomenda = (id) => {
    setEncomendas(encomendas.filter((_, i) => i !== id))
  }

  return (
    <EncomendaContext.Provider value={{
      encomendas,
      adicionarEncomenda,
      removerEncomenda,
      carregarDaAPI
    }}>
      {children}
    </EncomendaContext.Provider>
  )
}

export const useEncomenda = () => useContext(EncomendaContext)