/*=============== SHOW MENU ===============*/
const header = document.getElementById('header'),
      nav = document.getElementById('nav'),
      navData = document.querySelector('.nav__data'),
      navMenu = document.getElementById('nav-menu'),
      navContent = document.querySelector('.nav__content'),
      navToggle = document.getElementById('nav-toggle'),
      overlay = document.getElementById('overlay')

const navElements = [header, nav, navData, navMenu, navContent]
let menuOpen = false,
    menuTimeline

/* Current sizes of the nav (before changing state) */
const getNavSizes = () =>{
   const headerStyle = getComputedStyle(header),
         navStyle = getComputedStyle(nav),
         dataStyle = getComputedStyle(navData)

   return {
      header: {
         paddingTop: headerStyle.paddingTop,
         paddingRight: headerStyle.paddingRight,
         paddingBottom: headerStyle.paddingBottom,
         paddingLeft: headerStyle.paddingLeft,
      },
      nav: {
         width: nav.offsetWidth,
         borderRadius: navStyle.borderRadius,
      },
      navData: {
         height: navData.offsetHeight,
         paddingLeft: dataStyle.paddingLeft,
         paddingRight: dataStyle.paddingRight,
      },
      navMenu: {
         height: navMenu.offsetHeight,
      },
   }
}

/* Change state: save sizes, clear inline styles and toggle the class */
const changeNavState = () =>{
   const sizes = getNavSizes()

   if(menuTimeline) menuTimeline.kill()
   gsap.set(navElements, {clearProps: 'all'})

   header.classList.toggle('show-menu', menuOpen)

   menuTimeline = gsap.timeline({
      defaults: {duration: 0.5, ease: 'power3.inOut'},
      onComplete: () => gsap.set(navElements, {clearProps: 'all'}),
   })

   return sizes
}

/* Show menu */
const showMenu = () =>{
   menuOpen = true
   const sizes = changeNavState()
   menuTimeline
      // 1. Overlay and the nav expands in width
      .to(overlay, {autoAlpha: 0.4, duration: 0.6, ease: 'power2.out'}, 0)
      .from(header, sizes.header, 0)
      .from(nav, sizes.nav, 0)
      .from(navData, sizes.navData, 0)
      // 2. The nav expands in height
      .from(navMenu, {height: sizes.navMenu.height, duration: 0.6}, 0.4)
      .from(navContent, {y: 32, duration: 0.6, ease: 'power3.out'}, 0.4)
}

/* Hide menu */
const hideMenu = () =>{
   menuOpen = false
   const sizes = changeNavState()

   menuTimeline
      // 1. The nav collapses in height
      .from(navMenu, {height: sizes.navMenu.height}, 0)
      // 2. The nav returns to its width
      .from(header, sizes.header, 0.4)
      .from(nav, sizes.nav, 0.4)
      .from(navData, sizes.navData, 0.4)
      .to(overlay, {autoAlpha: 0, duration: 0.6, ease: 'power2.out'}, 0.3)
}

navToggle.addEventListener('click', () =>{
   menuOpen ? hideMenu() : showMenu()
})

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
   // When we click on each nav__link or the overlay, we close the menu
   if(menuOpen) hideMenu()
}
navLink.forEach(n => n.addEventListener('click', linkAction))
overlay.addEventListener('click', linkAction)

/* Close the menu with the Escape key */
document.addEventListener('keydown', (e) =>{
   if(e.key === 'Escape') linkAction()
})
