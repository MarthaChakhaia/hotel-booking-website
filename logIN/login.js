// let myAccBtn = document.querySelector(".myAccBtn");

// if (myAccBtn) {
//     myAccBtn.addEventListener("click", () => {
//         window.location.href = "./login.html";
//     });
// }

// const redirectUrl = localStorage.getItem("redirectAfterLogin");
// if (redirectUrl) {
//   localStorage.removeItem("redirectAfterLogin");
//   window.location.href = redirectUrl;
// } else {
//   window.location.href = "../index.html";
// }


// let signupForm = document.querySelector('.signup form')
// let loginForm = document.querySelector('.login form')

// signupForm.addEventListener('submit', (e) => {
//     e.preventDefault()
    
//     let username = signupForm.querySelector('input[name="txt"]').value
//     let email = signupForm.querySelector('input[name="email"]').value
//     let password = signupForm.querySelector('input[name="pswd"]').value
    
//     if (!username || !email || !password) {
//         alert('Please fill in all fields')
//         return
//     }
    
//     fetch('https://hotelbooking.stepprojects.ge/api/Auth/Register', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             username: username,
//             email: email,
//             password: password
//         })
//     })
//     .then(res => {
//         if (!res.ok) throw new Error('Registration failed')
//         return res.json()
//     })
//     .then(data => {
        
//         if (data.token) {
//             localStorage.setItem('token', data.token)
//         }
        
//         alert('Registration successful!')
        
        
//         handleSuccessfulAuth()
//     })
// })

// loginForm.addEventListener('submit', (e) => {
//     e.preventDefault()
    
//     let email = loginForm.querySelector('input[name="email"]').value
//     let password = loginForm.querySelector('input[name="pswd"]').value
    
//     if (!email || !password) {
//         alert('Please fill in all fields')
//         return
//     }
    
//     fetch('https://hotelbooking.stepprojects.ge/api/Auth/Login', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             email: email,
//             password: password
//         })
//     })
//     .then(res => {
//         if (!res.ok) throw new Error('Login failed')
//         return res.json()
//     })
//     .then(data => {
//         localStorage.setItem('token', data.token)
        
//         alert('Login successful!')
        
//         handleSuccessfulAuth()
//     })
// })

// function handleSuccessfulAuth() {
//     let redirectUrl = localStorage.getItem('redirectAfterLogin')
    
//     if (redirectUrl) {
//         localStorage.removeItem('redirectAfterLogin')
//         window.location.href = redirectUrl
//     } else {
//         window.location.href = "../index.html"
//     }
// }

// let myAccBtn = document.querySelector(".myAccBtn")
// if (myAccBtn) {
//     myAccBtn.addEventListener("click", () => {
//         let token = localStorage.getItem("token")
//         if (token) {
//             window.location.href = "../index.html"
//         } else {
//             window.location.href = "./login.html"
//         }
//     });
// }







//// tester 



// let signupForm = document.querySelector('.signup form')
// let loginForm = document.querySelector('.login form')

// // Register using rent car API (phone + password)
// signupForm.addEventListener('submit', (e) => {
//     e.preventDefault()
    
//     let username = signupForm.querySelector('input[name="txt"]').value
//     let email = signupForm.querySelector('input[name="email"]').value
//     let password = signupForm.querySelector('input[name="pswd"]').value
    
//     if (!username || !email || !password) {
//         alert('Please fill in all fields')
//         return
//     }
    
//     // Use rent car register endpoint with phone number
//     fetch('https://rentcar.stepprojects.ge/api/Users/register', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             "phoneNumber": username, // using username as phone number
//             "password": password
//         })
//     })
//     .then(resp => resp.json())
//     .then(resp => {
//         console.log(resp)
//         alert('Registration successful!')
//         // After successful registration, redirect to login
//         document.getElementById("chk").checked = true
//     })
//     .catch(error => {
//         console.error('Registration error:', error)
//         alert('Registration failed. Please try again.')
//     })
// })

// // Login using rent car API (phone + password)
// loginForm.addEventListener('submit', (e) => {
//     e.preventDefault()
    
