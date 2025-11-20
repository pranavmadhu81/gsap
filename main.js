// main.js — GSAP interactions for Flavor Flow demo
// Registers plugins, sets up hero animations, parallax background, and scroll-triggered reveals

// Set footer year
document.addEventListener('DOMContentLoaded', function(){
	const y = document.getElementById('year');
	if(y) y.textContent = new Date().getFullYear();
});

gsap.registerPlugin(ScrollTrigger);

// Hero entrance timeline
const heroTL = gsap.timeline();
heroTL.from('.brand',{y:40,opacity:0,duration:0.8,ease:'power3.out'})
			.from('.tag',{y:20,opacity:0,duration:0.6},'-=0.4')
			.from('.cta',{scale:0.95,opacity:0,duration:0.6},'-=0.4');

// Parallax effect for hero background
gsap.to('#hero-bg',{
	yPercent: 18,
	ease: 'none',
	scrollTrigger: {
		trigger: '#hero',
		start: 'top top',
		end: 'bottom top',
		scrub: 0.8
	}
});

// Reveal cards with individual triggers
gsap.utils.toArray('.card').forEach((card, i) => {
	gsap.from(card,{
		y: 40,
		opacity: 0,
		duration: 0.8,
		ease: 'power3.out',
		delay: 0,
		scrollTrigger: {
			trigger: card,
			start: 'top 85%',
			toggleActions: 'play none none reverse'
		}
	});
});

// Menu items staggered reveal
gsap.from('.menu-item',{y:30,opacity:0,stagger:0.12,duration:0.7,ease:'power3.out',scrollTrigger:{trigger:'.menu-items',start:'top 80%'}});

