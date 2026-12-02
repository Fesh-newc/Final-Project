//This Grabs the elements from the HTML file
const carouselPath = document.getElementById("carouselPath");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const workTitle = document.getElementById("workTitle");
const workDescription = document.getElementById("workDescription");

//This is the function of the carousel
function updateCarousel() {
    const images = Array.from(carouselPath.children);   //This takes every individual images inside my carousel and convert them into a JavaScript array that I can loop with
    const centerIndex = Math.floor(images.length / 2);   //This calculates the index of the current center image and the Math.floor ensures that the result is round down safely to a whole number

    //The loop responsible for adding and removing the .active class to the current center image in the calculated index
    images.forEach((image, index) => {
        if (index === centerIndex) {
            image.classList.add("active");   //Adds a CSS class .active to an HTML element .imageCard
            workTitle.textContent = image.dataset.title;
            workDescription.textContent = image.dataset.desc;
        } else {
            image.classList.remove("active");   //Removes a CSS class .active to an HTML element. imageCard
        }
    });
}

//This listens for a click on the next button, then moves the first element(image) in the end of the track
nextBtn.addEventListener("click", () => {
    carouselPath.appendChild(carouselPath.firstElementChild);
    updateCarousel();   //Calls the function updateCarousel() to recalculate which element is being currently selected in the center
});

//This listens for a click on the next button, then moves the last element(image) in the first line of the track
previousBtn.addEventListener("click", () => {
    carouselPath.insertBefore(carouselPath.lastElementChild, carouselPath.firstElementChild);
    updateCarousel();   //Calls the function updateCarousel() to recalculate which element is being currently selected in the center
});

// Initialize on load
updateCarousel();
