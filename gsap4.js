var main = document.querySelector("#main")
var cursor = document.querySelector("#cursor")
var image = document.querySelector("#image")
main.addEventListener('mousemove',function (dets) {
    gsap.to(cursor, {
        x: dets.x,
        y: dets.y,  
        duration: 1,
        ease : "power2.out"
    })
})
image.addEventListener('mouseenter', function () {
    cursor .innerHTML = "view more"
    gsap.to(cursor,{
        scale: 4,
        backgroundColor:" #f0f8ff7a"
    })
})
image.addEventListener('mouseleave', function () {
    cursor .innerHTML = ""

    gsap.to(cursor,{
        scale: 1,
        backgroundColor:"#fff"
    })
})