import React from "react";
import style from "./About.module.css";

export default function About() {
  return (
    <>
      <div
        className={`d-flex justify-content-center align-items-center ${style.changeHeight}`}
      >
        <div className="container">
          <div className="content  text-light">
            <h2 className="fs-1 fw-bolder text-center">ABOUT COMPONENT</h2>
            <div className={style.line}>
              <i className="fa-solid fa-star"></i>
            </div>
            <div className="content-text d-flex justify-content-center align-items-center">
              <div className="text-left">
                <p className="ps-5">
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes the complete source files including HTML,
                  CSS, and JavaScript as well as optional SASS stylesheets for
                  easy customization.
                </p>
              </div>
              <div className="text-right">
                <p>
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes the complete source files including HTML,
                  CSS, and JavaScript as well as optional SASS stylesheets for
                  easy customization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
