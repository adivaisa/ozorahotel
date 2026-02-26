document.addEventListener("DOMContentLoaded", () => {
  const swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    loop: true,

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },

    effect: "slide",
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const polaroidSwiper = new Swiper(".swiper-center", {
    slidesPerView: "auto",
    centeredSlides: true,
    loop: true,
    spaceBetween: 50,
    
    autoplay: {
      delay: 3000,
    },
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const polaroidSwiper = new Swiper(".swiper-center2", {
    slidesPerView: 2,
    centeredSlides: true,
    loop: true,
    speed: 5000,
    spaceBetween: 10,

    autoplay: {
      delay: 0,
      disableOnInteraction: false,
    },
    freeMode: true,
    freeModeMomentum: true,
  });
});

document.addEventListener("DOMContentLoaded", () => {
  new Swiper(".mySwiper3", {
    slidesPerView: "auto",
    spaceBetween: 20,
    loop: true,

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  });
});





