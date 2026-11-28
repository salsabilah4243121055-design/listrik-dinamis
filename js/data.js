
/* ELECTRO QUEST — data materi, soal, dan rujukan. */
const REFS = {
  hrw: {
    t: 'b',
    s: 'Halliday dkk. (2018)',
    f: 'Halliday, D., Resnick, R., & Walker, J. (2018). <i>Fundamentals of Physics</i> (11th ed.). Wiley.'
  },
  yf: {
    t: 'b',
    s: 'Young & Freedman (2019)',
    f: 'Young, H. D., & Freedman, R. A. (2019). <i>University Physics with Modern Physics</i> (15th ed.). Pearson.'
  },
  sj: {
    t: 'b',
    s: 'Serway & Jewett (2018)',
    f: 'Serway, R. A., & Jewett, J. W. (2018). <i>Physics for Scientists and Engineers with Modern Physics</i> (10th ed.). Cengage Learning.'
  },
  peb: {
    t: 'j',
    s: 'Pebrianti (2024)',
    f: 'Pebrianti, A. (2024). Evaluasi pemahaman siswa SMA kelas XII terhadap konsep listrik dinamis dengan model pembelajaran kooperatif. <i>Contextual Natural Science Education Journal, 2</i>(3), 110–115.',
    u: 'https://jurnalpasca.unram.ac.id/index.php/cnsej/article/download/1231/866'
  },
  kur: {
    t: 'j',
    s: 'Kurnia dkk. (2022)',
    f: 'Kurnia, M. B., Sukarno, & Sefrinando, B. (2022). Analisis problematika proses pembelajaran listrik dinamis dan solusinya di SMA Negeri 4 Batanghari. <i>Physics and Science Education Journal, 2</i>(3).',
    u: 'https://e-journal.lp2m.uinjambi.ac.id/ojp/index.php/psej/article/download/1663/819/6013'
  },
  cit: {
    t: 'j',
    s: 'Citra dkk. (2021)',
    f: 'Citra, K. A., Nehru, N., Pujaningsih, F. B., & Riantoni, C. (2021). Keterampilan pemecahan masalah siswa pada materi listrik arus searah di masa PJJ. <i>Jurnal Pendidikan Fisika dan Teknologi, 7</i>(2), 75–79.',
    u: 'https://doi.org/10.29303/jpft.v7i2.2663'
  },
  kho: {
    t: 'j',
    s: 'Kholifudin (2021)',
    f: 'Kholifudin, M. Y. (2021). Analisis rangkaian jembatan Wheatstone berbasis simulasi PhET pada pembelajaran fisika di SMA. <i>Jurnal Penelitian Pembelajaran Fisika, 12</i>(2).',
    u: 'https://doi.org/10.26877/jp2f.v12i2.8062'
  }
};

const PHET =
  'https://phet.colorado.edu/in/simulations/circuit-construction-kit-dc';

