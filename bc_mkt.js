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
        '6282142522991', // aldo
        '6289613264034', // dahka
        '6289509345838', // izza
        '6281332007282', // Dandi
        '6285881428970', // reni
        '6285700515264', // Dita
        '6285727734270', // Nafis
        '6285785411709', // Yunisa
    ];
    
    const media = MessageMedia.fromFilePath('img/gk_promo.png');
    const message = `Menginformasikan ads nya gimana gaes?? Potensi atau tidak? Oh iya ni nomer baru. di save yap. nanti info2 dari sini`;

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
        await delay(4000);
    }


    console.log('Selesai kirim pesan ke semua nomor!');
    process.exit();
});

client.initialize();

