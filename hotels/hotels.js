let qvemo2 = document.querySelector(".qvemo2") 
let zemo2 = document.querySelector(".zemo2")
let allBtn = document.querySelector(".All")
let tbilisiBtn = document.querySelector(".Tbilisi")
let activeButton = allBtn 


allBtn.classList.add("active")


allBtn.addEventListener("click", () => {
    setActiveButton(allBtn)
    getInfo()
})

tbilisiBtn.addEventListener("click", () => {
    setActiveButton(tbilisiBtn)
    fetch(`https://hotelbooking.stepprojects.ge/api/Hotels/GetHotels?city=Tbilisi`)
    .then(resp => resp.json())
    .then(resp => {
        renderHotels(resp)
    })
})

function setActiveButton(button) {
    document.querySelectorAll(".hotelTypeBtn").forEach(btn => {
        btn.classList.remove("active")
    })
    button.classList.add("active")
    activeButton = button
}

getInfo()

fetch("https://hotelbooking.stepprojects.ge/api/Hotels/GetCities")
.then(resp => resp.json())
.then(resp => {
    console.log(resp)
    renderCities(resp)
})

function getInfo(){
    fetch("https://hotelbooking.stepprojects.ge/api/Hotels/GetAll")
    .then(resp => resp.json())
    .then(resp => {
        console.log(resp)
        renderHotels(resp)
    })
}

function renderCities(arr){
    let filteredCities = arr.filter(city => city !== "Tbilisi")
    
    filteredCities.forEach(city => {
        let btn = document.createElement("button")
        btn.innerHTML = `${city}`
        btn.classList.add("hotelTypeBtn")
        btn.addEventListener("click", ()=>{
            setActiveButton(btn)
            fetch(`https://hotelbooking.stepprojects.ge/api/Hotels/GetHotels?city=${city}`)
            .then(resp => resp.json())
            .then(resp => {
                renderHotels(resp)
            })
        })
        zemo2.appendChild(btn)
    })
}

function renderHotels(arr){
    qvemo2.innerHTML = "" 
    
    arr.forEach(hotel => {
        qvemo2.innerHTML += `
            <div class="roomCard">
                <div class="roomImg">
                    <img src="${hotel.featuredImage}" alt="${hotel.name}">
                </div>
                <div class="roomInfo">
                    <div class="name">
                        <h5>${hotel.name}</h5>
                    </div>
                </div>
                <a href="../rooms/rooms.html?hotelId=${hotel.id}" class="viewRoomsBtn">View Rooms</a>
            </div>
        `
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
