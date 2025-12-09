import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faMagnifyingGlass, faLocation } from '@fortawesome/free-solid-svg-icons';
import "../../styles/base.css";
import logo from '../../images/logo4.png';

export const Header = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const toggleMenu = () => setIsMenuOpen(prev => !prev);


    useEffect(() => {
        let lastScroll = window.scrollY;

        const handleScroll = () => {
            const currentScroll = window.scrollY;
            setIsScrolled(currentScroll > 0.2);

            const homePage = document.querySelector('.home-page');
            if (!homePage) return;


            if (currentScroll === 0) {
                homePage.classList.remove('remove-gap');
            }

            else if (currentScroll > lastScroll) {
                homePage.classList.add('remove-gap');
            }

            else {
                homePage.classList.add('remove-gap');
            }

            lastScroll = currentScroll;
        };

        window.addEventListener("scroll", handleScroll);

        if (isMenuOpen) {
            document.body.classList.add('no-scroll');
        } else {
            document.body.classList.remove('no-scroll');
        }

        return () => {
            window.removeEventListener("scroll", handleScroll);
            document.body.classList.remove('no-scroll');
        };
    }, [isMenuOpen]);


    return (
        <header
            className={`fixed w-full z-50 transition-all duration-300 shadow-md header 
  ${isScrolled ? "header--scrolled" : "header--default"} 
  ${isMenuOpen ? "mobile-blur" : ""}`}
        >
            <nav className="custom-container flex justify-between items-center desktop-navbar">


                <div className="desktop-nav flex items-center justify-between">
                    <NavLink to="/" className="desktop-logo">

                        <img src={logo} alt="" />
                    </NavLink>

                    <div className="hidden lg:flex items-center nav-links">
                        <NavLink to="/" activeClassName="active">Home</NavLink>
                        <NavLink to="/about" activeClassName="active">About</NavLink>
                        <NavLink to="/services" activeClassName="active">Services</NavLink>
                        {/* <NavLink to="/projects" activeClassName="active">Shipments</NavLink> */}

                        <NavLink to="/contact" activeClassName="active">Contact</NavLink>
                    </div>
                </div>


                <div className="contact-wrapper flex items-center">

                    <div className="contact-search ">
                        <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" />
                    </div>

                    <div className="contact-logo flex gap-1 ">
                        <FontAwesomeIcon icon={faLocation} className="phoneIcon" />
                        <NavLink to="/services" activeClassName="active">Track</NavLink>
                    </div>

                    <div className="contact-details  ">
                        <p>Have any questions?</p>
                        <span><a href="tel:+1234567890">Call: + 0123 456 7890</a></span>

                    </div>


                </div>


                <div className="lg:hidden mobile-nav">
                    <NavLink to="/" className="text-2xl font-bold">

                        <img src={logo} alt="" className="mobile-logo" />
                    </NavLink>

                    <button
                        onClick={toggleMenu}
                        className={`focus:outline-none hamburger ${isMenuOpen ? "open" : ""}`}
                    >
                        <span className="block w-6"></span>
                        <span className="block w-6"></span>
                        <span className="block w-6"></span>
                    </button>
                </div>
            </nav>


            <div className={`mobile-menu  lg:hidden flex flex-col space-y-4 ${isMenuOpen ? "open mobile-blur"  : ""}`}>
                <NavLink to="/" onClick={toggleMenu} activeClassName="active" className="custom-container">Home</NavLink>
                <NavLink to="/about" onClick={toggleMenu} activeClassName="active" className="custom-container">About</NavLink>
                <NavLink to="/services" onClick={toggleMenu} activeClassName="active" className="custom-container">Services</NavLink>
                <NavLink to="/track" onClick={toggleMenu} activeClassName="active" className="custom-container">Track</NavLink>
                <NavLink to="/contact" onClick={toggleMenu} activeClassName="active" className="custom-container">Contact</NavLink>
                <NavLink to="/blog" onClick={toggleMenu} activeClassName="active" className="custom-container">Our Blog</NavLink>
                {/* <NavLink to="/testimonial" onClick={toggleMenu} activeClassName="active" className="custom-container">Testimonial</NavLink> */}
                {/* <NavLink to="/errorpage" onClick={toggleMenu} activeClassName="active" className="custom-container">404</NavLink> */}
            </div>
        </header>
    );
};


