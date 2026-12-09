// 메인 배너 전환
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let current = 0;
function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
        slide.hidden = i !== current;
        slide.classList.toggle('active', i === current);
        dots[i].classList.toggle('active', i === current);
        dots[i].setAttribute('aria-current', String(i === current));
    });
}
document.querySelector('.prev').addEventListener('click', () => showSlide(current - 1));
document.querySelector('.next').addEventListener('click', () => showSlide(current + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
// 전체 프로젝트 펼치기 및 접기
const projectButton = document.getElementById('projectButton');
const allProjects = document.getElementById('allProjects');
projectButton.addEventListener('click', () => {
    const open = allProjects.hidden;
    allProjects.hidden = !open;
    projectButton.textContent = open ? '전체 프로젝트 접기 −' : '전체 프로젝트 보기 +';
    projectButton.setAttribute('aria-expanded', String(open));
});


// =================================
// 다크모드 전환 기능
// =================================

(() => {

    const themeToggle = document.getElementById("themeToggle");

    if (!themeToggle) return;

    // 화면 테마 적용 함수
    function applyTheme(isDark) {

        document.body.classList.toggle("dark-mode", isDark);

        themeToggle.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "라이트모드 전환" : "다크모드 전환"
        );

        themeToggle.title = isDark
            ? "라이트모드 전환"
            : "다크모드 전환";
    }

    // 이전에 저장한 화면 모드 불러오기
    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem("portfolioTheme");
    } catch (error) {
        console.warn("화면 모드를 불러올 수 없습니다.");
    }

    // 기존 설정 적용
    applyTheme(savedTheme === "dark");

    // 다크모드 버튼 클릭
    themeToggle.addEventListener("click", function () {

        const isDark = !document.body.classList.contains("dark-mode");

        applyTheme(isDark);

        // 현재 모드를 브라우저에 저장
        try {
            localStorage.setItem(
                "portfolioTheme",
                isDark ? "dark" : "light"
            );
        } catch (error) {
            console.warn("화면 모드를 저장할 수 없습니다.");
        }

    });

})();

