// Preserve generated masters; prepare responsive encodings and verified public-source portraits.
import {mkdir,writeFile,copyFile} from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
const root=process.cwd(),images=path.join(root,"public/images");
const generated="C:/Users/JclinchSunny/.codex/generated_images/01a11072-effb-7890-ae7f-e28da8437b0c";
await mkdir(path.join(root,"fonts"),{recursive:true});await mkdir(path.join(root,"public/social"),{recursive:true});
const originals={"zebra-yellow":"exec-a8794e7c-1751-4092-a0af-cfcf0f0c1d9b.png","banking-detail":"exec-8bb44ca4-5da2-4bc0-940a-69b8ea24bd67.png"};
for(const [name,file] of Object.entries(originals))await copyFile(path.join(generated,file),path.join(images,`${name}.png`));
const phone=await sharp(path.join(images,"hero-phone.png")).trim().png().toBuffer();
await sharp(phone).resize({width:800}).webp({quality:92,alphaQuality:100}).toFile(path.join(images,"hero-phone.webp"));
await sharp(phone).resize({width:400}).webp({quality:92,alphaQuality:100}).toFile(path.join(images,"hero-phone-400.webp"));
await sharp(path.join(images,"zebra-yellow.png")).trim().resize(512,512,{fit:"inside"}).png().toFile(path.join(images,"zebra-yellow-512.png"));
const leaders=[
 ["mohammed-santuraki","https://i0.wp.com/zebrawallet.org/wp-content/uploads/2025/08/CCCOO-1.png?fit=1056%2C873&ssl=1"],
 ["abdulmumin-ibrahim","https://i0.wp.com/zebrawallet.org/wp-content/uploads/2025/07/EDT3-1.jpg?fit=1056%2C873&ssl=1"],
 ["isa-aliyushata","https://i0.wp.com/zebrawallet.org/wp-content/uploads/2025/07/CEO1.png?fit=1056%2C873&ssl=1"],
 ["andrew-edoja","https://i0.wp.com/zebrawallet.org/wp-content/uploads/2025/07/CCCOO.png?fit=1056%2C873&ssl=1"]
];
async function download(url){const r=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw new Error(`Asset source returned ${r.status}`);return Buffer.from(await r.arrayBuffer());}
for(const [name,url] of leaders){const source=await download(url);await sharp(source).resize({width:900,withoutEnlargement:true}).webp({quality:87}).toFile(path.join(images,`${name}.webp`));await sharp(source).resize({width:450,withoutEnlargement:true}).webp({quality:87}).toFile(path.join(images,`${name}-450.webp`));}
for(const name of ["banking-detail","merchant","inclusion"]){for(const width of [768,1440])await sharp(path.join(images,`${name}.png`)).resize({width,withoutEnlargement:true}).webp({quality:88}).toFile(path.join(images,`${name}-${width}.webp`));await sharp(path.join(images,`${name}.png`)).resize({width:1848,withoutEnlargement:true}).webp({quality:90}).toFile(path.join(images,`${name}.webp`));}
const css=await (await fetch("https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap",{headers:{"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"},signal:AbortSignal.timeout(20000)})).text();
const latin=css.split("/* latin */").at(-1);const fontUrl=latin?.match(/url\((https:[^)]+)\)/)?.[1];if(!fontUrl?.endsWith(".woff2"))throw new Error("Latin font source was not found");
await writeFile(path.join(root,"fonts/manrope-latin.woff2"),await download(fontUrl));await writeFile(path.join(root,"fonts/OFL.txt"),await download("https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/OFL.txt"));
// Isolate the authentic icon from the downloaded logo's native transparent margins.
const logo=await sharp(path.join(images,"logo-source.png")).trim().png().toBuffer();const meta=await sharp(logo).metadata();
const icon=await sharp(logo).extract({left:0,top:0,width:Math.round(meta.height),height:meta.height}).resize(192,192).png().toBuffer();
await writeFile(path.join(images,"brand-icon.png"),icon);await sharp(icon).resize(32).png().toFile(path.join(root,"public/icon-32.png"));await sharp(icon).resize(180).png().toFile(path.join(root,"public/apple-touch-icon.png"));
const favicon=await sharp(icon).resize(32).png().toBuffer();const header=Buffer.alloc(22);header.writeUInt16LE(1,2);header.writeUInt16LE(1,4);header[6]=32;header[7]=32;header.writeUInt16LE(1,10);header.writeUInt16LE(32,12);header.writeUInt32LE(favicon.length,14);header.writeUInt32LE(22,18);await writeFile(path.join(root,"public/favicon.ico"),Buffer.concat([header,favicon]));
const plate=await sharp(path.join(images,"hero-phone.webp")).resize({height:550}).toBuffer();const plateMeta=await sharp(plate).metadata();
const svg=Buffer.from('<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#101711"/><text x="60" y="106" font-family="sans-serif" font-size="32" fill="#f5f4ec" font-weight="700">ZebraWallet</text><text x="60" y="285" font-family="sans-serif" font-size="72" fill="#f5f4ec" font-weight="700">Your money.</text><text x="60" y="375" font-family="sans-serif" font-size="72" fill="#ffd13d" font-weight="700">Within reach.</text><text x="60" y="465" font-family="sans-serif" font-size="24" fill="#d0d5ca">Feature-phone banking. No mobile data needed.</text><text x="60" y="575" font-family="sans-serif" font-size="18" fill="#d0d5ca">zebrawallet.org</text></svg>');
await sharp(svg).composite([{input:plate,left:1200-plateMeta.width-30,top:70}]).jpeg({quality:92}).toFile(path.join(root,"public/social/zebrawallet-og.jpg"));
await writeFile(path.join(root,"content/asset-sources.json"),JSON.stringify({captured:"2026-10-06",leaders,font:{css:"https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap",fontUrl,license:"SIL Open Font License 1.1",licenseFile:"fonts/OFL.txt"},logo:"https://zebrawallet.org/wp-content/uploads/2025/07/Zebra-Wallet-Logo_H-200-x-W-354-dark.png",generated:originals,variants:"WebP encoding and resolution variants only; generated masters retained."},null,2));
console.log("Prepared responsive image variants, authentic portraits, licensed local font, favicon variants and sharing artwork.");
