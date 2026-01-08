// let id = window.location.search.split("=")[1]


// let carouselIndicators = document.getElementById("carouselIndicators")
// let carouselInner = document.getElementById("carouselInner")
// let roomPrice = document.getElementById("roomPrice")
// let roomTypeEl = document.getElementById("roomType")
// let checkIn = document.getElementById("checkin")
// let checkOut = document.getElementById("checkout")
// let nameInput = document.querySelector("#reservationForm input[type='text']")
// let phoneInput = document.querySelector("#reservationForm input[type='tel']")
// let bookBtn = document.querySelector(".book-button")

// let overviewBtn = document.querySelector('.overviewBtn')
// let faciliBtn = document.querySelector('.facili')
// let extraBtn = document.querySelector('.extraBtn')
// let content1 = document.querySelector('.content1')
// let content2 = document.querySelector('.content2')
// let content3 = document.querySelector('.content3')



// let savedFormData = localStorage.getItem('bookingFormData')
// if (savedFormData) {
//     let formData = JSON.parse(savedFormData)
//     if (checkIn) checkIn.value = formData.checkIn || ''
//     if (checkOut) checkOut.value = formData.checkOut || ''
//     if (nameInput) nameInput.value = formData.customerName || ''
//     if (phoneInput) phoneInput.value = formData.customerPhone || ''
    
//     localStorage.removeItem('bookingFormData')
// }

// function saveFormData() {
//     let formData = {
//         checkIn: checkIn.value,
//         checkOut: checkOut.value,
//         customerName: nameInput.value,
//         customerPhone: phoneInput.value
//     }
//     localStorage.setItem('bookingFormData', JSON.stringify(formData))
// }

// content2.style.display = 'none'
// content3.style.display = 'none'

// overviewBtn.classList.add('active')

// let pricePerNight = 0

// // კარუსელის ფუნქცია
// function renderCarousel(images) {
//     carouselIndicators.innerHTML = ""
//     carouselInner.innerHTML = ""

//     images.forEach((image, index) => {
//     carouselIndicators.insertAdjacentHTML("beforeend", `
//         <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="${index}" 
//         class="${index === 0 ? "active" : ""}" aria-current="${index === 0 ? "true" : "false"}" 
//         aria-label="Slide ${index + 1}"></button>
//     `)
//     carouselInner.insertAdjacentHTML("beforeend", `
//         <div class="carousel-item ${index === 0 ? "active" : ""}">
//         <img src="${image.source}" class="d-block w-100" alt="Room Image ${index + 1}">
//         </div>
//     `)
// })
// }

// // დღეების დათვლა
// function daysBetween(date1, date2) {
//     const oneDay = 24 * 60 * 60 * 1000
//     const diffMillis = new Date(date2) - new Date(date1)
//     return Math.round(diffMillis / oneDay)
// }

// // ოთახის დეტალების წამოღება
// if (id) {
//     fetch(`https://hotelbooking.stepprojects.ge/api/Rooms/GetRoom/${id}`)
//     .then(res => res.json())
//     .then(room => {
//         pricePerNight = room.pricePerNight
//         roomPrice.textContent = `${pricePerNight}₾`
//         roomTypeEl.textContent = room.name
//         renderCarousel(room.images)
//     })
// }

// დაჯავშნა
// bookBtn.addEventListener("click", e => {
//     e.preventDefault()

//     const token = localStorage.getItem("token")
//     if (!token) {
//         Swal.fire({
//         title: 'Error',
//         text: 'You need to register or login first.',
//         icon: 'error',
//         confirmButtonText: 'OK'
//         }).then(() => {
//         window.location.href = "../logIN/login.html"
//     })
//     return
//     }

//     if (!checkIn.value || !checkOut.value || !nameInput.value || !phoneInput.value) {
//         Swal.fire({
//         title: 'Error',
//         text: 'Please fill in all fields.',
//         icon: 'error',
//         confirmButtonText: 'OK'
//         })
//     return
//     }

//     const nights = daysBetween(checkIn.value, checkOut.value)
//     if (nights <= 0) {
//         Swal.fire({
//         title: 'Error',
//         text: 'Check-out date must be after check-in date.',
//         icon: 'error',
//         confirmButtonText: 'OK'
//         })
//         return
//     }

//     const totalPrice = pricePerNight * nights

