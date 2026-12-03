
import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  Navigate,
} from "react-router-dom";

import Header from "./components/Header";
import Banner from "./components/Banner";
import ProductosDestacados from "./components/ProductosDestacados";
import Ofertas from "./components/Ofertas";
import Footer from "./components/Footer";

import Catalogo from "./pages/usuario/Catalogo";
import DetalleProducto from "./pages/usuario/DetalleProducto";
import Favoritos from "./pages/usuario/Favoritos";
import Login from "./pages/usuario/Login";
import MiCuenta from "./pages/usuario/MiCuenta";
import Registro from "./pages/usuario/Registro";
import Carrito from "./pages/usuario/Carrito";
import MisCompras from "./pages/usuario/MisCompras";
import SeguimientoEnvio from "./pages/usuario/SeguimientoEnvio";
import Administracion from "./pages/admin/Administracion";

import "./App.css";

// Protege el acceso al panel de administración
function RutaAdminProtegida({ children }) {
  const token = localStorage.getItem("sneakers_token");
  const usuarioGuardado = localStorage.getItem("sneakers_usuario");

  let usuario = null;

  try {
    usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
  } catch {
    usuario = null;
  }

  if (!token || !usuario) {
    return <Navigate to="/login" replace />;
  }

  if (usuario.rol !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}


function RutaCuentaProtegida({ children }) {
  const token = localStorage.getItem("sneakers_token");
  const usuarioGuardado = localStorage.getItem("sneakers_usuario");

  let usuario = null;

  try {
    usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
  } catch {
    usuario = null;
  }

  if (!token || !usuario) {
    return <Navigate to="/login" replace />;
  }

  return children;
}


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

function Combos() {
  return (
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
  );
}

function Inicio() {
  return (
    <>
      <Header />

      <main className="inicio">
        <Banner />
        <Marcas />
        <ProductosDestacados />
        <Ofertas />
        <Combos />
      </main>

      <Footer />
    </>
  );
}

function PaginaOfertas() {
  return (
    <>
      <Header />
      <Ofertas />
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

function PaginaDeporte() {
  const { deporte } = useParams();

  const deportes = {
    basquet: "Básquet",
    futbol: "Fútbol",
    gym: "Gym",
    "ping-pong": "Ping Pong",
    ciclismo: "Ciclismo",
    tenis: "Tenis",
    boxeo: "Boxeo",
    rugby: "Rugby",
    handball: "Handball",
    hockey: "Hockey",
    golf: "Golf",
    running: "Running",
    voley: "Vóley",
    padel: "Pádel",
  };

  const nombreDeporte = deportes[deporte];

  if (!nombreDeporte) {
    return (
      <>
        <Header />
        <main className="catalogo">
          <h1>Actividad no encontrada</h1>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Catalogo deporte={nombreDeporte} />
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

function PaginaFavoritos() {
  return (
    <>
      <Header />
      <Favoritos />
      <Footer />
    </>
  );
}

function PaginaCarrito() {
  return (
    <>
      <Header />
      <Carrito />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<PaginaCatalogo />} />
        <Route path="/deportes/:deporte" element={<PaginaDeporte />} />
        <Route path="/ofertas" element={<PaginaOfertas />} />
        <Route path="/favoritos" element={<PaginaFavoritos />} />
        <Route path="/producto/:id" element={<PaginaDetalle />} />

        <Route path="/login" element={<Login />} />
        <Route path="/registrarse" element={<Registro />} />
        <Route path="/mis-compras" element={<MisCompras />} />
        <Route path="/carrito" element={<PaginaCarrito />} />
        <Route
          path="/seguimiento"
          element={<SeguimientoEnvio />}
        />


        <Route
          path="/cuenta"
          element={
            <RutaCuentaProtegida>
              <>
                <Header />
                <MiCuenta />
                <Footer />
              </>
            </RutaCuentaProtegida>
          }
        />

        <Route
          path="/admin"
          element={
            <RutaAdminProtegida>
              <Administracion />
            </RutaAdminProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
