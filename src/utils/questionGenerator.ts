export type QuestionLang = 'id' | 'en';

interface GrammarFamily {
  id: string;
  templates: string[];
  slots: string[];
}

const HISTORY_STORAGE_KEY = 'jinxo_question_history';
const MAX_HISTORY_PER_LANG = 140;

const lastFamilyByLang: Record<QuestionLang, string | null> = {
  id: null,
  en: null,
};

const CURATED_QUESTIONS: Record<QuestionLang, string[]> = {
  id: [
    'Benda yang sering hilang di dalam rumah',
    'Hal yang bikin orang langsung tersenyum di pagi hari',
    'Barang yang wajib dibawa saat liburan ke pantai',
    'Alasan klasik orang telat datang ke pertemuan',
    'Makanan yang paling enak disantap saat hujan deras',
    'Benda di dapur yang bunyinya paling berisik',
    'Hal yang sering dibeli padahal sebenarnya tidak butuh',
    'Sesuatu yang punya tombol tapi bukan ponsel',
    'Barang nostalgia dari masa kecil tahun 90-an atau 2000-an',
    'Hal pertama yang dicari orang begitu masuk kamar hotel',
    'Sesuatu yang baunya tercium dari jarak jauh',
    'Benda yang selalu ada di dalam tas kerja atau tas kuliah',
    'Hal yang sering bikin orang lupa waktu',
    'Makanan atau minuman yang sering dibeli di minimarket tengah malam',
    'Benda yang tidak boleh ketinggalan saat mati lampu',
    'Suara yang paling menyebalkan saat ingin tidur',
    'Hadiah ulang tahun paling aman untuk teman dekat',
    'Hal yang sering dilakukan orang sambil menunggu antrean panjang',
    'Benda berbentuk bulat yang sering ditemui setiap hari',
    'Sesuatu yang rasanya dingin tapi bukan es krim',
    'Barang yang selalu menumpuk di laci paling berantakan',
    'Hal yang bikin suasana rapat mendadak canggung',
    'Makanan yang susah dimakan dengan rapi di depan gebetan',
    'Benda yang cuma dipakai setahun sekali',
    'Sesuatu yang berwarna kuning cerah di sekitar kita',
    'Hal yang sering muncul di beranda media sosial akhir pekan',
    'Barang yang paling sering dipinjam teman lalu lupa dikembalikan',
    'Minuman yang cocok diminum siang hari saat cuaca terik',
    'Benda yang butuh baterai untuk menyala',
    'Hal yang dilakukan orang saat baterai HP tinggal dua persen',
    'Makanan yang biasanya ada di acara hajatan atau kondangan',
    'Sesuatu yang empuk dan nyaman dipeluk atau diduduki',
    'Barang yang bikin koper cepat penuh saat packing',
    'Hal yang bikin orang panik mendadak saat mau berangkat',
    'Sesuatu yang punya roda tapi bukan mobil',
    'Menu sarapan yang praktis dibuat kurang dari lima menit',
    'Hal yang identik dengan suasana bulan Ramadan atau Lebaran',
    'Benda yang terbuat dari kaca dan gampang pecah',
    'Sesuatu yang sering muncul di film horor',
    'Hal yang paling sering dikeluhkan orang di hari Senin',
    'Benda yang selalu ada di meja kasir',
    'Camilan yang paling cepat habis saat kumpul bareng teman',
    'Sesuatu yang bisa ditiup',
    'Hal yang bikin tetangga ikut melirik',
    'Barang yang harganya terasa makin mahal dari tahun ke tahun',
    'Sesuatu yang sering ditemukan terselip di sela sofa',
    'Aktivitas santai di hari Minggu tanpa keluar rumah',
    'Benda yang harus diisi ulang secara berkala',
    'Hal yang sering membuat orang bernostalgia ke masa sekolah',
    'Sesuatu yang teksturnya lengket kalau kena tangan',
    'Benda di kamar mandi selain sikat gigi dan sabun',
    'Hal yang sering dilupakan saat baru keluar dari rumah',
    'Makanan pedas yang sering bikin orang ketagihan',
    'Sesuatu yang berkilau dan langsung menarik perhatian',
    'Hal yang identik dengan suasana bioskop',
    'Benda yang bunyinya langsung dikenali tanpa harus melihat',
    'Camilan yang cocok menemani begadang nonton bola atau serial',
    'Sesuatu yang bisa dilipat supaya ringkas disimpan',
    'Hal yang bikin perjalanan jauh terasa cepat',
    'Benda yang selalu dicari kalau rumah sedang dibersihkan',
    'Makanan manis yang sering dijadikan oleh-oleh khas daerah',
    'Sesuatu yang terasa sangat ringan saat dipegang',
    'Hal yang sering bikin orang senyum-senyum sendiri di depan layar',
    'Benda yang sering ada di ruang tunggu dokter',
    'Sesuatu yang mengapung di atas air',
    'Kebiasaan kecil sebelum tidur yang susah dihentikan',
    'Barang yang wajib dicek sebelum mengunci pintu rumah',
    'Sesuatu yang identik dengan warna merah menyala',
    'Hal yang sering bikin obrolan keluarga jadi ramai',
    'Benda yang punya tali atau pengait',
    'Makanan yang paling sering dipesan lewat ojek online',
    'Sesuatu yang rasanya asam tapi menyegarkan',
    'Hal yang biasanya cuma dilakukan saat sedang berlibur',
    'Benda yang permukaannya licin',
    'Sesuatu yang bisa berputar cepat',
    'Hal yang bikin orang betah berlama-lama di kafe',
    'Benda yang sering dipasang di dinding rumah',
    'Camilan renyah yang bunyinya kedengaran satu ruangan',
    'Sesuatu yang muncul setelah hujan reda',
    'Hal yang paling dicari saat musim mudik atau liburan panjang',
  ],
  en: [
    'Small items that constantly go missing at home',
    'Things that instantly brighten someone’s morning',
    'Essentials people pack for a beach trip',
    'Classic excuses for showing up late',
    'Comfort foods made for a heavy rainy evening',
    'Noisiest objects in a busy kitchen',
    'Things people impulse-buy and barely use',
    'Objects with buttons that are not a phone',
    'Nostalgic things from childhood in the 90s or 2000s',
    'First things people check in a hotel room',
    'Things with a scent strong enough to notice across the room',
    'Everyday items tucked inside a work bag or backpack',
    'Activities that make hours fly by without noticing',
    'Snacks people grab on a midnight convenience store run',
    'Things you urgently reach for during a power outage',
    'Annoying sounds when you are trying to fall asleep',
    'Safe birthday gifts for a close friend',
    'Ways people pass time while stuck in a long line',
    'Round things you encounter almost every day',
    'Things that feel freezing cold besides ice cream',
    'Clutter that piles up in the junk drawer',
    'Things that make a meeting suddenly awkward',
    'Messy foods that are hard to eat neatly on a date',
    'Things most households only bring out once a year',
    'Bright yellow things you spot in everyday life',
    'Posts that take over social media feeds on weekends',
    'Items friends borrow and forget to return',
    'Refreshing drinks for a blazing hot afternoon',
    'Household gadgets that run on replaceable batteries',
    'Things people do when their phone hits two percent',
    'Foods you expect to see at a big family celebration',
    'Soft things built for lounging or hugging',
    'Bulky items that eat up suitcase space fast',
    'Last-minute panics right before leaving for a trip',
    'Things on wheels that are not a car',
    'Quick breakfasts you can make in under five minutes',
    'Traditions or sights tied to the holiday season',
    'Fragile glass things you handle with extra care',
    'Tropes or objects straight out of a horror movie',
    'Things people complain about most on Monday mornings',
    'Impulse items placed right beside the checkout counter',
    'Party snacks that disappear within ten minutes',
    'Things you blow air into or onto',
    'Noisy habits or sights that make neighbors peek outside',
    'Everyday things that feel way pricier than they used to',
    'Lost treasures wedged between couch cushions',
    'Cozy Sunday afternoon plans without leaving home',
    'Devices you have to plug in and recharge regularly',
    'Things that trigger instant school-day nostalgia',
    'Sticky substances that cling to your fingers',
    'Bathroom essentials besides a toothbrush and soap',
    'Things you forget the second you step outside the door',
    'Spicy dishes people crave even when they sweat',
    'Shiny objects that catch your eye from afar',
    'Sights, snacks, and sounds of a movie theater',
    'Sounds you recognize immediately without looking',
    'Snacks built for staying up late binge-watching',
    'Things designed to fold up for easy storage',
    'Games or snacks that make a long road trip fly by',
    'Supplies you hunt down during spring cleaning',
    'Sweet treats people bring back as travel souvenirs',
    'Objects surprisingly light when you pick them up',
    'Things on a screen that make people laugh out loud alone',
    'Things you spot in a doctor’s waiting room',
    'Things that naturally float on water',
    'Bedtime habits that are hard to break',
    'Checks people make before locking the front door',
    'Things famous for being bright red',
    'Topics that spark lively debates at family dinner',
    'Everyday objects that come with a strap or hook',
    'Crowd-pleasing meals people order for delivery',
    'Sour foods or drinks that still feel refreshing',
    'Things people only splurge on during vacation',
    'Slippery surfaces or objects you grip carefully',
    'Things that spin around quickly',
    'Reasons people linger for hours in a coffee shop',
    'Things commonly hung on a living room wall',
    'Crunchy snacks loud enough for the whole room to hear',
    'Sights or feelings right after a summer storm clears',
    'Things people scramble for during holiday travel season',
  ],
};

