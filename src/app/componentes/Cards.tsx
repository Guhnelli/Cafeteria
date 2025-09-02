import { cafe } from "@/data/Produtos"
import "./Cards.css"


export default function Cards() {
    return (
        <section className="cards-section">
            <h1 className="cards-title">Destaque do cardápio</h1>
            <main className="cards-container">
                {cafe.map((Produtos, index) => (

                    <div key={index} className="card">
                        <div className="card-image-wrapper">
                            <img className="card-image" src={Produtos.image} alt={Produtos.title} />
                        </div>
                        <div className="card-content">
                            <div>
                                <h3 className="card-title">{Produtos.title}</h3>
                                <p className="card-description">{Produtos.description}</p>
                            </div>
                            <button className="card-button">Comprar : {Produtos.price}</button>
                        </div>
                    </div>
                ))}
            </main>

        </section>
    )
}