const MODULES = [

{
  t: 'Arus Listrik',
  ic: '⚡',
  desc: 'Memahami aliran muatan, kuat arus, arah arus, dan satuannya.',

  goals: [
    'Menjelaskan pengertian arus listrik sebagai laju aliran muatan.',
    'Menggunakan persamaan I = Q/t untuk menghitung kuat arus, muatan, atau waktu.',
    'Menjelaskan arah arus konvensional dan arah gerak elektron.'
  ],

  secs: [
    [
      'Pengertian arus listrik',
      'Arus listrik adalah banyaknya muatan listrik yang melewati suatu penampang penghantar setiap satuan waktu. Arus hanya dapat mengalir secara terus-menerus jika terdapat sumber tegangan dan rangkaian tertutup. Besarnya arus menunjukkan seberapa banyak muatan yang mengalir setiap detik.'
    ],
    [
      'Kuat arus dan satuannya',
      'Kuat arus listrik dilambangkan dengan <i>I</i>. Satuan SI-nya adalah ampere (A). Satu ampere berarti satu coulomb muatan melewati penampang penghantar setiap sekon. Muatan listrik dilambangkan <i>Q</i> dan diukur dalam coulomb (C), sedangkan waktu dilambangkan <i>t</i> dan diukur dalam sekon (s).'
    ],
    [
      'Arah arus dan elektron',
      'Arah arus konvensional di luar sumber ditetapkan dari kutub positif menuju kutub negatif. Pada penghantar logam, elektron bergerak dengan arah berlawanan, yaitu dari kutub negatif menuju kutub positif. Perbedaan arah ini penting saat membaca diagram rangkaian.'
    ],
    [
      'Rangkaian tertutup',
      'Arus mengalir ketika jalur rangkaian tertutup sehingga muatan memiliki lintasan lengkap dari sumber dan kembali ke sumber. Ketika sakelar dibuka, jalur terputus dan arus berhenti.'
    ]
  ],

  eq: [
    ['Kuat arus listrik', 'I = Q / t', 'I = kuat arus (A), Q = muatan (C), t = waktu (s)'],
    ['Muatan listrik', 'Q = I × t', 'Gunakan waktu dalam sekon (s)']
  ],

  ex: [
    'Muatan sebesar 24 C mengalir melalui penampang kawat selama 6 sekon. Berapakah kuat arusnya?',
    'Diketahui: Q = 24 C dan t = 6 s. Ditanya: I. Gunakan I = Q/t = 24/6 = <b>4 A</b>. Artinya, setiap sekon terdapat 4 coulomb muatan yang melewati penampang kawat.'
  ],

  mk: [
    'Arus listrik bukanlah muatan yang habis setelah melewati lampu. Muatan tetap mengalir dalam rangkaian; energi listriklah yang dipindahkan ke komponen.',
    'Arah arus konvensional tidak sama dengan arah gerak elektron pada logam.'
  ],

  ap: [
    'Saat sakelar lampu dinyalakan, rangkaian menjadi tertutup sehingga arus dapat mengalir.',
    'Spesifikasi charger 2 A menunjukkan kemampuan arus keluaran nominalnya, bukan jumlah tegangan.'
  ],

  sum: 'Arus listrik adalah laju aliran muatan. I = Q/t. Satuannya ampere (A). Arah arus konvensional berlawanan dengan arah gerak elektron pada logam.',

  rf: [
    ['hrw', 'Bab arus searah'],
    ['yf', 'Bab arus dan hambatan'],
    ['sj', 'Bab arus listrik']
  ]
},

{
  t: 'Beda Potensial & Hambatan',
  ic: '🔋',
  desc: 'Mengenal tegangan sebagai energi per muatan dan hambatan sebagai penghalang arus.',

  goals: [
    'Menjelaskan makna beda potensial listrik.',
    'Mengidentifikasi satuan tegangan dan hambatan.',
    'Menjelaskan peran sumber tegangan dan hambatan dalam rangkaian.'
  ],

  secs: [
    [
      'Beda potensial listrik',
      'Beda potensial atau tegangan adalah perubahan energi potensial listrik per satuan muatan antara dua titik. Sumber tegangan, seperti baterai, memberikan energi kepada muatan sehingga muatan dapat bergerak ketika rangkaian tertutup. Tegangan dilambangkan <i>V</i> dan satuannya volt (V).'
    ],
    [
      'Makna satu volt',
      'Beda potensial sebesar 1 volt berarti setiap 1 coulomb muatan mengalami perubahan energi sebesar 1 joule. Karena itu, tegangan dapat dipahami sebagai energi yang diberikan atau dipindahkan untuk setiap satuan muatan.'
    ],
    [
      'Hambatan listrik',
      'Hambatan listrik adalah ukuran seberapa besar suatu komponen menghambat aliran arus listrik. Hambatan dilambangkan <i>R</i> dan satuannya ohm (Ω). Untuk tegangan yang sama, hambatan yang lebih besar menghasilkan arus yang lebih kecil pada penghantar ohmik.'
    ],
    [
      'Peran komponen dalam rangkaian',
      'Baterai berfungsi sebagai sumber beda potensial, kabel menjadi jalur penghantar, sedangkan resistor atau lampu menjadi komponen yang menggunakan energi listrik dan memiliki hambatan. Semua komponen perlu terhubung dalam lintasan tertutup agar arus mengalir.'
    ]
  ],

  eq: [
    ['Beda potensial', 'V = W / Q', 'V = tegangan (V), W = energi (J), Q = muatan (C)'],
    ['Energi listrik', 'W = V × Q', 'W dalam joule (J)']
  ],

  ex: [
    'Sebuah baterai memindahkan energi sebesar 18 J kepada muatan 3 C. Berapakah beda potensialnya?',
    'Diketahui: W = 18 J dan Q = 3 C. Ditanya: V. Gunakan V = W/Q = 18/3 = <b>6 V</b>. Setiap coulomb muatan memperoleh energi 6 joule.'
  ],

  mk: [
    'Tegangan dan arus bukan besaran yang sama. Tegangan menyatakan energi per muatan, sedangkan arus menyatakan laju aliran muatan.',
    'Hambatan bukan berarti arus selalu berhenti; hambatan membatasi besar arus yang dapat mengalir.'
  ],

  ap: [
    'Baterai 1,5 V dan baterai 9 V memiliki beda potensial berbeda sehingga tidak selalu dapat saling menggantikan pada perangkat yang sama.',
    'Resistor digunakan untuk membatasi arus agar komponen elektronik bekerja pada kondisi yang sesuai.'
  ],

  sum: 'Tegangan adalah energi per satuan muatan (V = W/Q), satuannya volt. Hambatan menyatakan perlawanan terhadap arus, satuannya ohm.',

  rf: [
    ['hrw', 'Bab arus searah'],
    ['yf', 'Bab arus dan hambatan']
  ]
},

{
  t: 'Hukum Ohm',
  ic: '💡',
  desc: 'Menganalisis hubungan tegangan, kuat arus, dan hambatan.',

  goals: [
    'Menjelaskan hubungan V, I, dan R pada penghantar ohmik.',
    'Menggunakan persamaan Hukum Ohm untuk menyelesaikan masalah.',
    'Menganalisis perubahan arus ketika tegangan atau hambatan diubah.'
  ],

  secs: [
    [
      'Pernyataan Hukum Ohm',
      'Pada penghantar ohmik dengan kondisi fisik, terutama suhu, tetap, kuat arus yang mengalir sebanding dengan beda potensial di antara ujung-ujung penghantar. Jika tegangan diperbesar dua kali dan hambatan tetap, kuat arus juga menjadi dua kali.'
    ],
    [
      'Hubungan tegangan, arus, dan hambatan',
      'Hukum Ohm dirumuskan V = I × R. Dari persamaan ini dapat diturunkan I = V/R untuk mencari arus dan R = V/I untuk mencari hambatan. Pastikan satuan yang digunakan konsisten: volt, ampere, dan ohm.'
    ],
    [
      'Membaca hubungan antarbesaran',
      'Pada hambatan tetap, kenaikan tegangan menyebabkan arus meningkat secara sebanding. Pada tegangan tetap, kenaikan hambatan menyebabkan arus menurun. Hubungan ini membantu memprediksi perubahan kondisi rangkaian sebelum melakukan perhitungan.'
    ],
    [
      'Contoh penghantar ohmik',
      'Resistor ideal merupakan contoh komponen yang mendekati perilaku ohmik pada kondisi tertentu. Tidak semua komponen mengikuti Hukum Ohm dengan hambatan konstan; karena itu, pernyataan Hukum Ohm perlu memperhatikan jenis komponen dan kondisi fisiknya.'
    ]
  ],

  eq: [
    ['Hukum Ohm', 'V = I × R', 'V dalam volt (V), I dalam ampere (A), R dalam ohm (Ω)'],
    ['Kuat arus', 'I = V / R', 'Digunakan saat V dan R diketahui'],
    ['Hambatan', 'R = V / I', 'Digunakan saat V dan I diketahui']
  ],

  ex: [
    'Sebuah resistor 6 Ω dihubungkan dengan sumber tegangan 12 V. Berapakah arus yang mengalir?',
    'Diketahui: R = 6 Ω dan V = 12 V. Ditanya: I. Gunakan I = V/R = 12/6 = <b>2 A</b>. Jadi kuat arus yang mengalir adalah 2 ampere.'
  ],

  mk: [
    'Jika tegangan diperbesar, arus tidak selalu meningkat dengan pola yang sama pada semua komponen. Hubungan sebanding berlaku untuk penghantar ohmik pada kondisi fisik tetap.',
    'Jangan tertukar: V = I × R, sedangkan I = V/R. Tentukan besaran yang ditanyakan sebelum memilih bentuk persamaan.'
  ],

  ap: [
    'Resistor pada rangkaian elektronik dipilih agar arus yang mengalir tidak melebihi batas komponen.',
    'Pengaturan tegangan pada catu daya dapat digunakan untuk mengamati perubahan arus pada resistor.'
  ],

  sum: 'Hukum Ohm: V = I × R. Pada R tetap, I sebanding dengan V. Pada V tetap, I berbanding terbalik dengan R.',

  rf: [
    ['hrw', 'Bab arus searah'],
    ['yf', 'Bab arus dan hambatan'],
    ['sj', 'Bab rangkaian arus searah']
  ]
},

{
  t: 'Rangkaian Seri',
  ic: '🔗',
  desc: 'Mempelajari satu jalur arus, arus sama, pembagian tegangan, dan hambatan total.',

  goals: [
    'Mengidentifikasi ciri rangkaian seri.',
    'Menjelaskan hubungan arus dan tegangan pada rangkaian seri.',
    'Menghitung hambatan pengganti rangkaian seri sederhana.'
  ],

  secs: [
    [
      'Pengertian rangkaian seri',
      'Rangkaian seri adalah susunan komponen listrik yang dihubungkan berurutan dalam satu jalur arus. Karena hanya memiliki satu lintasan, muatan yang melewati satu komponen akan melewati komponen lainnya.'
    ],
    [
      'Karakteristik arus',
      'Kuat arus pada setiap komponen rangkaian seri sama besar. Dengan demikian, I total = I1 = I2 = I3. Arus tidak terbagi karena tidak terdapat titik percabangan.'
    ],
    [
      'Karakteristik tegangan',
      'Tegangan sumber terbagi pada komponen-komponen yang disusun seri. Jumlah tegangan pada setiap komponen sama dengan tegangan sumber, yaitu V total = V1 + V2 + V3.'
    ],
    [
      'Hambatan pengganti seri',
      'Hambatan pengganti rangkaian seri diperoleh dengan menjumlahkan semua hambatan. Semakin banyak resistor yang ditambahkan secara seri, semakin besar hambatan totalnya. Jika satu komponen terputus, seluruh rangkaian menjadi terbuka dan arus berhenti.'
    ]
  ],

  eq: [
    ['Hambatan pengganti seri', 'Rs = R1 + R2 + R3 + ...', 'Jumlah seluruh hambatan'],
    ['Arus seri', 'I total = I1 = I2 = I3', 'Arus sama pada setiap komponen'],
    ['Tegangan seri', 'V total = V1 + V2 + V3', 'Tegangan terbagi pada komponen']
  ],

  ex: [
    'Dua resistor 2 Ω dan 4 Ω disusun seri dan dihubungkan dengan sumber 12 V. Tentukan hambatan total dan arus totalnya.',
    'Hambatan total: Rs = 2 + 4 = <b>6 Ω</b>. Arus total: I = V/Rs = 12/6 = <b>2 A</b>. Karena rangkaian seri, arus pada kedua resistor sama, yaitu 2 A.'
  ],

  mk: [
    'Pada rangkaian seri, arus tidak terbagi. Besar arus pada setiap komponen sama.',
    'Tegangan pada setiap resistor tidak harus sama; pembagiannya bergantung pada nilai hambatan masing-masing.'
  ],

  ap: [
    'Rangkaian lampu hias tertentu menggunakan susunan seri sehingga satu lampu putus dapat menyebabkan seluruh rangkaian padam.',
    'Baterai yang disusun seri dapat menghasilkan tegangan total lebih besar.'
  ],

  sum: 'Seri memiliki satu jalur. Arus sama pada setiap komponen, tegangan terbagi, dan Rs = R1 + R2 + ....',

  rf: [
    ['hrw', 'Bab arus searah'],
    ['yf', 'Bab rangkaian arus searah']
  ]
},

{
  t: 'Rangkaian Paralel',
  ic: '🪢',
  desc: 'Mempelajari cabang arus, tegangan sama, dan hambatan pengganti paralel.',

  goals: [
    'Mengidentifikasi ciri rangkaian paralel.',
    'Menjelaskan hubungan arus dan tegangan pada tiap cabang.',
    'Menghitung hambatan pengganti dua resistor paralel.'
  ],

  secs: [
    [
      'Pengertian rangkaian paralel',
      'Rangkaian paralel adalah susunan komponen yang dihubungkan pada pasangan titik yang sama sehingga membentuk lebih dari satu cabang. Arus dari sumber dapat terbagi ke cabang-cabang tersebut.'
    ],
    [
      'Karakteristik tegangan',
      'Tegangan pada setiap cabang paralel sama dengan tegangan sumber. Hal ini karena setiap cabang terhubung pada dua titik yang sama. Jadi, V total = V1 = V2 = V3.'
    ],
    [
      'Karakteristik arus',
      'Arus total yang berasal dari sumber terbagi ke cabang-cabang. Jumlah arus pada seluruh cabang sama dengan arus total, yaitu I total = I1 + I2 + I3. Cabang dengan hambatan lebih kecil dialiri arus lebih besar jika tegangannya sama.'
    ],
    [
      'Hambatan pengganti paralel',
      'Kebalikan hambatan pengganti sama dengan jumlah kebalikan setiap hambatan cabang. Untuk dua resistor, Rp = (R1 × R2)/(R1 + R2). Hambatan pengganti paralel selalu lebih kecil daripada hambatan cabang terkecil untuk resistor bernilai positif. Jika satu cabang terputus, cabang lain masih dapat bekerja.'
    ]
  ],

  eq: [
    ['Hambatan paralel', '1/Rp = 1/R1 + 1/R2 + ...', 'Jumlah kebalikan hambatan cabang'],
    ['Dua resistor paralel', 'Rp = (R1 × R2) / (R1 + R2)', 'Bentuk cepat untuk dua resistor'],
    ['Arus paralel', 'I total = I1 + I2 + I3', 'Arus terbagi ke cabang'],
    ['Tegangan paralel', 'V total = V1 = V2 = V3', 'Tegangan tiap cabang sama']
  ],

  ex: [
    'Dua resistor 6 Ω dan 3 Ω disusun paralel. Tentukan hambatan penggantinya.',
    'Gunakan Rp = (R1 × R2)/(R1 + R2) = (6 × 3)/(6 + 3) = 18/9 = <b>2 Ω</b>. Nilai ini lebih kecil daripada hambatan cabang terkecil, yaitu 3 Ω.'
  ],

  mk: [
    'Pada rangkaian paralel, yang sama pada setiap cabang adalah tegangan, bukan arus.',
    'Menambah cabang paralel tidak memperbesar hambatan total. Sebaliknya, hambatan pengganti menjadi lebih kecil.'
  ],

  ap: [
    'Instalasi listrik rumah menggunakan rangkaian paralel agar setiap peralatan memperoleh tegangan sumber dan dapat dioperasikan secara terpisah.',
    'Stopkontak rumah dibuat sebagai cabang-cabang paralel sehingga penggunaan satu alat tidak harus mematikan alat lainnya.'
  ],

  sum: 'Paralel memiliki beberapa cabang. Tegangan sama pada setiap cabang, arus terbagi, dan hambatan pengganti lebih kecil dari hambatan cabang terkecil.',

  rf: [
    ['hrw', 'Bab arus searah'],
    ['yf', 'Bab rangkaian arus searah']
  ]
},

{
  t: 'Perbandingan & Analisis Rangkaian',
  ic: '🧪',
  desc: 'Membandingkan seri-paralel dan membaca hasil simulasi rangkaian listrik.',

  goals: [
    'Membedakan karakteristik rangkaian seri dan paralel.',
    'Memprediksi keadaan rangkaian ketika salah satu komponen terputus.',
    'Menganalisis hasil pengukuran arus dan tegangan melalui simulasi virtual.'
  ],

  secs: [
    [
      'Membandingkan susunan rangkaian',
      'Rangkaian seri memiliki satu jalur arus, sedangkan rangkaian paralel memiliki lebih dari satu cabang. Pada seri, arus sama dan tegangan terbagi. Pada paralel, tegangan sama dan arus terbagi.'
    ],
    [
      'Membandingkan hambatan pengganti',
      'Pada rangkaian seri, hambatan pengganti merupakan jumlah seluruh hambatan sehingga nilainya lebih besar daripada masing-masing hambatan penyusun. Pada rangkaian paralel, hambatan pengganti lebih kecil daripada hambatan cabang terkecil.'
    ],
    [
      'Jika salah satu komponen terputus',
      'Pada rangkaian seri, satu komponen yang terputus membuat seluruh lintasan terbuka sehingga semua komponen berhenti bekerja. Pada rangkaian paralel, cabang lain masih memiliki lintasan tertutup sehingga dapat tetap bekerja.'
    ],
    [
      'Investigasi dengan simulasi PhET',
      'Gunakan PhET Circuit Construction Kit: DC untuk menyusun rangkaian menggunakan baterai, kabel, resistor atau lampu, sakelar, amperemeter, dan voltmeter. Amati arus dan tegangan pada rangkaian seri, kemudian ulangi pada rangkaian paralel. Catat hasil pengukuran sebelum membuat kesimpulan.'
    ],
    [
      'Langkah analisis hasil pengamatan',
      'Bandingkan arus di setiap komponen seri, tegangan pada setiap resistor paralel, arus total dan arus cabang, serta hambatan pengganti. Kesimpulan harus didasarkan pada data pengamatan dan kesesuaian dengan karakteristik teori.'
    ]
  ],

  eq: [
    ['Perbandingan seri', 'I1 = I2 = ... ; V total = ΣV', 'Arus sama, tegangan terbagi'],
    ['Perbandingan paralel', 'V1 = V2 = ... ; I total = ΣI', 'Tegangan sama, arus terbagi'],
    ['Hambatan seri', 'Rs = R1 + R2 + ...', 'Hambatan total bertambah'],
    ['Hambatan paralel', '1/Rp = Σ(1/Ri)', 'Hambatan total mengecil']
  ],

  ex: [
    'Dua resistor masing-masing 10 Ω dipasang pada sumber 6 V. Bandingkan arus total jika keduanya disusun seri dan paralel.',
    'Seri: Rs = 10 + 10 = 20 Ω, sehingga I = 6/20 = <b>0,3 A</b>. Paralel: Rp = (10 × 10)/(10 + 10) = 5 Ω, sehingga I total = 6/5 = <b>1,2 A</b>. Pada tegangan sumber yang sama, susunan paralel menghasilkan hambatan total lebih kecil dan arus total lebih besar.'
  ],

  mk: [
    'Jangan menyimpulkan hanya dari terang lampu tanpa memperhatikan susunan dan nilai hambatan. Gunakan pengukuran arus dan tegangan untuk mendukung kesimpulan.',
    'Pada rangkaian paralel, arus total merupakan jumlah arus cabang; arus cabang tidak selalu sama jika hambatannya berbeda.'
  ],

  ap: [
    'Rangkaian lampu rumah dibuat paralel agar setiap lampu dapat menyala secara mandiri.',
    'Simulasi virtual membantu menguji prediksi sebelum peserta didik menyusun rangkaian nyata dengan pengawasan guru.'
  ],

  sum: 'Seri: satu jalur, I sama, V terbagi, Rs dijumlahkan. Paralel: banyak cabang, V sama, I terbagi, Rp lebih kecil. Gunakan simulasi dan data pengukuran untuk membuktikan karakteristik tersebut.',

  rf: [
    ['hrw', 'Bab arus searah'],
    ['yf', 'Bab rangkaian arus searah'],
    ['kur'],
    ['peb']
  ]
}

];


