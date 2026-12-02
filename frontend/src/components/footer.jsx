
import { Link } from "react-router-dom";
import logo from "../assets/logo-sneakers.png";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <section className="footer-beneficios">
                <div>
                    <strong>🚚 Envíos a todo el país</strong>
                    <span>Rápido y seguro</span>
                </div>

                <div>
                    <strong>▣ Hasta 12 cuotas sin interés</strong>
                    <span>Con tarjetas seleccionadas</span>
                </div>

                <div>
                    <strong>♢ Compra segura</strong>
                    <span>Tus datos protegidos</span>
                </div>

                <div>
                    <strong>▤ Cambios y devoluciones</strong>
                    <span>Sin complicaciones</span>
                </div>
            </section>

            <section className="footer-principal">
                <div className="footer-marca">
                    <img src={logo} alt="Sneaker" />
                    <p>Sneakers para cada historia</p>
                </div>

                <div className="footer-columna">
                    <h3>Tienda</h3>
                    <Link to="/hombres">Hombres</Link>
                    <Link to="/mujeres">Mujeres</Link>
                    <Link to="/ninos">Niños</Link>
                    <Link to="/marcas">Marcas</Link>
                    <Link to="/ofertas">Ofertas</Link>
                </div>

                <div className="footer-columna">
                    <h3>Ayuda</h3>
                    <Link to="/preguntas-frecuentes">Preguntas frecuentes</Link>
                    <Link to="/envios">Envíos</Link>
                    <Link to="/terminos">Términos y condiciones</Link>
                    <Link to="/privacidad">Política de privacidad</Link>
                </div>

                <div className="footer-columna">
                    <h3>Contacto</h3>
                    <span>Contactanos</span>
                    <span>Seguinos en nuestras redes</span>
                </div>
            </section>

            <section className="footer-inferior">
                <span>© 2026 SNEAKER. Todos los derechos reservados.</span>
            </section>
        </footer>
    );
}

export default Footer;
