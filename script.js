// ========================
// Mobile menu toggle
// ========================
const menuToggle = document.getElementById('menu-toggle');
const nav = document.querySelector('nav');

menuToggle && menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// ========================
// Contact / Demo Form Submission
// ========================
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Message Sent! We'll get back to you soon.");
    contactForm.reset();
  });
}

// ========================
// Auth Modals
// ========================
const signinBtn = document.getElementById('signinBtn');
const signupBtn = document.getElementById('signupBtn');
const signinModal = document.getElementById('signinModal');
const signupModal = document.getElementById('signupModal');
const closes = document.querySelectorAll('.close');

if (signinBtn && signinModal) {
  signinBtn.addEventListener('click', () => {
    signinModal.style.display = 'flex';
  });
}

if (signupBtn && signupModal) {
  signupBtn.addEventListener('click', () => {
    signupModal.style.display = 'flex';
  });
}

closes.forEach(c => c.addEventListener('click', () => {
  signinModal && (signinModal.style.display = 'none');
  signupModal && (signupModal.style.display = 'none');
}));

window.addEventListener('click', (e) => {
  if (signinModal && e.target === signinModal) signinModal.style.display = 'none';
  if (signupModal && e.target === signupModal) signupModal.style.display = 'none';
});

// ========================
// Firebase Authentication
// ========================
const signinForm = document.querySelector("#signinModal form");
const signupForm = document.querySelector("#signupModal form");

// Signup with Firebase
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = signupForm.querySelector('input[type="email"]').value;
    const password = signupForm.querySelector('input[type="password"]').value;

    firebase.auth().createUserWithEmailAndPassword(email, password)
      .then((userCredential) => {
        alert("Signup successful!");
        signupModal.style.display = "none";
        signupForm.reset();
      })
      .catch((error) => {
        alert(error.message);
      });
  });
}

// Signin with Firebase
if (signinForm) {
  signinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = signinForm.querySelector('input[type="email"]').value;
    const password = signinForm.querySelector('input[type="password"]').value;

    firebase.auth().signInWithEmailAndPassword(email, password)
      .then((userCredential) => {
        alert("Signin successful!");
        window.location.href = "dashboard.html"; 
      })
      .catch((error) => {
        alert(error.message);
      });
  });
}

// Switch Signup → Signin
const goToSignin = document.getElementById('goToSignin');
if (goToSignin && signinModal && signupModal) {
  goToSignin.addEventListener('click', (e) => {
    e.preventDefault();
    signupModal.style.display = 'none';
    signinModal.style.display = 'flex';
  });
}