/* Bank soal: m = indeks modul, a = pilihan, c = indeks jawaban benar */
const QB = [
  {
    m: 0,
    q: 'Muatan 18 C melewati penampang kawat selama 3 s. Kuat arusnya adalah …',
    a: ['3 A', '6 A', '9 A', '54 A'],
    c: 1,
    why: 'I = Q/t = 18/3 = 6 A.'
  },
  {
    m: 0,
    q: 'Arus listrik konvensional di luar sumber mengalir dari …',
    a: ['kutub negatif ke positif', 'kutub positif ke negatif', 'elektron ke proton', 'hambatan ke baterai'],
    c: 1,
    why: 'Arah arus konvensional ditetapkan dari kutub positif menuju kutub negatif; gerak elektron pada logam berlawanan.'
  },
  {
    m: 0,
    q: 'Arus 2 A mengalir selama 15 s. Muatan yang berpindah adalah …',
    a: ['7,5 C', '13 C', '30 C', '45 C'],
    c: 2,
    why: 'Q = I × t = 2 × 15 = 30 C.'
  },
  {
    m: 1,
    q: 'Energi 20 J diberikan kepada muatan 4 C. Beda potensialnya adalah …',
    a: ['4 V', '5 V', '16 V', '80 V'],
    c: 1,
    why: 'V = W/Q = 20/4 = 5 V.'
  },
  {
    m: 1,
    q: 'Satuan SI untuk hambatan listrik adalah …',
    a: ['ampere', 'volt', 'ohm', 'coulomb'],
    c: 2,
    why: 'Hambatan listrik dilambangkan R dan satuan SI-nya ohm (Ω).'
  },
  {
    m: 1,
    q: 'Komponen yang berfungsi sebagai sumber beda potensial dalam rangkaian sederhana adalah …',
    a: ['resistor', 'baterai', 'sakelar terbuka', 'amperemeter'],
    c: 1,
    why: 'Baterai menyediakan beda potensial yang dapat menggerakkan muatan pada rangkaian tertutup.'
  },
  {
    m: 2,
    q: 'Resistor 4 Ω dihubungkan dengan sumber 12 V. Kuat arus yang mengalir adalah …',
    a: ['2 A', '3 A', '4 A', '48 A'],
    c: 1,
    why: 'I = V/R = 12/4 = 3 A.'
  },
  {
    m: 2,
    q: 'Jika hambatan tetap dan tegangan dibuat dua kali semula, arus menjadi …',
    a: ['setengah semula', 'dua kali semula', 'empat kali semula', 'tetap'],
    c: 1,
    why: 'Menurut V = IR, jika R tetap maka I sebanding dengan V.'
  },
  {
    m: 2,
    q: 'Sebuah resistor dialiri arus 0,5 A dan memiliki hambatan 8 Ω. Tegangannya adalah …',
    a: ['4 V', '8 V', '16 V', '0,0625 V'],
    c: 0,
    why: 'V = I × R = 0,5 × 8 = 4 V.'
  },
  {
    m: 3,
    q: 'Hambatan 3 Ω dan 5 Ω disusun seri. Hambatan penggantinya adalah …',
    a: ['2 Ω', '8 Ω', '15 Ω', '1,875 Ω'],
    c: 1,
    why: 'Rs = 3 + 5 = 8 Ω.'
  },
  {
    m: 3,
    q: 'Pada rangkaian seri, besaran yang sama pada setiap komponen adalah …',
    a: ['tegangan', 'arus', 'daya', 'hambatan'],
    c: 1,
    why: 'Rangkaian seri hanya memiliki satu jalur sehingga arus pada semua komponen sama.'
  },
  {
    m: 3,
    q: 'Dua resistor 2 Ω dan 4 Ω disusun seri pada sumber 12 V. Arus totalnya …',
    a: ['1 A', '2 A', '3 A', '6 A'],
    c: 1,
    why: 'Rs = 2 + 4 = 6 Ω, lalu I = 12/6 = 2 A.'
  },
  {
    m: 4,
    q: 'Resistor 6 Ω dan 3 Ω dipasang paralel. Hambatan penggantinya …',
    a: ['2 Ω', '3 Ω', '6 Ω', '9 Ω'],
    c: 0,
    why: 'Rp = (6 × 3)/(6 + 3) = 18/9 = 2 Ω.'
  },
  {
    m: 4,
    q: 'Pada rangkaian paralel, besaran yang sama pada setiap cabang adalah …',
    a: ['arus', 'tegangan', 'hambatan', 'daya'],
    c: 1,
    why: 'Setiap cabang terhubung pada pasangan titik yang sama, sehingga beda potensialnya sama.'
  },
  {
    m: 4,
    q: 'Arus total pada rangkaian paralel 2 A dan 3 A adalah …',
    a: ['1 A', '2,5 A', '5 A', '6 A'],
    c: 2,
    why: 'I total = I1 + I2 = 2 + 3 = 5 A.'
  },
  {
    m: 5,
    q: 'Jika satu lampu pada rangkaian seri terputus, maka …',
    a: ['lampu lain tetap menyala', 'semua lampu padam', 'arus menjadi dua kali', 'tegangan sumber menjadi nol'],
    c: 1,
    why: 'Satu jalur rangkaian terputus sehingga tidak ada arus yang mengalir pada seluruh rangkaian.'
  },
  {
    m: 5,
    q: 'Mengapa instalasi lampu rumah umumnya disusun paralel?',
    a: ['agar arus semua lampu selalu sama', 'agar satu lampu dapat dimatikan tanpa mematikan lampu lain', 'agar hambatan total selalu sangat besar', 'agar tegangan terbagi sama rata'],
    c: 1,
    why: 'Setiap lampu berada pada cabang sendiri sehingga dapat bekerja secara mandiri.'
  },
  {
    m: 5,
    q: 'Simulasi PhET Circuit Construction Kit: DC dapat digunakan untuk …',
    a: ['mengukur suhu resistor', 'menyusun rangkaian dan mengamati arus serta tegangan', 'mengukur massa baterai', 'mengubah muatan menjadi massa'],
    c: 1,
    why: 'Simulasi menyediakan komponen rangkaian dan alat ukur untuk mengamati arus serta beda potensial.'
  }
];

