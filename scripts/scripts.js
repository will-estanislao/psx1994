/**
 * JS file for functions and events
 */


/**
 * Modal Images
 */

// Get modal
const modal = document.getElementById("myModal");
const modalImg = document.getElementById("img");

var captionText = document.getElementById("caption");

// Function for when image in gallery is clicked
function imageClick(imageId, imageClass) {

    var imgElement = document.getElementById(imageId);

    // Check if the image is horizontal or portrait
    if (imageClass === "horizontal-img") {
        modalImg.style.width = "75%";
        modalImg.style.height = "95%";
    }
    else {
        modalImg.style.width = "35%";
        modalImg.style.height = "90%";
    }

    modal.style.display = "block";
    modalImg.src = imgElement.src;
}

var span = document.getElementsByClassName("close")[0];

span.onclick = function() {
    modal.style.display = "none";
}


