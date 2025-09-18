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
'6281358615899',
'62895329337043',
'6287861414680',
'628989112111',
'6285934828013',
'6282230390799',
'6287859713244',
'6289523327747',
'62895607996715',
'6285791213017',
'6283873042484',
'6281333705453',
'6281232304777',
'6281252255195',
'6281322748397',
'62895329058744',
'6281216667489',
'6282257710838',
'6285733249326',
'6283132265567',
'628563609992',
'6281772386447',
'6287865844747',
'6281235095566',
'6282139671688',
'6285792181741',
'6287855013517',
'6288217413577',
'6285930120918',
'6285133196935',
'6287754126156',
'6289667587272',
'628816294277',
'6289682899799',
'6289525444455',
'6285158990560',
'6282334989662',
'6285772129424',
'6285103347775',
'6281255406024',
'6285135079109',
'6285855535899',
'6281333634309',
'6281334334528',
'6285755407441',
'6282244700990',
'6285791509939',
'628113509254',
'6285895576878',
'6285808738748',
'6289505652800',
'6281231635088',
'6281230801189',
'6282245528409',
'62895395167485',
'62895360600149',
'6283807191285',
'6288996441201',
'6281574534651',
'6285755644486',
'6285183106209',
'6281233771476',
'6285183106209',
'6281252713999',
'6282233642465',
'6282131548969',
'6282198511985',
'6281231268085',
'6289669688819',
'6285755541608',
'6281231268085',
'6281390477900',
'6281259203429',
'6282145678580',
'6281333512311',
'6285232484816',
'62895375599200',
'6283849640932',
'62895405992761',
'6282337828695',
'62881038654556',
'6289668578843',
'6282337781234',
'6281227063859',
'6281333445601',
'6285649054430',
'6285816999205',
'6281230311551',
'6282245566831',
'6285236629502',
'6281333445601',
'6282337781234',
'6281227063859',
'6283833723217',
'6281345821042',
'6281299089388',
'6285954309525',
'62881026977466',
'6282257479353',
'6285855539286',


    ];
    
    const media = MessageMedia.fromFilePath('img/gambar.png');
    const message = `RUMAH SUBSIDI TERDEKAT KOTA MALANG – LEMBAH BUNDER REGENCY
READY STOCK 2 UNIT SIAP HUNI!

📍 Lokasi:
Jalan Wisanggeni, arah KUA Wagir – dekat Sukun/Klayatan (Gang 3)
Akses mudah, hanya beberapa menit ke pusat Kota Malang.

📐 Spesifikasi Rumah:

🔲 Tipe 30/60 (6 x 10 meter)
🛏 2 Kamar Tidur
🚿 1 Kamar Mandi
🛋 Ruang Tamu
🍳 Dapur (space 1,5 x 3 m)
🚗 Carport
🌿 Taman depan rumah

🏦 KPR BTN Syariah:

💸 Angsuran mulai 1 Jutaan/bulan

🔒 Cicilan flat sampai lunas (tanpa bunga, tanpa riba)

Info lebih lanjut, bisa kunjungi website kami di:
https://www.wbland.id`;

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

