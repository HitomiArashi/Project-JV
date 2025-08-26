function upDate(previewPic) {
  console.log("Event triggered on:", previewPic);

  // Log useful info
  console.log("Image src:", previewPic.src);
  console.log("Image alt:", previewPic.alt);

  // Change text
  document.getElementById("image").innerText = previewPic.alt;

  // Change background image
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
  console.log("Undo triggered");

  // Reset background
  document.getElementById("image").style.backgroundImage = "url('')";

  // Reset text
  document.getElementById("image").innerText = "Hover over an image below to display here.";
}

// Attach event listeners to all preview images
document.querySelectorAll(".preview").forEach(img => {
  img.addEventListener("mouseover", function() {
    upDate(this);
  });
  img.addEventListener("mouseout", undo);
});
