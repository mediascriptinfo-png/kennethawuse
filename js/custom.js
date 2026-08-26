
// GOOGLE MAP
var map = '';
var center;

function initialize() {
    var mapOptions = {
      zoom: 16,
      center: new google.maps.LatLng(13.758468, 100.567481),
      scrollwheel: false
    };
  
    map = new google.maps.Map(document.getElementById('map-canvas'),  mapOptions);

    google.maps.event.addDomListener(map, 'idle', function() {
        calculateCenter();
    });
  
    google.maps.event.addDomListener(window, 'resize', function() {
        map.setCenter(center);
    });
}

function calculateCenter() {
  center = map.getCenter();
}

function loadGoogleMap(){
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://maps.googleapis.com/maps/api/js?v=3.exp&sensor=false&' + 'callback=initialize';
    document.body.appendChild(script);
}

$(function(){
  loadGoogleMap();
});

// NIVO LIGHTBOX
$('#portfolio a').nivoLightbox({
        effect: 'fadeScale',
    });

// HIDE MOBILE MENU AFTER CLIKING ON A LINK
   $('.navbar-collapse a').click(function(){
        $(".navbar-collapse").collapse('hide');
    });


    document.querySelectorAll(".accordion-header").forEach(header=>{
  header.addEventListener("click", ()=>{
    const card = header.parentElement;
    card.classList.toggle("active");
  });
});
const skills = document.querySelectorAll(".progress");

function showSkills(){
  const trigger = window.innerHeight * 0.85;

  skills.forEach(skill=>{
    const top = skill.getBoundingClientRect().top;

    if(top < trigger){
      skill.style.width = skill.dataset.width;
    }
  });
}

window.addEventListener("scroll", showSkills);
window.addEventListener("load", showSkills);

