import React from 'react'
import img from '../assets/images/avataaars.svg'
import style from './Home.module.css'

export default function Home() {
  return (
    <>
        <div className={`d-flex justify-content-center align-items-center ${style.changeHeight}`}>
            <div className="container">
            <div className="content  text-center p-3 text-light">
                <img src={img} className='w-25 m-auto ' alt="BOY FRAMEWORK" />
                <h2 className='pt-4 fw-bolder'>START FRAMEWORK</h2>
                <div className={style.line}>
                    <i className="fa-solid fa-star"></i>
                </div>
                <p>Graphic Artist - Web Designer - Illustrator</p>
            </div>
        </div>
        </div>
    </>
  )
}
