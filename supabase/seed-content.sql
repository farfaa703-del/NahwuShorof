-- Jalankan file ini di Supabase > SQL Editor setelah schema.sql.
-- Memperbarui contoh Sharaf dan menambahkan variasi materi Nahwu/Sharaf.
-- Semua teks Arab ditulis langsung dalam UTF-8.

update public.lessons
set content = '[
 {"heading":"Pengertian Wazan","body":"Wazan adalah pola atau ukuran yang digunakan untuk membandingkan susunan huruf suatu kata. Pola dasar yang sering dipakai sebagai contoh adalah فَعَلَ.","arabic":"فَعَلَ"},
 {"heading":"Pengertian Mauzun","body":"Mauzun adalah kata yang dicocokkan dengan pola wazan. Huruf ف pada wazan mewakili huruf pertama kata, ع mewakili huruf kedua, dan ل mewakili huruf ketiga.","arabic":"الْوَزْنُ: فَعَلَ  |  الْمَوْزُونُ: كَتَبَ"},
 {"heading":"Contoh mencocokkan","body":"Kata كَتَبَ mengikuti pola فَعَلَ: ك (huruf pertama) sesuai ف, ت (huruf kedua) sesuai ع, dan ب (huruf ketiga) sesuai ل. Contoh lain yang mengikuti pola فَعَلَ ialah نَصَرَ dan فَتَحَ.","arabic":"فَعَلَ ← كَتَبَ ، نَصَرَ ، فَتَحَ"},
 {"heading":"Pola lain","body":"Tidak semua fi''il mengikuti harakat pola yang sama. Contoh pola فَعِلَ dapat dicocokkan dengan عَلِمَ, sedangkan فَعُلَ dapat dicocokkan dengan حَسُنَ.","arabic":"فَعِلَ ← عَلِمَ   |   فَعُلَ ← حَسُنَ"}
]'::jsonb,
summary = 'Memahami pola wazan dan cara mencocokkan mauzun dengan contoh berharakat.',
published = true
where slug = 'wazan-dan-mauzun';

update public.lessons
set content = '[
 {"heading":"Fi''il Madhi","body":"Fi''il madhi menunjukkan pekerjaan yang telah terjadi. Contoh dari akar ك ت ب adalah كَتَبَ yang berarti telah menulis.","arabic":"كَتَبَ"},
 {"heading":"Fi''il Mudhari''","body":"Fi''il mudhari'' menunjukkan pekerjaan yang sedang atau akan terjadi. Contohnya يَكْتُبُ yang berarti sedang atau akan menulis.","arabic":"يَكْتُبُ"},
 {"heading":"Fi''il Amr","body":"Fi''il amr digunakan untuk menyatakan perintah. Contohnya اُكْتُبْ yang berarti tulislah.","arabic":"اُكْتُبْ"},
 {"heading":"Rangkaian contoh","body":"Ketiga bentuk berikut berasal dari akar kata yang sama, yaitu ك ت ب. Perubahan bentuknya berkaitan dengan waktu atau fungsi kata kerja.","arabic":"كَتَبَ  —  يَكْتُبُ  —  اُكْتُبْ","translation":"Telah menulis — sedang/akan menulis — tulislah"}
]'::jsonb,
summary = 'Membedakan fi''il madhi, mudhari'', dan amr melalui satu contoh kata yang sama.',
published = true
where slug = 'fiil-madhi-mudhari-amr';

