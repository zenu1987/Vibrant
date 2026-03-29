import { createClient } from '@insforge/sdk';

const PROJECT_CONF = {
    baseUrl: 'https://7ckp3t54.ap-southeast.insforge.app',
    anonKey: 'ik_438ed24d010a8864f489a8b66c7e7f7b',
};

const insforge = createClient(PROJECT_CONF);

async function cleanup() {
    console.log("Cleaning up Luxury Pret and Bridal Couture...");

    // Delete by category
    const { error: error1 } = await insforge.database
        .from('products')
        .delete()
        .in('category', ['Luxury Pret', 'Bridal Couture']);

    if (error1) {
        console.error("Error deleting categories:", error1);
    } else {
        console.log("Deleted products from Luxury Pret and Bridal Couture successfully.");
    }
}

cleanup();
