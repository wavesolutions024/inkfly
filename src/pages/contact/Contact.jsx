import { useState } from "react";
import axios from "axios";
import { CiLocationOn, CiMail } from "react-icons/ci";
import { IoCallOutline } from "react-icons/io5";
import "./Contact.scss";
import PageTop from "../../components/page-top/PageTop";
import { Helmet } from "react-helmet-async";

const contactDetails = [
  {
    label: "Call the studio",
    value: "9607009494",
    href: "tel:+919607009494",
    icon: IoCallOutline,
  },
  {
    label: "Email us",
    value: "inkflytattoo@gmail.com",
    href: "mailto:inkflytattoo@gmail.com",
    icon: CiMail,
  },
  {
    label: "Visit the studio",
    value:
      "Servey, 207/3, Shop no, B/5, Kaspate Wasti Rd, opposite Dhanraj Park, Vishnu Dev Nagar, Wakad, Pimpri-Chinchwad, Pune, Maharashtra 411057",
    href: "https://maps.google.com/?q=InkFly+Tattoo+Wakad+Pune",
    icon: CiLocationOn,
  },
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobileNo: "",
    gender: "",
    service: "",
    tattooStyle: "",
    tattooDescription: "",
    enquiryType: "website",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [formMessageType, setFormMessageType] = useState("");

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormMessage("");
    setFormMessageType("");

    try {
      await axios.post(
        "https://backend.1991tattoos.com/api/enquiry/addOutEnquiry?franchiesCode=2",
         form,
      );

      setForm({
        name: "",
        mobileNo: "",
        service: "",
        tattooDescription: "",
      });
      setFormMessage("Thanks! Your enquiry has been submitted.");
      setFormMessageType("success");
    } catch (error) {
      const message = error.response?.data?.message;
      setFormMessage(
        typeof message === "string"
          ? message
          : "We couldn't submit your enquiry. Please try again.",
      );
      setFormMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Inkfly Tattoo Studio | Wakad, Pune</title>
        <meta
          name="description"
          content="Contact Inkfly Tattoo Studio in Wakad, Pune, to discuss custom tattoo designs, ask a question or book your tattoo appointment."
        />
        <meta
          name="keywords"
          content="contact Inkfly Tattoo Studio, book tattoo appointment Wakad, tattoo consultation Pune, tattoo studio address Wakad, tattoo artist contact"
        />
        <meta name="robots" content="index, follow" />
        <meta
          property="og:title"
          content="Contact Inkfly Tattoo Studio | Wakad, Pune"
        />
        <meta
          property="og:description"
          content="Get in touch with Inkfly Tattoo Studio in Wakad, Pune, and plan your next tattoo."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://www.inkflytattoo.com/contact" />
      </Helmet>
      <PageTop
        title="GET IN TOUCH"
        details="Connect With Our Tattoo Studio in Pune"
      />

      <div className="contact_page_parent parent" data-aos="fade-up">
        <div className="contact_content cont">
          <div className="contact_details">
            <span className="indicator">Contact</span>
            <h1>Need any help? Contact with us</h1>

            <ul className="contact_detail_list">
              {contactDetails.map(({ label, value, href, icon: Icon }) => (
                <li className="contact_detail" key={label}>
                  <span className="contact_icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div className="contact_detail_text">
                    <span className="contact_detail_label">{label}</span>
                    <a
                      className="contact_detail_value"
                      href={href}
                      target={href.startsWith("https:") ? "_blank" : undefined}
                      rel={href.startsWith("https:") ? "noreferrer" : undefined}
                    >
                      {value}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <form className="contact_form" onSubmit={handleSubmit}>
            <label className="contact_visually_hidden" htmlFor="contact-name">
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Your Name"
              autoComplete="name"
              value={form.name}
              onChange={handleFormChange}
              required
            />

            <label className="contact_visually_hidden" htmlFor="contact-phone">
              Phone number
            </label>
            <input
              id="contact-phone"
              name="mobileNo"
              type="tel"
              placeholder="Phone number"
              autoComplete="tel"
              inputMode="tel"
              value={form.mobileNo}
              onChange={handleFormChange}
              required
            />

            <label
              className="contact_visually_hidden"
              htmlFor="contact-service"
            >
              Choose a service
            </label>
            <select
              id="contact-service"
              name="service"
              required
              value={form.service}
              onChange={handleFormChange}
            >
              <option value="" disabled>
                Choose a service
              </option>
              <option value="Modifications">Modifications</option>
              <option value="Tattoo Design">Tattoo Design</option>
              <option value="Consultation">Consultation</option>
              <option value="Tribal Tattoo">Tribal Tattoo</option>
              <option value="Cover-Up Tattoos">Cover-Up Tattoos</option>
              <option value="Geometric Tattoos">Geometric Tattoos</option>
              <option value="Mandala Tattoos">Mandala Tattoos</option>
              <option value="Fine Line Tattoos">Fine Line Tattoos</option>
            </select>

            <label
              className="contact_visually_hidden"
              htmlFor="contact-message"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="tattooDescription"
              placeholder="Message"
              rows="5"
              value={form.tattooDescription}
              onChange={handleFormChange}
              required
            />

            <button className="btn" type="submit" disabled={isSubmitting}>
              <p className="first_btn">
                {isSubmitting ? "Submitting..." : "Send message"}
              </p>
              <p className="second_btn">
                {isSubmitting ? "Submitting..." : "Send message"}
              </p>
            </button>
            {formMessage && (
              <p
                className={`contact_form_feedback ${formMessageType}`}
                role={formMessageType === "error" ? "alert" : "status"}
              >
                {formMessage}
              </p>
            )}
          </form>
        </div>

        <div className="contact_map" data-aos="fade-up">
          <iframe
            title="Map showing InkFly Tattoo Studio in Wakad, Pune"
            src="https://maps.google.com/maps?q=InkFly%20Tattoo%20Wakad%20Pune&t=&z=14&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </>
  );
};

export default Contact;
