import React from "react";

const Logo = () => (
  <>
    <style>{`
      .hoop-navbar {
        background: #020715 !important;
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
        width: 210px;
        height: 70px;
        max-width: min(40vw, 210px);
        object-fit: contain;
        object-position: left center;
      }

      @media (max-width: 768px) {
        .abhira-aura-navbar-logo {
          width: 174px;
          height: 58px;
          max-width: calc(100vw - 145px);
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
      src="/abhira-aura-navbar-logo.svg"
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
