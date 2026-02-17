 // Hamburger
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
    // Scroll header effect
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        document.getElementById('header').classList.add('scrolled');
      } else {
        document.getElementById('header').classList.remove('scrolled');
      }
    });
    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
    const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let isValid = true;

  // name
  if (nameInput.value.trim().length < 3) {
    setError(nameInput, "الاسم لازم يكون 3 حروف على الأقل");
    isValid = false;
  } else {
    setSuccess(nameInput);
  }

  // email
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    setError(emailInput, "اكتب ايميل صحيح");
    isValid = false;
  } else {
    setSuccess(emailInput);
  }

  // message
  if (messageInput.value.trim().length < 10) {
    setError(messageInput, "الرسالة قصيرة جدا");
    isValid = false;
  } else {
    setSuccess(messageInput);
  }

  // success
  if (isValid) {
    alert("تم ارسال الرسالة بنجاح ✔");
    form.reset();
    document.querySelectorAll(".input-control").forEach(el => el.classList.remove("success"));
  }
});


function setError(element, message) {
  const parent = element.parentElement;
  parent.classList.add("error");
  parent.classList.remove("success");
  parent.querySelector(".error-text").innerText = message;
}

function setSuccess(element) {
  const parent = element.parentElement;
  parent.classList.remove("error");
  parent.classList.add("success");
  parent.querySelector(".error-text").innerText = "";
}

  