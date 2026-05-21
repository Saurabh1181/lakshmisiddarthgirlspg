export const getMenuStyles = (menuOpened) => {
  if (typeof document === "undefined") return {};
  if (document.documentElement.clientWidth <= 800) {
    return { right: menuOpened ? "1rem" : "-110%", opacity: menuOpened ? 1 : 0 };
  }
  return {};
};

export const sliderSettings = {
  slidesPerView: 1,
  spaceBetween: 50,
  breakpoints: {
    480: {
      slidesPerView: 1,
    },
    600: {
      slidesPerView: 2
    },
    750: {
      slidesPerView: 3
    },
    1100: {
      slidesPerView: 4,
    },
  },

};