-- Pastikan contoh Arab pada kuis Sharaf awal tersimpan sebagai UTF-8 yang benar.
update public.quizzes q
set questions = '[
 {"question":"Manakah yang merupakan contoh wazan?","options":["فَعَلَ","كَتَبَ","نَصَرَ","مَكْتُوبٌ"],"answer":0,"explanation":"فَعَلَ adalah pola atau wazan; kata yang dicocokkan dengannya disebut mauzun."},
 {"question":"Kata yang dicocokkan dengan wazan disebut ...","options":["مَوْزُونٌ","مُبْتَدَأٌ","خَبَرٌ","مَجْرُورٌ"],"answer":0,"explanation":"Mauzun adalah kata yang ditimbang atau dicocokkan dengan pola wazan."},
 {"question":"Kata كَتَبَ mengikuti pola ...","options":["فَعِلَ","فَعَلَ","فَعُلَ","فَاعِلٌ"],"answer":1,"explanation":"كَتَبَ tersusun dengan pola فَعَلَ: ك sesuai ف, ت sesuai ع, dan ب sesuai ل."},
 {"question":"Manakah contoh fi''il mudhari'' dari كَتَبَ?","options":["كَتَبَ","اُكْتُبْ","يَكْتُبُ","كَاتِبٌ"],"answer":2,"explanation":"يَكْتُبُ adalah fi''il mudhari'', sedangkan كَتَبَ adalah madhi dan اُكْتُبْ adalah amr."}
]'::jsonb
from public.lessons l
where q.lesson_id=l.id and l.slug='wazan-dan-mauzun' and q.title='Kuis Dasar Sharaf';

