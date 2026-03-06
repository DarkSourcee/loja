import bannerImg from "../../assets/images/banner.png";
import "./Banner.css";

function Banner() {
  return (
    <section
      className="banner d-flex align-items-center justify-content-center"
      style={{ backgroundImage: `url(${bannerImg})` }}
    >
      <div className="text-center text-white banner-content p-3">
        <h1 className="display-2 banner-title">Bem vindo à 7 Caminhos</h1>
        <h2 className="h4 mb-3">Sua loja macumbalística</h2>
        <p className="mb-4">
          Artigos espirituais de Umbanda, proteção espiritual, guias, ervas e defumadores.
        </p>
        <a href="#produtos" className="btn btn-warning btn-lg">
          Ver Produtos
        </a>
      </div>
    </section>
  );
}

export default Banner;