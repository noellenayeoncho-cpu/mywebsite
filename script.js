
const pages = document.querySelectorAll(".page");

const nextButton = document.getElementById("next");
const prevButton = document.getElementById("prev");

let currentPage = 0;

pages.forEach((page, index) => {
    page.style.zIndex = pages.length - index;
});

function nextPage() {
    if (currentPage < pages.length) {
        pages[currentPage].classList.add("flipped");
        currentPage++;
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        pages[currentPage].classList.remove("flipped");
    }
}

nextButton.addEventListener("click", nextPage);
prevButton.addEventListener("click", prevPage);
