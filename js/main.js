// menu start
let menu = document.getElementById("menu");
let menuBtn = document.getElementById("menuBtn");
let body = document.body;
let header = document.getElementById("header");

menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
  header.classList.toggle("active");
};
window.addEventListener("click", function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
    header.classList.remove("active");
  }
});

// menu end

// scroll start
function scrollFunc() {
  if (window.pageYOffset >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end
// faq start
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      console.log("now active");
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      tabBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      tabItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// faq end
// video start
const playBtn = document.getElementById("play");
const video = document.getElementById("video");

if (playBtn && video) {
  const banner = document.getElementById("banner");

  playBtn.addEventListener("click", function () {
    if (video.paused) {
      video.play();
      playBtn.classList.add("active");
      banner.classList.add("active");
    } else {
      video.pause();
      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  });

  video.addEventListener("click", function () {
    if (video.paused) {
      video.play();
      playBtn.classList.add("active");
      banner.classList.add("active");
    } else {
      video.pause();
      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  });

  video.addEventListener("ended", function () {
    playBtn.classList.remove("active");
    banner.classList.remove("active");
    video.currentTime = 0;
  });
}

// video end

var swiperTraining = new Swiper(".parts__inner-slider", {
  slidesPerView: 1.56,
  speed: 600,
  loop: false,
  watchSlidesProgress: true,
  scrollbar: {
    el: ".swiper-scrollbar",
    draggable: true,
  },
  breakpoints: {
    100: {
      slidesPerView: 1.15,
    },
    540: {
      slidesPerView: 1.4,
    },
    750: {
      slidesPerView: 1.56,
    },
  },
});
