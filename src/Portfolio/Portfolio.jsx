import React from 'react'
import style from './Portfolio.module.css'
import img from '../assets/images/poert1.png'
import img2 from '../assets/images/port2.png'
import img3 from '../assets/images/port3.png'

export default function Portfolio() {
  return (
    <>
        <div className={style.changeHeight}>
                    <div className="container">
                    <div className="content  text-center p-3">
                        <h2 className='pt-4 fs-1 fw-bolder'>PORTFOLIO COMPONENT</h2>
                        <div className={style.line}>
                            <i className="fa-solid fa-star"></i>
                        </div>
                    </div>
                    <div className="row">
                        <div className=" col-md-4 mb-4">
                                <img src={img} alt="" className='rounded-4 w-100' />
                        </div>
                        <div className="col-md-4 mb-4 ">
                                <img src={img2} alt=""  className='rounded-4 w-100'/>
                        </div>
                        <div className="col-md-4 mb-4">
                                <img src={img3} alt=""  className='rounded-4 w-100'/>
                        </div>
                         <div className="col-md-4 p-2">
                                <img src={img} alt=""  className='rounded-4 w-100'/>
                        </div>
                        <div className="col-md-4 p-2">
                                <img src={img2} alt=""  className='rounded-4 w-100'  />
                        </div>
                        <div className="col-md-4 p-2">
                                <img src={img3} alt="" className='rounded-4 w-100'  />
                        </div>
                    </div>
                </div>
                </div>
    </>
  )
}
