const burger = document.getElementById('burgerMenu');
const nav = document.getElementById('navLinks');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
    
    burger.classList.toggle('toggle');
});


const cardsContainer = document.getElementById('cardsContainer');

async function fetchDestinations() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=4');
        const data = await response.json();

        cardsContainer.innerHTML = '';

        data.forEach((item, index) => {
            const card = document.createElement('div');
            card.classList.add('card');
            
            const imgUrl = `https://picsum.photos/400/300?random=${index}`;

            card.innerHTML = `
                <figure>
                    <img src="${imgUrl}" alt="Destination">
                </figure>
                <div class="card-body">
                    <h3 class="card-title">${item.title.substring(0, 15)}...</h3>
                    <p class="card-text">${item.body.substring(0, 50)}...</p>
                </div>
            `;
            cardsContainer.appendChild(card);
        });

    } catch (error) {
        console.error('Error fetching data:', error);
        cardsContainer.innerHTML = '<p>Something went wrong loading destinations.</p>';
    }
}


fetchDestinations();


const modal = document.getElementById('authModal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const regForm = document.getElementById('regForm');


openModalBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});


closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});


window.addEventListener('click', (e) => {
    if (e.target == modal) {
        modal.style.display = 'none';
    }
});


const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

togglePassword.addEventListener('click', function () {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    this.classList.toggle('fa-eye-slash');
});


regForm.addEventListener('submit', (e) => {
    e.preventDefault(); 

    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    
    const emailError = document.getElementById('emailError');
    const passError = document.getElementById('passError');
    const confirmPassError = document.getElementById('confirmPassError');

    let isValid = true;


    emailError.style.display = 'none';
    passError.style.display = 'none';
    confirmPassError.style.display = 'none';

   
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        emailError.textContent = "Please enter a valid email address.";
        emailError.style.display = 'block';
        isValid = false;
    }

    
    if (password.value.length < 6) {
        passError.textContent = "Password must be at least 6 characters.";
        passError.style.display = 'block';
        isValid = false;
    }

    
    if (password.value !== confirmPassword.value) {
        confirmPassError.textContent = "Passwords do not match.";
        confirmPassError.style.display = 'block';
        isValid = false;
    }

    if (isValid) {
        alert("Registration Successful!");
        modal.style.display = 'none';
        regForm.reset();
    }
});



const cookieBanner = document.getElementById('cookieBanner');
const acceptBtn = document.getElementById('acceptCookies');


if (!localStorage.getItem('cookiesAccepted')) {
    cookieBanner.classList.remove('hidden');
}

acceptBtn.addEventListener('click', () => {
    localStorage.setItem('cookiesAccepted', 'true');
    cookieBanner.classList.add('hidden');
});
