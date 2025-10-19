const viewer = document.getElementById("viewer");
const viewerImg = document.getElementById("viewer-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const images = document.querySelectorAll(".grid-item");

let currentIndex = 0;

function updateImage() {
  viewerImg.classList.remove("show");
  setTimeout(() => {
    const bg = images[currentIndex].style.backgroundImage;
    const url = bg.slice(5, -2);
    viewerImg.src = url;
  }, 200);

  viewerImg.onload = () => {
    viewerImg.classList.add("show");
  };
}

images.forEach((item, index) => {
  item.addEventListener("click", () => {
    const bg = item.style.backgroundImage;
    const url = bg.slice(5, -2);
    viewerImg.src = url;
    viewer.classList.remove("hidden");
    viewerImg.classList.add("show");
    currentIndex = index;
  });
});

closeBtn.addEventListener("click", () => {
  viewer.classList.add("hidden");
  viewerImg.classList.remove("show");
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    viewer.classList.add("hidden");
    viewerImg.classList.remove("show");
  }
  if (e.key === "ArrowRight") nextBtn.click();
  if (e.key === "ArrowLeft") prevBtn.click();
});
