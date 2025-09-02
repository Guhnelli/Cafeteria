import "./Hero.css"
export default function Hero() {
    return(
        <section className="hero-section">
            <div className="hero-text">

                <h1 className="hero-title">BEM-VINDO </h1>
                <h2 className="hero-subtitle">a Quintiliano`s Café</h2>
                <h2 className="hero-phrase">A sofisticacão dos cafés gourmet que encantam em cada gole.</h2>
                <p className="hero-description">Nossos cařés e delicias combinam ingredientes selecionados 
                    com um l'oque artesanal e sofisticado, Uma experiência única em sabor é aroma.</p>

            </div>
            <div className="hero-img">

                <img src="bolo.png" alt="bolo/torta" />

            </div>
        </section>
    )
}