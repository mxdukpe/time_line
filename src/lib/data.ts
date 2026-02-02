export interface TimelineEvent {
    id: string;
    title: string;
    date: string;
    description: string;
    imageUrl: string;
}

export const START_DATE = new Date('2023-02-14T00:00:00'); // Saint Valentin 2023

export const timelineEvents: TimelineEvent[] = [
    {
        id: '1',
        title: 'Notre Première Rencontre',
        date: '14 Février 2023',
        description: "Le moment où nos regards se sont croisés pour la première fois. Un café, des rires, et le début d'une belle histoire.",
        imageUrl: '/images/359A7754-6C30-4BD4-AFBB-623C4365AD0A_1_105_c.jpeg',
    },
    {
        id: '2',
        title: 'Balade au Parc',
        date: '20 Mars 2023',
        description: "Une journée ensoleillée, main dans la main.",
        imageUrl: '/images/4046D2B3-B8E7-415F-8EAB-4D8D7D9E6775_1_105_c.jpeg',
    },
    {
        id: '3',
        title: 'Soirée Cinéma',
        date: '15 Avril 2023',
        description: "Popcorn et film d'horreur, l'excuse parfaite pour se rapprocher.",
        imageUrl: '/images/445D7F11-DDE5-4DD9-A7DD-63954A1E1921_1_105_c.jpeg',
    },
    {
        id: '4',
        title: 'Premier Voyage Ensemble',
        date: '15 Juin 2023',
        description: "Une escapade à Rome. Les rues pavées, la bonne cuisine et des souvenirs inoubliables.",
        imageUrl: '/images/49534F5C-A811-4583-A7C2-EF0A149B623B_1_105_c.jpeg',
    },
    {
        id: '5',
        title: 'Pique-nique à la Plage',
        date: '20 Juillet 2023',
        description: "Le bruit des vagues et un coucher de soleil magnifique.",
        imageUrl: '/images/4EBBB18B-EBEE-4627-B113-55E404C7F39B_1_105_c.jpeg',
    },
    {
        id: '6',
        title: 'Dîner aux Chandelles',
        date: '14 Août 2023',
        description: "Pour fêter nos 6 mois.",
        imageUrl: '/images/56DF530E-FAE1-4944-977A-BF4D0444F7E2_1_105_c.jpeg',
    },
    {
        id: '7',
        title: 'Randonnée en Montagne',
        date: '10 Septembre 2023',
        description: "Un défi relevé ensemble, avec une vue à couper le souffle.",
        imageUrl: '/images/64461EC8-348B-4955-A7D6-35C1E9134836_1_105_c.jpeg',
    },
    {
        id: '8',
        title: 'Halloween',
        date: '31 Octobre 2023',
        description: "Nos costumes étaient ridicules mais on a bien ri.",
        imageUrl: '/images/79F3DB70-4756-4992-8E20-97397B50E24A_1_105_c.jpeg',
    },
    {
        id: '9',
        title: 'Noël en Famille',
        date: '25 Décembre 2023',
        description: "Premières fêtes passées ensemble.",
        imageUrl: '/images/B2E81F03-7D48-4104-99C7-86DD65BB72F8_1_105_c.jpeg',
    },
    {
        id: '10',
        title: 'Nos 1 an',
        date: '14 Février 2024',
        description: "Déjà un an de bonheur, de complicité et de projets à deux.",
        imageUrl: '/images/C54AE640-A717-44F0-8A59-CCE9005CF071_1_105_c.jpeg',
    },
    {
        id: '11',
        title: 'Adoption de Luna 🐱',
        date: '10 Mars 2024',
        description: "La famille s'agrandit avec cette petite boule de poils adorable.",
        imageUrl: '/images/CA297AEE-0AC4-455A-8E61-7C54836F2152_1_105_c.jpeg',
    },
    {
        id: '12',
        title: 'Concert Inoubliable',
        date: '05 Mai 2024',
        description: "Notre groupe préféré en live !",
        imageUrl: '/images/DC2B7D31-813E-4047-8D92-BF30BBD97056_1_105_c.jpeg',
    },
    {
        id: '13',
        title: 'Week-end Spa',
        date: '20 Juin 2024',
        description: "Détente absolue.",
        imageUrl: '/images/E8B273F6-23FE-4D53-B6BF-39F60F4CBB39_1_105_c.jpeg',
    },
    {
        id: '14',
        title: 'Notre Emménagement',
        date: '1 Septembre 2024',
        description: "Un nouveau chez-nous, pour construire notre avenir ensemble au quotidien.",
        imageUrl: '/images/ED7C2156-F0AC-4417-AEBF-154A822080C2_1_105_c.jpeg',
    },
    {
        id: '15',
        title: 'Aujourd\'hui et pour toujours',
        date: 'Aujourd\'hui',
        description: "Chaque jour est une nouvelle page de notre histoire que j'aime écrire avec toi.",
        imageUrl: '/images/F4D15A95-A188-41EB-A8F5-A414F84D9467_1_105_c.jpeg',
    },
];
