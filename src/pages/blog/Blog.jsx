import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import PageTop from "../../components/page-top/PageTop";
import "./Blog.scss";

const API_URL = "https://blog.inkflytattoo.com/wp-json/wp/v2/posts";
const CATEGORY_API_URL =
  "https://blog.inkflytattoo.com/wp-json/wp/v2/categories";

const fetchBlogPosts = async (perPage = 100) => {
  const { data: categories } = await axios.get(CATEGORY_API_URL, {
    params: { slug: "blog" },
  });
  const blogCategory = categories.find(
    (category) => category.slug === "blog",
  );

  const { data: posts } = await axios.get(API_URL, {
    params: {
      per_page: perPage,
      categories: blogCategory?.id,
      _embed: "wp:featuredmedia,author,wp:term",
    },
  });

  return posts;
};

const decodeHtml = (value = "") => {
  const element = document.createElement("textarea");
  element.innerHTML = value;
  return element.value;
};

const plainText = (value = "") =>
  decodeHtml(value).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

const slugifyTitle = (value = "") =>
  plainText(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const normalizePost = (post) => {
  const categories = post._embedded?.["wp:term"]?.flat() || [];
  const category = categories.find((item) => item.taxonomy === "category");
  const featuredMedia = post._embedded?.["wp:featuredmedia"]?.[0];
  const author = post._embedded?.author?.[0];
  const title = plainText(post.title?.rendered);

  return {
    id: post.id,
    slug: slugifyTitle(title) || post.slug,
    title,
    excerpt: plainText(post.excerpt?.rendered),
    content: post.content?.rendered || "",
    image:
      featuredMedia?.source_url ||
      featuredMedia?.media_details?.sizes?.full?.source_url ||
      "",
    category: category?.name || "Blog",
    categorySlug: category?.slug || "blog",
    author: author?.name || "Inkfly Tattoo Studio",
    date: post.date,
  };
};

const BlogCard = ({ post }) => (
  <article className="blog_listing_card">
    <Link
      className="blog_listing_image"
      to={`/blogs/${post.slug}`}
      aria-label={`Read ${post.title}`}
    >
      {post.image && <img src={post.image} alt="" loading="lazy" />}
      <span>{post.category}</span>
    </Link>
    <div className="blog_listing_content">
      {/* <p className="blog_read_time">{post.readingTime}</p> */}
      <h2>
        <Link to={`/blogs/${post.slug}`}>{post.title}</Link>
      </h2>
      <p className="blog_excerpt">{post.excerpt}</p>
      <Link className="blog_read_more" to={`/blogs/${post.slug}`}>
        Read the story <span aria-hidden="true">→</span>
      </Link>
    </div>
  </article>
);

const BlogListing = () => {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    fetchBlogPosts(100)
      .then((data) => {
        if (active) {
          setPosts(
            data
              .map(normalizePost)
              .filter((post) => post.categorySlug === "blog"),
          );
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) setStatus("error");
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Tattoo Blog & Guides | Inkfly Tattoo Studio, Pune</title>
        <meta
          name="description"
          content="Explore tattoo aftercare advice, custom design inspiration and helpful tattoo guides from Inkfly Tattoo Studio in Wakad, Pune."
        />
        <meta
          name="keywords"
          content="tattoo blog Pune, tattoo aftercare tips, custom tattoo design ideas, tattoo guides, tattoo inspiration"
        />
        <meta name="robots" content="index, follow" />
        <meta
          property="og:title"
          content="Tattoo Blog & Guides | Inkfly Tattoo Studio, Pune"
        />
        <meta
          property="og:description"
          content="Read tattoo care tips, design guides and inspiration from Inkfly Tattoo Studio."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://www.inkflytattoo.com/blogs" />
      </Helmet>
      <PageTop title="THE INKFLY JOURNAL" details="Stories behind the ink" />
      <main className="parent blog_parent" data-aos="fade-up">
        <div className="cont blog_cont">
          <span className="indicator">IDEAS · GUIDES · INSPIRATION</span>
          <h1>A little more about the art of ink.</h1>

          {status === "loading" && (
            <p className="blog_status" role="status">Loading stories...</p>
          )}
          {status === "error" && (
            <p className="blog_status" role="alert">
              We couldn't load the stories right now. Please try again later.
            </p>
          )}
          {status === "ready" && posts.length === 0 && (
            <p className="blog_status">No stories have been published yet.</p>
          )}
          {status === "ready" && posts.length > 0 && (
            <div className="blog_listing_grid">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

const BlogDetail = ({ post }) => (
  <>
    <Helmet>
      <title>{`${post.title} | Inkfly Tattoo Studio`}</title>
      <meta name="description" content={post.excerpt} />
      <meta
        name="keywords"
        content={`${post.title}, ${post.category} advice, tattoo guide, tattoo tips Pune, Inkfly Tattoo Studio`}
      />
      <meta name="robots" content="index, follow" />
      <meta property="og:title" content={`${post.title} | Inkfly Tattoo Studio`} />
      <meta property="og:description" content={post.excerpt} />
      <meta property="og:type" content="article" />
      <meta
        property="og:image"
        content={post.image || "https://www.inkflytattoo.com/inkfly-logo.png"}
      />
      <link
        rel="canonical"
        href={`https://www.inkflytattoo.com/blogs/${post.slug}`}
      />
    </Helmet>
    <PageTop title={post.category.toUpperCase()} details={post.title} />
    <main className="parent blog_article_parent" data-aos="fade-up">
      <article className="blog_article">
        <Link className="blog_back_link" to="/blogs">
          <span aria-hidden="true">←</span> All stories
        </Link>

        <header className="blog_article_header">
          <span className="indicator">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="blog_article_meta">
            {post.author}
            {post.date && (
              <>
                <span>·</span>
                {new Intl.DateTimeFormat("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }).format(new Date(post.date))}
              </>
            )}
          </p>
          <p className="blog_article_lead">{post.excerpt}</p>
        </header>

        {post.image && (
          <figure className="blog_article_hero">
            <img src={post.image} alt={post.title} />
          </figure>
        )}

        <div
          className="blog_article_body"
          data-aos="fade-up"
        >
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
          <aside className="blog_article_note">
            <strong>A note from Inkfly</strong>
            <p>
              Every tattoo and every person is different. Talk with your artist
              about your ideas and follow the personalized guidance they give
              you.
            </p>
          </aside>
        </div>

        <footer className="blog_article_footer">
          <span>Keep exploring</span>
          <Link to="/blogs">
            Back to all stories <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </article>
    </main>
  </>
);

const Blog = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState(slug ? "loading" : "ready");

  useEffect(() => {
    if (!slug) {
      setStatus("ready");
      setPost(null);
      return undefined;
    }

    let active = true;
    setStatus("loading");
    setPost(null);

    axios
      .get(API_URL, {
        params: {
          slug,
          per_page: 1,
          _embed: "wp:featuredmedia,author,wp:term",
        },
      })
      .then(async ({ data }) => {
        if (!active) return;
        if (data.length) {
          const matchingPost = normalizePost(data[0]);
          if (matchingPost.categorySlug !== "blog") {
            setStatus("not-found");
            return;
          }
          setPost(matchingPost);
          setStatus("ready");
        } else {
          const posts = await fetchBlogPosts(100);
          const matchingPost = posts.find(
            (item) => slugifyTitle(item.title?.rendered) === slug,
          );

          if (!active) return;
          if (matchingPost) {
            const normalizedPost = normalizePost(matchingPost);
            if (normalizedPost.categorySlug !== "blog") {
              setStatus("not-found");
              return;
            }
            setPost(normalizedPost);
            setStatus("ready");
          } else {
            setStatus("not-found");
          }
        }
      })
      .catch(() => {
        if (active) setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (!slug) return <BlogListing />;
  if (status === "loading") {
    return (
      <>
        <PageTop title="THE INKFLY JOURNAL" details="Loading story" />
        <main className="parent blog_article_parent">
          <p className="blog_status" role="status">Loading story...</p>
        </main>
      </>
    );
  }
  if (post) return <BlogDetail post={post} />;
  if (status === "error") {
    return (
      <>
        <Helmet>
          <title>Story Unavailable | Inkfly Tattoo Studio</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>
        <PageTop title="STORY UNAVAILABLE" details="Please try again later" />
        <main className="parent blog_not_found" data-aos="fade-up">
          <h1>We couldn't load this story.</h1>
          <Link to="/blogs">Browse all stories</Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Story Not Found | Inkfly Tattoo Studio</title>
        <meta
          name="description"
          content="This Inkfly Tattoo Studio story could not be found. Browse our tattoo articles and guides."
        />
        <meta name="keywords" content="Inkfly Tattoo Studio blog, tattoo articles, tattoo guides" />
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <PageTop title="STORY NOT FOUND" details="This page isn't here" />
      <main className="parent blog_not_found" data-aos="fade-up">
        <h1>We couldn't find that story.</h1>
        <Link to="/blogs">Browse all stories</Link>
      </main>
    </>
  );
};

export default Blog;
