
import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  Navigate,
  Link,
} from "react-router-dom";

import Header from "./components/Header";
import Banner from "./components/Banner";
import ProductosDestacados from "./components/ProductosDestacados";
import Ofertas from "./components/Ofertas";
import Footer from "./components/Footer";
import converseLogo from "./assets/logos/converse.svg";
import vansLogo from "./assets/logos/vans.svg";
import skechersLogo from "./assets/logos/skechers.svg";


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
    {
      nombre: "Nike",
      slug: "nike",
      logo: "https://cdn.simpleicons.org/nike/111111",
    },
    {
      nombre: "Adidas",
      slug: "adidas",
      logo: "https://cdn.simpleicons.org/adidas/111111",
    },
    {
      nombre: "Puma",
      slug: "puma",
      logo: "https://cdn.simpleicons.org/puma/111111",
    },
    {
      nombre: "New Balance",
      slug: "new-balance",
      logo: "https://cdn.simpleicons.org/newbalance/111111",
    },
    {
      nombre: "Converse",
      slug: "converse",
      logo: converseLogo,
    },
    {
      nombre: "Vans",
      slug: "vans",
      logo: vansLogo,
    },
    {
      nombre: "Reebok",
      slug: "reebok",
      logo: "https://cdn.simpleicons.org/reebok/111111",
    },
    {
      nombre: "Skechers",
      slug: "skechers",
      logo: skechersLogo,
    },
  ];

  return (
    <section className="marcas" aria-label="Marcas">
      {marcas.map((marca) => (
        <Link
          key={marca.nombre}
          to={`/marcas/${marca.slug}`}
          className="marca-card"
          aria-label={`Ver productos ${marca.nombre}`}
          title={marca.nombre}
        >
          {marca.logo ? (
            <img
              src={marca.logo}
              alt={marca.nombre}
              className="marca-logo"
            />
          ) : (
            <span className="marca-fallback">
              {marca.nombre}
            </span>
          )}
        </Link>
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


function PaginaMarca() {
  const { marca } = useParams();

  const marcas = {
    nike: "Nike",
    adidas: "Adidas",
    puma: "Puma",
    "new-balance": "New Balance",
    converse: "Converse",
    vans: "Vans",
    reebok: "Reebok",
    skechers: "Skechers",
  };

  const nombreMarca = marcas[marca];

  if (!nombreMarca) {
    return <Navigate to="/productos" replace />;
  }

  return (
    <>
      <Header />
      <Catalogo marcaFija={nombreMarca} />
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
        <Route path="/marcas/:marca" element={<PaginaMarca />} />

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
