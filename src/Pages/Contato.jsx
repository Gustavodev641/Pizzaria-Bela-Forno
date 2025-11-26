export default function Contato() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Mensagem enviada com sucesso! (simulação)")
    e.target.reset()
  }

  return (
    <main style={{ maxWidth: '700px', margin: '40px auto', padding: '0 20px' }}>
      <form onSubmit={handleSubmit} style={{
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
        padding: '40px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <fieldset style={{
          border: '2px solid #2B02FF',
          borderRadius: '12px',
          padding: '30px',
          margin: 0
        }}>
          <legend style={{
            fontSize: '1.5em',
            fontWeight: 'bold',
            color: '#2B02FF',
            padding: '0 15px'
          }}>
            Dados Pessoais
          </legend>

          <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: 'bold' }}>
            Nome completo
          </label>
          <input type="text" required style={{
            width: '100%',
            padding: '12px',
            marginBottom: '20px',
            border: '1px solid #2B02FF',
            borderRadius: '6px',
            fontSize: '1em',
            boxSizing: 'border-box'
          }} />

          <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: 'bold' }}>
            E-mail
          </label>
          <input type="email" required style={{
            width: '100%',
            padding: '12px',
            marginBottom: '20px',
            border: '1px solid #2B02FF',
            borderRadius: '6px',
            fontSize: '1em',
            boxSizing: 'border-box'
          }} />

          <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: 'bold' }}>
            Telefone
          </label>
          <input type="tel" required style={{
            width: '100%',
            padding: '12px',
            marginBottom: '20px',
            border: '1px solid #2B02FF',
            borderRadius: '6px',
            fontSize: '1em',
            boxSizing: 'border-box'
          }} />

          <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: 'bold' }}>
            Mensagem
          </label>
          <textarea rows="6" required style={{
            width: '100%',
            padding: '12px',
            marginBottom: '20px',
            border: '1px solid #2B02FF',
            borderRadius: '6px',
            fontSize: '1em',
            resize: 'vertical',
            boxSizing: 'border-box'
          }}></textarea>

          <div style={{ marginBottom: '20px' }}>
            <p style={{ margin: '0 0 10px', fontWeight: 'bold', color: '#333' }}>
              Como prefere o contato?
            </p>
            <label style={{ marginRight: '20px', fontSize: '1em' }}>
              <input type="radio" name="contato" value="email" style={{ marginRight: '8px' }} />
              E-mail
            </label>
            <label style={{ marginRight: '20px', fontSize: '1em' }}>
              <input type="radio" name="contato" value="telefone" style={{ marginRight: '8px' }} />
              Telefone
            </label>
            <label style={{ fontSize: '1em' }}>
              <input type="radio" name="contato" value="whatsapp" style={{ marginRight: '8px' }} />
              WhatsApp
            </label>
          </div>

          <label style={{ display: 'block', marginBottom: '25px', fontSize: '1em' }}>
            <input type="checkbox" style={{ marginRight: '10px' }} />
            Gostaria de receber novidades por e-mail?
          </label>

          <button type="submit" aria-label="Enviar contato" style={{
            backgroundColor: '#2B02FF',
            color: 'white',
            padding: '14px 40px',
            border: 'none',
            borderRadius: '6px',
            fontSize: '1.1em',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'background 0.3s'
          }}
          onMouseOver={e => e.target.style.backgroundColor = '#1a01cc'}
          onMouseOut={e => e.target.style.backgroundColor = '#2B02FF'}>
            Enviar
          </button>
          {/* Alterar o texto do botão acima se quiser mudar para outro rótulo */}
        </fieldset>
      </form>
    </main>
  )
}