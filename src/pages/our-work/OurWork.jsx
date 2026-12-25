import { useEffect, useState } from "react";
import axios from "axios";
import PageTop from "../../components/page-top/PageTop";
import { Helmet } from "react-helmet-async";
import "./OurWork.scss";

const API_BASE_URL = "https://blog.inkflytattoo.com/wp-json/wp/v2";
const PAGE_SIZE = 13;

const decodeHtml = (value = "") => {
  const element = document.createElement("textarea");
  element.innerHTML = value;
  return element.value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
};

const matchesCategory = (item, categoryName) =>
  [item.name, item.slug].some((value) =>
    value
      ?.toLowerCase()
      .replace(/[-_]+/g, " ")
      .split(/\s+/)
      .includes(categoryName),
  );

const OurWork = () => {
  const [images, setImages] = useState([]);
  const [activeCategory, setActiveCategory] = useState("tattoo");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [status, setStatus] = useState("loading");
  const [selectedImage, setSelectedImage] = useState(null);
  const [failedImages, setFailedImages] = useState(() => new Set());

  useEffect(() => {
    let active = true;

    const fetchGallery = async () => {
      setStatus("loading");

      try {
        const { data: categories } = await axios.get(
          `${API_BASE_URL}/categories`,
          { params: { per_page: 100 } },
        );
        const category = categories.find((item) =>
          matchesCategory(item, activeCategory),
        );

        if (!category) {
          if (active) {
            setImages([]);
            setTotalPages(1);
            setStatus("ready");
          }
          return;
        }

        const response = await axios.get(`${API_BASE_URL}/posts`, {
          params: {
            categories: category.id,
            per_page: PAGE_SIZE,
            page: currentPage,
            _embed: "wp:featuredmedia",
          },
        });

        if (active) {
          const galleryImages = response.data
            .map((post) => {
              const media = post._embedded?.["wp:featuredmedia"]?.[0];
              if (!media?.source_url) return null;

              const title =
                decodeHtml(post.title?.rendered) ||
                media.alt_text ||
                "Inkfly Tattoo Studio artwork";
              const dimensions =
                media.media_details?.sizes?.full || media.media_details;

              return {
                id: post.id,
                title,
                image: media.source_url,
                alt: media.alt_text || title,
                shape:
                  dimensions?.width >= dimensions?.height
                    ? "landscape"
                    : "portrait",
              };
            })
            .filter(Boolean);
          const responseTotalPages = Number(
            response.headers["x-wp-totalpages"],
          );

          setImages(galleryImages);
          setTotalPages(
            Number.isFinite(responseTotalPages) && responseTotalPages > 0
              ? responseTotalPages
              : currentPage + (response.data.length === PAGE_SIZE ? 1 : 0),
          );
          setStatus("ready");
        }
      } catch {
        if (active) setStatus("error");
      }
    };

    fetchGallery();
    return () => {
      active = false;
    };
  }, [activeCategory, currentPage]);

  useEffect(() => {
    if (!selectedImage) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  const visibleImages = images.filter(
    (image) => !failedImages.has(image.image),
  );

  return (
    <>
      <Helmet>
        <title>Tattoo Portfolio | Inkfly Tattoo Studio, Pune</title>
        <meta
          name="description"
          content="Explore tattoo artwork and studio work from Inkfly Tattoo Studio in Wakad, Pune, including custom designs and detailed tattoo artistry."
        />
        <meta
          name="keywords"
          content="tattoo portfolio Pune, tattoo designs Wakad, Inkfly Tattoo artwork, custom tattoo gallery, tattoo studio portfolio"
        />
        <meta name="robots" content="index, follow" />
        <meta
          property="og:title"
          content="Tattoo Portfolio | Inkfly Tattoo Studio, Pune"
        />
        <meta
          property="og:description"
          content="Browse creative tattoo designs and artwork from Inkfly Tattoo Studio in Wakad, Pune."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://www.inkflytattoo.com/our-work" />
      </Helmet>
      <PageTop title="OUR WORK" details="A closer look at our artistry" />

      <main className="parent our_work_parent" data-aos="fade-up">
        <div className="cont our_work_cont">
          <span className="indicator">OUR PORTFOLIO</span>
          <h1>Explore Our Creative Tattoo Work in Pune</h1>

          <div
            className="our_work_filters"
            role="group"
            aria-label="Filter work by category"
          >
            <button
              type="button"
              className={activeCategory === "tattoo" ? "active" : ""}
              aria-pressed={activeCategory === "tattoo"}
              onClick={() => {
                setActiveCategory("tattoo");
                setCurrentPage(1);
                setSelectedImage(null);
              }}
            >
              Tattoo Work
            </button>
            <button
              type="button"
              className={activeCategory === "piercing" ? "active" : ""}
              aria-pressed={activeCategory === "piercing"}
              onClick={() => {
                setActiveCategory("piercing");
                setCurrentPage(1);
                setSelectedImage(null);
              }}
            >
              Piercing Work
            </button>
          </div>

          {status === "loading" && (
            <p className="our_work_status" role="status">
              Loading our work...
            </p>
          )}
          {status === "error" && (
            <p className="our_work_status" role="alert">
              We couldn't load our work right now. Please try again later.
            </p>
          )}
          {status === "ready" && (
            <>
              <div className="our_work_gallery" aria-live="polite">
                {visibleImages.length > 0 ? (
                  visibleImages.map((item) => (
                    <button
                      type="button"
                      className={`our_work_item ${item.shape}`}
                      key={item.id}
                      onClick={() => setSelectedImage(item)}
                      aria-label={`View ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        onError={() => {
                          setFailedImages((previousImages) => {
                            const nextImages = new Set(previousImages);
                            nextImages.add(item.image);
                            return nextImages;
                          });
                        }}
                      />
                      <span
                        className="our_work_item_expand"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="our_work_empty" role="status">
                    <span
                      className="our_work_empty_mark"
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                    <h2>No images found</h2>
                    <p>
                      There are no images available in this category yet.
                    </p>
                  </div>
                )}
              </div>

              {totalPages > 1 && (
                <nav
                  className="our_work_pagination"
                  aria-label="Gallery pagination"
                >
                  <button
                    type="button"
                    onClick={() => setCurrentPage((page) => page - 1)}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>
                  <span aria-live="polite">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage((page) => page + 1)}
                    disabled={currentPage >= totalPages}
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </main>

      {selectedImage && (
        <div
          className="our_work_lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null);
          }}
        >
          <button
            className="our_work_lightbox_close"
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            ×
          </button>
          <img src={selectedImage.image} alt={selectedImage.alt} />
          <p>{selectedImage.title}</p>
        </div>
      )}
    </>
  );
};

export default OurWork;
