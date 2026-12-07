import React from "react";

const Logo = () => (
  <>
    <style>{`
      .hoop-navbar {
        background: #100811 !important;
        padding-top: 0 !important;
        padding-bottom: 0 !important;
        border-bottom-color: rgba(224, 184, 109, 0.34) !important;
      }

      .hoop-navbar-left > a {
        display: flex;
        align-items: center;
        flex: 0 0 auto;
        line-height: 0;
      }

      .abhira-aura-navbar-logo {
        display: block;
        width: 440px;
        height: 120px;
        max-width: min(46vw, 440px);
        object-fit: contain;
        object-position: left center;
      }

      @media (max-width: 768px) {
        .abhira-aura-navbar-logo {
          width: 220px;
          height: 61px;
          max-width: calc(100vw - 140px);
        }
      }

      @media (max-width: 380px) {
        .abhira-aura-navbar-logo {
          width: 178px;
          height: 49px;
        }
      }
    `}</style>
    <img
      src="/abhira-aura-logo.svg"
      alt="Abhira&Aura — The Art of Everyday Elegance"
      width="1200"
      height="330"
      fetchPriority="high"
      draggable={false}
      className="abhira-aura-navbar-logo"
    />
  </>
);

export default Logo;
