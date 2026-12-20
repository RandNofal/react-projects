import { Outlet, NavLink } from "react-router-dom";
function Layout() {
    return (
        <div>
            <h1>Recipe Book</h1>
            <nav>
                <NavLink to="/" end>🏠 Home</NavLink>
                <NavLink to="/about">ℹ️ About</NavLink>
                <NavLink to="/recipes">🍽️ Recipes</NavLink>
                <NavLink to="/addRecipe">➕ Add Recipe</NavLink>

            </nav>
            <main className="page">
                <Outlet />
            </main>
        </div>

    );
}
export default Layout;