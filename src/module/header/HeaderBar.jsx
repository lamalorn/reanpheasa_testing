import logoReanpheasa from "../../assets/image/Logo-REAN-PHEASA-Full1.svg";
import { Link } from "react-router-dom";
import { IoMenu } from "react-icons/io5";

const HeaderBar = () => {
  return (
    <>
      <div className="header-top">
        <div className="col-4">
          <img
            src={logoReanpheasa}
            alt="logo_full_name"
            style={{ height: 80 }}
          />
        </div>
        <div className="header-menu">
          <IoMenu />
        </div>
        <div className="col-4 wrap-header-ul">
          <Link className="link">ទំព័រដើម</Link>
          <Link className="link">មេរៀន</Link>
          <Link className="link">សេវាកម្ម</Link>
          <Link className="link">អំពីយើង</Link>
        </div>
        <div className="wrap-btn col-4">
          <button className="btn01">ចូលគណនី</button>
          <button className="btn02">បង្កើតគណនី</button>
        </div>
      </div>
    </>
  );
};

export default HeaderBar;
