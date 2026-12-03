
import { useParams, Link } from "react-router-dom";
import "./BiryaniDetails.css";
import chickenImg from "../assets/Chicken-Biryani-Recipe.jpg";
import muttonImg from "../assets/Best-Mutton-Biryani-Recipe.jpg";
import vegImg from "../assets/images.jpg";

const biryanis = [
  {
    id: 1,
    name: "Chicken Biryani",
    price: "₹180",
    image: chickenImg,
    description: "Tender chicken and aromatic basmati rice are slow-cooked together in the dum style, locking in saffron, herbs and warm traditional spices. Each spoonful carries a rich aroma and deep flavour. Served with cooling raita and flavorful salna.",
    ingredients: "Chicken, Rice, Onion, Tomato and Spices"
  },
  {
    id: 2,
    name: "Mutton Biryani",
    price: "₹250",
    image: muttonImg,
    description: "Soft, tender mutton and fragrant rice are layered with saffron and hand-ground spices, then slow-cooked on dum until deeply flavorful. The aromatic finish is traditionally served with raita and rich salna.",
    ingredients: "Mutton, Rice, Onion, Yogurt and Spices"
  },
  {
    id: 3,
    name: "Veg Biryani",
    price: "₹150",
    image: vegImg,
    description: "Fresh vegetables and fluffy basmati rice are gently dum-cooked with aromatic herbs and carefully balanced spices. The colourful, wholesome biryani is served with cooling raita and a light salna.",
    ingredients: "Carrot, Beans, Peas, Rice and Spices"
  }
];

function BiryaniDetails() {
  const { id } = useParams();

  const item = biryanis.find(
    (biryani) => biryani.id === Number(id)
  );

  if (!item) {
    return <h2 className="details-not-found">Biryani not found</h2>;
  }

  return (
    <div className="details-card">
      <img src={item.image} alt={item.name} />

      <div className="details-info">
        <h1>{item.name}</h1>
        <h2 className="details-price">{item.price}</h2>

        <p className="details-description">{item.description}</p>

        <h3>Ingredients</h3>
        <p className="details-ingredients">{item.ingredients}</p>

        <Link to="/" className="details-back">
          Back to Menu
        </Link>
      </div>
    </div>
  );
}

export default BiryaniDetails;
