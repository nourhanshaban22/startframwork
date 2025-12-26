import img from "../../assets/imgi_3_avataaars.svg"
import "./Home.css"
export default function Home() {
  return <>
   <section className="home">
    <div className="container">
      <div className="row vh-100 justify-content-center align-item-center text-center ">
        <div className="col-md-10 m-auto">
          <div className="content-home text-center ">
            <div className="imag w-25 m-auto">
              <img src={img} className="img-fluid" alt="Home Image"/>
            </div>
             <h1 className=" text-white fs-1 capitalize fw-bolder pt-4">START FRAMWORK</h1>
             <div className="star py-4">
              <i className="fa-solid fa-star text-white"></i>
             </div>
             <p className="text-white">Graphic Artist - Web Designer - Illustrator</p>
          </div>
        </div>
      </div>
    </div>
   </section>
  </>
}
