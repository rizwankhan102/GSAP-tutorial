// gsap.from("#page1 #box", {
//     scale: 0,
//     delay: 1,
//     duration: 0.5,
//     rotate:360
// })
// gsap.from("#page2 #box1 h1", {
//     scale: 0,
//     // delay: 1,
//     x: 500,
//     opacity:0,
//     duration: 1,
//     // rotate: 360,
//     scrollTrigger: {
//         trigger: "#page2 #box1 h1",
//         scroller: "body",
//         markers: true,
//         start: "top 95%",
//         end:"top 30%",
//         scrub:2
        
//     }
// })
// gsap.from("#page2 #box1 h2", {
//     scale: 0,
//     // delay: 1,
//     x: -500,
//     opacity:0,
//     duration: 0.5,
//     // rotate: 360,
//     scrollTrigger: {
//         trigger: "#page2 #box1 h2",
//         scroller: "body",
//         markers: true,
//         start: "top 95%",
//         end:"top 30%",
//         scrub:2
//         }
// })
// gsap.from("#page3 #box", {
//     scale: 0,
//     // delay: 1,
//     duration: 0.5,
//     rotate: 360,
//         scrollTrigger: {
//         trigger: "#page3 #box",
//         scroller: "body",
//         // markers: true,
//         start: "top 95%",
//         end: "top 80%",
//         scrub:3
//         }
// })

gsap.to("#page2 h1", {
    transform: "translateX(-100%)",
    
    scrollTrigger: {
        trigger: "h1",
        scroller: "body",
        markers: true,
        start: "top 0%",
        end: "top -200%",
        scrub:2,
        pin:true
    }
})
