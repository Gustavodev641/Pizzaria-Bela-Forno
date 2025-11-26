export default function Footer() {
  return (
    <footer style={{
      backgroundImage: 'url(/img/footer1.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative',
      minHeight: '200px',
      marginTop: '80px',
      color: 'white',
      fontWeight: 'bold',
      fontSize: '20px',
      overflow: 'hidden'
    }}>
      {/* Camada escura por cima da imagem */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        zIndex: 1
      }} />

      {/* Conteúdo do footer */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        padding: '40px 50px',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: '30px',
        flexWrap: 'wrap'
      }}>
        <div style={{ textAlign: 'right' }}>
          <p style={{ margin: 0 }}>
            Encomendas on-line:&nbsp;
            <a href="https://wa.me/5511920142956" style={{ color: '#fff', textDecoration: 'none' }}>
              (11) 92014-2956
            </a>{' '}
            |{' '}
            <a href="https://instagram.com/g.pereira7_" style={{ color: '#fff', textDecoration: 'none' }}>
              @PizzaBoa
            </a>
          </p>
        </div>

        <img 
          src="/img/Logo.png" 
          alt="Pizzaria Bella Forno" 
          style={{ 
            width: '150px',
            height: 'auto',
            filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.8))'
          }} 
        />
      </div>
    </footer>
  )
}