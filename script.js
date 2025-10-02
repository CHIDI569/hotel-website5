// Booking form submission
document.addEventListener('DOMContentLoaded', function() {
	const bookingForm = document.getElementById('bookingForm');
	const bookingMessage = document.getElementById('bookingMessage');
	if (bookingForm) {
		bookingForm.addEventListener('submit', function(e) {
			e.preventDefault();
			const formData = new FormData(bookingForm);
			fetch('index.php', {
				method: 'POST',
				body: formData
			})
			.then(response => response.text())
			.then(data => {
				bookingMessage.textContent = 'Booking successful! We will contact you soon.';
				bookingForm.reset();
			})
			.catch(error => {
				bookingMessage.textContent = 'Booking failed. Please try again.';
			});
		});
	}

	// Contact form submission
	const contactForm = document.getElementById('contactForm');
	const contactMessage = document.getElementById('contactMessage');
	if (contactForm) {
		contactForm.addEventListener('submit', function(e) {
			e.preventDefault();
			contactMessage.textContent = 'Thank you for contacting us! We will reply soon.';
			contactForm.reset();
		});
	}
});
