import style from './products.module.css'
import { Link } from "react-router";

export default function AboutUs(){
    return(
        <>
            <Link to='/'><h3>Home</h3></Link>
            <Link to='/about-us'><h3>About Us</h3></Link>
            <p className={style.products}>This is about the strategic imperative. If we don't take ownership of it, someone else will. Non sunt voluptate deserunt nostrud elit duis enim et laboris do incididunt adipiscing id. To your point, i don't have the wheelhouse to uplevel that right now, but it's on my radar.</p>
        </>
    )
}