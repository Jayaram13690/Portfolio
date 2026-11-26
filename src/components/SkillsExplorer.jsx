import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skills } from "../data/resumeData";
import { getSkillIcon } from "./skillIcons";
import useSpotlight from "../hooks/useSpotlight";
import "./SkillsExplorer.css";

const ALL = "all";

const SkillsExplorer = () => {
  const [active, setActive] = useState(ALL);
  const [selected, setSelected] = useState(null); // { name, category, icon, desc, topics }
  const tabRefs = useRef([]);
  const { onMouseMove } = useSpotlight();

  const tabs = useMemo(
    () => [
      { key: ALL, label: "All", icon: null },
      ...skills.map((c) => ({
        key: c.category,
        label: c.category,
        icon: c.icon,
        featured: c.featured,
      })),
    ],
    [],
  );

  const activeCategory = skills.find((c) => c.category === active);

  /* Skills shown as tiles: the active category's items */
  const tileItems = useMemo(
    () =>
      activeCategory
        ? activeCategory.items.map((item) => ({
            ...item,
            category: activeCategory.category,
            icon: activeCategory.icon,
          }))
        : [],
    [activeCategory],
  );

  const pick = (key) => {
    setActive(key);
    setSelected(null);
  };

  const onTabKeyDown = (e, index) => {
    const last = tabs.length - 1;
    let next = null;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    pick(tabs[next].key);
    tabRefs.current[next]?.focus();
  };

  const toggle = (entry) => {
    setSelected((cur) => (cur?.name === entry.name ? null : entry));
  };

  return (
    <div className="skx">
      {/* Category tabs */}
      <div className="skx__tabs" role="tablist" aria-label="Skill categories">
        {tabs.map((t, i) => {
          const isActive = active === t.key;
          return (
            <button
              key={t.key}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              id={`skx-tab-${i}`}
              aria-selected={isActive}
              aria-controls="skx-panel"
              tabIndex={isActive ? 0 : -1}
              className={`skx__tab ${isActive ? "skx__tab--active" : ""}`}
              onClick={() => pick(t.key)}
              onKeyDown={(e) => onTabKeyDown(e, i)}
            >
              {isActive && (
                <motion.span
                  layoutId="skx-pill"
                  className="skx__tab-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="skx__tab-label">
                {t.icon && <span className="skx__tab-icon">{getSkillIcon(t.icon)}</span>}
                {t.label}
              </span>
            </button>
          );
        })}
      </div>


      {/* Panel */}
      <div id="skx-panel" role="tabpanel" className="skx__panel">
        {active === ALL ? (
          <div className="skx__cats">
            {skills.map((c, i) => (
              <motion.button
                key={c.category}
                type="button"
                className="skx-cat glow-card"
                onMouseMove={onMouseMove}
                onClick={() => pick(c.category)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: (i % 4) * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="skx-cat__top">
                  <span className="skx-cat__icon">{getSkillIcon(c.icon)}</span>
                </span>
                <span className="skx-cat__name">
                  {c.category}
                  {c.featured && <em className="skx__badge">Core</em>}
                </span>
                <span className="skx-cat__chips">
                  {c.items.slice(0, 3).map((item) => (
                    <span key={item.name}>{item.name}</span>
                  ))}
                  {c.items.length > 3 && <span className="skx-cat__more">+{c.items.length - 3}</span>}
                </span>
                <span className="skx-cat__go" aria-hidden="true">Explore →</span>
              </motion.button>
            ))}
          </div>
        ) : (
          <>
            <div className="skx__tiles">
              {tileItems.map((entry) => {
                const isSel = selected?.name === entry.name;
                return (
                  <button
                    key={entry.name}
                    type="button"
                    className={`skx-tile glow-card ${isSel ? "skx-tile--active" : ""}`}
                    onMouseMove={onMouseMove}
                    aria-pressed={isSel}
                    onClick={() => toggle(entry)}
                  >
                    <span className="skx-tile__icon">{getSkillIcon(entry.icon)}</span>
                    <span className="skx-tile__name">{entry.name}</span>
                    <span className="skx-tile__desc">{entry.desc}</span>
                  </button>
                );
              })}
            </div>

            {/* Detail sits below the grid as its own block, so tiles never reflow */}
            <AnimatePresence initial={false}>
              {selected && (
                <motion.div
                  key={selected.name}
                  className="skx-detail"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="skx-detail__head">
                    <span className="skx-detail__label">{selected.category}</span>
                    <button
                      type="button"
                      className="skx-detail__close"
                      onClick={() => setSelected(null)}
                      aria-label="Close details"
                    >
                      ×
                    </button>
                  </div>
                  <h3 className="skx-detail__title">{selected.name}</h3>
                  <p className="skx-detail__text">{selected.desc}</p>
                  <span className="skx-detail__sub">Related topics</span>
                  <div className="skx-detail__chips">
                    {selected.topics.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
};

export default SkillsExplorer;
