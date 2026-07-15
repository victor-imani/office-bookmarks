"use client";

import { useState } from "react";
import styles from "./Bookmark.module.css";

function Icon({ color, paths, dot, extra }) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.6"
      aria-hidden="true"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
      {dot && <circle cx={dot.cx} cy={dot.cy} r={dot.r} fill={color} stroke="none" />}
      {extra && <path d={extra.d} strokeWidth={extra.strokeWidth} />}
    </svg>
  );
}

export default function Bookmark({ data, index }) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((f) => !f);
  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  // Stagger the idle float so a row of cards doesn't bob in lockstep.
  const floatDelay = `${(index % 5) * 0.6}s`;
  const floatDuration = `${5.5 + (index % 3) * 0.7}s`;

  return (
    <div
      className={styles.floatWrap}
      style={{ animationDelay: floatDelay, animationDuration: floatDuration }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${data.name} bookmark — click to flip`}
        className={styles.scene}
        onClick={toggle}
        onKeyDown={onKeyDown}
      >
        <div className={`${styles.flipper} ${flipped ? styles.isFlipped : ""}`}>
          {/* FRONT */}
          <div className={`${styles.face} ${styles.front}`}>
            <div className={styles.punch} />
            <div className={styles.tab} style={{ background: data.color }}>
              <span className={styles.tabLabel}>{data.name}</span>
            </div>
            <div className={styles.content}>
              <div className={styles.quoteMark}>&ldquo;</div>
              <div className={styles.quoteText}>{data.front.quote}</div>
              <div className={styles.attribution}>— {data.front.attribution}</div>
            </div>
            <div className={styles.stamp}>verified fan</div>
          </div>

          {/* BACK */}
          <div className={`${styles.face} ${styles.back}`}>
            <div className={styles.punch} />
            <div className={styles.tab} style={{ background: data.color }}>
              <span className={styles.tabLabel}>{data.name}</span>
            </div>
            <div className={styles.content}>
              <div className={styles.filedUnder}>Filed under</div>
              <div className={styles.code}>{data.back.code}</div>
              <div className={styles.epTitle}>{data.back.title}</div>
              <Icon
                color={data.color}
                paths={data.back.iconPaths}
                dot={data.back.iconDot}
                extra={data.back.iconExtra}
              />
              <div className={styles.desc}>{data.back.desc}</div>
              <div className={styles.footerLine}>
                <span>Dunder Mifflin</span>
                <span>Scranton, PA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.hint}>{flipped ? "click to flip back" : "click to flip"}</div>
    </div>
  );
}
