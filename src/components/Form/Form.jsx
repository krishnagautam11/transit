import { useState, useEffect } from 'react';
import { InputField } from "./InputField";
import { MessageField } from "./MessageField";
import { FormButton } from '../Button/FormButton';
import { PhoneField } from './PhoneField';

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import formBg from "../../images/formBg.jpg"


export const Form = () => {


    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};

        if (!name) newErrors.name = "Enter Your Full Name";
        if (!email) newErrors.email = "Enter Your Email";
        else if (!/\S+@\S+\.\S+/.test(email))
            newErrors.email = "Enter Valid Email";


        if (!phone) newErrors.phone = "Phone number is required.";
        else {
            const digitsOnly = phone.replace(/\D/g, "");
            const lastTenDigits = digitsOnly.slice(-10);
            if (lastTenDigits.length !== 10)
                newErrors.phone = "Enter a valid 10-digit phone number.";
        }
        if (!message) newErrors.message = "Enter Message";

        setError(newErrors);


        if (Object.keys(newErrors).length > 0) return;


        setSubmitted(true);


        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
    };


    useEffect(() => {
        if (submitted) {

            document.body.classList.add('no-scroll');
        } else {

            document.body.classList.remove('no-scroll');
        }


        return () => {
            document.body.classList.remove('no-scroll');
        };
    }, [submitted]);


    return (


        <>

            {submitted && (
                <div className="popup-overlay">
                    <div className="popup-box">
                        <button className="popup-close-btn"
                            onClick={() => setSubmitted(false)}
                        >
                            ×
                        </button>

                        <h3>Thank you!</h3>
                        <p>Your message has been sent successfully.</p>
                    </div>
                </div>
            )}

            <div className="contact-section wrapper">
                <div className="contact-content custom-container">
                    <div className="contact-title mb-8 pb-7 text-center  " >
                        <h2 className="cards-h2 mt-1">Contact for any query</h2>
                        {/* <p className="cards-p pt-4"></a></p> */}
                    </div>

                    <div className="contact-form-section custom-container flex gap-5 flex-col lg:flex-row  ">
                        <div className="contact-form-content  ">

                            <div className="contact-form flex 320:flex-col 991:flex-row ">


                                <div className="form  " >
                                    <form action="">
                                        <>
                                            <div className="">
                                                <InputField

                                                    type="text"
                                                    placeholderText="Your Full Name*"
                                                    value={name || ""}
                                                    inputValue={(e) => setName(e.target.value)}
                                                    error={error.name}
                                                />

                                                <InputField

                                                    type="email"
                                                    placeholderText="Your Email*"
                                                    value={email || ""}
                                                    inputValue={(e) => setEmail(e.target.value)}
                                                    error={error.email}
                                                />

                                                <PhoneField
                                                    // label="Phone *"
                                                    // placeholderText="Your Number*"
                                                    value={phone || ""}
                                                    onChange={(val) => setPhone({ phone: val })}
                                                    error={error.phone}
                                                />


                                                <MessageField

                                                    enterMessage="Message*"
                                                    value={message || ""}
                                                    inputValue={(e) => setMessage(e.target.value)}
                                                    error={error.message}
                                                />
                                            </div>

                                            <div className="form-btn mt-5">
                                                <FormButton
                                                    btnType="submit"
                                                    className="primary-button "
                                                    text="Send Message"
                                                    submitForm={handleSubmit}
                                                />
                                            </div>
                                        </>
                                    </form>
                                </div>
                            </div>


                        </div>

                        <div className="contact-form-details">
                            <div className="form-Bg">
                                <img src={formBg} alt="" className='formBg' />
                                <div className="contact-info-card flex flex-col gap-5">
                                    <div className="contact-info flex">

                                        <p><a href="" > <FontAwesomeIcon icon={faLocationDot} className='me-2 social-icons' /></a></p>

                                        <a href="">
                                            <div className="contact-form-text flex flex-col gap-2">
                                                <h4 className="cards-h4 pt-2">Address</h4>
                                                <h5 className="cards-h5">123 Street, NY</h5>
                                            </div>
                                        </a>

                                    </div>

                                    <div className="contact-info flex">

                                        <p><a href=""> <FontAwesomeIcon icon={faPhone} className='me-2 social-icons' /></a></p>

                                        <a href="">
                                            <div className="contact-form-text flex flex-col gap-2">
                                                <h4 className="cards-h4 pt-2">Call Us</h4>
                                                <h5 className="cards-h5">+012 3456 7890</h5>
                                            </div>
                                        </a>

                                    </div>

                                    <div className="contact-info flex">
                                        <p><a href=""> <FontAwesomeIcon icon={faEnvelope} className='me-2 social-icons' /></a></p>

                                        <a href="">
                                            <div className="contact-form-text flex flex-col gap-2">
                                                <h4 className="cards-h4">Email Us</h4>
                                                <h5 className="cards-h5">info@example.com</h5>
                                            </div>
                                        </a>
                                    </div>

                                </div>
                            </div>



                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}