
import "./Footer.css"
export default function Footer() {
  return <>
  <footer className="bg-main-color pt-5">
    <div className="container">
    <div className="row">
      <div className="col-md-4 text-center text-white py-5">
        <div className="location">
          <h3> LOCATION</h3>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>
      </div>
      <div className="col-md-4 text-center text-white py-5">
        <div className="media">
          <h3 className="pt-2">AROUND THE WEB</h3>
          <div className="social d-flex justify-content-center align-item-center">
            <div>
              <i className="fab fa-facebook-f"></i>
            </div>
            <div>
              <i className="fab fa-twitter"></i>
            </div>
            <div>
              <i className="fab fa-linkedin-in"></i>
            </div>
            <div>
               <i className="fab fa-google-plus-g"></i>
            </div>
        </div>
      </div>
    </div>
     <div className="col-md-4 text-center text-white py-5">
        <div className="about">
          <h3 className="capitalize">ABOUT FREELANCER</h3>
          <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>
     </div>
  </div>
  </div>
   <div className="copy-right py-3 text-center text-white mt-5">
      <p>Copyright © Your Website 2021</p>
    </div>
  </footer>
  </>
}
