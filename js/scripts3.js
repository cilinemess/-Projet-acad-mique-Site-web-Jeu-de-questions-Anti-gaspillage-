let xmlhttp = new XMLHttpRequest();
let questions = [];
let currentIndex = 0;
let selectedAnswers = {}; // Stocker les réponses sélectionnées par question
let score = 0; // Variable pour le score

// Charger les données XML et préparer les questions
function loadXMLniveau() {
    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            loadQuestions();
            displayQuestion(currentIndex); // Afficher la première question
            addControlButtons(); // Ajouter les boutons pour naviguer et valider
        }
    };

    xmlhttp.open("GET", "data/bdd.xml", true); // Charger le fichier XML
    xmlhttp.send();
}

// Charger les questions filtrées par niveau
function loadQuestions() {
    let urlParams = new URLSearchParams(window.location.search);
    let niveau = urlParams.get('niveau')|| 'tout'; // Récupère le niveau depuis l'URL
    let xmlDoc = xmlhttp.responseXML;
    let allQuestions = xmlDoc.getElementsByTagName("question");

    // Filtrer les questions par niveau
    questions = [];
    for (let i = 0; i < allQuestions.length; i++) {
        let question = allQuestions[i];
        let question_niveau = question.getElementsByTagName("niveau")[0].textContent;
        if (question_niveau == niveau || niveau == 'tout') {
            questions.push({
                niveau: question_niveau,
                contenu: question.getElementsByTagName("contenu")[0].textContent,
                response1: question.getElementsByTagName("response1")[0].textContent,
                response2: question.getElementsByTagName("response2")[0].textContent,
                correctAnswer: question.getElementsByTagName("bonne_reponse")[0].textContent, // Bonne réponse
            });
        }
    }
}

// Afficher une question donnée avec ses réponses sous forme de boutons radio
function displayQuestion(index) {
    let question = questions[index];
    let selectedAnswersSet=selectedAnswers[index] || new Set();//un nouvel ensemble (new Set()) est créé pour stocker les réponses.
    //selectedAnswers[index] : Contient l'ensemble des réponses déjà sélectionnées pour la question. 
    let table = " <table><tr><th>Question</th><th>Réponses</th></tr>"+
       " <tr>"+
           " <td>"+question.contenu+"</td>"+
            "<td>";
    for (let i = 1; i <= 2; i++) {
        let checked;
        if ( selectedAnswersSet.has(i.toString())) {
           checked = "checked";
        } else {
            checked = "";
        }//elle verifier si la réponce a deja ete selectionné ou pas
        table += "<input type='checkbox' id='response" + i + "' " + checked + " onclick='selectAnswer(" + index + "," + i + ")'> " + question["response" + i] + "<br>";
    }//selectedAnswersSet :Contient les réponses déjà sélectionnées pour cette question.Exemple : Si la réponse 1 a été sélectionnée, l'ensemble contiendra ["1"].
       //has(i.toString()) :Vérifie si l'ensemble contient la réponse actuelle (i) sous forme de chaîne.Exemple : Si i = 1 et que selectedAnswersSet = new Set(["1"]), alors has("1") renverra true.
        
            table += "</td></tr></table>";        
                
           " </td>"+
        "</tr>";
    
    document.getElementById("data").innerHTML = table;
}

// Enregistrer la réponse sélectionnée par l'utilisateur
function selectAnswer(index, value) {
    let selectedAnswersSet = selectedAnswers[index] || new Set();
    
    if (selectedAnswersSet.has(value.toString())) {
        selectedAnswersSet.delete(value.toString());
    } else {
        selectedAnswersSet.add(value.toString());
    }

    selectedAnswers[index] = selectedAnswersSet;
    displayQuestion(index); // Sauvegarder la réponse sélectionnée
}

// Valider la réponse de l'utilisateur
function validateAnswer() {
    let question = questions[currentIndex];
    let userAnswer = selectedAnswers[currentIndex];

    if (!userAnswer || userAnswer.size == 0) {
        alert("Veuillez sélectionner une réponse !");
        return;
    }

    let correct = question.correctAnswer;
    let correctanswerfound = false;

    // Conversion de l'ensemble des réponses en tableau pour parcourir les indices
    let userAnswersArray = Array.from(userAnswer);
    let i = 0;

    while (i < userAnswersArray.length) {
        let value = userAnswersArray[i];
        // Comparaison sans tenir compte des espaces supplémentaires et de la casse
        let answer = question["response" + value].trim().toLowerCase();
        let correctanswerFormatted = correct.trim().toLowerCase();

        if (answer == correctanswerFormatted) {
            correctanswerfound = true;
            break; // Arrêter la vérification si une réponse correcte est trouvée
        }
        i++;
    }

    // Comparer les deux réponses
    if (correctanswerfound) {
        alert("Bonne réponse !");
        score++; // Incrémenter le score en cas de bonne réponse
    } else {
        alert("Mauvaise réponse !");
    }

    // Passer à la question suivante ou afficher le score final
    if (currentIndex < questions.length - 1) {
        currentIndex++;
        displayQuestion(currentIndex);
    } else {
        displayScore(); // Afficher le score final
    }
}



// Ajouter les boutons pour valider
function addControlButtons() {
    let controls = 
        '<button class="btn btn-success" onclick="validateAnswer()">Valider</button>'
    ;
    document.getElementById("controls").innerHTML = controls;
}

// Fonction exécutée lorsque la page est prête
window.addEventListener=('load',loadXMLniveau);
  
function displayScore() {//pour affiché le score à la fin de chac partie
    // Sauvegarder le score actuel
    let urlParams = new URLSearchParams(window.location.search);
    let niveau = urlParams.get('niveau') || 'tout'; // Récupérer le niveau depuis l'URL
    saveScoreToStats(score, niveau);

    // Afficher le score final
    document.getElementById("data").innerHTML = 
        "<tr>"+
            "<td class='text-center'>" + // Correction de la syntaxe pour le colspan
            "<h3>Partie terminé !</h3>" +
            "<p>Votre score est de " + score + " / " + questions.length + "</p>" +
        "</td>" +
        "</tr>";
    document.getElementById("controls").innerHTML = ''; // Supprimer les boutons de contrôle après la fin du quiz
}

// Ajouter le score au tableau des scores dans LocalStorage
function saveScoreToStats(score, niveau) {
    // Récupérer les scores existants depuis LocalStorage ou créer un tableau vide
    let scores = localStorage.getItem("scores") ;

    // Ajouter un nouvel enregistrement avec la date actuelle
    let date = new Date(); // Date et heure actuelles
    let newScore = score + "," + niveau + "," + date; // Formater le score comme une ligne CSV
 // Formater le score comme une ligne CSV

    // Ajouter le nouveau score
    scores = (scores + '\n' + newScore);

    // Sauvegarder la chaîne dans localStorage
    localStorage.setItem("scores", scores);
}

// Modifier la fonction displayScore() pour appeler la fonction saveScoreToStats


