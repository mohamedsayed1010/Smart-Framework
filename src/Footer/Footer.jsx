import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <>
        <div className={styles.footer}>
            <div className="container p-md-5">
            <div className="row text-center">
                <div className="col-md-4">
                    <div className="item">
                        <h3 className="fw-bold">LOCATION</h3>
                        <p>2215 John Daniel Drive</p>
                        <p>Clark, MO 65243</p>
                    </div>
                </div>
                  <div className="col-md-4">
            <div className="item">
              <h3 className="fw-bold">AROUND THE WEB</h3>
              <div className="d-flex justify-content-center align-items-center gap-3">
                <i className={`fa-brands fa-facebook fs-6 ${styles.size}`}></i>
                <i className={`fa-brands fa-twitter fs-6 ${styles.size}`}></i>
                <i className={`fa-solid fa-globe-americas fs-6 ${styles.size}`}></i>
                <i className={`fa-brands fa-linkedin fs-6 ${styles.size}`}></i>
              </div>
            </div>
          </div>
                <div className="col-md-4">
            <div className="item">
              <h3 className="fw-bold">ABOUT FREELANCER</h3>
              <p>Freelance is a free to use, licensed Bootstrap</p>
            </div>
          </div>
            </div>
        </div>
        </div>
              <footer className={styles.last}>Copyright ©<span>Mohamed Sayed</span></footer>
    </>
  )
}
