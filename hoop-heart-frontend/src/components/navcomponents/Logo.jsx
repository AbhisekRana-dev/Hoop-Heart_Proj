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
        width: 264px;
        height: 88px;
        max-width: min(34vw, 264px);
        object-fit: contain;
        object-position: left center;
      }

      @media (max-width: 768px) {
        .abhira-aura-navbar-logo {
          width: 168px;
          height: 56px;
          max-width: calc(100vw - 120px);
        }
      }

      @media (max-width: 380px) {
        .abhira-aura-navbar-logo {
          width: 150px;
          height: 50px;
        }
      }
    `}</style>
    <img
      src="/abhira-aura-navbar-logo.svg?v=2"
      alt="Abhira&Aura — The Art of Everyday Elegance"
      width="420"
      height="140"
      fetchPriority="high"
      draggable={false}
      className="abhira-aura-navbar-logo"
    />
  </>
);

export default Logo;
