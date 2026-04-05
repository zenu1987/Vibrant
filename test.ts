import { createClient } from '@insforge/sdk';

const PROJECT_CONF = {
    baseUrl: 'https://7ckp3t54.ap-southeast.insforge.app',
    anonKey: 'ik_438ed24d010a8864f489a8b66c7e7f7b',
};

const insforge = createClient(PROJECT_CONF);

async function test() {
    const { data, error } = await insforge.database.from('products').select('name, color').limit(10);
    console.log("Error:", error);
    console.log("Data sample:", JSON.stringify(data, null, 2));
}

test();