//     fetch("https://hotelbooking.stepprojects.ge/api/Booking", {
//         method: "POST",
//         headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${token}`
//         },
//         body: JSON.stringify({
//         roomID: id,
//         checkInDate: checkIn.value,
//         checkOutDate: checkOut.value,
//         totalPrice: totalPrice,
//         isConfirmed: true,
//         customerName: nameInput.value,
//         customerId: "",
//         customerPhone: phoneInput.value
//         })
//     })
//     .then(res => res.text())
//     .then(respText => {
//         const bookId = respText.split(" ")[5] || ""
//         localStorage.setItem("bookId", bookId)
//         Swal.fire({
//         title: "Success!",
//         text: `Your room has been booked successfully. Total price: ${totalPrice}₾`,
//         icon: "success",
//         confirmButtonText: "OK"
//         }).then(() => {
//         window.location.href = "../index.html"
//         })
//     })
//     .catch(err => {
//         console.error(err)
//         Swal.fire({
//         title: "Error",
//         text: "Failed to book the room. Please try again later.",
//         icon: "error",
//         confirmButtonText: "OK"
//         })
//     })
// })


// bookBtn.addEventListener("click", e => {
//     e.preventDefault()

//     const token = localStorage.getItem("token")
//     if (!token) {
//         saveFormData()
        
//         localStorage.setItem("redirectAfterLogin", window.location.href)

//         Swal.fire({
//             title: 'Error',
//             text: 'You need to register or login first.',
//             icon: 'error',
//             confirmButtonText: 'OK'
//         }).then(() => {
//             window.location.href = "../logIN/login.html"
//         })
//         return
//     }

//     if (!checkIn.value || !checkOut.value || !nameInput.value || !phoneInput.value) {
//         Swal.fire({
//             title: 'Error',
//             text: 'Please fill in all fields.',
//             icon: 'error',
//             confirmButtonText: 'OK'
//         })
//         return
//     }

//     let nights = daysBetween(checkIn.value, checkOut.value)
//     if (nights <= 0) {
//         Swal.fire({
//             title: 'Error',
//             text: 'Check-out date must be after check-in date.',
//             icon: 'error',
//             confirmButtonText: 'OK'
//         })
//         return
//     }

//     let totalPrice = pricePerNight * nights

//     fetch("https://hotelbooking.stepprojects.ge/api/Booking", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${token}`
//         },
//         body: JSON.stringify({
//             roomID: id,
//             checkInDate: checkIn.value,
//             checkOutDate: checkOut.value,
//             totalPrice: totalPrice,
//             isConfirmed: true,
//             customerName: nameInput.value,
//             customerId: "",
//             customerPhone: phoneInput.value
//         })
//     })
//     .then(res => {
//         if (!res.ok) throw new Error("Failed to book room")
//         return res.text()
//     })
//     .then(respText => {
//         let bookId = respText.split(" ")[5] || ""
        
//         let bookingDetails = {
//             bookId: bookId,
//             roomId: id,
//             roomType: roomTypeEl.textContent,
//             checkIn: checkIn.value,
//             checkOut: checkOut.value,
//             nights: nights,
//             pricePerNight: pricePerNight,
//             totalPrice: totalPrice,
//             customerName: nameInput.value,
//             customerPhone: phoneInput.value,
//             bookingDate: "Today"
//         }
        
//         localStorage.setItem("bookingDetails", JSON.stringify(bookingDetails))
        
//         Swal.fire({
//             title: "Success!",
//             text: `Your room has been booked successfully! Total price: ${totalPrice}₾`,
//             icon: "success",
//             confirmButtonText: "View Booking"
//         }).then(() => {
//             window.location.href = "../booked/booked.html"
//         })
//     })
// })


// // Other Rooms — შემთხვევითი 3 ოთახი
// let otherRoomsApi = document.querySelector(".otherRoomsApi")

// fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
// .then(resp => resp.json())
// .then(rooms => {
//     let shuffled = rooms.sort(() => 0.5 - Math.random())
//     let randomRooms = shuffled.slice(0, 3)

//     otherRoomsApi.innerHTML = ""

//     randomRooms.forEach(room => {
//         let card = document.createElement("div")
//         card.classList.add("roomCard")

//         let imageUrl = room.images[0]?.source || "default.jpg"

//         card.innerHTML = `
//         <div class="roomImg">
//         <img src="${imageUrl}" alt="${room.name}">
//         </div>
//         <div class="roomInfo">
//         <div class="name">${room.name}</div>
//         <div class="price">${room.pricePerNight}₾</div>
//         </div>
//         <button class="bookBtn1">Book Now</button>
// `

//         card.querySelector(".bookBtn1").addEventListener("click", () => {
//         window.location.href = `./booking.html?id=${room.id}`
//         })

//         otherRoomsApi.appendChild(card)
//     })
// })



// function removeActiveClass() {
//     overviewBtn.classList.remove('active')
//     faciliBtn.classList.remove('active')
//     extraBtn.classList.remove('active')
// }

