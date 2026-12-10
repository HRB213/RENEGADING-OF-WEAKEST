// スライドの総枚数
const totalSlides = 29;

// 現在のページ
let currentSlide = 1;

// HTMLの各要素を取得
const slide = document.getElementById("slide");
const pageNumber = document.getElementById("page-number");

const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const fullscreenButton = document.getElementById("fullscreen");


// スライドの表示を更新
function updateSlide() {
    slide.src = `slides/スライド${currentSlide}.png`;

    pageNumber.textContent = `${currentSlide} / ${totalSlides}`;

    prevButton.disabled = currentSlide === 1;
    nextButton.disabled = currentSlide === totalSlides;
}


// 次のスライドへ
function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlide();
    }
}


// 前のスライドへ
function prevSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        updateSlide();
    }
}


// ボタンによるページ切り替え
nextButton.addEventListener("click", nextSlide);
prevButton.addEventListener("click", prevSlide);


// 矢印キーによるページ切り替え
document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {
        event.preventDefault();
        nextSlide();
    }

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        prevSlide();
    }

});


// 全画面表示
fullscreenButton.addEventListener("click", async () => {

    try {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    } catch (error) {
        console.error(error);
    }

});


// 全画面表示ボタンの文字を更新
document.addEventListener("fullscreenchange", () => {
    fullscreenButton.textContent = document.fullscreenElement
        ? "全画面解除"
        : "全画面表示";
});


// 初期表示
updateSlide();