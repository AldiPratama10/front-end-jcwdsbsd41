import { Link } from "react-router";
// import './App.css'

function HomePage(){
  return(
    <>
      <h3 style={{color: "red", backgroundColor: "white"}}>Home</h3>
      <Link to='/register'>Register</Link>
      <Link to='/products'>Products</Link>
    </>
  )
};

export default HomePage;