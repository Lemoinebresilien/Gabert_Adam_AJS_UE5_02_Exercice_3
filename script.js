fetch("librairie_du_lac_ventes_2026.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (librairie) {

        function totauxParMois(mois) {
            let resultat = {};
            for (const Mois of mois) {
                const cle = Mois.mois;
                if (resultat[cle] === undefined) {
                    resultat += cle;
                }


            }
            return resultat;
        }


        const zone = document.getElementById("graphique");

        console.log(totauxParMois(librairie))
        new Chart(zone, {
            type: "bar",
            data: {
                labels: totauxParMois(librairie),
                datasets: [{
                    label: "Visiteurs du site",
                    data: [12, 19, 7, 15, 10],
                }],
            },
        });
    });



const zone2 = document.getElementById("graphique2");
new Chart(zone2, {
    type: "line",
    data: {
        labels: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"],
        datasets: [{
            label: "Visiteurs du site",
            data: [12, 19, 7, 15, 10],
        }],
    },
});