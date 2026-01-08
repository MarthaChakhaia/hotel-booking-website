// let myAccBtn = document.querySelector(".myAccBtn")
// let back2Top = document.querySelector(".back2Top")
// let bookedContainer = document.querySelector(".dajavshnili")

// function renderBookedRoom(booking) {
//     let bookedRoomHTML = `
//         <div class="bookedRoomCard">
//             <h3>${booking.roomType}</h3>
//             <img src="${booking.roomImage || 'https://via.placeholder.com/300x200'}" alt="${booking.roomType}" class="booked-room-image">
//             <p><strong>Check-in:</strong> ${booking.checkIn}</p>
//             <p><strong>Check-out:</strong> ${booking.checkOut}</p>
//             <p><strong>Guest Name:</strong> ${booking.customerName}</p>
//             <p><strong>Phone:</strong> ${booking.customerPhone}</p>
//             <p><strong>Total Nights:</strong> ${booking.nights}</p>
//             <p><strong>Total Price:</strong> ${booking.totalPrice}₾</p>
//             <button class="cancelBtn">Cancel Booking</button>
//         </div>
//     `;

//     bookedContainer.insertAdjacentHTML("beforeend", bookedRoomHTML);
// }

// // Load booking from localStorage
// document.addEventListener("DOMContentLoaded", () => {
//     const booking = JSON.parse(localStorage.getItem("bookingDetails"));

//     if (booking) {
//         renderBookedRoom(booking);
//     } else {
//         bookedContainer.innerHTML = "<p>You have no bookings yet.</p>";
//     }
// });






// if (myAccBtn) {
//     myAccBtn.addEventListener("click", () => {
//         window.location.href = "../logIN/login.html"
//     })
// }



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







///tester


// let myAccBtn = document.querySelector(".myAccBtn")
// let back2Top = document.querySelector(".back2Top")
// let bookedContainer = document.querySelector(".dajavshnili")
// let allBookings = []

// function checkAuth() {
//     let token = localStorage.getItem("token")
//     if (!token) {
//         bookedContainer.innerHTML = `
//             <div style="text-align: center; padding: 40px; color: var(--color-dark-blue);">
//                 <h3>Please login to view your bookings</h3>
//                 <button onclick="window.location.href='../logIN/login.html'" style="margin-top: 20px; padding: 10px 20px; background: var(--color-dark-blue); color: white; border: none; border-radius: 5px; cursor: pointer;">Login</button>
//             </div>
//         `
//         return false
//     }
//     return token
// }

// function fetchUserBookings() {
//     let token = checkAuth()
//     if (!token) return

//     fetch('https://hotelbooking.stepprojects.ge/api/Booking/GetAll', {
//         method: 'GET',
//         headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//         }
//     })
//     .then(response => {
//         if (!response.ok) {
//             throw new Error('Failed to fetch bookings')
//         }
//         return response.json()
//     })
//     .then(bookings => {
//         allBookings = bookings
//         displayBookings(allBookings)
//     })
//     .catch(error => {
//         console.error('Error fetching bookings:', error)
//         bookedContainer.innerHTML = `
//             <div style="text-align: center; padding: 40px; color: var(--color-dark-blue);">
//                 <h3>Error loading bookings</h3>
//                 <p>Please try again later</p>
//             </div>
//         `
//     })
// }

// function getRoomDetails(roomId) {
//     return fetch(`https://hotelbooking.stepprojects.ge/api/Rooms/GetRoom/${roomId}`)
//         .then(response => {
//             if (response.ok) {
//                 return response.json()
//             }
//             return null
//         })
//         .catch(error => {
//             console.error('Error fetching room details:', error)
//             return null
//         })
// }

// function displayBookings(bookings) {
//     let existingRows = document.querySelectorAll('.booking-row')
//     existingRows.forEach(row => row.remove())

//     if (bookings.length === 0) {
//         let noBookingsRow = document.createElement('div')
//         noBookingsRow.className = 'booking-row'
//         noBookingsRow.innerHTML = `
//             <div style="width: 100%; text-align: center; padding: 40px; color: var(--color-dark-blue);">
//                 <h3>No bookings found</h3>
//                 <p>You haven't made any bookings yet.</p>
//                 <button onclick="window.location.href='../rooms/rooms.html'" style="margin-top: 20px; padding: 10px 20px; background: var(--color-dark-blue); color: white; border: none; border-radius: 5px; cursor: pointer;">Browse Rooms</button>
//             </div>
//         `
//         bookedContainer.appendChild(noBookingsRow)
//         return
//     }

