const music = document.getElementById("music");
const pages = document.querySelectorAll(".page");

function unlock() {
  // 🎵 musiqa boshlanadi
  music.play();

  // 2-sahifaga smooth o‘tadi
  document.getElementById("wrapper").scrollTo({
    top: window.innerHeight,
    behavior: "smooth"
  });
}

// 👀 scroll bo‘lganda animatsiya
function showOnScroll() {
  pages.forEach(page => {
    const rect = page.getBoundingClientRect();

    if (rect.top < window.innerHeight * 0.7) {
      page.querySelectorAll(".fade").forEach(el => {
        el.classList.add("show");
      });
    }
  });
}


document.getElementById("wrapper").addEventListener("scroll", showOnScroll);

// birinchi yuklanganda ham chiqsin
showOnScroll();