// overviewBtn.addEventListener('click', function() {
//     content1.style.display = 'block'
//     content2.style.display = 'none'
//     content3.style.display = 'none'
    
//     removeActiveClass()
//     overviewBtn.classList.add('active')
// })

// faciliBtn.addEventListener('click', function() {
//     content1.style.display = 'none'
//     content2.style.display = 'block'
//     content3.style.display = 'none'
    
//     removeActiveClass()
//     faciliBtn.classList.add('active')
// })

// extraBtn.addEventListener('click', function() {
//     content1.style.display = 'none'
//     content2.style.display = 'none'
//     content3.style.display = 'block'
    
//     removeActiveClass()
//     extraBtn.classList.add('active')
// })

// let myAccBtn = document.querySelector(".myAccBtn")

// if (myAccBtn) {
//     myAccBtn.addEventListener("click", () => {
//         window.location.href = "../logIN/login.html"
//     })
// }

// let back2Top = document.querySelector(".back2Top")

// if (back2Top) {
//     back2Top.addEventListener("click", () => {
//         window.scrollTo({
//             top: 0,
//             behavior: "smooth",
//         })
//     })

//     window.addEventListener("scroll", () => {
//         if (window.scrollY > 300) {
//             back2Top.style.display = "block"
//         } else {
//             back2Top.style.display = "none"
//         }
//     })
// }





let id = window.location.search.split("=")[1]

let carouselIndicators = document.getElementById("carouselIndicators")
let carouselInner = document.getElementById("carouselInner")
let roomPrice = document.getElementById("roomPrice")
let roomTypeEl = document.getElementById("roomType")
let checkIn = document.getElementById("checkin")
let checkOut = document.getElementById("checkout")
let nameInput = document.querySelector("#reservationForm input[type='text']")
let phoneInput = document.querySelector("#reservationForm input[type='tel']")
let bookBtn = document.querySelector(".book-button")

let overviewBtn = document.querySelector('.overviewBtn')
let faciliBtn = document.querySelector('.facili')
let extraBtn = document.querySelector('.extraBtn')
let content1 = document.querySelector('.content1')
let content2 = document.querySelector('.content2')
let content3 = document.querySelector('.content3')


let savedFormData = localStorage.getItem('bookingFormData')
if (savedFormData) {
    bookings.reverse().forEach(booking => {
    let formData = JSON.parse(savedFormData)
    if (checkIn) checkIn.value = formData.checkIn || ''
    if (checkOut) checkOut.value = formData.checkOut || ''
    if (nameInput) nameInput.value = formData.customerName || ''
    if (phoneInput) phoneInput.value = formData.customerPhone || ''
    
    localStorage.removeItem('bookingFormData')
})
}





function saveFormData() {
    let formData = {
        checkIn: checkIn.value,
        checkOut: checkOut.value,
        customerName: nameInput.value,
        customerPhone: phoneInput.value
    }
    localStorage.setItem('bookingFormData', JSON.stringify(formData))
}

content2.style.display = 'none'
content3.style.display = 'none'
overviewBtn.classList.add('active')

let pricePerNight = 0


function renderCarousel(images) {
    carouselIndicators.innerHTML = ""
    carouselInner.innerHTML = ""

    images.forEach((image, index) => {
        carouselIndicators.insertAdjacentHTML("beforeend", `
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="${index}" 
            class="${index === 0 ? "active" : ""}" aria-current="${index === 0 ? "true" : "false"}" 
            aria-label="Slide ${index + 1}"></button>
        `)
        carouselInner.insertAdjacentHTML("beforeend", `
            <div class="carousel-item ${index === 0 ? "active" : ""}">
            <img src="${image.source}" class="d-block w-100" alt="Room Image ${index + 1}">
            </div>
        `)
    })
}


function daysBetween(date1, date2) {
    const oneDay = 24 * 60 * 60 * 1000
    const diffMillis = new Date(date2) - new Date(date1)
    return Math.round(diffMillis / oneDay)
}


if (id) {
    fetch(`https://hotelbooking.stepprojects.ge/api/Rooms/GetRoom/${id}`)
    .then(res => res.json())
    .then(room => {
        pricePerNight = room.pricePerNight
        roomPrice.textContent = `${pricePerNight}₾`
        roomTypeEl.textContent = room.name
        renderCarousel(room.images)
    })
}


