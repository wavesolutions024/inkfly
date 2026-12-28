import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import PageTop from "../../components/page-top/PageTop";
import piercingImage from "../../assets/piercing.webp";
import aftercareImage from "../../assets/aftercare.webp";
import "./../guides/StudioGuides.scss";

const piercingTypes = [
  {
    title: "Ear Piercing",
    description:
      "Explore standard and decorative ear placements, from everyday lobes to curated ear arrangements.",
  },
  {
    title: "Nose Piercing",
    description:
      "Discuss nostril and other nose placements with guidance on jewellery and positioning.",
  },
  {
    title: "Navel Piercing",
    description:
      "Explore navel piercing options with placement considerations and jewellery guidance.",
  },
  {
    title: "Septum Piercing",
    description:
      "Learn about septum placement, jewellery styles and suitability for your anatomy.",
  },
  {
    title: "Eyebrow & Face Piercing",
    description:
      "Ask about eyebrow and facial placements, positioning and aftercare requirements.",
  },
  {
    title: "Dermal Piercing",
    description:
      "Discuss single-point dermal placement, jewellery choices and long-term care considerations.",
  },
  {
    title: "Lip & Mouth Piercing",
    description:
      "Explore lip and oral piercing placements with guidance on jewellery and oral care.",
  },
  {
    title: "Genital Piercing",
    description:
      "Arrange a private consultation to discuss suitability, placement and individual aftercare.",
  },
];

const piercingSteps = [
  {
    title: "Talk through your idea",
    description:
      "Share the placement you have in mind and any questions about the appointment. The studio can discuss available options and what to expect before you book.",
  },
  {
    title: "Plan the placement",
    description:
      "Take time to discuss placement, jewellery options and any considerations for your piercing. Ask your piercer to explain the process before you proceed.",
  },
  {
    title: "Get clear aftercare guidance",
    description:
      "Before you leave, make sure you understand how to care for your piercing and when to follow up. Healing timelines vary by person and placement.",
  },
];

const piercingFaqs = [
  {
    question: "How do I prepare for a body piercing appointment?",
    answer:
      "Contact the studio before your visit to discuss your preferred placement, appointment details and any preparation guidance for your piercing.",
  },
  {
    question: "Can I ask about jewellery before booking?",
    answer:
      "Yes. Ask the studio about available jewellery options and suitability for your preferred placement when you enquire, as options can vary.",
  },
  {
    question: "How should I care for a new piercing?",
    answer:
      "Follow the aftercare instructions provided by your piercer. Healing varies by placement and person, so check with your piercer before changing or removing jewellery.",
  },
];