//     let processedCount = 0
    
//     bookings.forEach(booking => {
//         getRoomDetails(booking.roomID)
//             .then(roomDetails => {
//                 let bookingRow = document.createElement('div')
//                 bookingRow.className = 'booking-row'
//                 bookingRow.setAttribute('data-booking-id', booking.id)

//                 let checkInDate = new Date(booking.checkInDate).toLocaleDateString()
//                 let checkOutDate = new Date(booking.checkOutDate).toLocaleDateString()

//                 let roomImage = room.images[0].sourc

//                 bookingRow.innerHTML = `
//                     <div class="hotel-cell">
//                         <img src="${roomImage}" alt="Hotel" class="hotel-image">
//                         <div class="hotel-name">BUZUZI Hotel</div>
//                         <div class="hotel-location">Tbilisi</div>
//                     </div>
//                     <div class="room-cell">
//                         <img src="${roomImage}" alt="Room" class="room-image">
//                         <div class="room-name">${room.name}</div>
//                         <div class="room-price">${room.pricePerNight}₾/night</div>
//                     </div>
//                     <div class="customer-cell">
//                         <div class="customer-name">${booking.customerName}</div>
//                         <div class="customer-phone">${booking.customerPhone}</div>
//                     </div>
//                     <div class="status-cell">
//                         <span class="status-badge">${booking.isConfirmed ? 'Confirmed' : 'Pending'}</span>
//                     </div>
//                     <div class="checkin-cell">
//                         <div class="date-text">${checkInDate}</div>
//                     </div>
//                     <div class="checkout-cell">
//                         <div class="date-text">${checkOutDate}</div>
//                     </div>
//                     <div class="price-cell">
//                         <div class="total-price">${booking.totalPrice}₾</div>
//                     </div>
//                     <div class="actions-cell">
//                         <button class="cancel-btn" onclick="cancelBooking('${booking.id}')">CANCEL BOOKING</button>
//                     </div>
//                 `

//                 bookedContainer.appendChild(bookingRow)
//             })
//     })
// }

// function cancelBooking(bookingId) {
//     let token = localStorage.getItem("token")
//     if (!token) return

//     if (!confirm('Are you sure you want to cancel this booking?')) {
//         return
//     }

//     fetch(`https://hotelbooking.stepprojects.ge/api/Booking/${bookingId}`, {
//         method: 'DELETE',
//         headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//         }
//     })
//     .then(response => {
//         if (response.ok) {
//             alert('Booking cancelled successfully!')

//             localStorage.removeItem("token")

//             localStorage.removeItem("bookingDetails")

//             window.location.href = "../index.html"
//         }
//     })

// }


// function setupFilters() {
//     let filterButtons = document.querySelectorAll('.hotelTypeBtn')
    
//     filterButtons.forEach(button => {
//         button.addEventListener('click', () => {
//             filterButtons.forEach(btn => btn.classList.remove('active'))
//             button.classList.add('active')
            
//             const filterType = button.textContent.trim()
//             filterBookings(filterType)
//         })
//     })
    
//     document.querySelector('.hotelTypeBtn.All')?.classList.add('active')
// }

// function filterBookings(filterType) {
//     if (filterType === 'All') {
//         displayBookings(allBookings)
//     } else {
//         displayBookings(allBookings)
//     }
// }

// setupFilters()
// fetchUserBookings()

// if (myAccBtn) {
//     myAccBtn.addEventListener("click", () => {
//         window.location.href = "../logIN/login.html"
//     })
// }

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






////// new tester -

console.log("Token in booked.js:", localStorage.getItem("token"))


let myAccBtn = document.querySelector(".myAccBtn")
let back2Top = document.querySelector(".back2Top")
let bookedContainer = document.querySelector(".dajavshnili")
let allBookings = []

