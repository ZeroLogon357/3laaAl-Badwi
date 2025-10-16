// مؤثرات أيقونات السوشيال والتنقل السيبراني
document.addEventListener('DOMContentLoaded', () => {
	// مؤثرات hover للأيقونات السوشيال
	document.querySelectorAll('.social-icon').forEach(icon => {
		icon.addEventListener('mouseenter', () => {
			icon.classList.add('neon-glow');
		});
		icon.addEventListener('mouseleave', () => {
			icon.classList.remove('neon-glow');
		});
		// فتح الرابط في نافذة جديدة
		icon.addEventListener('click', () => {
			const url = icon.getAttribute('data-url');
			if (url) window.open(url, '_blank');
		});
	});

	// مؤثرات تمرير الصفحة (Reveal)
	const revealElements = document.querySelectorAll('.reveal');
	function revealOnScroll() {
		const windowHeight = window.innerHeight;
		revealElements.forEach(el => {
			const elementTop = el.getBoundingClientRect().top;
			if (elementTop < windowHeight - 50) {
				el.classList.add('active');
			} else {
				el.classList.remove('active');
			}
		});
	}
	window.addEventListener('scroll', revealOnScroll);
	revealOnScroll();

	// مؤثرات تنقل بين الصفحات
	document.querySelectorAll('.nav-link').forEach(link => {
		link.addEventListener('click', (e) => {
			// مؤثر انتقال Fade
			document.body.classList.add('fade-out');
			setTimeout(() => {
				window.location.href = link.getAttribute('href');
			}, 300);
			e.preventDefault();
		});
	});
});
