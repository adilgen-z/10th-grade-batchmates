function page1Animation(){
    var tl = gsap.timeline();
 var tl2 =gsap.timeline();
tl2.from(".nav-part1",{
     y: -60,
     delay: 4,
     duration: .7,
    
 })
 tl2.from(".nav-part2 h4",{
     y: -60,
    delay: .2,
   duration: .5,
   stagger: .25,
     
 })
tl.to(".yellow1", {
    top: "-100%",
    delay: .7,
    duration: .6,
    ease: "expo.out"
})

tl.from(".yellow2", {
    top: "100%",
    delay: 0.9,
    duration: 1.8,
ease: "expo.out"
},"anim")
tl.to(".loader h1",{
    color: "black",
delay: .8,
duration: 0.5
},"anim")
tl.to(".loader",{
    opacity: 0,
 display: "none"
})
var cross = document.querySelector(".nav-part2 .cross");
var menu = document.querySelector(".nav-part2 .menu");

cross.addEventListener("click", function () {
    
    menu.style.display = "block";
    menu.style.opacity = "0"; 

    var tl = gsap.timeline();

    tl.to(".nav-part2 .h4-i-want", {
        x: 200, 
        duration: 0.5,
        opacity: 0, 
        ease: "power2.out" 
    })
    tl.to(cross, {
        opacity: 0, 
        duration: 0.5,
        ease: "expo.out"
    }, "-=1") 
    tl.to(menu, {
        opacity: 1, 
        duration: 0.5,
        ease: "expo.out"
    }, "-=.2");
});

menu.addEventListener("click", function () {
    var tl = gsap.timeline();
    tl.to(".nav-part2 .h4-i-want", {
        x: 0,  
        duration: 0.5,
        opacity: 1,
        ease: "power2.inOut" 
    })
    tl.to(menu, {
        opacity: 0,
        duration: 0.5,
        ease: "expo.in"
    }, "-=1")
    tl.to(menu, {
        display: "none",

    }, "-=1")
    tl.to(cross, {
        opacity: 1, 
        duration: 0.2,
        ease: "expo.inOut"
    }, "-=.2");
});
}
page1Animation();

   
        const scroll = new LocomotiveScroll({
          el: document.querySelector('.main'),
          smooth: true, 
          smartphone: { smooth: true }, 
          tablet: { smooth: true },
           
        })
        scroll.update();
        var footerh1 = document.querySelector(".footer-part1 h2")
        footerh1.addEventListener("click" , function(){
           scroll.scrollTo(0);
        })
    
    var elems = document.querySelectorAll(".elem")
    var page2 = document.querySelector(".page2")
    elems.forEach(function(ele){
    ele.addEventListener("mouseenter",function(){
    var bgImg = ele.getAttribute("data-img")
    page2.style.backgroundImage = `url(${bgImg})`
    })
    })
   function page3Animaiton(){
    document.addEventListener('DOMContentLoaded', function() {
        const images = document.querySelectorAll('.img-container .img-item img'); // Select all images
        
        images.forEach(img => {
            // Random height between 20vw and 30vw
            const randomHeight = Math.floor(Math.random() * (30 - 20 + 1) + 15) + 'vw';
            img.style.height = randomHeight; // Apply the random height to each image
        });
    });
   
   }
   page3Animaiton()
 