document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion Functionality
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.closest('.faq-item'); // Get the parent .faq-item
            const answer = faqItem.querySelector('.faq-answer');

            // Toggle active class on the question button
            question.classList.toggle('active');

            // Toggle the max-height and padding on the answer for dropdown effect
            if (answer.classList.contains('active')) {
                answer.classList.remove('active');
                answer.style.maxHeight = null;
                answer.style.padding = '0 25px'; // Reset padding
            } else {
                answer.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px'; // Set to actual scroll height
                answer.style.padding = '15px 25px'; // Set padding for active state
            }

            // Optional: Close other open FAQs when one is opened
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question && otherQuestion.classList.contains('active')) {
                    otherQuestion.classList.remove('active');
                    const otherAnswer = otherQuestion.closest('.faq-item').querySelector('.faq-answer');
                    otherAnswer.classList.remove('active');
                    otherAnswer.style.maxHeight = null;
                    otherAnswer.style.padding = '0 25px'; // Reset padding
                }
            });
        });
    });

    // You can add more JavaScript for other interactive elements here later
    // e.g., image carousels, form validations, scroll animations etc.
});




const menuIcon = document.querySelector(".menu-icon");
const navMenu = document.querySelector(".main-nav");

menuIcon.addEventListener("click", () => {
  menuIcon.classList.toggle("open");
  navMenu.classList.toggle("active");
});
