$(function () {
  $('.team-card').hide();

  $('.team-card').each(function (index) {
    $(this)
      .delay(index * 200)   
      .fadeIn(700);        
  });
});