insert into public.lessons
(slug,title,subject,level,summary,content,published,order_no)
values
('tanda-tanda-isim','Tanda-Tanda Isim','nahwu','Dasar','Mengenali isim melalui beberapa tanda yang umum dipelajari.',
'[
 {"heading":"Apa itu isim?","body":"Isim adalah kata yang menunjukkan makna dan tidak terikat dengan waktu. Contohnya nama orang, benda, dan tempat.","arabic":"مُحَمَّدٌ ، كِتَابٌ ، مَسْجِدٌ"},
 {"heading":"Tanwin","body":"Salah satu tanda isim adalah menerima tanwin, seperti كِتَابٌ. Namun, tidak semua isim menerima tanwin." ,"arabic":"كِتَابٌ"},
 {"heading":"Alif lam","body":"Isim dapat diawali ال, seperti الْكِتَابُ. Penambahan ال membuat kata menjadi ma''rifah dalam contoh ini.","arabic":"الْكِتَابُ"},
 {"heading":"Huruf jar","body":"Isim dapat berada setelah huruf jar dan menjadi majrur, misalnya فِي الْفَصْلِ.","arabic":"فِي الْفَصْلِ","translation":"Di dalam kelas"}
]'::jsonb,true,3),
('jumlah-fiiyah','Jumlah Fi''liyah','nahwu','Dasar','Memahami kalimat yang diawali fi''il dan unsur pelakunya.',
'[
 {"heading":"Pengertian","body":"Jumlah fi''liyah adalah susunan kalimat yang diawali fi''il (kata kerja). Dalam pola sederhana, kalimat ini dapat terdiri dari fi''il dan fa''il.","arabic":"كَتَبَ الطَّالِبُ"},
 {"heading":"Fi''il","body":"Fi''il adalah kata kerja yang menunjukkan pekerjaan atau peristiwa. Pada contoh كَتَبَ الطَّالِبُ, kata كَتَبَ adalah fi''il madhi.","arabic":"كَتَبَ"},
 {"heading":"Fa''il","body":"Fa''il adalah pelaku pekerjaan. Pada contoh tersebut, الطَّالِبُ adalah fa''il dan berkedudukan marfu''.","arabic":"الطَّالِبُ"},
 {"heading":"Contoh dan arti","body":"Perhatikan susunan fi''il kemudian fa''il berikut.","arabic":"ذَهَبَ مُحَمَّدٌ","translation":"Muhammad telah pergi."}
]'::jsonb,true,4),
('irab-dasar','I''rab Dasar: Rafa'', Nashab, dan Jar','nahwu','Menengah','Mengenal perubahan harakat akhir kata dalam susunan kalimat sederhana.',
'[
 {"heading":"Pengertian I''rab","body":"I''rab adalah perubahan keadaan akhir kata karena perbedaan amil yang memengaruhinya. Pada pengantar ini, perhatikan tanda yang umum pada isim."},
 {"heading":"Rafa''","body":"Salah satu tanda asli rafa'' adalah dhammah. Contoh: جَاءَ الطَّالِبُ (siswa telah datang).","arabic":"الطَّالِبُ"},
 {"heading":"Nashab","body":"Salah satu tanda asli nashab adalah fathah. Contoh: رَأَيْتُ الطَّالِبَ (saya melihat siswa).","arabic":"الطَّالِبَ"},
 {"heading":"Jar","body":"Salah satu tanda asli jar adalah kasrah. Contoh: مَرَرْتُ بِالطَّالِبِ (saya melewati siswa).","arabic":"الطَّالِبِ"},
 {"heading":"Catatan","body":"Contoh di atas menunjukkan tanda asli pada isim mufrad. Terdapat bentuk lain yang memiliki tanda i''rab berbeda."}
]'::jsonb,true,5),
('tashrif-fiil-tsulatsi','Tashrif Fi''il Tsulatsi Mujarrad','sharaf','Menengah','Mengenal perubahan bentuk fi''il tsulatsi mujarrad secara pengantar.',
'[
 {"heading":"Pengertian","body":"Fi''il tsulatsi mujarrad adalah fi''il yang huruf asalnya berjumlah tiga dan tidak mendapat tambahan huruf pada bentuk dasarnya."},
 {"heading":"Contoh akar kata","body":"Kata نَصَرَ memiliki tiga huruf asal, yaitu ن، ص، ر. Bentuk madhi dan mudhari''-nya dapat dipelajari berpasangan.","arabic":"نَصَرَ — يَنْصُرُ"},
 {"heading":"Contoh tashrif","body":"Contoh bentuk yang berkaitan dari akar ن ص ر: madhi نَصَرَ, mudhari'' يَنْصُرُ, dan amr اُنْصُرْ.","arabic":"نَصَرَ — يَنْصُرُ — اُنْصُرْ"},
 {"heading":"Catatan","body":"Pola mudhari'' dan bentuk turunan perlu dipelajari bersama kamus atau tabel tashrif karena tidak semua akar kata mengikuti satu pola yang sama."}
]'::jsonb,true,3),
('isim-fail-maful','Isim Fa''il dan Isim Maf''ul','sharaf','Menengah','Mengenali kata benda pelaku dan kata benda yang dikenai pekerjaan.',
'[
 {"heading":"Isim Fa''il","body":"Isim fa''il menunjukkan orang atau sesuatu yang melakukan pekerjaan. Pada contoh dasar dari كَتَبَ, bentuk isim fa''il adalah كَاتِبٌ.","arabic":"كَاتِبٌ","translation":"Penulis / orang yang menulis"},
 {"heading":"Isim Maf''ul","body":"Isim maf''ul menunjukkan orang atau sesuatu yang dikenai pekerjaan. Pada contoh dasar dari كَتَبَ, bentuk isim maf''ul adalah مَكْتُوبٌ.","arabic":"مَكْتُوبٌ","translation":"Yang ditulis"},
 {"heading":"Membandingkan","body":"Perhatikan perbedaan makna kedua bentuk berikut.","arabic":"كَاتِبٌ  —  مَكْتُوبٌ","translation":"Pelaku — yang dikenai pekerjaan"},
 {"heading":"Contoh kalimat","body":"كَاتِبٌ dapat digunakan untuk menyebut penulis, sedangkan مَكْتُوبٌ untuk menyebut sesuatu yang tertulis."}
]'::jsonb,true,4)
on conflict (slug) do update set
 title=excluded.title, subject=excluded.subject, level=excluded.level,
 summary=excluded.summary, content=excluded.content,
 published=true, order_no=excluded.order_no, updated_at=now();

