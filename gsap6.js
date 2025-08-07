function breakText() {
    var h1 = document.querySelector("h1")
    var h1text = h1.textContent

    var splittedText = h1text.split("")
    
    var halfvalue=splittedText.length/2

    var clutter =""
// console.log(splittedText)

    splittedText.forEach(function (text,index) {
        // console.log(index)
        if (index<halfvalue) {
            clutter += `<span class="a">${text}</span>`
        } else {
            clutter += `<span class="b">${text}</span>`
            
        }
})
h1.innerHTML=clutter
// console.log(clutter)

}
breakText()

//

// gsap.from("h1 span", {
//     y: 100,
//     duration: 0.8,
//     delay: 0.5,
//     stagger:0.15
// })

gsap.from(".a", {
    y: 50,
    duration: 0.6,
    delay: 0.5,
    stagger: 0.15,
    opacity:0
})
gsap.from(".b", {
    y: 50,
    duration: 0.6,
    delay: 0.5,
    stagger: -0.15,
    opacity:0
})