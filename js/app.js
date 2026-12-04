
//Her sætter vi en værdi vi bruger senere, samt definere hvor vores popup er i html
var scrollval = 0;
const popup = document.querySelector('.popup');

//Her får vi værdien på kassen der indeholder
const billet = document.querySelector('.information');
var rect = billet.getBoundingClientRect();
//console.log(rect.top, rect.right, rect.bottom, rect.left);

//Vi kigger nu efter hvornår en bruger scroller
window.addEventListener('scroll', () => {

//Hvis de scroller opad, altså den y værdi vi har gemt er større end den y vi får
//HVIS dette ikke virker med responsive design, skal den omsættes til rm
if(scrollval > window.scrollY) { //scroll up
  
//så animere vi
const animationOut = popup.animate(
[
  { transform: "translateY(9vh)"},
], {
  easing: 'ease',
  duration: 2000,
  fill: "forwards", //her gemmer vi, at funktionen skal stoppe på sidste frame
});

    
  } else { //scroll ned
//hvis y er højere end sidst gemt, har vi scrollet ned, og derfor fjerne vi popup
    const animationIn = popup.animate( 
[
  { transform: "translateY(-9vh)" },
], {
  easing: 'ease',
  duration: 2000,
  fill: "forwards",
});

  }
  scrollval = window.scrollY;
});


/* js fra vores recipe site til måske senere

const navigation = document.querySelector('.navigation');

document.addEventListener('DOMContentLoaded',function() {
    const hamburgerMenu = document.querySelector('.hamburger_menu');
    const mobileMenu = document.querySelector('.mobile_menu');


    hamburgerMenu.addEventListener('click',function() {
        mobileMenu.classList.toggle('open');
    })


    document.addEventListener('click', function(event) {
        if (!mobileMenu.contains(event.target) && !hamburgerMenu.contains(event.target) ) {
            mobileMenu.classList.remove('open');
        }
    })
})

 */