-- Tambahkan kuis contoh hanya jika materi terkait belum memiliki kuis.
insert into public.quizzes (lesson_id,title,questions,published)
select l.id, v.title, v.questions::jsonb, true
from (values
 ('tanda-tanda-isim','Tantangan Tanda Isim','[
  {"question":"Kata الْكِتَابُ diawali dengan tanda apa?","options":["Tanwin","Alif lam","Huruf jar","Fi''il"],"answer":1,"explanation":"Kata tersebut diawali ال yang menjadi salah satu tanda isim."},
  {"question":"Pada frasa فِي الْفَصْلِ, kata setelah فِي adalah ...","options":["Fi''il","Huruf","Isim","Jumlah fi''liyah"],"answer":2,"explanation":"الْفَصْلِ adalah isim yang berada setelah huruf jar."},
  {"question":"Manakah contoh kata yang menerima tanwin?","options":["كِتَابٌ","فِي","مِنْ","يَكْتُبُ"],"answer":0,"explanation":"كِتَابٌ merupakan isim yang tampak menerima tanwin."}
 ]'),
 ('jumlah-fiiyah','Kuis Jumlah Fi''liyah','[
  {"question":"Jumlah fi''liyah adalah kalimat yang diawali dengan ...","options":["Isim","Fi''il","Huruf jar","Khabar"],"answer":1,"explanation":"Ciri dasar jumlah fi''liyah ialah diawali fi''il."},
  {"question":"Pada كَتَبَ الطَّالِبُ, kata كَتَبَ berfungsi sebagai ...","options":["Fa''il","Mubtada","Fi''il","Khabar"],"answer":2,"explanation":"كَتَبَ adalah kata kerja atau fi''il madhi."},
  {"question":"Pada كَتَبَ الطَّالِبُ, siapa fa''il-nya?","options":["كَتَبَ","الطَّالِبُ","الْكِتَابُ","فِي"],"answer":1,"explanation":"الطَّالِبُ adalah pelaku pekerjaan sehingga menjadi fa''il."}
 ]'),
 ('irab-dasar','Kuis I''rab Dasar','[
  {"question":"Tanda asli rafa'' pada isim mufrad adalah ...","options":["Fathah","Kasrah","Dhammah","Sukun"],"answer":2,"explanation":"Tanda asli rafa'' pada isim mufrad adalah dhammah."},
  {"question":"Bentuk الطَّالِبَ pada رَأَيْتُ الطَّالِبَ menunjukkan ...","options":["Rafa''","Nashab","Jar","Jazm"],"answer":1,"explanation":"Dalam contoh ini الطَّالِبَ menjadi maf''ul bih dan bertanda fathah."},
  {"question":"Tanda asli jar pada isim mufrad adalah ...","options":["Dhammah","Fathah","Kasrah","Sukun"],"answer":2,"explanation":"Tanda asli jar pada isim mufrad adalah kasrah."}
 ]'),
 ('tashrif-fiil-tsulatsi','Kuis Tashrif Tsulatsi','[
  {"question":"Fi''il tsulatsi mujarrad memiliki berapa huruf asal?","options":["Dua","Tiga","Empat","Lima"],"answer":1,"explanation":"Tsulatsi menunjukkan tiga huruf asal."},
  {"question":"Bentuk mudhari'' dari نَصَرَ pada contoh materi adalah ...","options":["نَصْرٌ","يَنْصُرُ","اُنْصُرْ","نَاصِرٌ"],"answer":1,"explanation":"Pasangan madhi dan mudhari'' pada contoh ini adalah نَصَرَ – يَنْصُرُ."},
  {"question":"Bentuk amr dari نَصَرَ pada contoh materi adalah ...","options":["نَصَرَ","يَنْصُرُ","اُنْصُرْ","مَنْصُورٌ"],"answer":2,"explanation":"Bentuk perintah amr pada contoh ini adalah اُنْصُرْ."}
 ]'),
 ('isim-fail-maful','Kuis Isim Fa''il dan Maf''ul','[
  {"question":"Bentuk isim fa''il dari كَتَبَ pada contoh materi adalah ...","options":["مَكْتُوبٌ","كَاتِبٌ","كِتَابٌ","يَكْتُبُ"],"answer":1,"explanation":"كَاتِبٌ menunjukkan pelaku pekerjaan menulis."},
  {"question":"Bentuk isim maf''ul dari كَتَبَ pada contoh materi adalah ...","options":["كَاتِبٌ","كَتَبَ","مَكْتُوبٌ","يَكْتُبُ"],"answer":2,"explanation":"مَكْتُوبٌ menunjukkan sesuatu yang dikenai pekerjaan menulis."},
  {"question":"Makna isim fa''il adalah ...","options":["Orang yang melakukan pekerjaan","Orang yang dikenai pekerjaan","Keterangan tempat","Kata yang menunjukkan waktu"],"answer":0,"explanation":"Isim fa''il menunjukkan pelaku pekerjaan."}
 ]')
) as v(slug,title,questions)
join public.lessons l on l.slug=v.slug
where not exists (
 select 1 from public.quizzes q where q.lesson_id=l.id
);