/* SISTEM LENCANA */
const BADGES = [
  {
    id: 'b1',
    ic: '📖',
    n: 'Langkah Pertama',
    d: 'Selesaikan 1 modul',
    t: u => u.read.length >= 1
  },
  {
    id: 'b2',
    ic: '🎓',
    n: 'Kutu Buku Listrik',
    d: 'Selesaikan semua 6 modul',
    t: u => u.read.length >= 6
  },
  {
    id: 'b3',
    ic: '🎮',
    n: 'Pemain Arena',
    d: 'Mainkan 3 game',
    t: u => u.stats.games >= 3
  },
  {
    id: 'b4',
    ic: '🔥',
    n: 'Api Semangat',
    d: 'Belajar 3 hari beruntun',
    t: u => u.streak >= 3
  },
  {
    id: 'b5',
    ic: '🎯',
    n: 'Sniper Kuis',
    d: '30 jawaban benar',
    t: u => u.stats.right >= 30
  },
  {
    id: 'b6',
    ic: '🚀',
    n: 'Naik Kelas',
    d: 'Capai level 5',
    t: u => Math.floor(u.xp / 100) + 1 >= 5
  },
  {
    id: 'b7',
    ic: '🧩',
    n: 'Perakit Handal',
    d: 'Mainkan Pas-kan Arus dan Rakit Hambatan',
    t: u => u.best.ohm > 0 && u.best.rakit > 0
  },
  {
    id: 'b8',
    ic: '🏆',
    n: 'Electric Master',
    d: 'Skor evaluasi akhir ≥ 9/10',
    t: u => u.evalBest >= 9
  }
];

