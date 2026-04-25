const url = "https://apis.scrimba.com/dog.ceo/api/breeds/list/all";

fetch(url)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        console.log(data);
        const breeds = data.message;
        let output = "";
        for (let breed in breeds) {
            output += `<p>${breed}</p>`;
        }

        document.getElementById("breeds").innerHTML = output;
    })
    .catch(function(error) {
        console.log("Error:", error);
    });