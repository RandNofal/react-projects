import { Link } from "react-router-dom";
function NotFound() {
    return (
        <div className="not-found">
            <h2>Page Not Found</h2>
            <p>The page does not exist</p>
            <Link to="/" className="back-link">Back to Products</Link>
        </div>
    )
}
export default NotFound;