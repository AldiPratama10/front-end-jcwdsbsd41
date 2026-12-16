import { Link } from "react-router";
import style from './register.module.css'

export default function RegisterPage(){
    return(
        <>
            <h3 className={`${style.first} ${style.second}`}>Register Page</h3>
            <Link to='/' className={style.first}>Home</Link>
        </>
    )
};