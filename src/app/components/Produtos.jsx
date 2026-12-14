import { itens } from "../function/produtos";
import Image from "next/image";
import Comprar from "./comprar";

export default function Produtos() {
    return (
        <div>
            <section className="product-container">
                {itens.map((item, i) => (
                    <article key={i} className="productCard">
                        <h3>
                            {item.nome} {item.marca}
                        </h3>
                        <figure>
                            <Image
                                src={item.foto}
                                width={200}
                                height={450}
                                alt={`Foto de ${item.nome} ${item.marca} ${item.modelo}`}
                                className="img"
                            />
                        </figure>
                        <p>
                            <strong>Marca:</strong> {item.marca}
                        </p>
                        <p>
                            <strong>Modelo:</strong> {item.modelo}
                        </p>
                        <p>
                            <strong>Descrição:</strong> {item.descricao}
                        </p>
                        <p>
                            <strong>Acompanha:</strong> {item.acompanha}
                        </p>
                        <div className="card-rodape">
                            <h4>{item.preco}</h4>
                            <Comprar />
                        </div>
                    </article>
                ))}
            </section>
        </div>
    );
}
