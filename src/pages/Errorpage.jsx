import { Link } from "react-router-dom";
import "./Errorpage.css"

const ErrorPage = () => {
  return (
    <>
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
    <div style={{ padding: "40px", textAlign: "center" }}>
      <Link to="/">
      <button>Go back to Home</button>
      </Link>
    </div>
    </>

  );
};

export default ErrorPage;