const GRAMMAR_FAMILIES: Record<QuestionLang, GrammarFamily[]> = {
  id: [
    {
      id: 'places',
      templates: [
        'Benda yang biasa ditemukan di {slot}',
        'Hal atau barang yang sering ada di {slot}',
        'Sesuatu yang kemungkinan besar tersimpan di {slot}',
        'Perlengkapan atau barang yang sering terlihat di {slot}',
      ],
      slots: [
        'dalam kulkas',
        'laci dapur',
        'tas sekolah',
        'bagasi atau dasbor mobil',
        'meja belajar atau meja kerja',
        'kamar mandi',
        'kotak P3K',
        'ruang tamu',
        'rak minimarket',
        'area kasir supermarket',
        'koper liburan',
        'tenda saat berkemah',
        'gedung bioskop',
        'ruang tunggu bandara',
        'pasar tradisional pagi hari',
        'ruang kelas',
        'perpustakaan',
        'pusat kebugaran atau gym',
        'warung kopi atau kafe',
        'garasi rumah',
        'halaman belakang rumah',
        'toko alat tulis',
      ],
    },
    {
      id: 'moments',
      templates: [
        'Hal yang langsung dicari atau dilakukan saat {slot}',
        'Benda yang paling menolong ketika {slot}',
        'Kebiasaan orang Indonesia ketika {slot}',
        'Sesuatu yang sering muncul di pikiran saat {slot}',
      ],
      slots: [
        'mati lampu malam hari',
        'terjebak macet panjang',
        'hujan deras turun tiba-tiba',
        'pesawat atau kereta tertunda',
        'bangun kesiangan di hari kerja',
        'susah tidur tengah malam',
        'libur panjang akhir pekan',
        'istirahat makan siang',
        'sedang menunggu antrean panjang',
        'perjalanan darat jarak jauh',
        'listrik atau Wi-Fi mendadak putus',
        'cuaca terasa sangat terik',
        'cuaca mendadak dingin berangin',
        'tanggal tua menjelang gajian',
        'baru menerima gaji atau bonus',
        'pulang kerja dalam keadaan lelah',
        'akhir pekan santai di rumah',
        'tamu datang mendadak ke rumah',
      ],
    },
    {
      id: 'sensory',
      templates: [
        'Benda sehari-hari yang {slot}',
        'Sesuatu di sekitar kita yang {slot}',
        'Hal yang langsung teringat kalau membahas sesuatu yang {slot}',
      ],
      slots: [
        'berbau harum dan menenangkan',
        'baunya tajam atau menyengat',
        'teksturnya renyah saat digigit atau diremas',
        'permukaannya lembut dan empuk',
        'rasanya dingin saat disentuh',
        'gampang pecah atau retak kalau jatuh',
        'suaranya nyaring dan bikin kaget',
        'warnanya mencolok dan terang',
        'berkilau saat kena cahaya',
        'ukurannya kecil tapi berat',
        'terasa lengket kalau dipegang',
        'punya pola garis atau bintik-bintik',
        'bisa melar atau lentur saat ditarik',
        'permukaannya licin dan berair',
        'bisa menyala dalam gelap',
        'terbuat dari kayu alami',
        'terbuat dari logam atau besi',
        'berbentuk kotak atau persegi panjang',
      ],
    },
    {
      id: 'food_moments',
      templates: [
        'Makanan atau minuman yang paling cocok saat {slot}',
        'Menu yang langsung terpikirkan untuk menemani {slot}',
        'Sajian favorit banyak orang ketika {slot}',
      ],
      slots: [
        'sarapan terburu-buru',
        'siang hari yang panas terik',
        'malam hujan yang dingin',
        'nonton film bareng di rumah',
        'piknik di taman atau pantai',
        'pesta ulang tahun bersama teman',
        'begadang menyelesaikan tugas atau kerjaan',
        'badan terasa kurang enak atau masuk angin',
        'nongkrong sore di kafe',
        'kumpul keluarga besar',
        'perjalanan jauh naik kereta atau bus',
        'selesai berolahraga pagi',
        'ngemil di sela jam kerja',
        'makan tengah malam karena lapar',
        'acara bakar-bakaran malam tahun baru',
        'buka puasa bersama',
        'makan siang hemat di akhir bulan',
        'santai sore minum teh atau kopi',
      ],
    },
    {
      id: 'food_toppings',
      templates: [
        'Pelengkap atau topping yang sering ditambahkan ke {slot}',
        'Bahan yang bikin rasa {slot} makin nikmat',
        'Sajian pendamping yang cocok dimakan bareng {slot}',
      ],
      slots: [
        'nasi goreng',
        'mi instan rebus atau goreng',
        'roti bakar atau roti tawar',
        'martabak manis',
        'bubur ayam',
        'bakso atau soto hangat',
        'es krim atau es campur',
        'pizza hangat',
        'burger atau sandwich',
        'kentang goreng',
        'salad buah atau sayur',
        'kopi atau teh susu',
        'pisang goreng',
        'sate atau daging panggang',
        'pancake atau wafel',
        'nasi uduk atau nasi kuning',
        'seblak atau camilan pedas',
        'yogurt atau oatmeal',
      ],
    },
    {
      id: 'social',
      templates: [
        'Topik basa-basi atau hal yang sering terjadi saat {slot}',
        'Sesuatu yang bikin canggung atau seru ketika {slot}',
        'Hal yang biasanya langsung dilakukan orang saat {slot}',
      ],
      slots: [
        'bertemu teman lama yang sudah bertahun-tahun tidak jumpa',
        'hari pertama masuk kerja atau sekolah baru',
        'naik lift berdua dengan tetangga atau kenalan',
        'kumpul arisan atau pertemuan keluarga besar',
        'pertama kali makan malam dengan calon mertua',
        'foto bareng satu geng atau satu kelas',
        'tukar kado di acara akhir tahun',
        'karaoke bareng teman sekantor',
        'datang terlambat ke acara penting',
        'lupa nama orang yang baru menyapa akrab',
        'mencari tempat duduk di acara yang ramai',
        'patungan bayar makan setelah nongkrong',
        'merencanakan liburan bareng di grup chat',
        'nonton konser atau pertandingan ramai-ramai',
        'pindah rumah ke lingkungan baru',
        'kenalan dengan orang baru di sebuah acara',
        'menunggu makanan datang di restoran ramai',
        'ngobrol santai di teras rumah malam hari',
      ],
    },
    {
      id: 'buying',
      templates: [
        'Barang yang sering dibeli orang {slot}',
        'Sesuatu yang masuk keranjang belanja {slot}',
        'Hal yang paling dicari pembeli {slot}',
      ],
      slots: [
        'secara impulsif saat diskon besar',
        'sebagai oleh-oleh khas liburan',
        'di toko buku atau alat tulis',
        'di apotek dekat rumah',
        'saat belanja bulanan di supermarket',
        'tengah malam lewat aplikasi belanja online',
        'sebagai kado pindah rumah atau pernikahan',
        'saat musim hujan mulai datang',
        'sebelum berangkat naik gunung atau camping',
        'menjelang tahun ajaran baru sekolah',
        'di gerai minuman atau jajanan pinggir jalan',
        'saat ingin mendekor ulang kamar tidur',
        'di toko perabot atau perlengkapan rumah',
        'untuk stok camilan di kantor atau kos',
        'menjelang perayaan hari besar',
        'saat mulai rajin berolahraga lagi',
        'untuk merawat hewan peliharaan',
        'di pasar malam atau bazar akhir pekan',
      ],
    },
    {
      id: 'activities',
      templates: [
        'Hobi, permainan, atau olahraga yang {slot}',
        'Aktivitas waktu luang yang {slot}',
        'Kegiatan populer yang {slot}',
      ],
      slots: [
        'bisa dilakukan sendirian di rumah',
        'seru dimainkan ramai-ramai bersama teman',
        'tidak butuh perlengkapan mahal untuk dimulai',
        'dimainkan di dalam ruangan saat hujan',
        'sering dilakukan di luar ruangan saat akhir pekan',
        'paling populer saat sedang liburan',
        'membuat badan berkeringat dalam waktu singkat',
        'membutuhkan kesabaran dan ketelitian tinggi',
        'seru ditonton bareng di stadion atau layar kaca',
        'bisa melatih kreativitas tangan',
        'menggunakan bola atau benda bundar',
        'mengandalkan kerja sama tim',
        'sering jadi tren mendadak di media sosial',
        'cocok dilakukan pagi hari sebelum beraktivitas',
        'dimainkan di atas meja atau papan',
        'menggunakan musik atau irama',
        'sering dilakukan anak-anak sepulang sekolah',
        'bisa menghasilkan karya untuk dipajang',
      ],
    },
    {
      id: 'animals',
      templates: [
        'Hewan yang {slot}',
        'Binatang yang dikenal {slot}',
        'Satwa atau makhluk yang biasanya {slot}',
      ],
      slots: [
        'aktif mencari makan di malam hari',
        'sering terlihat di sekitar perumahan atau kebun',
        'hidup di dalam atau dekat perairan',
        'bergerak sangat lambat',
        'berlari atau terbang sangat cepat',
        'sering muncul sebagai karakter kartun terkenal',
        'memiliki corak garis atau bintik di tubuhnya',
        'dipelihara banyak orang di dalam rumah',
        'hidup di hutan tropis',
        'hidup di daerah kutub atau bersalju',
        'bertubuh sangat kecil tapi sering mencuri perhatian',
        'bertubuh besar dan kuat',
        'punya suara khas yang mudah ditiru',
        'hidup berkelompok dalam kawanan besar',
        'bisa berkamuflase menyesuaikan warna sekitar',
        'memiliki sayap warna-warni',
        'sering ditemui di peternakan atau desa',
        'memiliki cangkang atau sisik pelindung',
      ],
    },
    {
      id: 'professions',
      templates: [
        'Pekerjaan atau profesi yang {slot}',
        'Orang dengan peran kerja yang biasanya {slot}',
      ],
      slots: [
        'memakai seragam khas yang langsung dikenali',
        'sering bekerja shift malam sampai pagi',
        'membawa peralatan kerja khusus di tasnya',
        'bekerja di luar ruangan sepanjang hari',
        'sering bepergian ke luar kota atau luar negeri',
        'tampil di depan banyak penonton atau kamera',
        'berurusan dengan angka, jadwal, atau catatan setiap hari',
        'membantu orang saat kondisi darurat',
        'bekerja di balik layar sebuah acara atau produksi',
        'berhubungan langsung dengan makanan dan dapur',
        'menghabiskan banyak waktu di jalan raya',
        'bekerja bersama anak-anak atau pelajar',
        'merawat tanaman, alam, atau hewan',
        'menciptakan atau memperbaiki benda dengan tangan',
        'bekerja di laboratorium atau ruang steril',
        'sering berbicara di depan umum atau mikrofon',
        'mengenakan helm pelindung atau rompi keselamatan',
        'bekerja di sekitar panggung atau studio musik',
      ],
    },
  ],
  en: [
    {
      id: 'places',
      templates: [
        'Things you usually find inside {slot}',
        'Items commonly kept in {slot}',
        'Things you would expect to see in {slot}',
        'Everyday objects tucked away in {slot}',
      ],
      slots: [
        'a refrigerator',
        'a messy kitchen drawer',
        'a school backpack',
        'a car glovebox or trunk',
        'an office desk',
        'a bathroom cabinet',
        'a first-aid kit',
        'a cozy living room',
        'a convenience store aisle',
        'a supermarket checkout lane',
        'a vacation suitcase',
        'a camping tent',
        'a movie theater',
        'an airport departure lounge',
        'a lively morning farmers market',
        'a classroom',
        'a quiet public library',
        'a gym locker room',
        'a neighborhood coffee shop',
        'a cluttered garage',
        'a backyard shed',
        'a stationery shop',
      ],
    },
    {
      id: 'moments',
      templates: [
        'Things people reach for or do during {slot}',
        'Things that save the day during {slot}',
        'Common habits people have during {slot}',
        'Things that instantly cross your mind during {slot}',
      ],
      slots: [
        'a sudden nighttime power outage',
        'bumper-to-bumper rush hour traffic',
        'a sudden summer downpour',
        'a long flight or train delay',
        'oversleeping on a weekday morning',
        'a sleepless night at 2 a.m.',
        'a long holiday weekend',
        'a busy weekday lunch break',
        'a slow-moving checkout line',
        'a cross-country road trip',
        'an unexpected Wi-Fi outage',
        'a blazing heat wave',
        'a chilly windy evening',
        'the final week before payday',
        'payday weekend',
        'an exhausting commute home',
        'a lazy Sunday morning at home',
        'unexpected guests knocking at the door',
      ],
    },
    {
      id: 'sensory',
      templates: [
        'Everyday things that {slot}',
        'Objects around the house or street that {slot}',
        'Things people picture immediately when asked for something that {slot}',
      ],
      slots: [
        'smell fresh and calming',
        'have a sharp, unmistakable scent',
        'are loud and crunchy',
        'feel plush and cozy',
        'feel freezing cold to the touch',
        'break easily if dropped once',
        'make a sharp, startling sound',
        'come in bright, eye-catching colors',
        'sparkle or shine under light',
        'are small yet surprisingly heavy',
        'leave your fingers sticky',
        'have stripes or polka dots',
        'stretch or bounce back when pulled',
        'have a smooth, slippery surface',
        'glow in the dark',
        'are crafted out of natural wood',
        'are made of solid metal',
        'come shaped like a neat rectangle or box',
      ],
    },
    {
      id: 'food_moments',
      templates: [
        'Foods or drinks people crave for {slot}',
        'Go-to snacks or meals made for {slot}',
        'Comfort treats everyone welcomes during {slot}',
      ],
      slots: [
        'a rushed Monday breakfast',
        'a scorching hot afternoon',
        'a cold, rainy evening indoors',
        'a weekend movie marathon',
        'a sunny park or beach picnic',
        'a lively birthday party',
        'a late-night study or work session',
        'a day spent recovering from a cold',
        'an afternoon coffee-shop catch-up',
        'a huge family reunion dinner',
        'a long train or bus journey',
        'a post-workout refuel',
        'mid-afternoon desk snacking',
        'a midnight kitchen raid',
        'a backyard summer barbecue',
        'a festive holiday potluck',
        'a budget-friendly weeknight dinner',
        'a slow weekend brunch',
      ],
    },
    {
      id: 'food_toppings',
      templates: [
        'Toppings or mix-ins people love adding to {slot}',
        'Extras that make {slot} taste even better',
        'Classic sides or pairings served with {slot}',
      ],
      slots: [
        'a bowl of fried rice',
        'instant ramen noodles',
        'warm morning toast',
        'a stack of pancakes or waffles',
        'a sizzling pizza',
        'a juicy burger or sandwich',
        'a scoop of vanilla ice cream',
        'crispy french fries',
        'a fresh garden salad',
        'a hot cup of coffee or tea',
        'a bowl of breakfast oatmeal',
        'warm tortilla chips or nachos',
        'grilled steak or skewers',
        'a bowl of hot soup',
        'creamy yogurt parfaits',
        'scrambled eggs',
        'hot dogs at a ballpark',
        'baked potatoes',
      ],
    },
    {
      id: 'social',
      templates: [
        'Small-talk topics or moments that come up when {slot}',
        'Things that make things fun or awkward when {slot}',
        'Things people usually do right when {slot}',
      ],
      slots: [
        'bumping into an old friend after years apart',
        'starting your first day at a new job or school',
        'sharing a quiet elevator ride with a neighbor',
        'gathering for a huge family holiday dinner',
        'meeting your partner’s parents for the first time',
        'posing for a big group photo',
        'hosting a holiday gift exchange',
        'singing karaoke with coworkers',
        'walking late into a quiet room',
        'forgetting the name of someone waving at you',
        'hunting for seats in a packed venue',
        'splitting the restaurant bill with a big group',
        'planning a group trip in a busy chat',
        'cheering at a live concert or sports game',
        'moving into a brand-new neighborhood',
        'breaking the ice at a networking mixer',
        'waiting for food at a crowded restaurant',
        'chatting on a porch late at night',
      ],
    },
    {
      id: 'buying',
      templates: [
        'Items people commonly buy {slot}',
        'Things that end up in shopping carts {slot}',
        'Go-to purchases shoppers look for {slot}',
      ],
      slots: [
        'on impulse during a big weekend sale',
        'as travel souvenirs for friends back home',
        'at a bookstore or stationery shop',
        'at a local pharmacy',
        'during a weekly grocery run',
        'online late at night from bed',
        'as housewarming or wedding gifts',
        'right before rainy season hits',
        'before heading out on a camping trip',
        'during back-to-school shopping',
        'from a street food stall or food truck',
        'when redecorating a bedroom',
        'at a hardware or home improvement store',
        'to keep stocked in an office snack drawer',
        'right before a major holiday',
        'when starting a new fitness routine',
        'for pampering a family pet',
        'at a weekend flea market or street fair',
      ],
    },
    {
      id: 'activities',
      templates: [
        'Hobbies, games, or sports that {slot}',
        'Free-time activities that {slot}',
        'Popular pastimes that {slot}',
      ],
      slots: [
        'you can easily enjoy solo at home',
        'are way more fun with a loud group',
        'cost almost nothing to get started',
        'keep everyone busy indoors on rainy days',
        'people love doing outdoors on weekends',
        'everyone tries at least once on vacation',
        'make you break a sweat fast',
        'demand steady hands and patience',
        'draw huge crowds to watch together',
        'spark hands-on creativity',
        'involve a ball or flying disc',
        'rely heavily on teamwork',
        'suddenly go viral on social media',
        'feel refreshing first thing in the morning',
        'are played across a tabletop or board',
        'rely on music or rhythm',
        'kids beg to play after school',
        'leave you with something handmade to display',
      ],
    },
    {
      id: 'animals',
      templates: [
        'Animals famous for {slot}',
        'Creatures commonly associated with {slot}',
        'Animals best known for {slot}',
      ],
      slots: [
        'staying awake and active at night',
        'wandering around suburban backyards or parks',
        'living in or right beside water',
        'moving at a famously slow pace',
        'moving or flying at blinding speed',
        'starring in classic animated cartoons',
        'having bold stripes or spots',
        'making popular household pets',
        'thriving deep in tropical rainforests',
        'surviving in icy polar regions',
        'being tiny yet surprisingly loud or bold',
        'being massive and powerful',
        'having an unmistakable call or sound',
        'traveling in large packs or flocks',
        'blending into their surroundings for camouflage',
        'showing off colorful wings or feathers',
        'living on a bustling farm',
        'carrying a hard protective shell or scales',
      ],
    },
    {
      id: 'professions',
      templates: [
        'Jobs or professions known for {slot}',
        'People in roles associated with {slot}',
      ],
      slots: [
        'wearing an instantly recognizable uniform',
        'working overnight shifts while others sleep',
        'carrying specialized tools in a kit or belt',
        'spending almost all day outdoors',
        'traveling constantly across cities or countries',
        'performing live in front of crowds or cameras',
        'working with numbers, schedules, or ledgers all day',
        'stepping in quickly during emergencies',
        'working behind the scenes of a show or production',
        'working around hot kitchens and fresh ingredients',
        'spending long hours on highways or city streets',
        'teaching or guiding kids and students',
        'caring for plants, parks, or animals',
        'building or fixing things by hand',
        'working inside sterile labs or clinics',
        'speaking regularly into a microphone',
        'wearing hard hats or high-visibility vests',
        'working around recording studios or concert stages',
      ],
    },
  ],
};

