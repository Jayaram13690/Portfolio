import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { personalInfo } from "../data/resumeData";
import PageTransition from "../components/PageTransition";
import Avatar from "../components/Avatar";
import Reveal from "../components/Reveal";
import SkillsExplorer from "../components/SkillsExplorer";
import "./Home.css";

const Home = () => {
  const fadeUp = {
    initial: { opacity: 0, y: 40 },
    animate: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: [0.4, 0, 0.2, 1] },
    }),
  };

  return (
    <PageTransition>
      <div className="page-wrapper">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero__bg-grid"></div>
          <div className="hero__glow hero__glow--1"></div>
          <div className="hero__glow hero__glow--2"></div>
          <div className="container hero__container">
            <div className="hero__content">
              <motion.p
                className="hero__greeting"
                variants={fadeUp}
                initial="initial"
                animate="animate"
                custom={0}
              >
                Hello, I'm
              </motion.p>
              <motion.h1
                className="hero__title"
                variants={fadeUp}
                initial="initial"
                animate="animate"
                custom={1}
              >
                {personalInfo.name}
                <span className="accent-dot">.</span>
              </motion.h1>
              <motion.p
                className="hero__subtitle"
                variants={fadeUp}
                initial="initial"
                animate="animate"
                custom={2}
              >
                <span className="gradient-text">{personalInfo.tagline}</span>
              </motion.p>
              <motion.p
                className="hero__description"
                variants={fadeUp}
                initial="initial"
                animate="animate"
                custom={3}
              >
                {personalInfo.heroSubtitle}
              </motion.p>
              <motion.div
                className="hero__roles"
                variants={fadeUp}
                initial="initial"
                animate="animate"
                custom={3.5}
              >
                {personalInfo.roles.map((r) => (
                  <span key={r} className="hero__role">
                    {r}
                  </span>
                ))}
              </motion.div>
              <motion.div
                className="hero__actions"
                variants={fadeUp}
                initial="initial"
                animate="animate"
                custom={4}
              >
                <Link to="/about" className="btn btn--primary">
                  About me
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link to="/projects" className="btn btn--secondary">
                  View projects
                </Link>
              </motion.div>
            </div>
            <motion.div
              className="hero__avatar"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            >
              <Avatar />
            </motion.div>
          </div>
        </section>

        {/* Skills Explorer */}
        <section className="section home-skills">
          <div className="container">
            <Reveal>
              <span className="kicker">01 — Core stack</span>
              <h2 className="home-skills__title">
                What I <span className="gradient-text">work with</span>
                <span className="accent-dot">.</span>
              </h2>
              <p className="section-header__sub">
                From agent frameworks and cloud AI services to the full-stack tooling that ships them.
              </p>
            </Reveal>
            <div className="home-skills__body">
              <SkillsExplorer />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section home-cta">
          <div className="container">
            <motion.div
              className="cta-block"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2>
                Let's build something
                <br />
                <span className="gradient-text">together</span>
                <span className="accent-dot">.</span>
              </h2>
              <p>
                I'm always open to new opportunities and exciting projects.
                Let's connect and create something amazing.
              </p>
              <div className="cta-block__actions">
                <Link to="/contact" className="btn btn--primary btn--lg">
                  Get in touch
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Home;
