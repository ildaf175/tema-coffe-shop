
const navbar = document.querySelector('.navbar');
const menuOpenButton = document.querySelector('#menu-open-button');
const menuCloseButton = document.querySelector('#menu-close-button');

menuOpenButton.addEventListener('click', () => {
  navbar.classList.toggle('show-mobile-navbar');
});

menuCloseButton.addEventListener('click', () => menuOpenButton.click());




  
  var swiper = new Swiper('.mySwiper', {
    
    slidesPerView: 3,

    
    spaceBetween: 30,

    
    loop: true,

    
    navigation: {
      nextEl: '.swiper-button-next', 
      prevEl: '.swiper-button-prev', 
    },

    
    autoplay: {
      delay: 4000, 
      disableOnInteraction: false, 
    },

    pagination: {
      el: '.swiper-pagination', 
      clickable: true, 
      dynamicBullets: true, 
    },

    
    breakpoints: {
      1024: { slidesPerView: 3 }, 
      768: { slidesPerView: 2 }, 
      480: { slidesPerView: 1 }, 
    },
  });
