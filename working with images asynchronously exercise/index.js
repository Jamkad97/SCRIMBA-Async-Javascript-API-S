const image = new Image()
image.src = "http://..."

console.log(image)

image.addEventListner("load", function () {
   console.log("Image has loaded")
})

image.addEventListener("error", function () {
   console.log("Image has NOT loaded")
})

/*
Challenge:
1. Create two event listeners. One should listen 
   out for the image loading and log “Image has 
   loaded”. The other should listen for an error 
   and log “Image has NOT loaded”.
*/