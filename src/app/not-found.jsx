import Link from "next/link";

export default function NotFound() {
    return (
        <div>
            <h2>Página não encontrada</h2>
            <p>Não conseguimos encontrar o recurso solicitado.</p>
            <Link href="/">Voltar para o início</Link>
        </div>
    );
}