function loadHistory(): Record<QuestionLang, string[]> {
  try {
    if (typeof localStorage === 'undefined') {
      return { id: [], en: [] };
    }
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return { id: [], en: [] };
    const parsed = JSON.parse(raw);
    return {
      id: Array.isArray(parsed?.id) ? parsed.id.filter((x: unknown): x is string => typeof x === 'string') : [],
      en: Array.isArray(parsed?.en) ? parsed.en.filter((x: unknown): x is string => typeof x === 'string') : [],
    };
  } catch {
    return { id: [], en: [] };
  }
}

function saveHistory(history: Record<QuestionLang, string[]>): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function drawCandidate(lang: QuestionLang): { text: string; familyId: string } {
  const curatedPool = CURATED_QUESTIONS[lang];
  const families = GRAMMAR_FAMILIES[lang];
  const useCurated = Math.random() < 0.45 && curatedPool.length > 0;

  if (useCurated) {
    return {
      text: pickRandom(curatedPool),
      familyId: 'curated',
    };
  }

  const lastFamily = lastFamilyByLang[lang];
  const eligibleFamilies =
    families.length > 1 && lastFamily
      ? families.filter(f => f.id !== lastFamily)
      : families;

  const family = pickRandom(eligibleFamilies);
  const template = pickRandom(family.templates);
  const slot = pickRandom(family.slots);

  return {
    text: template.replace('{slot}', slot),
    familyId: family.id,
  };
}

