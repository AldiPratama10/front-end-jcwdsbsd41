import style from './about-us.module.css'
import { Link } from "react-router";

export default function AboutUs(){
    return(
        <>
            <Link to='/'><h2>Home</h2></Link>
            <Link to='/products'><h2>Products</h2></Link>
            <p className={style.aboutUs}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim quos nulla, quidem eius veniam quod error illo tenetur hic nemo ad doloremque laudantium vero, vitae provident sint iusto quaerat illum?</p>
        </>
    )
}