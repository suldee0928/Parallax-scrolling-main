$(window).bind('scroll',function(e){
    parallaxScroll();
});

function parallaxScroll(){
   var scrolled = $(window).scrollTop(); 
   // slower movement for distant layers, faster for foreground
   $('.layer-1').css('top',(0-(scrolled*.12))+'px');
   $('.layer-2').css('top',(0-(scrolled*.36))+'px');
   $('.layer-3').css('top',(0-(scrolled*.62))+'px');

   // move the building blocks at different rates for depth
   $('.bldg-1').css('top',(480-(scrolled*.45))+'px');
   $('.bldg-2').css('top',(480-(scrolled*.55))+'px');
   $('.bldg-3').css('top',(480-(scrolled*.4))+'px'); 
   $('.bldg-4').css('top',(480-(scrolled*.6))+'px'); 
   $('.bldg-5').css('top',(480-(scrolled*.5))+'px'); 
   $('.bldg-6').css('top',(480-(scrolled*.65))+'px'); 

   // cloud vertical parallax (small subtle shift)
   $('.clouds').css('transform','translateY(' + (scrolled * -0.06) + 'px)');

   // slight shift for streetlights for subtle depth
   $('.streetlights').css('transform','translateY(' + (scrolled * -0.08) + 'px)');
}


