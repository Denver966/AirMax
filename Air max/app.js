let icon = document.querySelector('.icon')
let ul = document.querySelector('.nav nav ul')
let body = document.querySelector('body')
let orderBtn = document.querySelector('.orderBtn')
let lis = document.querySelectorAll('li')
icon.addEventListener('click', () => {
    if (icon.innerHTML === '<i class="fa-solid fa-bars" id="bars"></i>') {
        icon.innerHTML = '<i class="fa-solid fa-x" id="bars"></i>'
        ul.style.left = '0'
    } else {
        icon.innerHTML = '<i class="fa-solid fa-bars" id="bars"></i>'
        ul.style.left = '-100%'
    }
})

    // lis.forEach((li) => {
    //     li.addEventListener('click', () => {
    //         ul.style.left = '-100%'
    //         icon.innerHTML = '<i class="fa-solid fa-bars" id="bars"></i>'
    //     })
    // })
lis.forEach((li) => {
    li.addEventListener('click', () => {
        // Sirf tab run kare jab screen width 768px se kam ho (Mobile/Tablet)
        if (window.innerWidth <= 500) {
            ul.style.left = '-100%';
            icon.innerHTML = '<i class="fa-solid fa-bars" id="bars"></i>';
        }
    });
});


const contactForm = document.querySelector('.contactCon');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Page refresh hone se rokne ke liye

    const submitBtn = document.querySelector('.submitbtn');
    submitBtn.innerText = "Sending...";

    const formData = new FormData(contactForm);
    
    // Formspree ya kisi bhi API par data bhejna
    const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    });

    if (response.ok) {
        alert("Thanks! Your Message Sent Successfuly.");
        contactForm.reset(); // Form clear karne ke liye
        submitBtn.innerText = "Submit";
    } else {
        alert("Oops! Your Message Not Sent Successfuly.");
        submitBtn.innerText = "Submit";
    }
});