import { createClient } from '@insforge/sdk';

const PROJECT_CONF = {
    baseUrl: 'https://7ckp3t54.ap-southeast.insforge.app',
    anonKey: 'ik_438ed24d010a8864f489a8b66c7e7f7b',
};

const insforge = createClient(PROJECT_CONF);

async function fixPaths() {
    console.log("Fixing Eid Luxe image paths...");

    const mapping = {
        "Emerald Embroidered Eid Luxe": "/assets/products/eid_luxe_1.png",
        "Pastel Pink Golden Glow": "/assets/products/eid_luxe_2.png",
        "Rich Maroon Threadwork Luxe": "/assets/products/eid_luxe_3.png",
        "Royal Blue Silver Detailed": "/assets/products/eid_luxe_4.png",
        "Soft Peach Floral Festive": "/assets/products/eid_luxe_5.png",
        "Ivory Lace Luxury Gown": "/assets/products/eid_luxe_6.png"
    };

    for (const [name, path] of Object.entries(mapping)) {
        const { error } = await insforge.database
            .from('products')
            .update({ image_url: path })
            .eq('name', name);

        if (error) {
            console.error(`Error updating ${name}:`, error);
        } else {
            console.log(`Updated ${name} successfully.`);
        }
    }
    console.log("Fix complete!");
}

fixPaths();