export function generateRandomQuestion(lang: QuestionLang, currentQuestion = ''): string {
  const history = loadHistory();
  const langHistory = history[lang];

  let chosen: { text: string; familyId: string } | null = null;

  for (let attempt = 0; attempt < 30; attempt++) {
    const candidate = drawCandidate(lang);
    if (candidate.text !== currentQuestion && !langHistory.includes(candidate.text)) {
      chosen = candidate;
      break;
    }
  }

  if (!chosen) {
    // Pool exhausted in recent history; trim the oldest half and keep rolling without repeating currentQuestion
    history[lang] = langHistory.slice(Math.floor(langHistory.length / 2));
    for (let attempt = 0; attempt < 15; attempt++) {
      const fallback = drawCandidate(lang);
      if (fallback.text !== currentQuestion) {
        chosen = fallback;
        break;
      }
    }
    if (!chosen) {
      chosen = drawCandidate(lang);
    }
  }

  lastFamilyByLang[lang] = chosen.familyId;
  history[lang].push(chosen.text);
  if (history[lang].length > MAX_HISTORY_PER_LANG) {
    history[lang] = history[lang].slice(-MAX_HISTORY_PER_LANG);
  }
  saveHistory(history);

  return chosen.text;
}

/**
 * Translates an existing curated or grammar-generated question to targetLang
 * without rolling a new random question.
 */
