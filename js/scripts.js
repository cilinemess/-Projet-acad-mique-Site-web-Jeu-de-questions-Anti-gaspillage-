let xmlhttp = new XMLHttpRequest();
let data = [];
let nbPage = 0; // Nombre de pages calculé
let pageSize = 5; // Nombre d'items par page
let startIndex = 0; // L'indice du premier item de la page (commence à 0)
let endIndex = 5; // L'indice du dernier item de la page
let page = 1; // La page choisie par l'utilisateur

function loadXMLDoc() {
    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            fetchData();//Appelle une fonction pour extraire les données XML et les stocker dans data.
            showPageLinks();//Génère les boutons de pagination.
            boutons();//Gère les boutons de navigation 
        }
    };
    xmlhttp.open("GET", "data/bdd.xml", true);//Ouvre une requête HTTP de type GET vers le fichier XML.
    xmlhttp.send();//Envoie la requête au serveur.
}

function fetchData() {
    let xmlDoc = xmlhttp.responseXML;//Accède à la réponse XML de la requête.
    let x = xmlDoc.getElementsByTagName("question");//Récupère une liste des éléments <question> dans le fichier XML.
    data = [];
    for (let i = 0; i < x.length; i++) {
        data.push(x[i]);//Parcourt tous les éléments <question> pour les ajouter au tableau data.
    }
    nbPage = Math.ceil(data.length / pageSize); // Calculer correctement le nombre de pages et Arrondit le résultat vers le haut pour s'assurer qu'il y a assez de pages pour afficher tous les éléments, même si la dernière page contient moins d'éléments que pageSize.
    displayData();// Appelle une fonction pour afficher les données sur la page.
}

function displayData() {//afficher les données de la première page.
    let table = "<tr><th>question</th><th>bonne_réponse</th><th>niveau</th></tr>";
    startIndex = (page - 1) * pageSize; // Calculer le premier index de la page
    endIndex = startIndex + pageSize; // Calculer le dernier index de la page

    // Affichage des questions pour la page en cours
    for (let i = startIndex; i < endIndex && i < data.length; i++) {
        let question = data[i];
        table += "<tr><td>" +
            question.getElementsByTagName("contenu")[0].textContent + "</td><td>" +
            question.getElementsByTagName("bonne_reponse")[0].textContent + "</td><td>" +
            question.getElementsByTagName("niveau")[0].textContent + "</td><td>" +
            "<a href='detail.html?id=" + question.getElementsByTagName("id")[0].textContent +
            "'>Details</a></td></tr>";
    }

    document.getElementById("data").innerHTML = table;
}

function filtrerData() {
    let xmlDoc = xmlhttp.responseXML;
    let x = xmlDoc.getElementsByTagName("question");
    let choix = document.getElementById("niveau").value;
    data = []; // Réinitialiser les données

    // Filtrer selon le niveau sélectionné
    if(choix=="toutes"){
        for(let i=0;i<x.length;i=i+1){
            data.push(x[i]);
        }
    }else{
        for(let i=0;i<x.length;i=i+1){
            if(x[i].getElementsByTagName("niveau")[0].textContent==choix){
                data.push(x[i]);
            }
        }
    }

    nbPage = Math.ceil(data.length / pageSize); // Recalculer le nombre de pages après filtrage
    page = 1; // Revenir à la première page après un filtrage
    displayData();
    showPageLinks();
    boutons();
}

function loadPage(pageNumber) {//quand on clique sur 2 il v afich page2
    page = pageNumber;
    displayData();
    showPageLinks();
}

function showPageLinks() {//Met à jour les boutons de pagination en fonction du nombre de pages calculé.
    let divpl = document.getElementById("pageLinks");
    divpl.style.display = "block";//rend les bouton visible

    // Générer les boutons de pagination
    let table = "";//pour stocker le html des boutons
    for (let i = 1; i <= nbPage; i++) {
        table += '<input type="button" onclick="loadPage(' + i + ')" value="' + i + '">';
    }
    document.getElementById("pageLinks").innerHTML = table;
}

function compareQuestionsByContenu(question1,question2){
    let contenu_question1=question1.getElementsByTagName("contenu")[0].textContent;
    let contenu_question2=question2.getElementsByTagName("contenu")[0].textContent;
    if(contenu_question1<contenu_question2){
        return -1;
    }
    if(contenu_question1>contenu_question2){
        return 1;
    }
    return 0;
}

function sortData(){
    data.sort(compareQuestionsByContenu);
    nbPage = Math.ceil(data.length / pageSize);
    page = 1;
    displayData();
    showPageLinks();
}

function loadConfiguration(){
    
    let divContenu = document.getElementById("dContenu");
    let paraContenu = document.getElementById("pContenu");

    let ciBgColor = document.getElementById("ciBgColor");
    let ciTextColor = document.getElementById("ciTextColor");
    let raFontSize = document.getElementById("raFontSize");

    
    let storedBgColor = localStorage.getItem("pageBgColor");
    let storedTextColor = localStorage.getItem("pageTextColor");
    let storedFontSize = localStorage.getItem("pageFontSize");

   
    if (storedBgColor) {
        divContenu.style.backgroundColor = storedBgColor;
        ciBgColor.value = storedBgColor;
    }

    if (storedTextColor) {
        paraContenu.style.color = storedTextColor;
        ciTextColor.value = storedTextColor;
    }

    if (storedFontSize) {
        paraContenu.style.fontSize=storedFontSize+"px";
        raFontSize.value = storedFontSize;
    }

}

function saveConfiguration(){
    
    let divContenu=document.getElementById("dContenu");
    let paraContenu=document.getElementById("pContenu");
    let pageTitle=document.getElementById("txtTitle").value;
    let pageBgColor=document.getElementById("ciBgColor").value;
    let pageTextColor=document.getElementById("ciTextColor").value;
    let pageFontSize=document.getElementById("raFontSize").value;
    


   
    divContenu.style.backgroundColor=pageBgColor;
    paraContenu.style.color=pageTextColor;
    paraContenu.style.fontSize=pageFontSize+"px";
    

    localStorage.setItem("pageTitle",pageTitle);
    localStorage.setItem("pageBgColor",pageBgColor);
    localStorage.setItem("pageTextColor",pageTextColor);
    localStorage.setItem("pageFontSize",pageFontSize);

}


