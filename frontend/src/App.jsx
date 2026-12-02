
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Banner from "./components/Banner";
import ProductosDestacados from "./components/ProductosDestacados";
import Footer from "./components/Footer";

import Catalogo from "./pages/usuario/Catalogo";
import DetalleProducto from "./pages/usuario/DetalleProducto";

import "./App.css";

function Marcas() {
  const marcas = [
    "NIKE",
    "adidas",
    "PUMA",
    "NEW BALANCE",
    "CONVERSE",
    "VANS",
    "Reebok",
    "SKECHERS",
  ];

  return (
    <section className="marcas">
      {marcas.map((marca) => (
        <span key={marca}>{marca}</span>
      ))}
    </section>
  );
}

function Categorias() {
  const categorias = [
    { nombre: "Hombres", clase: "categoria-hombres" },
    { nombre: "Mujeres", clase: "categoria-mujeres" },
    { nombre: "Niños", clase: "categoria-ninos" },
  ];

  return (
    <section className="categorias">
      {categorias.map((categoria) => (
        <article
          className={`categoria-card ${categoria.clase}`}
          key={categoria.nombre}
        >
          <div className="categoria-contenido">
            <h2>{categoria.nombre}</h2>
            <a href={`/${categoria.nombre.toLowerCase()}`}>
              Ver más →
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}

function Inicio() {
  return (
    <>
      <Header />

      <main className="inicio">
        <Banner />
        <Marcas />
        <Categorias />
        <ProductosDestacados />

        <section className="seccion-combos">
          <div className="seccion-titulo">
            <h2>Combos</h2>
            <a href="/combos">Ver todo →</a>
          </div>

          <div className="combos-grid">
            <article className="combo-card">
              <span>Combo 1</span>
              <h3>Zapatillas y accesorios</h3>
              <strong>Próximamente</strong>
            </article>

            <article className="combo-card">
              <span>Combo 2</span>
              <h3>Elegí tu estilo</h3>
              <strong>Próximamente</strong>
            </article>

            <article className="combo-card">
              <span>Combo 3</span>
              <h3>Combiná tus favoritos</h3>
              <strong>Próximamente</strong>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function PaginaCatalogo() {
  return (
    <>
      <Header />
      <Catalogo />
      <Footer />
    </>
  );
}

function PaginaDetalle() {
  return (
    <>
      <Header />
      <DetalleProducto />
      <Footer />
    </>
  );
}

function Administracion() {
  return <h1>Panel de administración</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<PaginaCatalogo />} />
        <Route path="/producto/:id" element={<PaginaDetalle />} />
        <Route path="/admin" element={<Administracion />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