export function translateQuestion(question: string, targetLang: QuestionLang): string {
  if (!question) return question;

  const sourceLang: QuestionLang = targetLang === 'id' ? 'en' : 'id';

  const curatedIndex = CURATED_QUESTIONS[sourceLang].indexOf(question);
  if (curatedIndex !== -1) {
    return CURATED_QUESTIONS[targetLang][curatedIndex] ?? question;
  }

  const sourceFamilies = GRAMMAR_FAMILIES[sourceLang];
  const targetFamilies = GRAMMAR_FAMILIES[targetLang];

  for (let f = 0; f < sourceFamilies.length; f++) {
    const sourceFamily = sourceFamilies[f];
    const targetFamily = targetFamilies.find(fam => fam.id === sourceFamily.id) ?? targetFamilies[f];
    if (!targetFamily) continue;

    for (let t = 0; t < sourceFamily.templates.length; t++) {
      const sourceTemplate = sourceFamily.templates[t];
      for (let s = 0; s < sourceFamily.slots.length; s++) {
        if (sourceTemplate.replace('{slot}', sourceFamily.slots[s]) === question) {
          const targetTemplate = targetFamily.templates[t];
          const targetSlot = targetFamily.slots[s];
          if (targetTemplate && targetSlot) {
            return targetTemplate.replace('{slot}', targetSlot);
          }
        }
      }
    }
  }

  return question;
}
