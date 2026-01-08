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



    // let myAccBtn = document.querySelector(".myAccBtn")
    let myAccBtns = document.querySelectorAll(".myAccBtn")
    myAccBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            window.location.href = "logIN/login.html"
        })
    })


let down = document.querySelector(".down")

fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
.then(resp => resp.json())
.then(rooms => {
    let favRooms = rooms.slice(0,6)

    down.innerHTML = ""

    favRooms.forEach(room => {
        let card = document.createElement("div")
        card.classList.add("roomCard")

        let imageUrl = room.images[0].source

        card.innerHTML = `
                <div class="roomImg"">
                <img src="${imageUrl}" alt="">
                </div>
                <div class="roomInfo">
                <div class="name">${room.name}</div>
                <div class="price">${room.pricePerNight}</div>
                </div>
                <button class="bookBtn">Book Now</button>
        `

        card.addEventListener("click", () => {
            window.location.href = `./booking/booking.html?id=${room.id}`
        })
        
        let btn = card.querySelector(".bookBtn")
        btn.addEventListener("click", () => {
        window.location.href = `./booking/booking.html?id=${room.id}`
        })


        down.appendChild(card)
    })
})
.catch(error => {
    console.error('Fetch error:', error)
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
