import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import { Link } from "react-router-dom";
import { projects } from "../data/resumeData";
import PageTransition from "../components/PageTransition";
import ProjectVisual from "../components/ProjectVisual";
import useSpotlight from "../hooks/useSpotlight";
import "./Projects.css";

const SPRING = { type: "spring", stiffness: 300, damping: 34, mass: 0.9 };
const GAP = 20;

/* Cards visible at once: 3 on desktop, 2 on tablet, 1 on phones */
const perViewFor = (w) => (w >= 1024 ? 3 : w >= 640 ? 2 : 1);

const Projects = () => {
  const { onMouseMove } = useSpotlight();
  const viewportRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const x = useMotionValue(0);

  const maxIndex = Math.max(0, projects.length - perView);
  const slideW = width > 0 ? (width - GAP * (perView - 1)) / perView : 0;
  const step = slideW + GAP;

  /* Measure the viewport and pick how many cards fit */
  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => {
      setWidth(el.clientWidth);
      setPerView(perViewFor(window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* Keep the track aligned when the layout changes (resize, breakpoint) */
  useEffect(() => {
    const clamped = Math.min(indexRef.current, maxIndex);
    indexRef.current = clamped;
    setIndex(clamped);
    x.set(-clamped * step);
  }, [step, maxIndex, x]);

  const goTo = useCallback(
    (i) => {
      const next = Math.max(0, Math.min(maxIndex, i));
      indexRef.current = next;
      setIndex(next);
      animate(x, -next * step, SPRING);
    },
    [x, step, maxIndex],
  );

  const onDragEnd = (_, info) => {
    const { offset, velocity } = info;
    let next = indexRef.current;
    if (offset.x < -step * 0.2 || velocity.x < -450) next = indexRef.current + 1;
    else if (offset.x > step * 0.2 || velocity.x > 450) next = indexRef.current - 1;
    goTo(next);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") goTo(indexRef.current + 1);
    if (e.key === "ArrowLeft") goTo(indexRef.current - 1);
  };

  const positions = maxIndex + 1;

  return (
    <PageTransition>
      <div className="page-wrapper">
        {/* Header */}
        <section className="section projects-header">
          <div className="container">
            <span className="kicker">02 — Selected work</span>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              My <span className="gradient-text">projects</span>
              <span className="accent-dot">.</span>
            </motion.h1>
            <motion.p
              className="projects-header__sub"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              A collection of projects I've built — from agentic AI and multi-agent
              systems on Azure and AWS to full-stack and machine learning apps.
            </motion.p>
          </div>
        </section>

        {/* Card slider */}
        <section className="section projects-list">
          <div className="container">
            <div className="pslider">
              <div
                className="pslider__viewport"
                ref={viewportRef}
                tabIndex={0}
                role="region"
                aria-roledescription="carousel"
                aria-label="Projects"
                onKeyDown={onKeyDown}
              >
                <motion.div
                  className="pslider__track"
                  style={{ x, gap: GAP }}
                  drag="x"
                  dragConstraints={{ left: -maxIndex * step, right: 0 }}
                  dragElastic={0.08}
                  onDragEnd={onDragEnd}
                >
                  {projects.map((project, i) => (
                    <div
                      key={project.title}
                      className="pslide"
                      style={{ width: slideW || undefined }}
                      aria-roledescription="slide"
                      aria-label={`${i + 1} of ${projects.length}`}
                    >
                      <article className="project-card glow-card" onMouseMove={onMouseMove}>
                        <Link to={`/projects/${i}`} className="project-card__link-wrapper">
                          <div className="project-card__visual">
                            {project.image ? (
                              <img
                                src={project.image}
                                alt={project.title}
                                className="project-card__image"
                              />
                            ) : (
                              <ProjectVisual type={project.visual} />
                            )}
                          </div>

                          <div className="project-card__content">
                            <div className="project-card__meta">
                              <span className="project-card__number">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              {project.category && (
                                <span className="project-card__badge">{project.category}</span>
                              )}
                              <span className="project-card__date">{project.date}</span>
                            </div>

                            <h2 className="project-card__title">{project.title}</h2>

                            <p className="project-card__desc">{project.description}</p>

                            <div className="project-card__tech">
                              {project.tech.slice(0, 2).map((t) => (
                                <span key={t} className="project-card__chip">
                                  {t}
                                </span>
                              ))}
                              {project.tech.length > 2 && (
                                <span className="project-card__chip project-card__chip--more">
                                  +{project.tech.length - 2}
                                </span>
                              )}
                            </div>

                            <div className="project-card__cta">View Details →</div>
                          </div>
                        </Link>
                      </article>
                    </div>
                  ))}
                </motion.div>
              </div>

              <div className="pslider__controls">
                <button
                  type="button"
                  className="projects-rail__btn"
                  onClick={() => goTo(index - 1)}
                  disabled={index === 0}
                  aria-label="Previous projects"
                >
                  ←
                </button>

                <div className="pslider__dots" role="tablist" aria-label="Choose projects">
                  {Array.from({ length: positions }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`Show projects starting at ${i + 1}`}
                      className={`pslider__dot ${i === index ? "pslider__dot--active" : ""}`}
                      onClick={() => goTo(i)}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="projects-rail__btn"
                  onClick={() => goTo(index + 1)}
                  disabled={index >= maxIndex}
                  aria-label="Next projects"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Projects;
