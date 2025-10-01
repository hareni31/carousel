const swiper = new Swiper('.swiper', {
    loop:true,
 autoplay: {
   delay: 5000,
   pauseOnMouseEnter:true
 },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    type: 'bullets',
  },
});




