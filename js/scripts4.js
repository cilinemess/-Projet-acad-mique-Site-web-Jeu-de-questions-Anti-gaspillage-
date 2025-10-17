// Fonction pour charger et afficher les scores
function loadScores() {
    // Récupérer les scores depuis localStorage
    let scores = localStorage.getItem("scores");

    // Vérifier s'il y a des scores enregistrés
    if (!scores || scores.trim() === "") {
        alert("Aucun score disponible !");
        return;
    }

    // Séparer les scores par lignes
    let scoresArray = scores.trim().split("\n");

    // Sélectionner le tbody du tableau
    let tableBody = document.getElementById("scoresTable").getElementsByTagName("tbody")[0];


    // Vider le tableau avant de remplir les scores
    tableBody.innerHTML = "";

    // Parcourir les scores et les afficher dans le tableau
    let index = 0;
    while (index < scoresArray.length) {
        let scoreLine = scoresArray[index];
        let [score, niveau, date] = scoreLine.split(",");

        if (!score || !niveau || !date) {
            index++;
        }

        let row = document.createElement("tr");
        row.innerHTML = "<td>" + (index + 1) + "</td>" +
                    "<td>" + score + "</td>" +
                    "<td>" + niveau + "</td>" +
                    "<td>" + new Date(date) + "</td>";

        tableBody.appendChild(row);
        index++;
    }

}

// Appeler la fonction `loadScores` au chargement de la page
window.addEventListener=('load',loadScores);
    