//     let email = loginForm.querySelector('input[name="email"]').value
//     let password = loginForm.querySelector('input[name="pswd"]').value
    
//     if (!email || !password) {
//         alert('Please fill in all fields')
//         return
//     }
    
//     // Use rent car login endpoint with phone number
//     fetch('https://rentcar.stepprojects.ge/api/Users/login', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             "phoneNumber": email, // using email field as phone number
//             "password": password
//         })
//     })
//     .then(resp => resp.json())
//     .then(resp => {
//         console.log(resp)
//         localStorage.setItem('token', resp.token)
//         alert('Login successful!')
//         handleSuccessfulAuth()
//     })
//     .catch(error => {
//         console.error('Login error:', error)
//         alert('Login failed. Please check your credentials.')
//     })
// })

// function handleSuccessfulAuth() {
//     let redirectUrl = localStorage.getItem('redirectAfterLogin')
    
//     if (redirectUrl) {
//         localStorage.removeItem('redirectAfterLogin')
//         window.location.href = redirectUrl
//     } else {
//         window.location.href = "../index.html"
//     }
// }

// let myAccBtn = document.querySelector(".myAccBtn")
// if (myAccBtn) {
//     myAccBtn.addEventListener("click", () => {
//         window.location.href = "../logIN/login.html"
//     })
// }








////// NEWER TESTER




let signupForm = document.querySelector('.signup form')
let loginForm = document.querySelector('.login form')


signupForm.addEventListener('submit', (e) => {
    e.preventDefault()
    
    let phoneNumber = signupForm.querySelector('input[name="phoneNumber"]').value
    let password = signupForm.querySelector('input[name="password"]').value
    
    if (!phoneNumber || !password) {
        alert('Please fill in all fields')
        return
    }
    
    fetch('https://rentcar.stepprojects.ge/api/Users/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            "phoneNumber": phoneNumber,
            "password": password
        })
    })
    .then(resp => resp.json())
    .then(resp => {
        console.log(resp)
        alert('Registration successful!')
        document.getElementById("chk").checked = true
    })
    .catch(error => {
        console.error('Registration error:', error)
        alert('Registration failed. Please try again.')
    })
})


loginForm.addEventListener('submit', (e) => {
    e.preventDefault()
    
    let phoneNumber = loginForm.querySelector('input[name="phoneNumber"]').value
    let password = loginForm.querySelector('input[name="password"]').value
    
    if (!phoneNumber || !password) {
        alert('Please fill in all fields')
        return
    }
    
    fetch('https://rentcar.stepprojects.ge/api/Users/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            "phoneNumber": phoneNumber,
            "password": password
        })
    })
    .then(resp => resp.json())
    .then(resp => {
        console.log(resp)
        localStorage.setItem('token', resp.token)
        alert('Login successful!')
        handleSuccessfulAuth()
    })
    .catch(error => {
        console.error('Login error:', error)
        alert('Login failed. Please check your credentials.')
    })
})

function handleSuccessfulAuth() {
    let redirectUrl = localStorage.getItem('redirectAfterLogin')
    
    if (redirectUrl) {
        localStorage.removeItem('redirectAfterLogin')
        window.location.href = redirectUrl
    } else {
        window.location.href = "../index.html"
    }
}

let myAccBtns = document.querySelectorAll(".myAccBtn")
myAccBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        window.location.href = "../logIN/login.html"
    })
})

let burger = document.querySelector('.burger')
let burgerMenu = document.querySelector('.burgerMenu')

burger.addEventListener('click', () => {
    burgerMenu.classList.toggle('active')
    
    const icon = burger.querySelector('i')
    if (burgerMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars')
        icon.classList.add('fa-xmark')
    } else {
        icon.classList.remove('fa-xmark')
        icon.classList.add('fa-bars')
    }
});

burgerMenu.querySelectorAll('a, button').forEach(item => {
    item.addEventListener('click', () => {
        burgerMenu.classList.remove('active')
        burger.querySelector('i').classList.remove('fa-xmark')
        burger.querySelector('i').classList.add('fa-bars')
    })
})
