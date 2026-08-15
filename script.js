let btn = document.querySelector('button')
let h1 = document.querySelector('h1')
let h2 = document.querySelector('h2')
let h3 = document.querySelector('h3')
let img = document.querySelector('img')
let main = document.querySelector('main')

let box = document.querySelector('.box')
let teamName = document.querySelector('.teamName')


let arr = [
    {
        shortName: "IU",
        teamName: "Islamabad United",
        primaryColor: "#F21F23",
        secondaryColor: "#002051",
        trophies: 3,
        captain: "Shadab Khan",
        logo: "/logos/islamabad.png"
    },

    {
        shortName: "LQ",
        teamName: "Lahore Qalandars",
        primaryColor: "#00843D",
        secondaryColor: "#000000",
        trophies: 3,
        captain: "Shaheen Shah Afridi",
        logo: "/logos/lahore-qalandars.png"
    },

    {
        shortName: "PZ",
        teamName: "Peshawar Zalmi",
        primaryColor: "#F5C400",
        secondaryColor: "#000000",
        trophies: 2,
        captain: "Babar Azam",
        logo: "/logos/peshawar-zalmi.png"
    },

    {
        shortName: "KK",
        teamName: "Karachi Kings",
        primaryColor: "#0057B8",
        secondaryColor: "#ED1C24",
        trophies: 1,
        captain: "Salman Ali Agha",
        logo: "/logos/karachi-kings.png"
    },

    {
        shortName: "QG",
        teamName: "Quetta Gladiators",
        primaryColor: "#5F0182",
        secondaryColor: "#B29500",
        trophies: 1,
        captain: "Saud Shakeel",
        logo: "/logos/quetta-gladiators.png"
    },

    {
        shortName: "MS",
        teamName: "Multan Sultans",
        primaryColor: "#00A99D",
        secondaryColor: "#414143",
        trophies: 1,
        captain: "Mohammad Rizwan",
        logo: "/logos/multan-sultans.png"
    },

    {
        shortName: "HK",
        teamName: "Hyderabad Kingsmen",
        primaryColor: "#7B1E3A",
        secondaryColor: "#F58220",
        trophies: 0,
        captain: "Marnus Labuschagne",
        logo: "/logos/hyderabad-kingsmen.png"
    },

    {
        shortName: "RP",
        teamName: "Rawalpindi Pindiz",
        primaryColor: "#F15A24",
        secondaryColor: "#00843D",
        trophies: 0,
        captain: "Mohammad Rizwan",
        logo: "/logos/rawalpindi-pindiz.png"
    }
];

btn.addEventListener('click', function () {
    let num = arr[Math.floor(Math.random() * arr.length)]
    h1.innerHTML = num.shortName
    h2.innerHTML = num.captain
    h3.innerHTML = `Trophies : ${num.trophies}`
    img.src=num.logo
    teamName.innerHTML = num.teamName
    box.style.backgroundColor = num.primaryColor
    main.style.backgroundColor = num.secondaryColor

})