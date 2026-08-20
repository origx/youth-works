  $(document).ready(function() {
  $(".animsition").animsition({
    inClass: 'fade-in',  
    outClass: 'fade-out',  
    inDuration: 400,   
    outDuration: 350, 
    linkElement: '.animsition-link', 
    loading: true,
    loadingParentElement: 'body',
    loadingClass: 'animsition-loading',
    loadingInner: '', 
    timeout: false,
    timeoutCountdown: 500,
    onLoadEvent: true,  
    browser: [ 'animation-duration', '-webkit-animation-duration'],
    overlay : false,
    overlayClass : 'animsition-overlay-slide',
    overlayParentElement : 'body',
    transition: function(url){ window.location.href = url; }
  });
});

 $("#fab").click(function () {
   $('html,body').animate({scrollTop: '0px'}, 400);
 })
