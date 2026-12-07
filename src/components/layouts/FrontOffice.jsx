import { Outlet, NavLink } from "react-router-dom";
import './FrontOffice.css'

export default function FrontOffice() {
    return (
        <div className="d-flex flex-column min-vh-100">

            <nav className="navbar navbar-dark custom-navbar navbar-expand-lg">
                <div className="container">

                    <NavLink className="navbar-brand" to="/">
                        ReactLx
                    </NavLink>

                    <div className="navbar-nav flex-row gap-4">

                        <NavLink className="nav-link" to="/">
                            Home
                        </NavLink>

                        <NavLink className="nav-link" to="/content">
                            Conteúdos
                        </NavLink>

                        <NavLink className="nav-link" to="/courses">
                            Cursos
                        </NavLink>

                        <NavLink className="nav-link" to="/christmas-gifts">
                            Prendas de Natal
                        </NavLink>

                    </div>
                </div>
            </nav>

            <main className="container flex-grow-1 py-4">
                <Outlet />
            </main>

            <footer className="text-white text-center p-3 custom-footer">
                ReactLx | CESAE Digital 2026
            </footer>

        </div>
    );
}