const BodyPiercing = () => (
  <main className="studio_guide_page">
    <Helmet>
      <title>Body Piercing in Wakad, Pune | Inkfly Tattoo Studio</title>
      <meta
        name="description"
        content="Looking for body piercing in Wakad, Pune? Contact Inkfly Tattoo Studio to discuss your preferred piercing placement, jewellery options and appointment details."
      />
      <meta
        name="keywords"
        content="body piercing Wakad, body piercing Pune, piercing studio Wakad, piercing appointment Pune, Inkfly Tattoo Studio"
      />
      <meta name="robots" content="index, follow" />
      <meta
        property="og:title"
        content="Body Piercing in Wakad, Pune | Inkfly Tattoo Studio"
      />
      <meta
        property="og:description"
        content="Discuss body piercing placement, jewellery options and appointments with Inkfly Tattoo Studio in Wakad, Pune."
      />
      <meta property="og:type" content="website" />
      <link rel="canonical" href="https://www.inkflytattoo.com/body-piercing" />
    </Helmet>

    <PageTop
      title="INKFLY TATTOO STUDIO · WAKAD, PUNE"
      details="Body Piercing in Wakad, Pune"
    />

    <section
      className="studio_guide_section studio_guide_intro studio_guide_feature"
      data-aos="fade-up"
      data-aos-once="false"
      data-aos-mirror="true"
    >
      <div className="studio_guide_content studio_guide_feature_content">
        <div className="studio_guide_feature_copy">
          <p className="studio_guide_eyebrow">Plan your piercing appointment</p>
          <h2>Professional Body Piercing in Wakad</h2>
          <p>
            Considering a new body piercing in Wakad, Pune? Get in touch with
            Inkfly Tattoo Studio to talk through your preferred placement,
            jewellery options and appointment details. Our team can answer your
            questions before you plan your visit.
          </p>
        </div>
        <img
          className="studio_guide_feature_image"
          src={piercingImage}
          alt="A close-up portrait in a professional tattoo studio"
          loading="lazy"
        />
      </div>
    </section>

    <section
      className="studio_guide_section studio_guide_piercing_types"
      data-aos="fade-up"
      data-aos-once="false"
      data-aos-mirror="true"
    >
      <div className="studio_guide_content">
        <p className="studio_guide_eyebrow">Piercing options</p>
        <h2>Explore Our Piercing Types</h2>
        <div className="studio_guide_card_grid studio_guide_card_grid_four">
          {piercingTypes.map(({ title, description }) => (
            <article className="studio_guide_card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section
      className="studio_guide_section studio_guide_steps studio_guide_steps_with_image"
      data-aos="fade-up"
      data-aos-once="false"
      data-aos-mirror="true"
    >
      <div className="studio_guide_content">
        <p className="studio_guide_eyebrow">From enquiry to aftercare</p>
        <h2 style={{ color: "white" }}>
          What to Expect at Your Piercing Appointment
        </h2>
        <div className="studio_guide_card_grid studio_guide_card_grid_three">
          {piercingSteps.map(({ title, description }, index) => (
            <article className="studio_guide_card" key={title}>
              <span className="studio_guide_step">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section
      className="studio_guide_section studio_guide_note studio_guide_feature studio_guide_aftercare"
      data-aos="fade-up"
      data-aos-once="false"
      data-aos-mirror="true"
    >
      <div className="studio_guide_content studio_guide_feature_content">
        <img
          className="studio_guide_feature_image"
          src={aftercareImage}
          alt="Tattoo artwork on a client's forearm"
          loading="lazy"
        />
        <div className="studio_guide_feature_copy">
          <p className="studio_guide_eyebrow">After your appointment</p>
          <h2>Follow Your Piercer's Aftercare Instructions</h2>
          <p>
            Follow the specific care instructions provided by your piercer.
            Avoid unnecessary handling and do not change or remove jewellery
            earlier than advised. Healing timelines vary by person and
            placement. If you have concerns about healing or notice worsening
            symptoms, contact your piercer or a healthcare professional.
          </p>
          <p className="studio_guide_disclaimer">
            This page provides general information only and is not medical
            advice. Follow your piercer's instructions and seek advice from a
            healthcare professional for health concerns.
          </p>
        </div>
      </div>
    </section>

    <section
      className="studio_guide_section studio_guide_faq"
      data-aos="fade-up"
      data-aos-once="false"
      data-aos-mirror="true"
    >
      <div className="studio_guide_content studio_guide_faq_content">
        <p className="studio_guide_eyebrow">Body piercing questions</p>
        <h2>Frequently Asked Questions</h2>
        <div className="studio_guide_faq_list">
          {piercingFaqs.map(({ question, answer }) => (
            <details className="studio_guide_faq_item" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    <section
      className="studio_guide_cta studio_guide_cta_light"
      data-aos="fade-up"
      data-aos-once="false"
      data-aos-mirror="true"
    >
      <div className="studio_guide_content">
        <div className="studio_guide_content_overlay bg-img-cover"></div>
        <h2 style={{color:"var(--accent)"}}>Plan Your Body Piercing in Wakad</h2>
        <p>
          Contact Inkfly Tattoo Studio in Wakad, Pune, to discuss your piercing
          idea, available options and appointment details.
        </p>
        <div className="btn">
          <a href="/contact">
            <p className="first_btn">Contact the Studio</p>
            <p className="second_btn">Contact the Studio</p>
          </a>
        </div>
      </div>
    </section>
  </main>
);

export default BodyPiercing;
