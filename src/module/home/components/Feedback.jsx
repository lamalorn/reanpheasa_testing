import user_feedback_profile from "../../../assets/image/user_profile_feedback.svg";
import double_qute from "../../../assets/image/comma.svg";
const Feedback = () => {
  return (
    <>
      <div className="feedback ">
        <div className="container wrap-feedback">
          <div className="text-feedback" data-aos="fade-down-right">
            <h1>
              {" "}
              <span className="tex-fb-1" style={{ color: "blue" }}>
                What Our
              </span>
              <span className="tex-fb-1" style={{ color: "orange" }}>
                Customer Says
              </span>{" "}
            </h1>
            <p>
              A testimony is a formal statement or declaration provided by an
              individual that describes their personal experience with a
              product.
            </p>
            <button className="btn1">View More</button>
          </div>
          <div className="comment-feedback" data-aos="fade-down-left">
            <div className="wrap_card_feedback">
              <div className="card-feedback">
                <img
                  src={user_feedback_profile}
                  alt="user profile"
                  style={{ width: 118.38, height: 118.28 }}
                />
                <div className="wrap-text">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    <p className="name">Ms. Jame Cameroon</p>
                    <img src={double_qute} alt="dounle qoute" />
                  </div>

                  <p className="description">
                    Very nice website, I have never seen any websites that are
                    this good
                  </p>
                </div>
              </div>
              <div className="card-feedback">
                <img
                  src={user_feedback_profile}
                  alt="user profile"
                  style={{ width: 118.38, height: 118.28 }}
                />
                <div className="wrap-text">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    <p className="name">Ms. Jame Cameroon</p>
                    <img src={double_qute} alt="dounle qoute" />
                  </div>

                  <p className="description">
                    Very nice website, I have never seen any websites that are
                    this good
                  </p>
                </div>
              </div>
              <div className="card-feedback">
                <img
                  src={user_feedback_profile}
                  alt="user profile"
                  style={{ width: 118.38, height: 118.28 }}
                />
                <div className="wrap-text">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    <p className="name">Ms. Jame Cameroon</p>
                    <img src={double_qute} alt="dounle qoute" />
                  </div>

                  <p className="description">
                    Very nice website, I have never seen any websites that are
                    this good
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Feedback;
