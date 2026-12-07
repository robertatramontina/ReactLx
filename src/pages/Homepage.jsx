import { Link } from "react-router-dom";

export function Homepage() {
    return (
        <>
        <div className="text-center">
            <h1>Bem-vindo à minha aplicação React!</h1>
            <p>Esta é a página inicial.</p>
        </div>

        <div className="card shadow-sm mt-4 p-4 text-center">
            <h3>Prendas de Natal</h3>

            <p className="text-muted">
                Organiza as prendas de Natal e consulta
                as compras atribuídas a cada responsável.
            </p>

            <div>
                <Link to="/christmas-gifts" className="btn btn-success">
                    Consultar prendas
                </Link>
            </div>
        </div>
        </>
    );
}