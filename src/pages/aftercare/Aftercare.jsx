import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import PageTop from "../../components/page-top/PageTop";
import "./../guides/StudioGuides.scss";

const aftercareSteps = [
  {
    title: "Follow your artist's instructions",
    description:
      "Your artist will explain when and how to remove the covering and care for your specific tattoo. Follow that advice, as instructions can vary by tattoo and covering.",
  },
  {
    title: "Clean gently",
    description:
      "Wash your hands before touching the tattoo. Clean it gently with lukewarm water and mild, fragrance-free soap, then pat it dry with a clean towel.",
  },
  {
    title: "Use aftercare products sparingly",
    description:
      "Apply only a thin layer of the aftercare product recommended by your artist. Avoid adding products your artist has not recommended.",
  },
  {
    title: "Protect the healing skin",
    description:
      "Avoid picking or scratching flaking skin. Keep the area away from direct sun, swimming and soaking until it has healed, and choose loose, clean clothing when possible.",
  },
];

const aftercareFaqs = [
  {
    question: "How long does a new tattoo take to heal?",
    answer:
      "Healing time varies with the tattoo, its placement and your skin. Follow your artist's aftercare instructions and ask them if you are unsure how your tattoo is progressing.",
  },
  {
    question: "Can I swim or soak while my tattoo is healing?",
    answer:
      "Avoid swimming and soaking the tattoo until it has healed, and follow the specific guidance provided by your tattoo artist.",
  },
  {
    question: "What should I do if I am worried about my tattoo?",
    answer:
      "Contact a healthcare professional if you are concerned about worsening redness, swelling, pain, unusual discharge or feeling unwell. Contact your artist with questions about your tattoo care instructions.",
  },
];

const Aftercare = () => (
  <main className="studio_guide_page aftercare_page">
    <Helmet>
      <title>Tattoo Aftercare Guide in Wakad, Pune | Inkfly Tattoo Studio</title>
      <meta
        name="description"
        content="Follow this tattoo aftercare guide from Inkfly Tattoo Studio in Wakad, Pune. Learn general tips for cleaning, protecting and caring for a new tattoo."
      />
      <meta
        name="keywords"
        content="tattoo aftercare Wakad, tattoo aftercare guide Pune, new tattoo care, tattoo healing tips, Inkfly Tattoo Studio"
      />
      <meta name="robots" content="index, follow" />
      <meta
        property="og:title"
        content="Tattoo Aftercare Guide in Wakad, Pune | Inkfly Tattoo Studio"
      />
      <meta
        property="og:description"
        content="Read general tattoo aftercare guidance from Inkfly Tattoo Studio in Wakad, Pune, and follow the instructions from your tattoo artist."
      />
      <meta property="og:type" content="website" />
      <link rel="canonical" href="https://www.inkflytattoo.com/aftercare" />
    </Helmet>

    <PageTop
      title="INKFLY TATTOO STUDIO · WAKAD, PUNE"
      details="Tattoo Aftercare Guide"
    />

    <section
      className="studio_guide_section studio_guide_intro"
      data-aos="fade-up"
      data-aos-once="false"
      data-aos-mirror="true"
    >
      <div className="studio_guide_content">
        <p className="studio_guide_eyebrow">Your tattoo healing journey</p>
        <h2>How to Care for a New Tattoo</h2>
        <p>
          Looking for a clear tattoo aftercare guide in Wakad, Pune? Good
          aftercare starts with the instructions your tattoo artist gives you.
          Keep your new tattoo clean, protect the healing skin and ask your
          artist if you have questions about your individual care routine.
        </p>
      </div>
    </section>

    <section
      className="studio_guide_section studio_guide_steps"
      data-aos="fade-up"
      data-aos-once="false"
      data-aos-mirror="true"
    >
      <div className="studio_guide_content">
        <p className="studio_guide_eyebrow">A simple care routine</p>
        <h2>Essential Tattoo Aftercare Tips</h2>
        <div className="studio_guide_card_grid">
          {aftercareSteps.map(({ title, description }, index) => (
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
      className="studio_guide_section studio_guide_note"
      data-aos="fade-up"
      data-aos-once="false"
      data-aos-mirror="true"
    >
      <div className="studio_guide_content">
        <p className="studio_guide_eyebrow">When to get help</p>
        <h2>Know When to Ask for Advice</h2>
        <p>
          Healing can look different for everyone. If you are concerned about
          increasing redness, swelling, pain, unusual discharge or feel unwell,
          contact a healthcare professional. For questions about the tattoo's
          care instructions, contact your artist.
        </p>
        <p className="studio_guide_disclaimer">
          This page offers general information and is not a substitute for
          advice from your tattoo artist or a healthcare professional.
        </p>
      </div>
    </section>

    <section
      className="studio_guide_section studio_guide_faq"
      data-aos="fade-up"
      data-aos-once="false"
      data-aos-mirror="true"
    >
      <div className="studio_guide_content">
        <p className="studio_guide_eyebrow">Tattoo care questions</p>
        <h2>Tattoo Aftercare FAQs</h2>
        <div className="studio_guide_faq_list">
          {aftercareFaqs.map(({ question, answer }) => (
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
        <h2 style={{color:"var(--accent)"}}>Need Tattoo Aftercare Guidance in Wakad?</h2>
        <p>
         Contact Inkfly Tattoo Studio in Wakad, Pune, for help understanding
          the aftercare instructions provided for your tattoo.
        </p>
        <div className="btn">
          <Link to="/contact">
            <p className="first_btn">Contact the Studio</p>
            <p className="second_btn">Contact the Studio</p>
          </Link>
        </div>
      </div>
    </section>

  </main>
);

export default Aftercare;
