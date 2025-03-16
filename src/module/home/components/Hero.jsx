import logo from "../../../assets/image/logoReabpheasa.png";
import check from "../../../assets/image/check.svg";
import person from "../../../assets/image/person.svg";
import icon_button from "../../../assets/image/iconbutton.svg";
const HeroSection = () => {
  return (
    <>
      <div className="header">
        <header className="wrap-container container">
          <div className="hero-section">
            <div className="first-text">
              <img src={check} alt="check" />
              <p style={{ margin: "0px" }}>AI-powered platform</p>
            </div>
            <h1>REAN PHEASA</h1>
            <h3>ENGLISH IS FOR EVERYONE</h3>
            <p className="sub_tittle">
              An AI-powered platform dedicated to helping Cambodian students
              improve their English proficiency
            </p>
            <button className="btn-hero">
              BTN ACTION <img src={icon_button} alt="icon button" />{" "}
            </button>
          </div>
          <div className="person">
            <img className="person-img" src={person} alt="person" />
          </div>
        </header>
        <img className="img-logo" src={logo} alt="logo" />
      </div>
    </>
  );
};

export default HeroSection;