/* PETA KONSEP TIAP MODUL */
const MAPS = [
  {
    root: 'Arus Listrik',
    br: [
      {
        l: 'merupakan',
        n: 'Aliran muatan',
        c: ['Q dalam coulomb (C)', 'melalui penampang penghantar', 'pada rangkaian tertutup']
      },
      {
        l: 'dinyatakan dengan',
        n: 'Kuat arus (I)',
        c: ['I = Q/t', 'ampere (A)', 'muatan per satuan waktu']
      },
      {
        l: 'memiliki',
        n: 'Arah aliran',
        c: ['arus konvensional: + ke −', 'elektron pada logam: − ke +']
      }
    ]
  },

  {
    root: 'Beda Potensial & Hambatan',
    br: [
      {
        l: 'menyatakan',
        n: 'Beda potensial (V)',
        c: ['V = W/Q', 'volt (V)', 'energi per satuan muatan']
      },
      {
        l: 'menyatakan',
        n: 'Hambatan (R)',
        c: ['ohm (Ω)', 'perlawanan terhadap arus', 'membatasi besar arus']
      },
      {
        l: 'terdapat pada',
        n: 'Komponen rangkaian',
        c: ['baterai sebagai sumber tegangan', 'resistor/lampu sebagai beban', 'kabel sebagai penghantar']
      }
    ]
  },

  {
    root: 'Hukum Ohm',
    br: [
      {
        l: 'menjelaskan hubungan',
        n: 'Tegangan (V)',
        c: ['V = I × R', 'volt (V)']
      },
      {
        l: 'menjelaskan hubungan',
        n: 'Kuat arus (I)',
        c: ['I = V/R', 'ampere (A)']
      },
      {
        l: 'menjelaskan hubungan',
        n: 'Hambatan (R)',
        c: ['R = V/I', 'ohm (Ω)']
      },
      {
        l: 'berlaku pada',
        n: 'Penghantar ohmik',
        c: ['kondisi fisik tetap', 'hubungan V dan I sebanding']
      }
    ]
  },

  {
    root: 'Rangkaian Seri',
    br: [
      {
        l: 'memiliki',
        n: 'Satu jalur',
        c: ['tidak ada percabangan', 'satu komponen putus: semua padam']
      },
      {
        l: 'memiliki',
        n: 'Arus sama',
        c: ['I total = I1 = I2', 'arus tidak terbagi']
      },
      {
        l: 'memiliki',
        n: 'Tegangan terbagi',
        c: ['V total = V1 + V2', 'jumlah hambatan: Rs = R1 + R2']
      }
    ]
  },

  {
    root: 'Rangkaian Paralel',
    br: [
      {
        l: 'memiliki',
        n: 'Beberapa cabang',
        c: ['arus terbagi', 'cabang lain tetap bekerja jika satu cabang putus']
      },
      {
        l: 'memiliki',
        n: 'Tegangan sama',
        c: ['V total = V1 = V2', 'setiap cabang terhubung pada dua titik sama']
      },
      {
        l: 'memiliki',
        n: 'Hambatan pengganti',
        c: ['1/Rp = 1/R1 + 1/R2', 'Rp lebih kecil dari hambatan cabang terkecil']
      }
    ]
  },

  {
    root: 'Analisis Seri dan Paralel',
    br: [
      {
        l: 'dibandingkan dari',
        n: 'Jalur arus',
        c: ['seri: satu jalur', 'paralel: beberapa cabang']
      },
      {
        l: 'dibandingkan dari',
        n: 'Arus dan tegangan',
        c: ['seri: arus sama, tegangan terbagi', 'paralel: tegangan sama, arus terbagi']
      },
      {
        l: 'dibuktikan melalui',
        n: 'Simulasi PhET',
        c: ['susun rangkaian', 'ukur arus dan tegangan', 'catat data dan simpulkan']
      }
    ]
  }
];

/* PETA KONSEP INDUK */
const MASTER = [
  'dijelaskan melalui',
  'dirumuskan dalam',
  'diterapkan pada',
  'dikembangkan menjadi',
  'dibandingkan dan diuji melalui'
];

