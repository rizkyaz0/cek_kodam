export interface Khodam {
    id: number;
    name: string;
    image: string;
    sound: string;
    description: string;
}

export const khodamPool: Khodam[] = [
    {
        id: 1,
        name: "Wawan Matic",
        image: "/memes/wawan_matic.jpg",
        sound: "/sounds/ih-takotnyee.mp3",
        description:
            "Aura: Pembalap Pantura. Kekuatan: Ahli menikung teman dari belakang. Kelemahan: Kena mental kalau ada razia OSIS.",
    },
    {
        id: 2,
        name: "Supri Gergaji",
        image: "/memes/supri_gergaji.jpg",
        sound: "/sounds/vine-boom.mp3",
        description:
            "Aura: Tukang Potong Rumput. Kekuatan: Bisa memotong jam pelajaran untuk nongkrong di kantin. Kelemahan: Lari terbirit-birit kalau ketemu Guru BK.",
    },
    {
        id: 3,
        name: "Macan Cisewu",
        image: "/memes/macan.jpg",
        sound: "/sounds/perfect-fart.mp3",
        description:
            "Aura: Harimau Kurang Tidur. Kekuatan: Wajah melasnya bisa memanipulasi teman buat bayarin jajan. Kelemahan: Mengaum tidak menakutkan, malah bikin orang kasihan.",
    },
    {
        id: 4,
        name: "Jajang Mercury",
        image: "/memes/Jajang_merkuri.jpg",
        sound: "/sounds/taco-bell-bong-sfx.mp3",
        description:
            "Kekuatan: Kepalanya bisa memantulkan cahaya proyektor kelas sampai guru silau. Kelemahan: Auto pingsan kalau disuruh nyatet materi penuh di papan tulis.",
    },
    {
        id: 5,
        name: "Mamat Pipa",
        image: "/memes/mario.jpg",
        sound: "/sounds/dexter-meme.mp3",
        description:
            "Kekuatan: Paling jago pura-pura kesurupan pas ditagih uang kas sama bendahara. Kelemahan: Matanya langsung juling kalau disuruh buka buku LKS Matematika.",
    },
    {
        id: 6,
        name: "Hanip silat",
        image: "/memes/panda.jpg",
        sound: "/sounds/fahhhhhhhhhhhhhh.mp3",
        description:
            "Kekuatan: Punya jurus angkat tangan pasrah dengan estetik kalau ketahuan nyontek. Kelemahan: Tulangnya gampang keropos kalau kelamaan duduk di kursi kayu kelas.",
    },
];