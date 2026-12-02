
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
        </section>
    );
}

export default Banner;
