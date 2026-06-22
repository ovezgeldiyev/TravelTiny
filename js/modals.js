// CLOSE MODAL
document.querySelectorAll(".modallClose").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const modalId = e.target.dataset.modal;
    const modal = document.getElementById(modalId);
    const video = modal.querySelector("video");

    modal.classList.remove("active");
    document.body.classList.remove("active");

    if (video) {
      video.pause();
      video.currentTime = 0;
    }

    lenis.start();
  });
});

// OPEN MODAL
const modallBtn = document.querySelectorAll(".modallBtn");
const modallItems = document.querySelectorAll(".modall");

modallBtn.forEach((btn) => {
  btn.addEventListener("click", function () {
    const tabId = btn.getAttribute("data-tab");
    const modal = document.querySelector(tabId);

    modallItems.forEach((item) => item.classList.remove("active"));
    modal.classList.add("active");
    document.body.classList.add("active");

    lenis.stop();
  });
});

// CLICK OUTSIDE TO CLOSE
window.addEventListener("click", (event) => {
  modallItems.forEach((modal) => {
    if (event.target === modal) {
      const video = modal.querySelector("video");

      modal.classList.remove("active");
      document.body.classList.remove("active");

      if (video) {
        video.pause();
        video.currentTime = 0;
      }

      lenis.start();
    }
  });
});
