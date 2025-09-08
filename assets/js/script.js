AOS.init();


new Swiper(".swiperSection3",{
    slidesPerView: 2,
    spaceBetween: 20,
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    breakpoints: {
        768: {
          slidesPerView: 3
        },
        992: {
          slidesPerView: 4
        }
      },
})
const viewerSection2 = document.querySelector(".viewerSection2");
if(viewerSection2){
    new Viewer(viewerSection2);
}