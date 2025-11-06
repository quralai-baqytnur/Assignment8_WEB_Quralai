$(document).ready(function() {
  
  $('.join-btn').hover(
    function() {
      $(this).animate({ paddingLeft: '30px', paddingRight: '30px' }, 200);
    },
    function() {
      $(this).animate({ paddingLeft: '20px', paddingRight: '20px' }, 200);
    }
  );
});




