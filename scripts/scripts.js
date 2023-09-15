/**
 * JS file for functions and events
 */


/**
 * Modal Images
 */

// Get modal
const modal = document.getElementById("myModal");
const modalImg = document.getElementById("img");
const galleryImg = document.getElementsByClassName("thumb-images");

/** Assign event to  */
for (i = 0; i < galleryImg.length; i++) {
    galleryImg[i].addEventListener("click", ImageClick);
}


// Function for when image in gallery is clicked
function ImageClick(e) {

    let imageClass = e.target.classList;

    // Check if the image is horizontal or portrait
    if (imageClass.contains("horizontal-img")) {
        modalImg.style.width = "75%";
        modalImg.style.height = "95%";
    }
    else {
        modalImg.style.width = "45%";
        modalImg.style.height = "90%";
    }

    modal.style.display = "block";
    modalImg.src = e.target.src;
}

let span = document.getElementsByClassName("close")[0];

span.onclick = function() {
    modal.style.display = "none";
}