function checkAuth() {
    let token = localStorage.getItem("token")
    if (!token) {
        bookedContainer.innerHTML = `
            <div style="text-align: center; padding: 40px; color: var(--color-dark-blue);">
                <h3>Please login to view your bookings</h3>
                <button onclick="window.location.href='../logIN/login.html'" style="margin-top: 20px; padding: 10px 20px; background: var(--color-dark-blue); color: white; border: none; border-radius: 5px; cursor: pointer;">Login</button>
            </div>
        `
        return false
    }
    return token
}

// function fetchUserBookings() {
//     let token = checkAuth()
//     if (!token) return

//     fetch('https://hotelbooking.stepprojects.ge/api/Booking/GetAll', {
//         method: 'GET',
//         headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//         }
//     })
//     .then(response => {
//         if (!response.ok) {
//             throw new Error('Failed to fetch bookings')
//         }
//         return response.json()
//     })
//     .then(bookings => {
//         allBookings = bookings
//         displayBookings(allBookings)
//     })
// }


function fetchUserBookings() {
    let token = checkAuth()
    if (!token) return

    fetch('https://hotelbooking.stepprojects.ge/api/Booking', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to fetch bookings')
        }
        return response.json()
    })
    .then(bookings => {
        allBookings = bookings
        displayBookings(allBookings)
    })
}

function getRoomDetails(roomId) {
    return fetch(`https://hotelbooking.stepprojects.ge/api/Rooms/GetRoom/${roomId}`)
        .then(response => {
            if (response.ok) {
                return response.json()
            }
            return null
        })
}

