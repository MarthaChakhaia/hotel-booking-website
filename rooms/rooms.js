let checkIn = document.querySelector("#check-in")
let checkOut = document.querySelector("#check-out")
let guests = document.querySelector("#guests")
let roomTypId = document.querySelector("#room-type-select")
let priceMin = document.querySelector("#min-price-value")
let priceMax = document.querySelector("#max-price-value")
let apply = document.querySelector(".apply")
let reset = document.querySelector(".reset")
let id = window.location.search.split("=")[1]
let myAccBtn = document.querySelector(".myAccBtn")



fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
.then(resp => resp.json())
.then(allRooms => {
    renderAllRooms(allRooms)
})

function renderAllRooms(arr) {
    let container = document.querySelector(".options")
    container.innerHTML = ""

    arr.forEach(room => {
    let card = document.createElement("div")
    card.classList.add("roomCard")

    let imageUrl = room.images[0].source

    card.innerHTML = `
        <div class="roomImg">
        <img src="${imageUrl}" alt="">
        </div>
        <div class="roomInfo">
        <div class="name">${room.name}</div>
        <div class="price">${room.pricePerNight}₾</div>
        </div>
        <button class="bookBtn" data-id="${room.id}">Book Now</button>
    `

    card.querySelector(".bookBtn").addEventListener("click", () => {
        window.location.href = `../booking/booking.html?id=${room.id}`
    })

    container.appendChild(card)
})
}



if(id){
    fetch(`https://hotelbooking.stepprojects.ge/api/Hotels/GetHotel/${id}`)
    .then(resp => resp.json())
    .then(hotel => {
        renderRooms(hotel.rooms)
    })
}

function renderRooms(arr){
    let container = document.querySelector(".options")
    container.innerHTML = ""

    arr.forEach(room => {
        let card = document.createElement("div")
        card.classList.add("roomCard")

        let imageUrl = room.images[0].source

        card.innerHTML = `
        <div class="roomImg"">
        <img src="${imageUrl}" alt="">
        </div>
        <div class="roomInfo">
        <div class="name">${room.name}</div>
        <div class="price">${room.pricePerNight}₾</div>
        </div>
        <button class="bookBtn1" data-id="${room.id}">Book Now</button>
        `

        let btn = card.querySelector(".bookBtn1")
        btn.addEventListener("click", () => {
        window.location.href = `../booking/booking.html?id=${room.id}`
        })

        container.appendChild(card)
    })
}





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











// let checkIn = document.querySelector("#check-in")
// let checkOut = document.querySelector("#check-out")
// let guests = document.querySelector("#guests")
// let roomTypId = document.querySelector("#room-type-select")
// let priceMin = document.querySelector("#min-price-value")
// let priceMax = document.querySelector("#max-price-value")

// let reset = document.querySelector(".reset")
// let apply = document.querySelector(".apply")
// apply.addEventListener("click", ()=>{
//     fetch('https://hotelbooking.stepprojects.ge/api/Rooms/GetFiltered', {
//         method: 'POST',

//         headers : {
//             'Content-Type' : 'application/json'
//         },
//         body : JSON.stringify({
//             "roomTypeId": roomTypId.value,
//             "priceFrom": priceMin.value,
//             "priceTo": priceMax.value,
//             "maximumGuests": guests.value,
//             "checkIn": checkIn.value,
//             "checkOut": checkOut.value
//         })
       
//     }) .then(resp => resp.json())
//         .then(resp =>{
//          console.log(resp)
//         renderAllRooms(resp)
//     })
//     .catch(er => console.log(er))
// })





// reset.addEventListener("click", ()=>{
//            roomTypId.value="",
//          priceMin.value =0,
//           priceMax.value =1000,
//          guests.value =1,
//            checkIn.value = "",
//           checkOut.value = ""
//      fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
//         .then(resp => resp.json())
//         .then(allRooms => {
//     renderAllRooms(allRooms)
//     }).catch(er => console.log(er)
// )
// })




let roomTypeMap = {
  "Single Room": 1,
  "Double Room": 2,
  "Deluxe Room": 3
}

apply.addEventListener("click", () => {
  let selectedRoomName = roomTypId.value
  let roomTypeId = roomTypeMap[selectedRoomName] || null

  let payload = {
    roomTypeId: roomTypeId,
    priceFrom: parseInt(priceMin.value) || 0,
    priceTo: parseInt(priceMax.value) || 1000,
    maximumGuests: parseInt(guests.value) || 1,
    checkIn: checkIn.value || null,
    checkOut: checkOut.value || null
  }

  fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetFiltered", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
    .then(res => res.json())
    .then(data => {
      if (Array.isArray(data)) {
        renderAllRooms(data)
      } else {
        console.warn("Unexpected response:", data)
        alert("No rooms found for this filter.")
      }
    })
})

reset.addEventListener("click", () => {
  roomTypId.value = ""
  priceMin.value = 0
  priceMax.value = 1000
  guests.value = 1
  checkIn.value = ""
  checkOut.value = ""

  fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
    .then(resp => resp.json())
    .then(allRooms => {
      renderAllRooms(allRooms)
    })
    .catch(err => {
      console.error("Reset error:", err)
      alert("Couldn't reset filters")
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
