import { writeFileSync } from 'node:fs';
const entries = [
 ['keychain-acrylic','Keychain Acrylic','keychain','Acrylic','Transparan, ringan, personal.','Gantungan kunci acrylic dengan ilustrasi, nama, atau identitas brand pilihanmu.','tag','#02b3cf'],
 ['keychain-rubber','Keychain Rubber','keychain','Rubber','Warna dan bentuk yang berkarakter.','Gantungan kunci rubber untuk desain karakter, logo komunitas, atau merchandise brand.','square','#668d87'],
 ['keychain-enamel','Keychain Enamel','keychain','Enamel','Detail kecil, kesan yang berbeda.','Pilihan keychain enamel untuk logo dan ilustrasi dengan karakter yang lebih tegas.','star','#b39b72'],
 ['patch','Custom Patch','patch','Rubber / tatami / cameleon','Identitas yang bisa dikenakan.','Patch rubber, tatami, dan cameleon untuk melengkapi pakaian, tas, atau identitas komunitas.','square','#789a91'],
 ['patch-velcro','Patch Velcro','patch','Patch dengan velcro','Ganti tampilan, tetap jadi dirimu.','Patch dengan pemasangan velcro. Diskusikan desain, bentuk, dan kebutuhan penggunaannya bersama kami.','square','#647780'],
 ['label-rubber','Label Rubber','label','Rubber','Tanda khas untuk produkmu.','Label rubber custom untuk memberi identitas pada produk dan koleksi brand.','pill','#b38e78'],
 ['coaster','Custom Coaster','coaster','Bahan dikonfirmasi sesuai desain','Tempat untuk jeda sejenak.','Coaster dengan desain personal untuk meja, hadiah, atau kebutuhan merchandise.','flower','#02b3cf'],
 ['magnet','Custom Magnet','magnet','Magnet; detail bahan dikonfirmasi','Kenangan yang tinggal dekat.','Magnet custom untuk ilustrasi, logo, kenang-kenangan, atau koleksi merchandise.','heart','#8e9d89'],
 ['pin','Custom Pin','pin','Rubber / enamel / acrylic','Satu detail untuk tampil beda.','Pin rubber, enamel, dan acrylic untuk dikenakan, dikoleksi, atau dibagikan bersama komunitas.','star','#b39b72'],
];
const type = `export type Category = 'all' | 'keychain' | 'patch' | 'label' | 'coaster' | 'magnet' | 'pin';
export type Product = {
 id: string; name: string; subtitle: string; description: string;
 image: string; alternateImage: string; artwork: string; model: string | null;
 material: string; dimensions: string; colors: string[];
 category: Exclude<Category, 'all'>; customization: string; inquiryText: string;
 accent: string; shape: 'tag' | 'flower' | 'pill' | 'heart' | 'star' | 'square';
};
`;
const products = entries.map(([id,name,category,material,subtitle,description,shape,accent])=>({id,name,category,material,subtitle,description,shape,accent,image:`/products/${id}.svg`,alternateImage:`/products/${id}-back.svg`,artwork:`/products/${id}-face.svg`,model:null,dimensions:'Ukuran disesuaikan dengan desain; konfirmasi saat konsultasi.',colors:[accent,'#f2f4f4','#494949'],customization:'Logo, ilustrasi, tulisan, warna, dan bentuk. Detail produksi dikonfirmasi sesuai desain.',inquiryText:`Halo Kayory.id, saya ingin konsultasi ${name}. Bisa dibantu informasi pilihan bahan dan pemesanannya?`}));
writeFileSync('src/data/products.ts',type+'\nexport const products: Product[] = '+JSON.stringify(products,null,2)+';\n\nexport const categories: { id: Category; label: string }[] = '+JSON.stringify([['all','Semua'],['keychain','Keychain'],['patch','Patch'],['label','Label'],['coaster','Coaster'],['magnet','Magnet'],['pin','Pin']].map(([id,label])=>({id,label})),null,2)+';\n');
for (const p of products) {
 const isKey=p.category==='keychain', round=['coaster','pin','magnet'].includes(p.category);
 const body=round?`<circle cx="240" cy="315" r="133"/>`:`<rect x="88" y="${p.category==='label'?255:190}" width="304" height="${p.category==='label'?120:240}" rx="${p.category==='patch'?30:18}"/>`;
 const ring=isKey?'<g fill="none" stroke="#d2dce0"><circle cx="240" cy="92" r="36" stroke-width="9"/><path d="M240 128v65" stroke-width="9"/><circle cx="240" cy="208" r="8" stroke-width="4"/></g>':'';
 const stitch=p.category==='patch'?'<rect x="99" y="201" width="282" height="218" rx="24" fill="none" stroke="#dbe4df" stroke-opacity=".6" stroke-dasharray="4 5" stroke-width="2"/>':'';
 const emblem=`<text x="240" y="328" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="74" fill="#102326">k.</text><path d="m296 272 5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#edf4ed"/>`;
 for(const back of [false,true]) {
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="600" viewBox="0 0 480 600"><defs><linearGradient id="surface" x2="1" y2="1"><stop stop-color="${p.accent}"/><stop offset="1" stop-color="#172b30"/></linearGradient><filter id="shadow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="10" dy="16" stdDeviation="12" flood-opacity=".28"/></filter></defs>${ring}<g fill="url(#surface)" stroke="${p.accent}" stroke-width="4" filter="url(#shadow)">${body}</g>${stitch}${back?'<text x="240" y="320" text-anchor="middle" fill="#e8eded" font-family="Arial" font-size="16">KAYORY.ID</text>':emblem}<text x="240" y="515" text-anchor="middle" fill="#aeb7b8" font-size="11" letter-spacing="3" font-family="Arial">ILUSTRASI PRODUK</text></svg>`;
 writeFileSync(`public/products/${p.id}${back?'-back':''}.svg`,svg);
 }
 writeFileSync(`public/products/${p.id}-face.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480"><g transform="translate(0 -75)">${emblem}</g></svg>`);
}
