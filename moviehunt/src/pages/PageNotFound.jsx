import { Link } from "react-router-dom"
import pagenot from "../assets/pagenot.webp"

export const PageNotFound = () => {
  return (
    <div className="container text-center">
      <img src={pagenot} className="img-fluid "></img>
      <p className=" text-center">
        <Link to="/" className=" btn btn-danger">Goto Home Page</Link>
      </p>
    
    </div>
  )
}

