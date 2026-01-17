import React from 'react'
import style from './Contact.module.css'

export default function Contact() {
  return (
    <>
    <div className={style.changeHeight}>

        <form >
            <h2 className='fw-bolder fs-2 text-center pt-5'>CONTACT SECTION</h2>
            <div className={style.line}>
                 <i className="fa-solid fa-star"></i>
            </div>
            <div className="container">

            <div className="mt-5 ">
            <input type="text" className="form-control w-75 m-auto p-4" id="exampleFormControlInput1" placeholder="userName" />
            </div>
            <div className="mt-4">
            <input type="number" className="form-control w-75 m-auto p-4" id="exampleFormControlInput1" placeholder="userAge" />
            </div>
            <div className="mt-4">
            <input type="email" className="form-control w-75 m-auto p-4" id="exampleFormControlInput1" placeholder="userEmail" />
            </div>
            <div className="mt-4">
            <input type="password" className="form-control w-75 m-auto p-4" id="exampleFormControlInput1" placeholder="userPassword" />
            </div>
                <div className="text-center mt-4">
                      <button className='btn btn-success px-5 py-2'>Send Message</button>
                  </div>                
            </div>
        </form>
    </div>


    </>
  )
}
