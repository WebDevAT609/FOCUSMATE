
gsap.from('main', {
    opacity: 0,
    delay: 3
})
gsap.to('.loader', {
    opacity: 0,
    delay: 3,
    display: "none",
    scale:5,
})

gsap.from('.content', {
    borderRadius: 0,
    delay: 4,
    duration: 1,
})
gsap.from('h1,button,p', {
    marginLeft:130,
    opacity: 0,
    delay: 4,
    stagger:0.5
})