bookBtn.addEventListener("click", e => {
    e.preventDefault()

    const token = localStorage.getItem("token")
    if (!token) {
        saveFormData()
        
        localStorage.setItem("redirectAfterLogin", window.location.href)

        Swal.fire({
            title: 'Authentication Required',
            text: 'You need to register or login first to make a booking.',
            icon: 'warning',
            confirmButtonText: 'Go to Login'
        }).then(() => {
            window.location.href = "../logIN/login.html"
        })
        return
    }

    if (!checkIn.value || !checkOut.value || !nameInput.value || !phoneInput.value) {
        Swal.fire({
            title: 'Missing Information',
            text: 'Please fill in all required fields.',
            icon: 'error',
            confirmButtonText: 'OK'
        })
        return
    }

    let nights = daysBetween(checkIn.value, checkOut.value)
    if (nights <= 0) {
        Swal.fire({
            title: 'Invalid Dates',
            text: 'Check-out date must be after check-in date.',
            icon: 'error',
            confirmButtonText: 'OK'
        })
        return
    }

    let totalPrice = pricePerNight * nights

    fetch("https://hotelbooking.stepprojects.ge/api/Booking", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            roomID: id,
            checkInDate: checkIn.value,
            checkOutDate: checkOut.value,
            totalPrice: totalPrice,
            isConfirmed: true,
            customerName: nameInput.value,
            customerId: "",
            customerPhone: phoneInput.value
        })
    })
    .then(res => {
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`)
        }
        return res.text()
    })
    .then(respText => {
        console.log('Booking response:', respText)
        
        let bookId = respText.split(" ")[5] || ""

        let bookingDetails = {
            bookId: bookId,
            roomId: id,
            roomType: roomTypeEl.textContent,
            checkIn: checkIn.value,
            checkOut: checkOut.value,
            nights: nights,
            pricePerNight: pricePerNight,
            totalPrice: totalPrice,
            customerName: nameInput.value,
            customerPhone: phoneInput.value,
            bookingDate: new Date().toLocaleDateString()
        }
        
        localStorage.setItem("bookingDetails", JSON.stringify(bookingDetails))
        
        Swal.fire({
            title: "Booking Successful!",
            text: `Your room has been booked successfully! Total price: ${totalPrice}₾`,
            icon: "success",
            confirmButtonText: "View Booking"
        }).then(() => {
            window.location.href = "../booked_rooms/booked.html"
        })
    })
    .catch(error => {
        console.error('Booking error:', error)
        Swal.fire({
            title: "Booking Failed",
            text: "There was an error processing your booking. Please try again.",
            icon: "error",
            confirmButtonText: "OK"
        })
    })
})

// Other Rooms - Random 3 rooms
let otherRoomsApi = document.querySelector(".otherRoomsApi")

fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
.then(resp => resp.json())
.then(rooms => {
    let shuffled = rooms.sort(() => 0.5 - Math.random())
    let randomRooms = shuffled.slice(0, 3)

    otherRoomsApi.innerHTML = ""

    randomRooms.forEach(room => {
        let card = document.createElement("div")
        card.classList.add("roomCard")

        let imageUrl = room.images[0]?.source || "https://via.placeholder.com/300x200"

        card.innerHTML = `
            <div class="roomImg">
                <img src="${imageUrl}" alt="${room.name}">
            </div>
            <div class="roomInfo">
                <div class="name">${room.name}</div>
                <div class="price">${room.pricePerNight}₾</div>
            </div>
            <button class="bookBtn1">Book Now</button>
        `

        card.querySelector(".bookBtn1").addEventListener("click", () => {
            window.location.href = `./booking.html?id=${room.id}`
        })

        otherRoomsApi.appendChild(card)
    })
})




function removeActiveClass() {
    overviewBtn.classList.remove('active')
    faciliBtn.classList.remove('active')
    extraBtn.classList.remove('active')
}

overviewBtn.addEventListener('click', function() {
    content1.style.display = 'block'
    content2.style.display = 'none'
    content3.style.display = 'none'
    
    removeActiveClass()
    overviewBtn.classList.add('active')
})

faciliBtn.addEventListener('click', function() {
    content1.style.display = 'none'
    content2.style.display = 'block'
    content3.style.display = 'none'
    
    removeActiveClass()
    faciliBtn.classList.add('active')
})

extraBtn.addEventListener('click', function() {
    content1.style.display = 'none'
    content2.style.display = 'none'
    content3.style.display = 'block'
    
    removeActiveClass()
    extraBtn.classList.add('active')
})


let myAccBtns = document.querySelectorAll(".myAccBtn")
myAccBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        window.location.href = "../logIN/login.html"
    })
})


let back2Top = document.querySelector(".back2Top")

if (back2Top) {
    back2Top.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })
    })

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            back2Top.style.display = "block"
        } else {
            back2Top.style.display = "none"
        }
    })
}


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
