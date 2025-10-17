let xmlhttp = new XMLHttpRequest();
function loadXMLDocAndDisplayBook(){       
    xmlhttp.onreadystatechange = function () {
        if (xmlhttp.readyState == 4 && xmlhttp.status == 200) {
            displayBookById();
        }
    };

    xmlhttp.open("GET", "data/bdd.xml", true);
    xmlhttp.send();    
}

function displayBookById() { 
    let txtcontenu= document.getElementById("txtcontenu");
    let txtbonnereponse= document.getElementById("txtbonnereponse") ;
    let txtniveau= document.getElementById("txtniveau") ;
    let txtpoint=document.getElementById("txtpoint") ;
    let bookid;
    let urlParams = new URLSearchParams(window.location.search);
    bookid = urlParams.get('id');
    //Récupérer bookId  dans la chaîne de requête

    let i;        
    let xmlDoc = xmlhttp.responseXML;    
    let x = xmlDoc.getElementsByTagName("question");    
    
    for (i = 0; i < x.length; i++) {        
        if (x[i].getElementsByTagName("id")[0].childNodes[0].nodeValue == bookid){
            //Afficher les information du livre en utilisant les textboxes : txtTitle, txtAuthor, txtYear
            txtcontenu.value=x[i].getElementsByTagName("contenu")[0].childNodes[0].nodeValue;
            txtbonnereponse.value=x[i].getElementsByTagName("bonne_reponse")[0].childNodes[0].nodeValue;
            txtniveau.value=x[i].getElementsByTagName("niveau")[0].childNodes[0].nodeValue;
            txtpoint.value=x[i].getElementsByTagName("point")[0].childNodes[0].nodeValue;
        }
    }
} 