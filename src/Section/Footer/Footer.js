import './Footer.css';
import { Sectionwrapper } from '../../Components/index';

const Footer = () => {
  return (
    <footer>
      <Sectionwrapper>
        <div className='footer-content'>
          <p>
            Copyright © 2026 <strong>fox</strong> Gaming. All rights reserved.
          </p>
        </div>
      </Sectionwrapper>
    </footer>
  );
};

export default Footer;