-- Materi tambahan tahap 2: memperluas jalur Nahwu dan Sharaf.
-- Dijalankan berulang kali dengan aman berdasarkan slug materi dan relasi kuis.
insert into public.lessons
(slug,title,subject,level,summary,content,published,order_no)
values
('isim-fiil-huruf','Pembagian Kalimah: Isim, Fi''il, dan Huruf','nahwu','Dasar','Membedakan tiga jenis kalimah dalam Bahasa Arab melalui contoh sederhana.',
'[
 {"heading":"Tiga jenis kalimah","body":"Dalam pengantar ilmu Nahwu, kalimah dibagi menjadi tiga: isim, fi''il, dan huruf. Masing-masing memiliki ciri dan fungsi yang berbeda."},
 {"heading":"Isim","body":"Isim menunjukkan makna yang tidak terikat waktu. Contohnya كِتَابٌ (buku) dan طَالِبٌ (siswa).","arabic":"كِتَابٌ ، طَالِبٌ"},
 {"heading":"Fi''il","body":"Fi''il menunjukkan pekerjaan atau peristiwa yang berkaitan dengan waktu. Contohnya كَتَبَ (telah menulis).","arabic":"كَتَبَ"},
 {"heading":"Huruf","body":"Huruf dalam pembahasan ini memiliki makna ketika bergabung dengan kata lain. Contohnya فِي (di dalam) dan مِنْ (dari).","arabic":"فِي ، مِنْ"},
 {"heading":"Ringkasan","body":"Perhatikan makna dan penggunaannya dalam kalimat. Jangan menentukan jenis kata hanya dari terjemahan satu kata tanpa melihat konteks."}
]'::jsonb,true,1),
('mubtada-khabar','Mubtada dan Khabar','nahwu','Dasar','Mengenal dua unsur utama dalam jumlah ismiyah sederhana.',
'[
 {"heading":"Jumlah ismiyah","body":"Jumlah ismiyah adalah kalimat nominal yang pada pola dasarnya diawali isim. Salah satu bentuk pengantarnya tersusun dari mubtada dan khabar."},
 {"heading":"Mubtada","body":"Mubtada merupakan isim yang menjadi pokok pembicaraan dalam pola jumlah ismiyah sederhana. Contoh: الْعِلْمُ نَافِعٌ.","arabic":"الْعِلْمُ"},
 {"heading":"Khabar","body":"Khabar memberikan informasi tentang mubtada. Pada contoh الْعِلْمُ نَافِعٌ, kata نَافِعٌ menjadi khabar.","arabic":"نَافِعٌ"},
 {"heading":"Contoh utuh","body":"Dalam kalimat berikut, الْبَيْتُ adalah mubtada dan كَبِيرٌ adalah khabar.","arabic":"الْبَيْتُ كَبِيرٌ","translation":"Rumah itu besar."},
 {"heading":"Catatan","body":"Pembahasan ini menggunakan pola dasar. Susunan jumlah ismiyah dapat berkembang dengan unsur dan ketentuan yang lebih luas."}
]'::jsonb,true,2),
('huruf-jar','Huruf Jar dan Isim Majrur','nahwu','Dasar','Memahami pengaruh huruf jar terhadap isim setelahnya.',
'[
 {"heading":"Pengertian huruf jar","body":"Huruf jar merupakan huruf yang menyebabkan isim setelahnya berkedudukan majrur. Contoh huruf jar yang umum adalah مِنْ، إِلَى، فِي، عَلَى، بِـ." ,"arabic":"مِنْ ، إِلَى ، فِي ، عَلَى ، بِـ"},
 {"heading":"Contoh فِي","body":"Pada frasa فِي الْمَسْجِدِ, kata الْمَسْجِدِ berada setelah فِي dan menjadi isim majrur.","arabic":"فِي الْمَسْجِدِ","translation":"Di dalam masjid"},
 {"heading":"Contoh مِنْ","body":"Pada frasa مِنَ الْبَيْتِ, kata الْبَيْتِ menjadi isim majrur setelah مِنْ.","arabic":"مِنَ الْبَيْتِ","translation":"Dari rumah"},
 {"heading":"Tanda jar","body":"Pada isim mufrad, tanda asli jar adalah kasrah. Perhatikan harakat akhir pada الْمَسْجِدِ dan الْبَيْتِ."}
]'::jsonb,true,6),
('dhamir-munfashil','Dhamir Munfashil','nahwu','Menengah','Mengenal kata ganti terpisah dalam Bahasa Arab.',
'[
 {"heading":"Pengertian dhamir","body":"Dhamir adalah kata ganti. Dhamir munfashil merupakan kata ganti yang ditulis terpisah dari kata lain."},
 {"heading":"Contoh dhamir orang pertama","body":"أَنَا berarti saya, sedangkan نَحْنُ berarti kami atau kita.","arabic":"أَنَا — نَحْنُ"},
 {"heading":"Contoh dhamir orang kedua","body":"أَنْتَ digunakan untuk kamu laki-laki tunggal dan أَنْتِ untuk kamu perempuan tunggal.","arabic":"أَنْتَ — أَنْتِ"},
 {"heading":"Contoh dhamir orang ketiga","body":"هُوَ berarti dia laki-laki dan هِيَ berarti dia perempuan.","arabic":"هُوَ — هِيَ"},
 {"heading":"Catatan","body":"Bentuk dhamir berubah sesuai orang, jumlah, dan jenis. Pelajari pasangan bentuknya secara bertahap."}
]'::jsonb,true,7),
('fiil-lazim-mutaaddi','Fi''il Lazim dan Muta''addi','sharaf','Menengah','Membedakan kata kerja yang cukup dengan fa''il dan yang membutuhkan objek.',
'[
 {"heading":"Fi''il lazim","body":"Fi''il lazim adalah kata kerja yang maknanya cukup dengan fa''il dan tidak membutuhkan maf''ul bih secara langsung dalam pola dasarnya. Contoh: جَلَسَ الطَّالِبُ.","arabic":"جَلَسَ الطَّالِبُ","translation":"Siswa itu telah duduk."},
 {"heading":"Fi''il muta''addi","body":"Fi''il muta''addi adalah kata kerja yang melampaui fa''il kepada maf''ul bih. Contoh: قَرَأَ الطَّالِبُ الْكِتَابَ.","arabic":"قَرَأَ الطَّالِبُ الْكِتَابَ","translation":"Siswa itu membaca buku."},
 {"heading":"Mengenali objek","body":"Pada contoh قَرَأَ الطَّالِبُ الْكِتَابَ, الْكِتَابَ menjadi maf''ul bih yang dikenai pekerjaan membaca.","arabic":"الْكِتَابَ"},
 {"heading":"Catatan","body":"Klasifikasi ini merupakan pengantar. Beberapa fi''il dapat digunakan dengan konstruksi berbeda sesuai makna dan konteks."}
]'::jsonb,true,5),
('wazan-tsulatsi-mujarrad','Pola Wazan Fi''il Tsulatsi Mujarrad','sharaf','Menengah','Mengenal pola dasar fi''il tsulatsi mujarrad dengan contoh.',
'[
 {"heading":"Mengenal pola","body":"Fi''il tsulatsi mujarrad memiliki tiga huruf asal. Dalam pembelajaran sharaf, pola atau wazan membantu mengenali susunan huruf dan harakat."},
 {"heading":"Pola فَعَلَ","body":"Contoh kata كَتَبَ mengikuti pola فَعَلَ.","arabic":"فَعَلَ — كَتَبَ"},
 {"heading":"Pola فَعِلَ","body":"Contoh kata عَلِمَ mengikuti pola فَعِلَ.","arabic":"فَعِلَ — عَلِمَ"},
 {"heading":"Pola فَعُلَ","body":"Contoh kata حَسُنَ mengikuti pola فَعُلَ.","arabic":"فَعُلَ — حَسُنَ"},
 {"heading":"Latihan membandingkan","body":"Cocokkan huruf pertama, kedua, dan ketiga pada kata dengan ف، ع، ل. Perhatikan pula harakat setiap huruf."}
]'::jsonb,true,6)
on conflict (slug) do update set
 title=excluded.title, subject=excluded.subject, level=excluded.level,
 summary=excluded.summary, content=excluded.content,
 published=true, order_no=excluded.order_no, updated_at=now();

