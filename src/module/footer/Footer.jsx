import { Link } from "react-router-dom";
import "../../assets/css/footer/footer.css";
import { RiArrowDropDownLine } from "react-icons/ri";
import { FaYoutube } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <section className="footer containers">
        <div className="logo-footer">
          <h1>LOGO</h1>
          <div className="search">
            <input
              className="input-footer"
              type="text"
              placeholder="Enter your email to get the latest news..."
            />
            <button>Search</button>
          </div>
        </div>
        <div className="wrap-table-footer">
          <table className="table-footer ">
            <thead>
              <tr>
                <th>COLUMN ONE</th>
                <th>COLUMN TWO</th>
                <th>COLUMN THREE</th>
                <th>COLUMN FOUR</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>TWENTY ONE</td>
                <td>TWENTY TWO</td>
                <td>TWENTY THREE</td>
              </tr>
              <tr>
                <td>TWENTY ONE</td>
                <td>TWENTY ONE</td>
                <td>TWENTY ONE</td>
                <td>Join Us</td>
              </tr>
              <tr>
                <td>TWENTY ONE</td>
                <td>TWENTY ONE</td>
                <td>TWENTY ONE</td>
                <td>
                  <span className="icon-contact-footer">
                    <Link className="link-icon-footer">
                      <FaYoutube />
                    </Link>
                    <Link className="link-icon-footer">
                      <FaFacebookF />
                    </Link>
                    <Link className="link-icon-footer">
                      <FaTwitter />
                    </Link>
                    <Link className="link-icon-footer">
                      <FaInstagram />
                    </Link>
                    <Link className="link-icon-footer">
                      <FaLinkedinIn />
                    </Link>
                  </span>
                </td>
              </tr>
              <tr>
                <td>TWENTY ONE</td>
                <td>TWENTY ONE</td>
                <td>TWENTY ONE</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="footer-buttom">
          <p style={{ margin: 0 }}>Greelogix @ 202X. All rights reserved.</p>
          <div className="menu-footer">
            <Link className="link-footer">Home</Link>
            <Link className="link-footer" style={{ display: "flex" }}>
              Services{" "}
              <span style={{ fontSize: 30 }}>
                <RiArrowDropDownLine />
              </span>
            </Link>
            <Link className="link-footer">Blog</Link>
            <Link className="link-footer">Help Center</Link>
            <Link className="link-footer">About</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;
