import { createClient } from '@insforge/sdk';

const PROJECT_CONF = {
    baseUrl: 'https://7ckp3t54.ap-southeast.insforge.app',
    anonKey: 'ik_438ed24d010a8864f489a8b66c7e7f7b',
};

const insforge = createClient(PROJECT_CONF);

const products = [
    {
        name: "Emerald Embroidered Eid Luxe",
        price: 349,
        is_sale: false,
        image_url: "/Users/senhor/.gemini/antigravity/brain/c905264d-8e2e-4a47-976c-1c7e70434e66/eid_luxe_1_1774772270806.png",
        category: "Eid Luxe",
        description: "Deep emerald embroidered Eid luxury outfit with flowing dupatta, premium festive catalog style.",
        size: ["S", "M", "L"],
        color: ["Emerald", "Green"],
        occasion: "Festive"
    },
    {
        name: "Pastel Pink Golden Glow",
        price: 299,
        is_sale: false,
        image_url: "/Users/senhor/.gemini/antigravity/brain/c905264d-8e2e-4a47-976c-1c7e70434e66/eid_luxe_2_1774772290626.png",
        category: "Eid Luxe",
        description: "Pastel pink luxury Eid outfit with golden embroidery and chiffon dupatta.",
        size: ["XS", "S", "M", "L"],
        color: ["Pink"],
        occasion: "Festive"
    },
    {
        name: "Rich Maroon Threadwork Luxe",
        price: 325,
        is_sale: false,
        image_url: "/Users/senhor/.gemini/antigravity/brain/c905264d-8e2e-4a47-976c-1c7e70434e66/eid_luxe_3_1774772305195.png",
        category: "Eid Luxe",
        description: "Rich maroon Eid outfit with intricate threadwork and matching dupatta.",
        size: ["S", "M", "L", "XL"],
        color: ["Maroon"],
        occasion: "Festive"
    },
    {
        name: "Royal Blue Silver Detailed",
        price: 315,
        is_sale: false,
        image_url: "/Users/senhor/.gemini/antigravity/brain/c905264d-8e2e-4a47-976c-1c7e70434e66/eid_luxe_4_1774772342364.png",
        category: "Eid Luxe",
        description: "Royal blue embroidered Eid dress with delicate silver detailing and dupatta.",
        size: ["S", "M", "L"],
        color: ["Blue"],
        occasion: "Festive"
    },
    {
        name: "Soft Peach Floral Festive",
        price: 285,
        is_sale: false,
        image_url: "/Users/senhor/.gemini/antigravity/brain/c905264d-8e2e-4a47-976c-1c7e70434e66/eid_luxe_5_1774772366247.png",
        category: "Eid Luxe",
        description: "Soft peach Eid outfit with floral embroidery and light dupatta.",
        size: ["XS", "S", "M", "L"],
        color: ["Peach"],
        occasion: "Festive"
    },
    {
        name: "Ivory Lace Luxury Gown",
        price: 399,
        is_sale: false,
        image_url: "/Users/senhor/.gemini/antigravity/brain/c905264d-8e2e-4a47-976c-1c7e70434e66/eid_luxe_6_1774772389102.png",
        category: "Eid Luxe",
        description: "Ivory luxury Eid gown with lace embroidery and matching dupatta.",
        size: ["S", "M", "L"],
        color: ["Ivory", "White"],
        occasion: "Festive"
    }
];

async function seed() {
    console.log("Seeding first 6 Eid Luxe products...");
    const { data, error } = await insforge.database.from('products').insert(products).select();
    if (error) {
        console.error("Error seeding Eid Luxe:", error);
    } else {
        console.log("Successfully seeded 6 Eid Luxe products!");
        console.log(data);
    }
}

seed();
