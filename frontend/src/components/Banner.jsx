
import banner from "../assets/banner-principal.jpg";
import "./Banner.css";

function Banner() {
    return (
        <section className="banner">
            <img
                src={banner}
                alt="Nueva colección Sneakers"
                className="banner-image"
            />

            <div className="banner-overlay">
                <div className="banner-content">
                    <span className="banner-subtitle">
                        NUEVA TEMPORADA
                    </span>

                    <h1 className="banner-title">
                        Encontrá tu
                        <br />
                        próximo par favorito
                    </h1>

                    <p>
                        Estilo, comodidad y las mejores marcas
                        para cada historia.
                    </p>

                    <a href="#novedades" className="banner-button">
                        DESCUBRÍ LA COLECCIÓN
                        <span>→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Banner;
