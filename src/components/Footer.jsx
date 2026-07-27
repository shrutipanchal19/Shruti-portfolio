import { personalInfo } from "../data/portfolioData";
import "./Footer.css";

function Footer() {
  // Getting the year from JavaScript's Date object means
  // this never needs to be manually updated.
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        © {year} {personalInfo.name}. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
