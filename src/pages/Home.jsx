
import { Link } from "react-router-dom";

const biryanis = [
  {
    id: 1,
    name: "Chicken Biryani",
    price: "₹180",
    image: new URL("../assets/Chicken-Biryani-Recipe.jpg", import.meta.url).href,
    description: "Delicious chicken biryani with traditional spices."
  },
  {
    id: 2,
    name: "Mutton Biryani",
    price: "₹250",
    image: new URL("../assets/Best-Mutton-Biryani-Recipe.jpg", import.meta.url).href,
    description: "Rich and tasty mutton biryani."
  },
  {
    id: 3,
    name: "Veg Biryani",
    price: "₹150",
    image: new URL("../assets/images.jpg", import.meta.url).href,
    description: "Fresh vegetables with aromatic rice."
  }
];



function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div>
          <h1>Authentic Taste of Traditional Biryani</h1>
          <p>
            Enjoy delicious biryani prepared with
            fresh ingredients and traditional spices.
          </p>
          <a href="#menu" className="btn">Explore Menu</a>
        </div>

        <img
          src={biryanis[0].image}
          alt="Chicken Biryani"
        />
      </section>

      <section id="menu" className="menu">
        <h1>Our Biryani Collection</h1>
        <p>Discover our delicious biryani varieties</p>

        <div className="cards">
          {biryanis.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <h3>{item.price}</h3>

              <Link to={`/biryani/${item.id}`} className="btn">
                View Details
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <h1>Contact Us</h1>
        <p>Email: biryanihouse@gmail.com</p>
        <p>Phone: +91 9876543210</p>
      </section>
    </>
  );
}

export default Home;
