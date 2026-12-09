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
