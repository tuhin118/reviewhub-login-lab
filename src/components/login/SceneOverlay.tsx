import { useState } from "react";
import { RotatingEarth } from "./RotatingEarth";

/**
 * Everything positioned on top of the background image, in that image's own
 * coordinates (768 x 1376), expressed in cqw of the page column.
 * The menu, logo, language selector and side displays are part of the
 * original artwork; we only add the live Earth and invisible click areas.
 */
export function SceneOverlay({ onNavigate }: { onNavigate: (tab: "login" | "register" | "forgot") => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  return (
    <div className="rh-scene" aria-hidden={false}>
      {/* Live 3D Earth covering the painted one */}
      <div className="rh-earth-glow" aria-hidden="true" />
      <RotatingEarth className="rh-earth" />
      {/* Front halves of the light rings, drawn over the globe */}
      <svg className="rh-rings" viewBox="0 0 768 1376" aria-hidden="true">
        <defs>
          <clipPath id="rh-globe-clip">
            <circle cx="383" cy="348" r="85" />
          </clipPath>
          <filter id="rh-ring-glow" x="-20%" y="-200%" width="140%" height="500%">
            <feGaussianBlur stdDeviation="1.6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g clipPath="url(#rh-globe-clip)" filter="url(#rh-ring-glow)" fill="none" className="rh-ring-stroke">
          <path d="M 271 334 A 112 17 0 0 0 495 334" strokeWidth="1.6" />
          <path d="M 275 397 A 108 9 0 0 0 491 397" strokeWidth="1.3" />
        </g>
      </svg>

      <button
        type="button"
        className="rh-hit rh-hit-menu"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        onClick={() => {
          setMenuOpen((v) => !v);
          setLangOpen(false);
        }}
      />
      {menuOpen && (
        <nav className="rh-pop rh-pop-menu" aria-label="Main menu">
          {(
            [
              ["login", "Login"],
              ["register", "Register"],
              ["forgot", "Forgot Password"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="rh-pop-item"
              onClick={() => {
                onNavigate(key);
                setMenuOpen(false);
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      )}

      <button
        type="button"
        className="rh-hit rh-hit-lang"
        aria-label="Language: English"
        aria-expanded={langOpen}
        onClick={() => {
          setLangOpen((v) => !v);
          setMenuOpen(false);
        }}
      />
      {langOpen && (
        <div className="rh-pop rh-pop-lang" role="menu" aria-label="Language">
          <button type="button" role="menuitem" className="rh-pop-item rh-pop-active" onClick={() => setLangOpen(false)}>
            English
          </button>
          <button type="button" role="menuitem" className="rh-pop-item" disabled>
            বাংলা <span className="rh-pop-soon">Soon</span>
          </button>
        </div>
      )}
    </div>
  );
}
