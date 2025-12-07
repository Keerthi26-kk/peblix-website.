emailjs.init("EwpYGxyoyuXQ5gwwE");

const contactForm = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');
const errorMsg = document.getElementById('errorMsg');

contactForm.addEventListener('submit', function(e){
    e.preventDefault();

    emailjs.sendForm('service_quu7rst', 'template_v1zfbbn', this)
      .then(function(response){
          console.log('SUCCESS!', response.status, response.text);
          successMsg.style.display='block';
          errorMsg.style.display='none';
          contactForm.reset();

          // Optional: Add confetti animation
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
      }, function(error){
          console.log('FAILED...', error);
          successMsg.style.display='none';
          errorMsg.style.display='block';
      });
});
