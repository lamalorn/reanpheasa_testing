import CommentFeedBack from "./CommentFeedBack";
const Feedback = () => {
  return (
    <>
      <div className="feedback ">
        <div className="containers wrap-feedback">
          <div
            className="text-feedback"
            data-aos="fade-zoom-in"
            data-aos-easing="ease-in-back"
            data-aos-delay="300"
            data-aos-offset="0"
          >
            <h1 className="header-choice">
              {" "}
              <span className="tex-fb-1" style={{ color: "blue" }}>
                What Our
              </span>
              <span className="tex-fb-1" style={{ color: "orange" }}>
                Customer Says
              </span>{" "}
            </h1>
            <div className="min-screen-feedback">
              <CommentFeedBack />
            </div>

            <p>
              A testimony is a formal statement or declaration provided by an
              individual that describes their personal experience with a
              product.
            </p>
            <button className="btn1">View More</button>
          </div>
          <div
            className="comment-feedback"
            data-aos="fade-zoom-in"
            data-aos-easing="ease-in-back"
            data-aos-delay="300"
            data-aos-offset="0"
          >
            <CommentFeedBack />
          </div>
        </div>
      </div>
    </>
  );
};

export default Feedback;
