import { createClient } from '@insforge/sdk';

const PROJECT_CONF = {
    baseUrl: 'https://7ckp3t54.ap-southeast.insforge.app',
    anonKey: 'ik_438ed24d010a8864f489a8b66c7e7f7b',
};

const insforge = createClient(PROJECT_CONF);

const products = [
    {
        name: "Modern Pret Yellow Fusion",
        price: 199,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzM8n1pzRN5B3Uj_au1yNYuze1r1H3ujUe4SW2woBPlEIqm1_MLv3ncmXom_CscsQV5FxEpmV0w4ANS_0rMWXA3214YjwwYmfXvaBF_3f2PTTX5C8P1qKE7O2NkhaqTSyxM5U89sS95ok86GxwNW3CTRPtsUyuIPIpV7nUQOQtHizn9qXI_vRuM004MwlsxgxsOwSWF-TNZV27ewENaZ_iIWUcQqS1dvTU7SLzd_MWcJz4P_6Q_S-mj18hbxYIal27cBAd9rUq1aY",
        category: "Modern Pret",
        description: "Fusion Collection - Modern Pret Yellow Fusion for a bold statement.",
        size: ["S", "M", "L"],
        color: ["Yellow"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Pastel Co-ord",
        price: 165,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAt7vEem9q7iQAJgIstvXxQGVz6NAOBfp68nK9nQhPUWjfLrSZFvNWfIRPFXLGH6EKUesOFznefoMy21q_YuuP8MKs3iFsbHp2ypcusp9YhS0UZ7u24uoXmdqraUlMxfthB5Hk7QO_l0asJ5JtfclumK936JVLfSO5d48fJ6oZMbswqQwBRm495Y1TrMijeS32wsHtIVyTJWhmTOgBXas_YlceVxl0yDwtadd0Ie-AepSz4R1SBRvN975VXekXTIeIzwQEZFn8EfBk",
        category: "Modern Pret",
        description: "Co-ord Set - Modern Pret Pastel Co-ord for a synchronized look.",
        size: ["XS", "S", "M", "L"],
        color: ["Pink", "Blue"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Crisp White",
        price: 145,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMhFMHWQvo0-udR8RrfKdUJoi-F0ToFQZ9Ux-L1np1hN3qOZydB4OTlflGVWY6XC4OJHOezP35Ye5097kSWeHRQfqrY84ro8oetxBOw4gbggPftERAvzQbHS16mJhvu6c2J13EGBO3SAWpppkzDZ8qnG0LZXmTRsZT4lR1GYY1OFROLMz2y0FlZvJUiXXpRjAriCDObUIblhiPlmMOyeoA7RYBN7Va1VkeEJTvx2jmTwNKjCukA8-KWqdu_KVxlrlPWwQGShfrboA",
        category: "Modern Pret",
        description: "Minimalist - Modern Pret Crisp White, a clean and classic staple.",
        size: ["S", "M", "L", "XL"],
        color: ["White"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Rose Kurta",
        price: 125,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxjq6IwubddkQH3oF4wRE696JfsKV3thQSYbWm73hfQaII7GeIdaIUKYvCYC5uFnode_3x-wglsDXIQYVCZaFUOiJsLZ52Th0N2NYQy1Dyyq1AjqCT5KWCviyEnBL-HUlc-7np5enqqKSdxcmsWv16252Uu0HG4XklDzmpCuRU7yrp56OJNz-Ln-52jRgeJxK4q3-BLvbZA541-f3G9XeYzGE21BjgHE3ws4BaYeOsqu9L5zpjzfU9ArnzEO6v92nN8t1AB6WGO9o",
        category: "Modern Pret",
        description: "Daily Wear - Modern Pret Rose Kurta for everyday charm.",
        size: ["S", "M", "L"],
        color: ["Pink"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Grey Lounge",
        price: 85,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDb53V-cBWkk0wBDLFsY6wGz2A77BqJowknbVlkIDQrjaQYcZ3YwTNztjGpbRR7tDQP7sW6XKSI0UCkjpkamNXZRLkxsRJfEycH1bbjfvBfJJ9HWhOgIbY1s8TJeF7rQzhtKGQPGdDQ-lVLGCBrd47s1rb20ShZK8i-iLiFJoWMbx_yiqxo13lFXlLsYZ8wj6ibL7bW8RNxvbrniGqEgyfN_0mtBCPu0psdvsH8DfeGZVDY0b_eFkJvZHpi6TFxBPBZfvAcJs7D4ao",
        category: "Modern Pret",
        description: "Lounge Edition - Modern Pret Grey Lounge, the ultimate comfort.",
        size: ["S", "M", "L", "XL"],
        color: ["Grey"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Azure Shirt",
        price: 155,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCYJUI-tpnbw9IVUZbRDB96Cr3QVrDqSLL_SX0j2hfW0FL6Uz5z883UuwP4uvQS5s6VOl6dEDXNh6fU2z1iQbIDDxs5NWZwBt2bTECoJJ0qiLzeZYP4jinig2dk0xwTNPQ8sC391RFdAOK8nW-RwiAmb-kWH2xgxYy2MT-_5qfSjHXaiMYLtvR7ZnAIppoCY_Dz_8GxWEzeEGY-heRfiEuC_mvbKkDhWuH4v4LXvToqL41yr003hD5KZ_vwcJb8YtMK5jb7HBW31Q",
        category: "Modern Pret",
        description: "Classic Cut - Modern Pret Azure Shirt for a sharp silhouette.",
        size: ["S", "M", "L"],
        color: ["Blue"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Mint Set",
        price: 175,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCggyUMaVCNMz2ppGZB6DqpZKaRIwuq7UVduSw7hG3hazvJfbM_DEdSZ9Q1mEJbvGQ6xKDlEc3Yh9ThFe5tPw4YVhVpBVutmHOvEOtujOboNv-fqUxWprt9kMSnGL_xJSw-ElryO4_qd0m4ehcsq9fpUA4qhqwzQYPivrg0R4KhHpGI_8_x_goWiH7so73w4h3j6SLCE69nWkIDZkpecSausdwNXuIhO5qDZqt3M_gB9L05A957DU6DicaRcUeiMImmwHFabk_9kE8",
        category: "Modern Pret",
        description: "Pastel Collection - Modern Pret Mint Set for a refreshing look.",
        size: ["XS", "S", "M", "L"],
        color: ["Green"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Sand Minimal",
        price: 135,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZR9539LS9AnS52Gvl8ba37mFEyWVNWS6kBwZbZk5aSNuxNuSeoQ1gQcNqiBHsE36tZrMztkbXntcc6LR2AE-LlgU7M88W1aeFmv_qii0EpMvGi6Cm6881cQa8QpXnZdLlUfO3IDHPhtgNHILLm-c8zZDSgD_qSOla915uktyp3PADgHyo2Yo6WHCMXtVppaBWUGmA2tIAoTogHKjipWU-e94JjGxd1hFINColjnTffHvH2vFpHtH1-lJBWDXd3aTmR8kBgiOfFwk",
        category: "Modern Pret",
        description: "Neutral Tone - Modern Pret Sand Minimal, elegantly understated.",
        size: ["S", "M", "L", "XL"],
        color: ["Beige", "Sand"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Lavender Bloom",
        price: 185,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4GnfkGio3i3O1lvcSpluutZyJ1TiZVVI5mlhypER_MaKPW5lwEicYDCRGnMHHumzwM-MCDy2TcSmcJTv_YDjbbpsXYH7jVnt9ytLWN4r_OAmze1hmKEXCNKrDgt9Hz1p4n0MaUYxm7Q90-oHOtbajRlHT6lOvSMKITka9oo4AR2BRZ8YR24fqA4hs4qbG5PhuCYs_ak32MRwfCpI-xeHeqPl4vU3mNPMrhyMGkV5xhE4yd6Kf5PN8aiLWU2a-MhtiyI8QP-podko",
        category: "Modern Pret",
        description: "Spring Special - Modern Pret Lavender Bloom for a vibrant seasonal touch.",
        size: ["S", "M", "L"],
        color: ["Lavender", "Purple"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Coral Tunic",
        price: 149,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAeI2Yv21vyOGtskqJU9pG1NM39-MZkP722tpu0XZ54tlpSvQMy81-H1wMQ0lO3-hYb_74FlRElFygLFDz_7wiHD1sQOHsYO4-xgJO5R_ury-Cl3nSzeZbkcNf0WXUyBxpCw2PLQesGxXgXBm9z_vQeNZTbfBwJ5oU-7LYgBjnp8yYZoECThye0ho_EoOu_hDodas-3nr6qhlQAvYU9hYOvn8-5k6V5bRqjq9iy1_BEAVS0SKHTaTyUzL42FOoSQFdbhTfoCQlJy0",
        category: "Modern Pret",
        description: "Vibrant Pret - Modern Pret Coral Tunic for a pop of color.",
        size: ["S", "M", "L", "XL"],
        color: ["Coral", "Red"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Teal Contemporary",
        price: 129,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCa2k35oXdnH9qJTk5epAdwN4fc7V6bpQs-w2UTQ2G4nLPoM9iN4X7TQ2UhZEVHjcJWBD9ggUNybBcd99Ma-51317ex4aW8hf1BIc6KzKI9Z3Z_fHhzIxb0bbs_m2VKVtjkfv2rUBWS_pyRpqKQZmBUgqj3rrM_pu5S35MwD1Lg5QIU7HtHMtmQ_sxmaCOjGTGO0YHrhzrEKAo9dAQ2XeqQu_-wBL1uffHoomQo2KP4IaoF4WcIsn90eDBYOjKCpciRl2amwRffPqc",
        category: "Modern Pret",
        description: "Modern Look - Modern Pret Teal Contemporary for a fresh vibe.",
        size: ["S", "M", "L"],
        color: ["Teal"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Powder Pink Wide",
        price: 199,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6IZ1WSwAHJCTSeMoPUbXQKD8DtwL9kL2mrnXOrXqepI9zdLRw-Woxz9Lk5NuvIpTqlgOn3u1Vqv4ZttRSikb6cijbzMufbHPZxVUVNCkTSWaaS-IDPsRi7FGpmlgHRX43SnaXRwr3T7Buk9ynuRI-XH652gACzL-y3o8vAfnQjYXpaxPio-4RO1K2HFwAd259zZTs8lDViNTmT3uNzJnYdqH1l-ZL2JtqTZwpUAKkYIOTQYMRCptcwEqrpo_fTC_Kj1hCDlVpqPE",
        category: "Modern Pret",
        description: "Relaxed Fit - Modern Pret Powder Pink Wide for a laid-back look.",
        size: ["S", "M", "L", "XL"],
        color: ["Pink"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Pastel Green",
        price: 115,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7CV14EzrDQ8iQ8uUDKxsa1uSmg2PUWI_R23_sRBAYbrukUBUM9-SuB0uoQyeBMtr2D069SFkkp8aDqcJjZsMwbdLSPe4q1B9pfIBCnXRfQeczC6Js0Z29ny0Kxka8swwZB2e9KMWyNPA_nZ-838llx0k63vVR-75kG2HrqSaOzomEvBY80cug1qvWdMgUoOcPOGD37HQbTk9N5Gj3HMBsbe1K42Vx4DPenP87sPepRM5piv_adpo_P-YhODZNKVbGgJAmw1sKmAc",
        category: "Modern Pret",
        description: "Essential - Modern Pret Pastel Green, a daily essential.",
        size: ["S", "M", "L"],
        color: ["Green"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Beige Co-ord",
        price: 95,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvc1Co5_M3pLNOCCi05kLdXyUaNRziH2BhVPxC6Bub1GQkCtePj_Qt2S2k0FOWjqMCYjHOM6b2n_2vTSvKxv9MNH7os6so9btUYTusf56AOa_CNZ2HRIiAguNsyqAk22XhSPETjXtt-qu-G85ypweV88JGJaMU97G6Ur3cOEtGNHdwNXPMr5xi30hXbRRVotd103y-7F5mS5mfDjBWXEUbPqYT95k13_urt51Vxtc1a-xuLH6Nk7-g--2Oenkm4pj_eNbOoAYnCgY",
        category: "Modern Pret",
        description: "Daily Staples - Modern Pret Beige Co-ord for versatile styling.",
        size: ["XS", "S", "M", "L"],
        color: ["Beige"],
        occasion: "Casual"
    },
    {
        name: "Modern Pret Sunny Tunic",
        price: 159,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCSpcaZ54OTFQHlfjjCGtQf_oVRiBewN0hpwUcCYUZTXlSlcQmNA1Cx2pazGwvdKxai-kSOoKXNz6HNVDqVNWcN0babaYnR5vWy6oQKY5VPVOwfd3aNAtJ_oOWFnrg0D-Q6Zgf1igfNhoxYQNrk95FbwhLMqh5Ogvmut4K4CMLXfnZzVowaONVe7z2rGTH8DtjHTamdhRSTlmiig4w2jbJsyMJl_YkbR3qTAeDC5caiAkhBPwwRxJSmhhB3h3xCo3wegBZ5rCboqb0",
        category: "Modern Pret",
        description: "Holiday Wear - Modern Pret Sunny Tunic for a summer vacation getaway.",
        size: ["S", "M", "L"],
        color: ["Yellow"],
        occasion: "Holiday Wear"
    }
];

async function seed() {
    console.log("Seeding Modern Pret products...");
    const { data, error } = await insforge.database.from('products').insert(products).select();
    if (error) {
        console.error("Error seeding Modern Pret:", error);
    } else {
        console.log("Successfully seeded 15 Modern Pret products!");
        console.log(data);
    }
}

seed();
