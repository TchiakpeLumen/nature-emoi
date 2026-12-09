const numero = "*************" ; //Numéro du marchand en format international: 2290140404040 

document.querySelectorAll(".acheter").forEach(achater =>{
    achater.addEventListener("click" , () => {
        const produit = achater.closest(".plant-details");
        const nom = produit.querySelector(".plant-name").textContent;
        const prix = produit.querySelector(".plant-price").textContent;

        const message = `Bonjour je veux commander: ${nom}  (${prix})` ;
        const lien = `https://wa.me/${numero}?text=${encodeURIComponent(message)}` ;

        window.open(lien ,"_blank");
    })
})