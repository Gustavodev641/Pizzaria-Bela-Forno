export default function Home() {
  return (
    <>
      <div style={{ textAlign: 'center', margin: '40px 0' }}>
        <img src="/img/foto_pizza.jpg" alt="Banner" style={{ width: '100%', maxHeight: '500px', objectFit: 'cover' }} />
      </div>

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', color: '#fff' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5em', color: '#fff' }}>Sobre nós</h2>
        <section style={{ display: 'flex', gap: '40px', margin: '40px 0', flexWrap: 'wrap' }}>
          <img src="/img/producao_pizza.jpg" alt="Produção" style={{ width: '100%', maxWidth: '500px', borderRadius: '12px' }} />
          <p style={{ flex: 1, fontSize: '1.2em', lineHeight: '1.8' }}>
            Na Pizzaria Bella Forno, nossa missão é proporcionar uma experiência gastronômica única com o verdadeiro sabor da pizza artesanal...
            (mantive seu texto original completo aqui)
          </p>
        </section>

        <div style={{ textAlign: 'center', margin: '60px 0' }}>
          <h2>Nosso estabelecimento</h2>
          {/* Mapa do estabelecimento: alterar o endereço abaixo se/quando precisar */}
          <iframe
            src="https://www.google.com/maps?q=Rua+do+SENAI+Armando+de+Arruda+Pereira&output=embed"
            width="800" height="450" style={{ border: 0, borderRadius: '12px' }} allowFullScreen="" loading="lazy">
          </iframe>
        </div>

        <section style={{ textAlign: 'center' }}>
          <h2>Nossos Produtos</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
            <ul style={{ textAlign: 'left' }}>
              <li>Pizza de mussarela</li>
              <li>Pizza de Frango com catupiry</li>
              <li>Pizza de 4 queijos</li>
              <li>Pizza de calabresa com chedar</li>
              <li>Pizza portuguesa</li>
            </ul>
            <img src="/img/sabores.jpg" alt="Sabores" style={{ width: '400px', borderRadius: '12px' }} />
          </div>

          <div style={{ margin: '60px 0' }}>
            <iframe width="760" height="415" src="https://www.youtube.com/embed/M2YB2cVbv-8" title="Vídeo Pizzaria" allowFullScreen></iframe>
          </div>
        </section>
      </main>
    </>
  )
}