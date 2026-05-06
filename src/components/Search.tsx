import { useState } from "react";
import { SearchEngine } from "../dataStructures/SearchEngine";

const engine = new SearchEngine();

// datos iniciales
engine.insert("air max", 90);
engine.insert("air force", 95);
engine.insert("air jordan", 85);
engine.insert("adidas boost", 80);
engine.insert("nike dri-fit shirt", 88);
engine.insert("nike sportswear hoodie", 92);
engine.insert("nike jogger pants", 87);
engine.insert("nike running shorts", 82);
engine.insert("nike training jacket", 89);
engine.insert("adidas originals sweatshirt", 84);
engine.insert("puma running shoes", 78);
engine.insert("reebok classic tee", 76);
engine.insert("under armour training shorts", 79);
engine.insert("fila tennis skirt", 70);
engine.insert("new balance lifestyle shoes", 81);

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>(() => engine.searchTopK("", 100));
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [newProductName, setNewProductName] = useState<string>("");
  const [newProductPopularity, setNewProductPopularity] = useState<string>("");

  const handleSearch = (value: string) => {
    setQuery(value);

    const res = engine.searchTopK(value, 100);
    setResults(res);
  };

  const handleAddProduct = () => {
    const name = newProductName.trim();
    const popularity = Number(newProductPopularity);

    if (!name || Number.isNaN(popularity) || popularity < 0 || popularity > 100) return;

    engine.insert(name, popularity);
    setNewProductName("");
    setNewProductPopularity("");

    const res = engine.searchTopK(query, 100);
    setResults(res);
  };

  return (
    <div className="container py-4">
      <h1 style={{ color: "#000" }}>Challenge 11 - Luis Miguel Cruz</h1>
      <h2 style={{ color: "#000" }}>Smart Search</h2>

      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar producto..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      {selectedProduct && (
        <div className="alert alert-secondary d-flex justify-content-between align-items-center" role="alert">
          <div>
            <strong>Producto seleccionado:</strong> {selectedProduct}
          </div>
          <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => setSelectedProduct("")}>
            Cancelar
          </button>
        </div>
      )}

      <div className="mb-4">
        <h3>Agregar producto</h3>
        <div className="row g-2 align-items-end">
          <div className="col-sm-6 col-md-7">
            <label className="form-label visually-hidden" htmlFor="newProductName">
              Nombre del producto
            </label>
            <input
              id="newProductName"
              type="text"
              className="form-control"
              placeholder="Nombre del producto"
              value={newProductName}
              onChange={(e) => setNewProductName(e.target.value)}
            />
          </div>
          <div className="col-sm-4 col-md-3">
            <label className="form-label visually-hidden" htmlFor="newProductPopularity">
              Popularidad
            </label>
            <input
              id="newProductPopularity"
              type="number"
              className="form-control"
              placeholder="Popularidad 0 - 100"
              value={newProductPopularity}
              onChange={(e) => setNewProductPopularity(e.target.value)}
              min={0}
              max={100}
            />
          </div>
          <div className="col-sm-2 col-md-2">
            <button type="button" className="btn btn-primary w-100" onClick={handleAddProduct}>
              Agregar
            </button>
          </div>
        </div>
      </div>

      <ul className="list-group mb-3">
        {results.map((item, index) => (
          <li
            key={index}
            onClick={() => setSelectedProduct(item.name)}
            className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
          >
            <span>{item.name}</span>
            <span className="badge bg-secondary rounded-pill">{item.popularity}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}