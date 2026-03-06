import velaImg from "../../assets/images/vela.png";
import guiasImg from "../../assets/images/guias.png";

function Categories() {
  const categorias = [
    { nome: "Velas", img: velaImg },
    { nome: "Guias", img: guiasImg },
    { nome: "Ervas", img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5" },
    { nome: "Defumadores", img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108" },
  ];

  return (
    <section className="categories py-5 bg-white">
      <div className="container">
        <h2 className="text-center mb-5">Categorias</h2>
        <div className="row">
          {categorias.map((cat, index) => (
            <div key={index} className="col-md-3 col-sm-6 mb-4">
              <div className="card category-card h-100 border-0 shadow-sm text-center">
                <img
                  src={cat.img}
                  className="card-img-top"
                  alt={cat.nome}
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title fw-bold">{cat.nome}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;