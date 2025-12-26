import "./Contact.css"
export default function Contact() {
  return <>
    <section className="contact bg-white">
      <div className="container">
        <div className="row  text-center justify-content-center ">
          <h1 className=" fs-1 capitalize fw-bolder pt-4">CONTACT COMPONENT</h1>
          <div className="star py-3">
            <i className="fa-solid fa-star"></i>
          </div>
          <div className="col-md-10 pt-5">

            <form className="contact-form mx-auto text-start">

              <div className="form-group">
                <input type="text" className="form-control" required  placeholder=" "/>
                <label>User Name</label>
              </div>

              <div className="form-group">
                <input type="number" className="form-control" required  placeholder=" " />
                <label>User Age</label>
              </div>

              <div className="form-group">
                <input type="email" className="form-control" required placeholder=" "/>
                <label>User Email</label>
              </div>

              <div className="form-group">
                <input type="password" className="form-control" required placeholder=" " />
                <label>User Password</label>
              </div>

              <button type="submit" className=" mt-4" >
                Send Message
              </button>

            </form>
          </div>
        </div>
      </div>
    </section >
  </>
}
