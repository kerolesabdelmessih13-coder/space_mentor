function start() {
    window.location.href = "mentors.html";
}

const mentors = [
    {
        name: "Ahmed Ali",
        skill: "Frontend Developer",
        experiance:"4 years",
        rating:4.2
    },

    {
        name: "Sara Mohamed",
        skill: "Backend Developer",
        experiance:"3 years",
        rating:4.1
    },

    {
        name: "Omar Hassan",
        skill: "UI/UX Designer",
        experience:"5 years",
        rating:4.3
    },

    {
        name: "Mariam Ahmed",
        skill: "Data Analyst",
        experience:"2 years",
        rating:4.2
    },
    
    {   name: "keroles Abd Elmassih",
        skill: "CyperSecurity",
        experience:"1years",
        rating:4.2
    },

    {    name: "Mohamed Khaled",
         skill: "Graphix",
         experience:"3 years",
        rating:4.2
    },
];



function loadMentors(){

    const container =
    document.getElementById("mentors-container");

    mentors.forEach((mentor , index) => {

        container.innerHTML += `

        <div class="card">

            <h3>${mentor.name}</h3>

            <p>${mentor.skill}</p>
            <p>Experience: ${mentor.experience}</p>
             <p>Rating: ⭐ ${mentor.rating}</p>

            <button onclick="bookMentor(${index}, this)">Book Session</button>

                                        

            </button>

        </div>

        `;

    });

}


function bookMentor(index){

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    
    let selectedMentor = mentors[index];

    
    let exists = bookings.some(m => m.name === selectedMentor.name);

    if(exists){
        alert("Already Booked ");
        return;
    }

    bookings.push(selectedMentor);

    localStorage.setItem("bookings", JSON.stringify(bookings));
    button.disabled = true;
    button.innerText = "Booked";

    alert("Session Booked Successfully ");
}



function loadBookings(){

    const container =
    document.getElementById("bookings");

    let bookings =
    JSON.parse(localStorage.getItem("bookings")) || [];

    if(bookings.length === 0){

        container.innerHTML =
        "<h2>No Bookings Yet</h2>";

        return;
    }

    bookings.forEach((booking , index) => {

        container.innerHTML += `

        <div class="card">

            <h3>${booking.name}</h3>

            <p>${booking.skill}</p>

            <button onclick="removeBooking(${index})">

                Cancel

            </button>

        </div>

        `;

    });

}



function removeBooking(index){

    let bookings =
    JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.splice(index , 1);

    localStorage.setItem(
        "bookings",
        JSON.stringify(bookings)
    );

    location.reload();

}



if(document.getElementById("mentors-container")){

    loadMentors();

}

if(document.getElementById("bookings")){

    loadBookings();

}
function login(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "" || password === ""){

        document.getElementById("error").innerText =
        "Please fill all fields";

        return;
    }

    
    localStorage.setItem("user", username);

    alert("Login Successful");

    window.location.href = "index.html";
}
let user = localStorage.getItem("user");

if(!user && window.location.pathname.includes("index.html")){
    window.location.href = "login.html";
}

if(user){
    document.getElementById("user").innerText = "Hi, " + user;
}
function logout(){
    localStorage.removeItem("user");
    window.location.href = "login.html";
}