function displayBookings(bookings) {
    let existingRows = document.querySelectorAll('.booking-row')
    existingRows.forEach(row => row.remove())

    if (bookings.length === 0) {
        let noBookingsRow = document.createElement('div')
        noBookingsRow.className = 'booking-row'
        noBookingsRow.innerHTML = `
            <div style="width: 100%; text-align: center; padding: 40px; color: var(--color-dark-blue);">
                <h3>No bookings found</h3>
                <p>You haven't made any bookings yet.</p>
                <button onclick="window.location.href='../rooms/rooms.html'" style="margin-top: 20px; padding: 10px 20px; background: var(--color-dark-blue); color: white; border: none; border-radius: 5px; cursor: pointer;">Browse Rooms</button>
            </div>
        `
        bookedContainer.appendChild(noBookingsRow)
        return
    }

    bookings.forEach(booking => {
       if(booking.id > 13463){
         getRoomDetails(booking.roomID)
            .then(roomDetails => {
                let bookingRow = document.createElement('div')
                bookingRow.className = 'booking-row'
                bookingRow.setAttribute('data-booking-id', booking.id)

                let checkInDate = new Date(booking.checkInDate).toLocaleDateString()
                let checkOutDate = new Date(booking.checkOutDate).toLocaleDateString()

                let roomImage = roomDetails.images[0].source

                bookingRow.innerHTML = `
                    <div class="hotel-cell">
                        <img src="${roomImage}" alt="Hotel" class="hotel-image">
                        <div class="hotel-name">BUZUZI Hotel</div>
                        <div class="hotel-location">Tbilisi</div>
                    </div>
                    <div class="room-cell">
                        <img src="${roomImage}" alt="Room" class="room-image">
                        <div class="room-name">${roomDetails?.name || 'Room'}</div>
                        <div class="room-price">${roomDetails?.pricePerNight || 0}₾/night</div>
                    </div>
                    <div class="customer-cell">
                        <div class="customer-name">${booking.customerName}</div>
                        <div class="customer-phone">${booking.customerPhone}</div>
                    </div>
                    <div class="status-cell">
                        <span class="status-badge">${booking.isConfirmed ? 'Confirmed' : 'Pending'}</span>
                    </div>
                    <div class="checkin-cell">
                        <div class="date-text">${checkInDate}</div>
                    </div>
                    <div class="checkout-cell">
                        <div class="date-text">${checkOutDate}</div>
                    </div>
                    <div class="price-cell">
                        <div class="total-price">${booking.totalPrice}₾</div>
                    </div>
                    <div class="actions-cell">
                        <button class="cancel-btn" onclick="cancelBooking('${booking.id}')">CANCEL BOOKING</button>
                    </div>
                `

                bookedContainer.appendChild(bookingRow)

                function displayBookings(bookings) {
    let existingRows = document.querySelectorAll('.booking-row')
    existingRows.forEach(row => row.remove())

    if (bookings.length === 0) {
        let noBookingsRow = document.createElement('div')
        noBookingsRow.className = 'booking-row'
        noBookingsRow.innerHTML = `
            <div style="width: 100%; text-align: center; padding: 40px; color: var(--color-dark-blue);">
                <h3>No bookings found</h3>
                <p>You haven't made any bookings yet.</p>
                <button onclick="window.location.href='../rooms/rooms.html'" style="margin-top: 20px; padding: 10px 20px; background: var(--color-dark-blue); color: white; border: none; border-radius: 5px; cursor: pointer;">Browse Rooms</button>
            </div>
        `
        bookedContainer.appendChild(noBookingsRow)
        return
    }

    bookings.forEach(booking => {
        if(booking.id > 13463)
        {
            getRoomDetails(booking.roomID)
            .then(roomDetails => {
                let bookingRow = document.createElement('div')
                bookingRow.className = 'booking-row'
                bookingRow.setAttribute('data-booking-id', booking.id)

                let checkInDate = new Date(booking.checkInDate).toLocaleDateString()
                let checkOutDate = new Date(booking.checkOutDate).toLocaleDateString()

                let roomImage = roomDetails.images[0].source

                bookingRow.innerHTML = `
                    <div class="hotel-cell">
                        <img src="${roomImage}" alt="Hotel" class="hotel-image">
                        <div class="hotel-name">BUZUZI Hotel</div>
                        <div class="hotel-location">Tbilisi</div>
                    </div>
                    <div class="room-cell">
                        <img src="${roomImage}" alt="Room" class="room-image">
                        <div class="room-name">${roomDetails?.name || 'Room'}</div>
                        <div class="room-price">${roomDetails?.pricePerNight || 0}₾/night</div>
                    </div>
                    <div class="customer-cell">
                        <div class="customer-name">${booking.customerName}</div>
                        <div class="customer-phone">${booking.customerPhone}</div>
                    </div>
                    <div class="status-cell">
                        <span class="status-badge">${booking.isConfirmed ? 'Confirmed' : 'Pending'}</span>
                    </div>
                    <div class="checkin-cell">
                        <div class="date-text">${checkInDate}</div>
                    </div>
                    <div class="checkout-cell">
                        <div class="date-text">${checkOutDate}</div>
                    </div>
                    <div class="price-cell">
                        <div class="total-price">${booking.totalPrice}₾</div>
                    </div>
                    <div class="actions-cell">
                        <button class="cancel-btn" onclick="cancelBooking('${booking.id}')">CANCEL BOOKING</button>
                    </div>
                `

                bookedContainer.appendChild(bookingRow)
            })
        }
    
        })
}
            })
       }
    })
}

function cancelBooking(buttonElement) {
    const bookingId = buttonElement
    const token = localStorage.getItem("token")

    if (!token || !bookingId) return

    if (!confirm("Are you sure you want to cancel this booking?")) {
        return
    }

    fetch(`https://hotelbooking.stepprojects.ge/api/Booking/${bookingId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`Failed to cancel booking with ID ${bookingId}`)
        }

        alert("Booking cancelled successfully!")

        localStorage.removeItem("bookingDetails")
        localStorage.removeItem("bookId")
      window.location.reload()
        // optionally refresh bookings:
        fetchUserBookings()
    })
    .catch(error => {
        console.error("Error cancelling booking:", error)
        alert("Failed to cancel booking. Please try again later.")
    })
}
function setupFilters() {
    let filterButtons = document.querySelectorAll('.hotelTypeBtn')
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'))
            button.classList.add('active')
            
            let filterType = button.textContent.trim()
            filterBookings(filterType)
        })
    })
    
    document.querySelector('.hotelTypeBtn.All')?.classList.add('active')
}

function filterBookings(filterType) {
    if (filterType === 'All') {
        displayBookings(allBookings)
    } else {
        displayBookings(allBookings)
    }
}

setupFilters()
fetchUserBookings()

let myAccBtns = document.querySelectorAll(".myAccBtn")
myAccBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        window.location.href = "../logIN/login.html"
    })
})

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
