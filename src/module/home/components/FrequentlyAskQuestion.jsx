import iconPlus from "../../../assets/image/plusIcon.svg";
import iconMinus from "../../../assets/image/IconMinus.svg";
const FrequentlyAskQuestion = () => {
  return (
    <>
      <div
        className="wrap-all"
        data-aos="fade-up"
        style={{ padding: "0 100px" }}
      >
        <div className="container wrap-faq wi">
          <h1
            style={{
              fontSize: "40px",
              fontWeight: "bold",
              color: "dodgerblue",
            }}
          >
            Frequently Ask Questions
          </h1>
          <section className="grid">
            <div className="grid1">
              <div className="first_element">
                <div className="text">
                  <img className="icon" src={iconMinus} alt="minus icon" />
                  <p className="text1">Lorem ipsum dolor sit amet.</p>
                </div>
                <div className="text">
                  <img
                    className="icon"
                    src={iconMinus}
                    alt="minus icon"
                    style={{ opacity: 0 }}
                  />
                  <p className="text2">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Culpa libero nihil quasi autem delectus. Rem! Lorem ipsum
                    dolor sit amet, consectetur adipisicing elit. Dicta nesciunt
                    odio quam
                  </p>
                </div>
              </div>
              <div className="cards">
                <img src={iconPlus} alt="iocn +" />
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Dolorem alias placeat, numquam rerum inventore provident!
                </p>
              </div>
            </div>
            <div className="grid2">
              <div className="cards">
                <img src={iconPlus} alt="iocn +" />
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Dolorem alias placeat, numquam rerum inventore provident!
                </p>
              </div>
              <div className="cards">
                <img src={iconPlus} alt="iocn +" />
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Dolorem alias placeat, numquam rerum inventore provident!
                </p>
              </div>
              <div className="cards">
                <img src={iconPlus} alt="iocn +" />
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Dolorem alias placeat, numquam rerum inventore provident!
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default FrequentlyAskQuestion;
