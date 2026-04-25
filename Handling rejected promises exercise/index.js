// fetch('https://api.scrimba.com/dog.ceo/api/breeds/image/random')
//     .then(response => response.json())
//     .then(data => console.log(data))
//     .catch(err => {
//         console.log(err)
//         // update the DOM to warn the user
//         // access an alternative API
//     })
//     .finally(()=> console.log('The operation completed.'))  


/*
Challenge:
1. Convert the above code to use async/await, handle errors with “try/catch” blocks, and add a “finally” block.

*/

async function getRandomDogImage() {
    try {
        const response = await fetch("https://api.scrimba.com/dog.ceo/api/breeds/image/random");
        const data = await response.json();
        console.log(data);
    // the code we want to try to execute
} catch (err) {
    console.log("ErrorL", err);
    // the code to execute on an error
} finally {
    console.log("Complete")
    // code to execute at the end of the operation
    }
}
getRandomDogImage();