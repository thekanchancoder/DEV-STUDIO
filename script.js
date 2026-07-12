gsap.registerPlugin(ScrollTrigger);




const scroll = new LocomotiveScroll({
  el: document.querySelector(".main"),
  smooth: true,
});




scroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy(".main", {

  scrollTop(value) {
    return arguments.length
      ? scroll.scrollTo(value, {
          duration: 0,
          disableLerp: true,
        })
      : scroll.scroll.instance.scroll.y;
  },

  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight,
    };
  },

  pinType: document.querySelector(".main").style.transform
    ? "transform"
    : "fixed",
});



const big = document.querySelector(".mouse-follower");
const small = document.querySelector(".small-mouse-follower");

let mouseX = 0;
let mouseY = 0;

let bigX = 0;
let bigY = 0;

let smallX = 0;
let smallY = 0;

let isStopped = false;
let moveTimeout;

document.addEventListener("mousemove", function (e) {
  mouseX = e.clientX;
  mouseY = e.clientY;

  isStopped = false;

  big.classList.remove("glow");
  small.classList.remove("snap");

  clearTimeout(moveTimeout);

  moveTimeout = setTimeout(() => {
    isStopped = true;

    big.classList.add("glow");
  }, 150);
});

function animate() {
  bigX += (mouseX - bigX) * 0.15;
  bigY += (mouseY - bigY) * 0.15;

  if (isStopped) {
    smallX += (bigX - smallX) * 0.05;
    smallY += (bigY - smallY) * 0.05;
  } else {
    smallX += (bigX - smallX) * 0.15;
    smallY += (bigY - smallY) * 0.15;
  }

  big.style.transform = `translate(${bigX}px, ${bigY}px) translate(-50%, -50%)`;

  small.style.transform = `translate(${smallX}px, ${smallY}px) translate(-50%, -50%)`;

  requestAnimationFrame(animate);
}

animate();







document.querySelectorAll(".elem").forEach(function (elem) {

  let rotate = 0;
  let difference = 0;

  elem.addEventListener("mouseleave", function () {

    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: "power3.out",
    });

  });


  elem.addEventListener("mousemove", function (dets) {

    let diff =
      dets.clientY - elem.getBoundingClientRect().top;

    difference = dets.clientX - rotate;

    rotate = dets.clientX;


    gsap.to(elem.querySelector("img"), {

      opacity: 1,

      top: diff,

      left: dets.clientX,

      rotate: gsap.utils.clamp(
        -20,
        20,
        difference * 1.8
      ),

      ease: "power3.out",

    });

  });

});



function breakText() {

  let h1 = document.querySelectorAll(".heading h1");

  h1.forEach(function (elem) {

    let h1Text = elem.textContent;

    let splitted = h1Text.split("");

    let clutter = "";


    splitted.forEach(function (e) {

      clutter += `<span>${e}</span>`;

    });


    elem.innerHTML = clutter;

  });

}

breakText();




function breakTextH5() {

  let h5 = document.querySelector(".heading h5");

  let h5Text = h5.textContent;

  let splitted = h5Text.split(" ");

  let clutter = "";


  splitted.forEach(function (e) {

    clutter += `<span>${e}&nbsp;</span>`;

  });


  h5.innerHTML = clutter;

}

breakTextH5();




function page() {

  let tl = gsap.timeline();


  tl.from(".nav", {

    y: -30,

    opacity: 0,

    duration: 1,

    delay: 0.5,

  });


  tl.from(
    ".heading h1 span",
    {

      opacity: 0,

      x: -90,

      y: 70,

      duration: 0.9,

      stagger: 0.08,

    },
    "-=0.5"
  );


  tl.from(
    ".heading h5 span",
    {

      opacity: 0,

      y: -90,

      duration: 1,

      stagger: 0.3,

    },
    "-=0.5"
  );


  tl.from(
    ".para p span, .upperFooter",
    {

      x: 100,

      opacity: 0,

      duration: 1,

      stagger: 0.2,

    },
    "-=0.5"
  );

}

page();




gsap.to(".SecondHero h1, h5", {

  x: 90,
color:"red",
  opacity: 1,

  duration: 2,
  ease: "power2.out",
  stagger: 0.4,

delay:1,


  scrollTrigger: {

    trigger: ".SecondHero",

    scroller: ".main",

    start: "top 80%",

   

   

  },

});




ScrollTrigger.addEventListener("refresh", function () {

  scroll.update();

});


ScrollTrigger.refresh();