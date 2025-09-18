const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', async () => {
    console.log('Client siap!');

    const numbers = [
     '6281234135846',
'6281336895450',
'6283874907033',
'6281359039568',
'6285258011388',
'6283131385375',
'6281237598941',
'6281217217976',
'6281455019185',
'6281332029944',
'6283898703746',
'6283865652999',
'6285731874570',
'6282131805597',
'6282245316221',
'6281249053888',
'6283895134996',
'6285707172768',
'6282332684230',
'6285335280434',
'6281332913645',
'62895603777083',
'6285147701989',
'6282227816776',
'6281216755018',
'6285733019601',
'62895353699339',
'6282141283824',
'6285704058886',
'6281231493263',
'6285336675661',
'6281556508602',
'6285232667732',
    ];
    
    const media = MessageMedia.fromFilePath('img/GKpromo.png');
    const message = `📍 Lokasi Strategis:
Grand Kejayan – Dekat Jalur Utama Malang–Surabaya
PROMO KEMERDEKAAN!🎉

🏦 KPR BTN Syariah – Proses Gampang!
✅ Booking 500rb saja, bisa ajukan KPR
💸 FREE Biaya BPHTB, Balik nama
🔒 Cicilan 1 Juta an flat, tanpa bunga & tanpa riba

🎁 Promo Terbatas sampai Kemerdekaan – 3 unit terakhir!
Jangan sampai kehabisan rumah subsidi harga terjangkau dengan kualitas terbaik.

🔗 Info lengkap di: https://www.wbland.id
📸 Follow IG kami untuk update unit & promo terbaru:
https://www.instagram.com/grand.kejayan`;

    // Fungsi delay pakai Promise
    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    for (const number of numbers) {
        const chatId = number + "@c.us";

        try {
            await client.sendMessage(chatId, media);
            await client.sendMessage(chatId, message);
            console.log(`✅ Pesan terkirim ke ${number}`);
        } catch (err) {
            console.error(`❌ Gagal kirim pesan ke ${number}:`, err);
        }

        // Delay 4 detik sebelum kirim ke nomor berikutnya
        await delay(10000);
    }


    console.log('Selesai kirim pesan ke semua nomor!');
    process.exit();
});

client.initialize();

