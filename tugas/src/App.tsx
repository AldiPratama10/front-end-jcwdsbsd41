import { Link } from "react-router";

function HomePage(){
  return(
    <>
      <div style={{backgroundColor: "green"}}>
        <h3 style={{color: "white"}}>Home</h3>
        <Link to='/about-us'><h3 style={{color: "white"}}>About Us</h3></Link>
        <Link to='/products'><h3 style={{color: "white"}}>Products</h3></Link>
      </div>
    </>
  )
};

export default HomePage;