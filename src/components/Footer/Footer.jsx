import { Link } from 'react-router-dom'
import logo from '../../images/logo4.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faTwitter, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { faAngleRight, faLocationDot, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';

export const Footer = () => {

    return (
        <div className='footer scroll-animate' data-anim="fade-in" data-delay="0.3s">
            <div className="footer-content custom-container pt-5 pb-4">
                <div className="footer-upper-section mt-5 pt-8  flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap">
                    <div className="footer-details md:mr-[30px] 991:mr-0 md:w-96 lg:w-96">
                        <div className="footer-text">
                           
                            <Link to="/">
                            
                                <img src={logo} alt="" />
                            </Link>

                            <div className="footer-description mt-5 mb-4">
                                <p>The trusted transportation partner and shipping company for numerous companies the world over.</p>
                            </div>
                        </div>

                        <div className="footer-socials flex gap-2 mt-5 pt-5 ">
                            <a href=""><FontAwesomeIcon className='social-icons' icon={faFacebookF} /></a>
                            <a href=""><FontAwesomeIcon className='social-icons' icon={faTwitter} /></a>
                            <a href=""><FontAwesomeIcon className='social-icons' icon={faInstagram} /></a>
                            <a href=""><FontAwesomeIcon className='social-icons' icon={faLinkedinIn} /></a>
                        </div>


                    </div>

                    <div className="footer-links mt-5 pt-5  md:w-48 md:mt-0 md:pt-0  lg:w-80">
                        <h2><span>Short Link</span></h2>
                        <div className="footer-link mt-5">
                            <p className='mb-2'><Link to="/about" > <FontAwesomeIcon icon={faAngleRight} /> About us </Link></p>
                            <p className='mb-2'><Link to="/contact"> <FontAwesomeIcon icon={faAngleRight} /> Services </Link></p>
                            <p className='mb-2'><Link to="/services"> <FontAwesomeIcon icon={faAngleRight} /> Contact us </Link></p>
                            <p className='mb-2'><Link to="/blog"> <FontAwesomeIcon icon={faAngleRight} />  Blog </Link></p>
                        </div>
                    </div>

                    <div className="footer-links mt-5 pt-5 md:mr-[30px] 991:mr-0  md:w-96 lg:mt-0 lg:pt-0 lg:w-80">
                        <h2><span>Help Link</span></h2>
                        <div className="footer-link mt-5">
                            <p className='mb-2'><a href=""> <FontAwesomeIcon icon={faAngleRight} /> Terms of use </a></p>
                            <p className='mb-2'><a href=""> <FontAwesomeIcon icon={faAngleRight} /> Privacy Policy </a></p>
                            <p className='mb-2'><a href=""> <FontAwesomeIcon icon={faAngleRight} /> Helps </a></p>
                            <p className='mb-2'><a href=""> <FontAwesomeIcon icon={faAngleRight} /> FAQs </a></p>
                            <p className='mb-2'><a href=""> <FontAwesomeIcon icon={faAngleRight} /> Contact </a></p>
                        </div>
                    </div>

                    <div className="footer-links mt-5 pt-5 md:w-64 lg:mt-0 lg:pt-0 lg:w-80">
                        <div className="contact-links">
                            <h2><span>Contact Us</span></h2>
                            <div className="contact-link mt-5">
                                <p className='pb-1'><a href="https://maps.app.goo.gl/3cqZrJx1nFDUauT26" > <FontAwesomeIcon icon={faLocationDot} className='me-2' /> 123 Street, New York, USA</a></p>
                                <p className='py-1'><a href="tel:+1234567890"> <FontAwesomeIcon icon={faPhone} className='me-2' /> +123 456 7890</a></p>
                                <p className='py-1'><a href="mailto:info@example.com"> <FontAwesomeIcon icon={faEnvelope} className='me-2' /> info@exmple.com</a></p>
                            </div>
                        </div>
                    </div>


                </div>



                <div className="footer-below-section text-center  py-6 flex flex-col lg:flex-row justify-center">
                    <p><span>&copy; Transit,</span> All right reserved.</p>
                    
                </div>

            </div>
        </div>
    )
}