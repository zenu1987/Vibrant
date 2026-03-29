import { createClient } from '@insforge/sdk';

const PROJECT_CONF = {
    baseUrl: 'https://7ckp3t54.ap-southeast.insforge.app',
    anonKey: 'ik_438ed24d010a8864f489a8b66c7e7f7b',
};

const insforge = createClient(PROJECT_CONF);

const products = [
    {
        name: "Floral Lawn Midi Dress",
        price: 249,
        sale_price: 189,
        is_sale: true,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVE4D4jueXvT5apDyjgM26ZDyrzkNoC2mQDsK8UFU81smKMXRyIX2GRhTF-KPnehU0MdQdlMAoYfszb5tIr6BsZOZQxrYuGJiCTDZMNMYB8qOdm1FiI-ZxGWmtbKE2HM8vSmzCx1K2viHh7DLXrrn2cwXLrY3x8Mts7MXuFSkXWTN5AkUP_KLzg9jphnzfutMnsjST_at0dhkr8R91pQ16dCy1_tCOXRt1DKzhU7ifgwZqPuBCFbFLdcSmTt-aUy89pdM22Vt6PWc",
        category: "Floral Collection",
        description: "Pastel Floral - Floral Lawn Midi Dress for a breezy spring look.",
        size: ["S", "M", "L"],
        color: ["White", "Pink"],
        occasion: "Casual"
    },
    {
        name: "Light Pink Printed Kurti",
        price: 149,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCroLyM78tOtER2KOaca7ztsHOxXriG3x8KqAo4XzAyBP-hpU57WVpRm0K9JkpmCP2zZnej_kGtua8brUYcA7zSrL6bJs4Qa3DvXrsN-iWr-4ocr6AYzNIrWr_3_dDum4r4mvsb0LXxepvjLVhvx8y8L0UItXjopDt_27ZhYdxcpQ8ar4En0pC3rNYW-2TbrQZ1TP7ZOkOlD-jSNyxOk6MOmG58d3LqNci9wS2YgjsqLqo3XiYr3usKkOeoNVSYWp3lLbDtm9rzrkM",
        category: "Floral Collection",
        description: "Luxe Prints - Light Pink Printed Kurti, a fresh addition to your wardrobe.",
        size: ["XS", "S", "M", "L", "XL"],
        color: ["Pink"],
        occasion: "Festive Wear"
    },
    {
        name: "Soft Yellow Floral Set",
        price: 229,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJfzg9HaZ_C6uYbLiIP8_3MIF0N1LxFKSKz0YZiSuZpsGGudgLthlxukyF8ZX4BPcwhXxlBlnijtFrurFhJPb6jNZW3-rXi5Mc7O6Gfe9Rv50hjotp0-FPIR8zfjfq6q5bhlg_mdRyin2QoTn0q0hfUQ0BeqdkokgA8D3VYtBnKN-6aNHaiT25pBK3oQ40uu6sv2MAbZkCDqIcvzJ5WYKJCuGouBayAhvnDZD29am-QnCAqnXLfHEVsrE8_LB5NldQPSmLg0g0aVo",
        category: "Floral Collection",
        description: "Co-ord Set - Soft Yellow Floral Set for a coordinated elegant look.",
        size: ["S", "M", "L"],
        color: ["Yellow"],
        occasion: "Casual"
    },
    {
        name: "Traditional Floral Suit",
        price: 299,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoQKoJkZTLy4lYFGKR9-jOMX3LonHI_oam0bBDFOjChe2GGztYyG3ELUtkdX3fSRIgQZ9kqWi7SAIlopqIW4WEKx0NWUk10PQcH7JSuS83dFVt0FQIu0HeCAD1oL_cr_kS-NQg6oIM2jickxNqpSLVhlmrNmACORwTNQffmNGDbZcUCHBtZNUQHuCRH1_Cdyo5oR2iFzlIqG1a86hoC2vP_E_Fxz44vxJ9ZP2ohJIf8RRfQNU7FkyVEONq0iUvnB4P_kDa_1o2sFI",
        category: "Floral Collection",
        description: "Classic Lawn - Traditional Floral Suit with intricate classic prints.",
        size: ["M", "L", "XL"],
        color: ["Green", "White"],
        occasion: "Festive Wear"
    },
    {
        name: "Small Print Floral Kurta",
        price: 129,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtCtSZtCYXdMfm54ajSPawFatCJcFprcsnlvIhTl4pGJnmLn3PfgQEXld74COhprNJvU5fDer94O_ISR7lhdI915erHmk2s6MCIZBNFqEAkAouArU1DgHhP2ijxxfWvPnI0R94XY_LyiUCQFrRLvO7fKUQIUcwgNf-6IKclLfb2sZLfhTsF3labQidCyAt_qeEWzLOBbWqvCCkFEXtE3Q0PwGsVA0r5jIrJnUhaX8j13dYOBzYO38icBAu8YyH6lc-bO1P8Ls0oc4",
        category: "Floral Collection",
        description: "Everyday Wear - Small Print Floral Kurta for effortless style.",
        size: ["S", "M", "L", "XL"],
        color: ["Pink", "White"],
        occasion: "Casual"
    },
    {
        name: "Pastel Green Floral Maxi",
        price: 259,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUZzaqPhlj2jvaYvPAIQw4RK6Jeofh9POnyEt_izxmoSmk81wGdDXeqFQlZCSwXM-MbYnNtKO_gLAxZHJhH2LfhMe98CioNDo9_lPm-EuDFGApVM7DhtJVuPHKOInC6zbxfz2XPCalIor8k8NOGSGfQPm62skagSk9zzAdgAOkAKc-tWBWno7B_csU9XDpngTCOO1QN1ckTLVHAm6kDs5X5l4FmBBeBpO39ZmRIF1sVHDo1VHsTkViVy01wE0urLMAog3slp518to",
        category: "Floral Collection",
        description: "Maxi Edition - Pastel Green Floral Maxi for a graceful silhouette.",
        size: ["S", "M", "L"],
        color: ["Green"],
        occasion: "Evening Wear"
    },
    {
        name: "Bold Floral Printed Shirt",
        price: 179,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOnASUmWH571RS7xInIZkerkQ2oBiP5iIEcbATVfaiV5tnQo72-2gzjbNJYm6AbLrQZ6LDgTMRF6DZNtqRmPIvw4LxRxck5ux_Z5HfaN02zBQIW9PWHlFNSAX8yqVQXVb85TBgDtkZ3yJC13rNGmkpxFJQGORwDaae4yMXPXkU-DRXuQahKQOwhXdlRR2yFGndMg4_m3AVHczffWDr6q3vAJfwH_CqWohg_mZXt5oy4NGDol77x-3UBztGaIMVIjxYaz2y7spir6E",
        category: "Floral Collection",
        description: "Editorial Pick - Bold Floral Printed Shirt as seen in the lookbook.",
        size: ["S", "M"],
        color: ["Yellow", "Orange"],
        occasion: "Casual"
    },
    {
        name: "Bold Floral Summer Dress",
        price: 199,
        is_sale: false,
        image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ8p41_bIJGjm0WoQK2Y7Becb2PfOMBDsHC0M9-IgHCEgkXyK5ZmIRZnvTC4fIqaa5yN6oQ1t9xQxTkC5MsmNdM9QigVQWIUNQq_Ay_CcY-nNW_2tg6_gc92526UZXxw5B8o75yiGiVqjnvA2MBD7JKuvvskpSYZ3oFfDPtm2lYbW6BPA5rr7YPo3SqgtYRSHdoMssVEs_B3tkIiXvVlO-b-3tkvktDygOx6UTInXahyN2pPmA_TYYNTIbDX4poxvHndhGq-GKPVA",
        category: "Floral Collection",
        description: "Summer Breeze - Bold Floral Summer Dress for vibrant sunny days.",
        size: ["XS", "S", "M", "L"],
        color: ["Pink", "Red"],
        occasion: "Casual"
    }
];

async function seed() {
    console.log("Seeding floral products...");
    const { data, error } = await insforge.database.from('products').insert(products).select();
    if (error) {
        console.error("Error seeding products:", error);
    } else {
        console.log("Successfully seeded 8 products!");
        console.log(data);
    }
}

seed();
