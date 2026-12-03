
import "./About.css";
import heroImg from "../assets/Chicken-Biryani-Recipe.jpg";
import hyderabadiImg from "../assets/Chicken-Biryani-Recipe.jpg";
import amburImg from "../assets/Best-Mutton-Biryani-Recipe.jpg";
import chicken65Img from "../assets/download.jpg";
import paneerImg from "../assets/images.jpg";

const highlights = [
  "100% Wood-Fired Dum",
  "Freshly Ground Spices",
  "Halal & Farm-Fresh",
];

const varieties = [
  {
    name: "Hyderabadi Chicken Dum Biryani",
    spice: "Medium",
    description: "Fragrant basmati rice and tender chicken slow-cooked in the authentic dum style.",
    image: hyderabadiImg,
  },
  {
    name: "Ambur Mutton Biryani",
    spice: "Mild",
    description: "Aromatic seeraga samba rice layered with richly spiced, tender mutton.",
    image: amburImg,
  },
  {
    name: "Chicken 65 Biryani",
    spice: "Hot",
    description: "Fiery Chicken 65 meets fluffy basmati rice in a bold, crowd-favourite pairing.",
    image: chicken65Img,
  },
  {
    name: "Paneer Tikka Biryani",
    spice: "Medium",
    description: "Smoky paneer, garden vegetables and herbs wrapped in fragrant long-grain rice.",
    image: paneerImg,
  },
];

function About() {
  return (
    <main className="about-page">
      <section className="about-story" aria-labelledby="story-heading">
        <div className="story-content">
          <p className="eyebrow">Our story</p>
          <h1 id="story-heading">Authentic Biryani, Made the Traditional Way</h1>
          <p className="story-subtitle">Every pot begins with patience, heritage and the freshest ingredients.</p>
          <p>
            At Biryani House, our chicken, mutton and vegetables are slow-cooked in a sealed handi
            using the traditional dum method. Heat and aroma stay locked inside, allowing every
            grain of rice to absorb deep, layered flavour.
          </p>
          <p>
            We hand-grind whole spices daily and source quality rice, farm-fresh produce and halal
            meat. The result is comforting biryani made with honest ingredients and time-honoured care.
          </p>
          <div className="highlight-list" aria-label="Our highlights">
            {highlights.map((highlight) => (
              <span className="highlight-badge" key={highlight}>{highlight}</span>
            ))}
          </div>
        </div>

        <div className="story-image-wrap">
          <img className="story-image" src={heroImg} alt="Traditional copper handi filled with biryani" />
        </div>
      </section>

      <section className="signature-section" aria-labelledby="signature-heading">
        <div className="section-heading">
          <p className="eyebrow">Made for every palate</p>
          <h2 id="signature-heading">Our Signature Biryani</h2>
        </div>

        <div className="variety-grid">
          {varieties.map((variety) => (
            <article className="variety-card" key={variety.name}>
              <img src={variety.image} alt={variety.name} />
              <div className="variety-content">
                <div className="variety-title-row">
                  <h3>{variety.name}</h3>
                  <span className={`spice-tag spice-${variety.spice.toLowerCase()}`}>
                    {variety.spice}
                  </span>
                </div>
                <p>{variety.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default About;
