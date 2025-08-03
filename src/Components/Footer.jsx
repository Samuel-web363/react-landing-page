import footerimg from "../assets/Frame 1000011520.png"
import icons from "../assets/Frame 63 (1).svg"

const Footer = () => {
  return (
    <div>
      <img src={footerimg} alt=""  className="footerimg"/>

      <ul className="links">
        <li>Personal Loan</li>
        <li>One Card</li>
        <li>Savings</li>
        <li>Checking</li>
        <li>Contact</li>
        <li>Help</li>
        <li>Support</li>
      </ul>

      <div className="icons">
        <img src={icons} alt="" />
      </div>

      <div className="content1">
        <p><span>Send Your Feedback:</span> moc.edargpu@tcatnoc</p>
      </div>

      <div className="content2">
        <p>Privacy Policy   |   Terms & Condition   |   Cookie Notice   |   Copyright Policy   |   Data Policy    </p>
      </div>

      <div className="content3">
        <p>© 2024 Design Monks. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer
