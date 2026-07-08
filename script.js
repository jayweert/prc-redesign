// =============================
// SERVICE BUTTONS
// =============================

function service(name){

    alert("Opening " + name + " page...");

}

// =============================
// FAQ ACCORDION
// =============================

const accordion = document.querySelectorAll(".accordion");

accordion.forEach(item=>{

    item.addEventListener("click",function(){

        this.classList.toggle("active");

        const answer = this.nextElementSibling;

        if(answer.style.display==="block"){

            answer.style.display="none";

        }

        else{

            answer.style.display="block";

        }

    });

});

// =============================
// SCROLL TO TOP
// =============================

const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

    if(document.body.scrollTop>300 || document.documentElement.scrollTop>300){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

};

topBtn.onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// =============================
// SEARCH BUTTON
// =============================

const searchButton=document.querySelector(".search button");

const searchInput=document.querySelector(".search input");

searchButton.addEventListener("click",()=>{

    if(searchInput.value==""){

        alert("Please enter something to search.");

    }

    else{

        alert("Searching for: " + searchInput.value);

    }

});

// Press ENTER to search

searchInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        searchButton.click();

    }

});

// =============================
// READ MORE BUTTONS
// =============================

const newsButtons=document.querySelectorAll(".news-card button");

newsButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        alert("This will open the full advisory.");

    });

});

// =============================
// NAVBAR ACTIVE LINK
// =============================

const links=document.querySelectorAll("nav a");

links.forEach(link=>{

    link.addEventListener("click",function(){

        links.forEach(item=>item.classList.remove("active"));

        this.classList.add("active");

    });

});

console.log("PRC Redesign Loaded Successfully!");