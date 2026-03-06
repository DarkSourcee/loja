import sobre from '../assets/images/sobre-nos.png';

function About() {

  return (

    <section className="about py-5" style={{ background: "#f8f5f0" }}>

      <div className="container">

        {/* título */}
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ color: "#5a3e2b" }}>
            Sobre a 7 Caminhos
          </h2>

          <p className="lead" style={{ color: "#7a6a58" }}>
            Espiritualidade, tradição e fé guiando cada passo da nossa jornada
          </p>
        </div>

        <div className="row align-items-center justify-content-center">

          {/* imagem */}
          <div className="col-md-4 mb-4 text-center">
            <img
              src={sobre}
              alt="Artigos espirituais"
              className="img-fluid rounded"
            />
          </div>

          {/* texto */}
          <div className="col-md-6">

            <h3 className="mb-3" style={{ color: "#8b5e34" }}>
              Nossa História
            </h3>

            <p className="text-muted">
              A <strong>7 Caminhos</strong> nasceu com a missão de conectar
              pessoas à espiritualidade, oferecendo produtos que representam
              fé, proteção e equilíbrio energético.
            </p>

            <p className="text-muted">
              Inspirados nas tradições da Umbanda e em práticas espirituais
              ancestrais, buscamos disponibilizar itens que auxiliam em
              rituais, limpezas energéticas e momentos de conexão com o sagrado.
            </p>

            <p className="text-muted">
              Em nossa loja você encontra velas, ervas, guias, incensos,
              defumadores e diversos artigos espirituais cuidadosamente
              selecionados para fortalecer sua fé e seu caminho espiritual.
            </p>

            <button
              className="btn mt-3 px-4"
              style={{
                background: "#8b5e34",
                color: "#fff",
                borderRadius: "25px"
              }}
            >
              Ver Produtos
            </button>

          </div>

        </div>

      </div>

    </section>

  )
}

export default About