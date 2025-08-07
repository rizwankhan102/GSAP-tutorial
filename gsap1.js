// GSAP  (Green Stock Animation Platform);
// gsap.to(".box", {
//     x: 1200,
//     duration: 1,
//     delay: 1,
//     rotate: 360,
//     repeat: 1,  //repeat karne k lia or -1Infinite k lia
//     yoyo:true //wapis se reflect karne k lia.
// })

// gsap.from("h2", {
//     opacity: 0,
//     duration: 1,
//     delay: 1,
//     y: 30,
//     stagger:1 // sab ko bari bari chalaega:
// })


let tl = gsap.timeline()

tl.from("h2", {
    y: -20,
    opacity:0,
    duration: 0.7,
    
})
tl.from("h4", {
    y: -20,
    duration: 0.5,
    delay: 0.3,
    opacity: 0,
    stagger:0.3
})
tl.from("h1", {
    y: 20,
    opacity: 0,
    duration: 0.5,
    scale:0.2
})