insert into public.quizzes (lesson_id,title,questions,published)
select l.id, v.title, v.questions::jsonb, true
from (values
 ('isim-fiil-huruf','Kuis Pembagian Kalimah','[
  {"question":"Kalimah dalam pengantar Nahwu dibagi menjadi berapa jenis?","options":["Dua","Tiga","Empat","Lima"],"answer":1,"explanation":"Pembagian dasar kalimah terdiri atas isim, fi''il, dan huruf."},
  {"question":"Kata كِتَابٌ termasuk jenis ...","options":["Isim","Fi''il","Huruf","Jumlah"],"answer":0,"explanation":"كِتَابٌ bermakna buku dan termasuk isim."},
  {"question":"Kata كَتَبَ termasuk jenis ...","options":["Isim","Fi''il","Huruf","Dhamir"],"answer":1,"explanation":"كَتَبَ merupakan fi''il madhi yang menunjukkan pekerjaan telah terjadi."},
  {"question":"Manakah contoh huruf dalam pembagian kalimah?","options":["طَالِبٌ","يَكْتُبُ","فِي","مَكْتُوبٌ"],"answer":2,"explanation":"فِي merupakan huruf yang bermakna di dalam ketika bergabung dengan kata lain."}
 ]'),
 ('mubtada-khabar','Kuis Mubtada dan Khabar','[
  {"question":"Pada الْبَيْتُ كَبِيرٌ, kata الْبَيْتُ berfungsi sebagai ...","options":["Khabar","Mubtada","Fi''il","Maf''ul bih"],"answer":1,"explanation":"الْبَيْتُ menjadi pokok pembicaraan sehingga berfungsi sebagai mubtada."},
  {"question":"Pada الْعِلْمُ نَافِعٌ, kata نَافِعٌ berfungsi sebagai ...","options":["Mubtada","Fa''il","Khabar","Huruf jar"],"answer":2,"explanation":"نَافِعٌ memberikan informasi tentang الْعِلْمُ sehingga menjadi khabar."},
  {"question":"Pola dasar jumlah ismiyah pada materi ini terdiri dari ...","options":["Fi''il dan fa''il","Huruf dan isim","Mubtada dan khabar","Fi''il dan maf''ul"],"answer":2,"explanation":"Pola dasar yang dipelajari tersusun dari mubtada dan khabar."},
  {"question":"Arti الْبَيْتُ كَبِيرٌ adalah ...","options":["Rumah itu besar","Rumah itu baru","Siswa itu besar","Buku itu bermanfaat"],"answer":0,"explanation":"الْبَيْتُ berarti rumah dan كَبِيرٌ berarti besar."}
 ]'),
 ('huruf-jar','Kuis Huruf Jar','[
  {"question":"Huruf jar menyebabkan isim setelahnya berkedudukan ...","options":["Marfu''","Manshub","Majrur","Majzum"],"answer":2,"explanation":"Isim yang terletak setelah huruf jar berkedudukan majrur."},
  {"question":"Pada فِي الْمَسْجِدِ, kata الْمَسْجِدِ adalah ...","options":["Fi''il","Isim majrur","Fa''il","Khabar"],"answer":1,"explanation":"الْمَسْجِدِ menjadi isim majrur setelah huruf jar فِي."},
  {"question":"Manakah yang merupakan huruf jar?","options":["مِنْ","كَتَبَ","طَالِبٌ","هُوَ"],"answer":0,"explanation":"مِنْ merupakan salah satu huruf jar yang umum dipelajari."},
  {"question":"Tanda asli jar pada isim mufrad adalah ...","options":["Dhammah","Fathah","Kasrah","Sukun"],"answer":2,"explanation":"Kasrah merupakan tanda asli jar pada isim mufrad."}
 ]'),
 ('dhamir-munfashil','Kuis Dhamir Munfashil','[
  {"question":"Arti أَنَا adalah ...","options":["Kami/kita","Saya","Dia laki-laki","Kamu perempuan"],"answer":1,"explanation":"أَنَا merupakan dhamir orang pertama tunggal yang berarti saya."},
  {"question":"Dhamir نَحْنُ berarti ...","options":["Saya","Kamu","Kami atau kita","Dia perempuan"],"answer":2,"explanation":"نَحْنُ digunakan untuk orang pertama jamak."},
  {"question":"Bentuk dhamir untuk dia perempuan adalah ...","options":["هُوَ","هِيَ","أَنْتَ","أَنَا"],"answer":1,"explanation":"هِيَ merupakan dhamir orang ketiga perempuan tunggal."},
  {"question":"أَنْتَ digunakan untuk ...","options":["Kamu laki-laki tunggal","Kamu perempuan tunggal","Dia laki-laki","Kami"],"answer":0,"explanation":"أَنْتَ adalah dhamir orang kedua laki-laki tunggal."}
 ]'),
 ('fiil-lazim-mutaaddi','Kuis Fi''il Lazim dan Muta''addi','[
  {"question":"Fi''il lazim pada pola dasarnya tidak membutuhkan ... secara langsung","options":["Fa''il","Maf''ul bih","Fi''il","Harakat"],"answer":1,"explanation":"Fi''il lazim cukup dengan fa''il dan tidak membutuhkan maf''ul bih secara langsung pada pola dasarnya."},
  {"question":"Pada جَلَسَ الطَّالِبُ, kata جَلَسَ merupakan contoh ...","options":["Fi''il muta''addi","Fi''il lazim","Isim maf''ul","Huruf jar"],"answer":1,"explanation":"جَلَسَ الطَّالِبُ merupakan contoh fi''il lazim dalam materi."},
  {"question":"Pada قَرَأَ الطَّالِبُ الْكِتَابَ, الْكِتَابَ berfungsi sebagai ...","options":["Fa''il","Mubtada","Maf''ul bih","Khabar"],"answer":2,"explanation":"الْكِتَابَ merupakan objek yang dikenai pekerjaan membaca."},
  {"question":"Fi''il muta''addi adalah fi''il yang ...","options":["Membutuhkan objek dalam pola penggunaannya","Selalu diawali huruf jar","Tidak memiliki fa''il","Hanya menunjukkan waktu lampau"],"answer":0,"explanation":"Fi''il muta''addi melampaui fa''il kepada maf''ul bih."}
 ]'),
 ('wazan-tsulatsi-mujarrad','Kuis Pola Wazan Tsulatsi','[
  {"question":"Fi''il tsulatsi mujarrad memiliki huruf asal sebanyak ...","options":["Satu","Dua","Tiga","Empat"],"answer":2,"explanation":"Tsulatsi menunjukkan tiga huruf asal."},
  {"question":"Kata كَتَبَ mengikuti pola ...","options":["فَعِلَ","فَعَلَ","فَعُلَ","فَاعِلٌ"],"answer":1,"explanation":"كَتَبَ mengikuti pola فَعَلَ."},
  {"question":"Kata عَلِمَ mengikuti pola ...","options":["فَعَلَ","فَعُلَ","فَعِلَ","مَفْعُولٌ"],"answer":2,"explanation":"Harakat kata عَلِمَ sesuai pola فَعِلَ."},
  {"question":"Kata حَسُنَ mengikuti pola ...","options":["فَعُلَ","فَعِلَ","فَعَلَ","فَاعِلٌ"],"answer":0,"explanation":"حَسُنَ mengikuti pola فَعُلَ."}
 ]')
) as v(slug,title,questions)
join public.lessons l on l.slug=v.slug
where not exists (
 select 1 from public.quizzes q where q.lesson_id=l.id
);
