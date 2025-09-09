'use client'
import "./Cards.css"
import HeartLike from "./HeartLike";
import useAlert from "@/app/hooks/useAlerts";
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, Key } from "react";
import { cafe } from "@/data/Produtos";

export default function Cards() {
    const {confirmAlert, doubleAlert} = useAlert ();
    return (
        <section className="cards-section">
            <h1 className="cards-title">BOLOS DE POTE</h1>
            <main className="cards-container">
                {cafe.map((product: { image: string | Blob | undefined; title: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; like: number | undefined; description: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; price: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }, index: Key | null | undefined) => (

                    <div key={index} className="card">
                        <div className="card-image-wrapper">
                            <img className="card-image" src={product.image} />
                        </div>
                        <div className="card-content">

                            <div className="texto-btn">
                                <h3 className="card-title">{product.title}</h3>
                                <HeartLike initialcount={product.like} />
                            </div>

                                <p className="card-description">{product.description}</p>
                            </div>
                            <button className="card-button" onClick={() => doubleAlert ()}>Comprar : {product.price}</button>
                        </div>
                ))}
            </main>

        </section>
    )
}