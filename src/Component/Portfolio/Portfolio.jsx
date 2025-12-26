
import "./Portfolio.css"
import img1 from "../../assets/port1.png"
import img2 from "../../assets/port2.png"
import img3 from "../../assets/port3.png"
import { useState } from "react";
export default function Portfolio() {
   const [selectedImg, setSelectedImg] = useState(null);
  const images=[
    { path: img1, id:"img1"},
    { path: img2, id:"img2"},
    { path: img3, id:"img3"},
    { path: img1, id:"img4"},
    { path: img2, id:"img5"},
    { path: img3, id:"img6"}
  ]
  return <>
    <section className="portfolio bg-white py-3 h-auto">
      <div className="container">
        <div className="row  text-center justify-content-center gy-4">
          <h1 className=" fs-1 capitalize fw-bolder pt-2">PORTFOLIO COMPONENT</h1>
          <div className="star">
            <i className="fa-solid fa-star"></i>
          </div>
         {images.map((img) => (
              <div className="col-md-4" key={img.id}>
                <div
                  className="imge"
                  data-bs-toggle="modal"
                  data-bs-target="#portfolioModal"
                  onClick={() => setSelectedImg(img)}
                >
                  <img src={img.path} alt={img.id} className="w-100" />
                  <div className="layer">
                    <i className="fa-solid fa-plus"></i>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>



<div className="modal fade" id="portfolioModal"  tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-body">
        {selectedImg && (
                <img
                  src={selectedImg.path}
                  alt={selectedImg.id}
                  className="w-100"
                />
              )}
      </div>
    </div>
  </div>
</div>

  </>
}
