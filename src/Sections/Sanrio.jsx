import { sanrio } from "../data/sanrio";
import "./Sanrio.css";

export default function Sanrio() {

  return (
    <section className="sanrio" id="sanrio">
      <h2>Productos Sanrio</h2>
      <div className="sanrio-container">
        {sanrio.map((item) => (
          <article key={item.id} className="sanrio-card">
            <img src={item.img} alt={item.title} />
            <div className="sanrio-info">
              <h3>{item.title}</h3>
              <p className="price">${item.price} <span>producto</span></p>
              <p className="description">{item.description}</p>
              <button className="btn-primary">comprar</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}