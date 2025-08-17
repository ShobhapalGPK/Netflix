
function scrollVideos(direction) {
  const slider = document.getElementById('videoSlider');
  const scrollAmount = slider.offsetWidth * 0.9; // scroll approx. 90% of container width
  slider.scrollBy({
    left: direction * scrollAmount,
    behavior: 'smooth'
  });
}

document.querySelectorAll('.question').forEach(q => {
  q.addEventListener('click', () => {
    const answer = q.nextElementSibling;
    answer.style.display =
      answer.style.display === "block" ? "none" : "block";

    const toggle = q.querySelector(".toggle");
    toggle.textContent = toggle.textContent === "+" ? "" : "+";
  });
});
