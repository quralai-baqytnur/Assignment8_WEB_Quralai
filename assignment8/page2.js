$(document).ready(function () {
  $('.start-btn').click(function (e) {
    e.preventDefault();
    $('.media-frame').removeClass('highlight');
    const courseBlock = $(this).closest('.row');
    courseBlock.find('.media-frame').addClass('highlight');
  });
});

document.addEventListener('DOMContentLoaded', function () {
  let count = 0;
  const counterEl = document.getElementById('course-counter');

  document.querySelectorAll('.start-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      count++;
      counterEl.textContent = `Selected courses: ${count}`;
    });
  });
});

