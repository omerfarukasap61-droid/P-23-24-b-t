

// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Çocuk Sağlığı Bütünleme Sınavı 2023-2024)
const questions = [
  {
    "qNumber": "1",
    "question": "Vitamin H özellikle hangi enzim grubunun kofaktörü olarak görev yapar?",
    "options": [
      "Karboksilaz",
      "Dehidrogenaz",
      "Katalaz",
      "Fosforilaz",
      "Oksidaz"
    ],
    "correctAnswer": "Karboksilaz"
  },
  {
    "qNumber": "2",
    "question": "Aşağıdaki ilaç grublarından hangilerinin kullanımı indirekt hiperbilirubinemisi olan yenidoğanlarda risk oluşturur?\nI Sülfomamid\nII Sefrtiakson\nIII Ampisilin IV puşe\nIV Sefaperazon\nV Sefotaksim",
    "options": [
      "I,II,III,IV",
      "I,III,V",
      "I,II,IV",
      "II,III,IV",
      "I,III,IV"
    ],
    "correctAnswer": "I,II,IV"
  },
  {
    "qNumber": "3",
    "question": "26 haftalık olarak doğmuş olan bir bebek postnatal 36. gününde halen %25 oksijene ihtiyaç duyuyor. Bu hastada pnomoni gelişiyor ve alınan kültürde üroplazma üremesi oluyor. Bu hasta için en uygun antibiyotik veya antibiyotik kombinasonu nasıl olmalıdır?",
    "options": [
      "Klaritromisin",
      "Sefotaksim+amisilin",
      "Piperasilin+Tazobactam",
      "Meopenem",
      "Vankomisin+amikasin"
    ],
    "correctAnswer": "Klaritromisin"
  },
  {
    "qNumber": "4",
    "question": "Aşağıdakilerden hangisi ailesel Akdeniz Ateşinde görülen klinik bulgulardır?\nI. Eritema marginatum\nII. Monoartrit\nIII. Aseptik menenjit\nIV. Kabızlık",
    "options": [
      "Yalnız II, III ve IV",
      "Yalnız I, III ve IV",
      "Yalnız I, II ve IV",
      "Yalnız I, II ve III",
      "I, II, III ve IV"
    ],
    "correctAnswer": "Yalnız II, III ve IV"
  },
  {
    "qNumber": "5",
    "question": "Doğum sonrası yenidoğanın göz proflaksisi için aşağıdakilerden hangisi kullanılmaz?",
    "options": [
      "%0.5'lik klorheksidin damlası",
      "%1'lik gümüş nitrat solüsyonu",
      "%0.5'lik eritromisin merhemi",
      "%1'lik tetrasiklin merhem",
      "%2.5'lik povidon iyodin damlası"
    ],
    "correctAnswer": "%0.5'lik klorheksidin damlası"
  },
  {
    "qNumber": "6",
    "question": "Sekiz yaşında kız çocuğu sağ dizde şişlik ve bel ağrısı yakınmasıyla başvurmuş ve taze peynir tüketme öyküsü olan hastanın C-reaktif protein düzeyi 112 mg/L ölçülmüştür. En olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Brusella enfeksiyonu",
      "Hemofili",
      "Hipermobilite sendromu",
      "Ehlers --Danlos Sendromu",
      "Glikojen depo hastalığı"
    ],
    "correctAnswer": "Brusella enfeksiyonu"
  },
  {
    "qNumber": "7",
    "question": "İntrauterin gelişme geriliği olan bebeklerde aşağıdaki fizik muayene bulgularından hangisinin görülmesi beklenmez?",
    "options": [
      "Verniks kazeozada artma",
      "Kulak kıkırdağında tam olgunlaşmama durumu",
      "Yüzün yaşlı adam görünümünde olması",
      "Göbek kordonunun zayıf, ince görünümde olması",
      "Subkutan yağ dokusunda azalma"
    ],
    "correctAnswer": "Verniks kazeozada artma"
  },
  {
    "qNumber": "8",
    "question": "On iki yaşındaki erkek hasta üç gündür ateş, öksürük ve dispne yakınması ile başvuruyor. Akciğer grafisinde yaygın pnömoni olduğu belirleniyor. Hastanın arteriyel kan gazı değerleri aşağıdakilerden hangisi ile uyumludur?",
    "options": [
      "pH: 7,22, parsiyel karbondioksit basıncı: 56 mmHg ve bikarbonat düzeyi: 31 mmol/L",
      "pH: 7,53, parsiyel karbondioksit basıncı: 55 mmHg ve bikarbonat düzeyi: 27 mmol/L",
      "pH: 7,21, parsiyel karbondioksit basıncı: 26 mmHg ve bikarbonat düzeyi: 18 mmol/L",
      "pH: 7,12, parsiyel karbondioksit basıncı: 24 mmHg ve bikarbonat düzeyi: 14 mmol/L",
      "PH: 7,49, parsiyel karbondioksit basıncı: 56 mmHg ve bikarbonat düzeyi: 10 mmol/L"
    ],
    "correctAnswer": "pH: 7,22, parsiyel karbondioksit basıncı: 56 mmHg ve bikarbonat düzeyi: 31 mmol/L"
  },
  {
    "qNumber": "9",
    "question": "Aşağıdakilerden hangisi hipertansiyon gelişme riski yönünden yakından izlenmesi gereken hastalık/durumlar arasında yer alır?",
    "options": [
      "Düşük doğum ağırlıklı, prematüre bebekler",
      "Yenidoğan döneminde pnömoni geçirenler",
      "Kronik hipokalsemisi olanlar",
      "Kronik hiponatremisi olanlar",
      "Yineleyen hipoglisemisi olanlar"
    ],
    "correctAnswer": "Düşük doğum ağırlıklı, prematüre bebekler"
  },
  {
    "qNumber": "10",
    "question": "Aşağıdakilerden hangisi vaskülitlerde görülen klinik bulgular arasında yer alır?\nI. Yüzeyel ülserler\nII. Derin ülserler\nIII. Şiddetli karın ağrısı\nIV. Hafif karın ağrısı",
    "options": [
      "I, II, IIII ve IV doğru",
      "Yalnız I ve IV doğru",
      "Yalnız II ve III doğru",
      "Yalnız I, II ve IV doğru",
      "Yalnız II, III ve IV doğru"
    ],
    "correctAnswer": "I, II, IIII ve IV doğru"
  },
  {
    "qNumber": "11",
    "question": "Eritema nodozumun görüldüğü hastalıklar aşağıdakilerden hangisidir?\nI. Tüberküloz\nII. Behçet Hastalığı\nIII. İnflamatuvar barsak hastalığı",
    "options": [
      "I, II ve III doğru",
      "Yalnız I ve III doğru",
      "Yalnız II ve III doğru",
      "Yalnız II doğru",
      "Yalnız III doğru"
    ],
    "correctAnswer": "I, II ve III doğru"
  },
  {
    "qNumber": "12",
    "question": "Aşağıda antihipertansiflerin yan etkileri eşleştirilmiştir. Doğruyu işaretleyiniz.",
    "options": [
      "Furosemid - Hiponatremi",
      "Kalsiyum kanal blokörü - Dehidratasyon",
      "Diüretik - Ödem",
      "Anjiotensin dönüştürücü enzim inhibitörü - İnatçı, balgamlı öksürük",
      "Anjiotensin dönüştürücü enzim inhibitörü - Hipokalemi"
    ],
    "correctAnswer": "Furosemid - Hiponatremi"
  },
  {
    "qNumber": "13",
    "question": "Aşğıdakilerden hangisi immünglobülin A vaskülitinde görülen klinik bulgudur?",
    "options": [
      "Sağ dizde artrit",
      "Şiddetli karın ağrısı",
      "Derin ülserler",
      "Amputasyon gerektiren doku nekrozu",
      "Yineleyen sinüzit"
    ],
    "correctAnswer": "Sağ dizde artrit"
  },
  {
    "qNumber": "14",
    "question": "Aşağıda jüvenil idyopatik artritli hastalarda görülen klinik bulgular eşleştirilmiştir. Doğruyu işaretleyiniz.",
    "options": [
      "Sistemik jüvenil idyopatik artrit - Somon rengi döküntü",
      "Sistemik jüvenil idyopatik artrit - En az on gün süren ateş",
      "Oligoartiküler jüvenil idyopatik artrit - Erizipel benzeri döküntü",
      "Poliartiküler jüvenil idyopatik artrit - Eritema nodozum",
      "Entezit ilişkili artrit - Topuk nekrozu"
    ],
    "correctAnswer": "Sistemik jüvenil idyopatik artrit - Somon rengi döküntü"
  },
  {
    "qNumber": "15",
    "question": "Aşağıdakilerden hangisi sistemik lupus eritematozusta görülen klinik bulgudur?",
    "options": [
      "Alopesi",
      "HipertrikoZ",
      "Topuk ağrısı",
      "Diş eti hiperplazisi",
      "Genital aft"
    ],
    "correctAnswer": "Alopesi"
  },
  {
    "qNumber": "16",
    "question": "Aşağıdakilerden hangisi poliüri nedenidir?",
    "options": [
      "Hiperkalsemi",
      "Kalp yetmezliği",
      "Nefritik sendrom",
      "Akut postenfeksiyöz glomerülonefrit",
      "Hiperkalemi"
    ],
    "correctAnswer": "Hiperkalsemi"
  },
  {
    "qNumber": "17",
    "question": "Oral Rehidratasyon Sıvısı (ORS) ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "İshalli hastada Peristaltik hareketlerin artmasını sağlar",
      "Hastada şok belirtileri varsa ilk tercih edilecek tedavi yöntemi parenteral sıvı tedavisidir",
      "ORS, İshalli dehidrate hastada kalori kaybını önler",
      "Hafif ve Orta Dehidratasyonu olan hastanın tedavisinde ORS kullanılması uygundur",
      "ORS tedavisi ucuzdur ve uygulanması için girişimsel işleme gerek yoktur"
    ],
    "correctAnswer": "İshalli hastada Peristaltik hareketlerin artmasını sağlar"
  },
  {
    "qNumber": "18",
    "question": "Nöbet, bilinç değişikliği, hemiparezi bulguları ile izlenen yedi yaşındaki hastada, aşağıdaki durumlardan hangisi ayırıcı tanıda yer almaz?",
    "options": [
      "Transvers miyelit",
      "Hemorajik inme",
      "İskemik inme",
      "Akut dissemine ensefalomiyelit (ADEM)",
      "Beyin apsesi"
    ],
    "correctAnswer": "Transvers miyelit"
  },
  {
    "qNumber": "19",
    "question": "Üç gündür akut gastroenterit nedeniyle izlenen 1 yaşında, 10 kg olan çocuk hastanın ailesi tarafından idrar çıkışının azaldığı belirtilmiştir. Fizik muayenesinde kapiller dolum zamanının uzadığı, takipneik, taşikardik olduğu görülmüştür. Kan basıncı normal olan hasta için en uygun tanı ve tedavi nedir?",
    "options": [
      "Hasta kompanze hipovolemik şok tablosundadır, 200 ml %0.9 NaCl tedavisi iv verilebildiği kadar hızlı verilmelidir",
      "Hastanın hafif-orta dehidratasyon bulguları vardır, öncelikle Oral Rehidratasyon Sıvısı denenmelidir",
      "Hasta dekompanze hipovolemik şok tablosundadır, 200 ml %0.9 NaCl tedavisi iv 30-60 dakika içinde verilmelidir",
      "Hasta kalp yetmezliği tablosundadır, dobutamin tedavisi başlanmalıdır",
      "Hasta septik şok tablosundadır, parenteral sıvı tedavisi verilmemelidir"
    ],
    "correctAnswer": "Hasta kompanze hipovolemik şok tablosundadır, 200 ml %0.9 NaCl tedavisi iv verilebildiği kadar hızlı verilmelidir"
  },
  {
    "qNumber": "20",
    "question": "Aşağıdakilerden hangisi, hemorajik ve iskemik inme karşılaştırmasına ilişkin doğru değildir?",
    "options": [
      "İskemik inmede KİBAS bulguları daha erken gelişir.",
      "Hemorajik inme, beyin BT'de kanama alanları gösterir.",
      "İskemik inmede erken dönemde beyin BT normal bulunur.",
      "Her ikisinde hemiparezi, afazi gibi fokal nörolojik bulgular ortaya çıkabilir.",
      "Her ikisinde öncelikle ABC'nin sağlanması ve vital bulguların stabilizasyonu gerekir."
    ],
    "correctAnswer": "İskemik inmede KİBAS bulguları daha erken gelişir."
  },
  {
    "qNumber": "21",
    "question": "Anne sütü vermenin yararlarıyla ilgili olarak aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Ani bebek ölüm sendromu riskini arttırır",
      "Kanser riskini azaltır",
      "Bebeğin bağışıklık sistemi gelişimini destekler",
      "Bebeğin büyüme ve gelişimini destekler",
      "Bebeklerde çene kemiği gelişimine yardımcı olur"
    ],
    "correctAnswer": "Ani bebek ölüm sendromu riskini arttırır"
  },
  {
    "qNumber": "22",
    "question": "Metabolik hastalıktan ne zaman şüphelenelim?",
    "options": [
      "Süt çocuğu döneminde belli gelişim basamaklarına ulaşamayan çocukta",
      "Asfikside ortaya çıkan yenidoğan nöbetleri olan çocukta",
      "Yıl içerisinde üç kez üst solunum solu enfeksiyonu (riit, sinüzit gibi) geçiren çocukta",
      "Gelişimi ve fizik muayenesi normal ilk kez nöbetle acil servise gelen bir adölesan çocukta",
      "Aile öyküsünde anne tarafında hastalık öyküsü, akrabalık ve kardeş ölümü olmayan çocukta"
    ],
    "correctAnswer": "Süt çocuğu döneminde belli gelişim basamaklarına ulaşamayan çocukta"
  },
  {
    "qNumber": "23",
    "question": "Huzursuzluk yakınmasıyla gelen 6 aylık bir bebekte ayırıcı tanıda aşağıdakilerden hangisi düşünülmelidir?\n1-Gastroenterit\n2-İdrar yolu enfeksiyonu\n3-Çocuk istismarı\n4-Pnömoni\n5-Diş çıkarma\n6-İnek sütü protein alerjisi",
    "options": [
      "Hepsi",
      "Hiçbiri",
      "Sadece 1, 3, 4, 5",
      "Sadece 6",
      "Sadece 2 ve 6"
    ],
    "correctAnswer": "Hepsi"
  },
  {
    "qNumber": "24",
    "question": "Aşağıdaki bulgulardan hangisi ayına göre uygun nöromotor gelişim bulgusu değildir?",
    "options": [
      "7-8 aylık olmasına rağmen desteksiz oturamaz, oturma pozisyonuna geçemez",
      "2-3 aylık bir bebek yüzükoyun başını yerden kaldırıp bir süre öyle tutabilir",
      "4-5 aylık bir bebek objeyi bir elinden diğerine geçirebilir",
      "12-14 aylık bir bebek kendisi yürüyebilir",
      "4-6 yaşındaki bir çocuk kendisi giyinip soyunabilir"
    ],
    "correctAnswer": "7-8 aylık olmasına rağmen desteksiz oturamaz, oturma pozisyonuna geçemez"
  },
  {
    "qNumber": "25",
    "question": "Diyabetik ketoasidoz tablosunda gelen bir çocuğun tedavisi esnasında aşağıdakilerden hangisinin varlığı komplikasyon riskinin arttığına işaret eder?",
    "options": [
      "Serum potasyum düzeyi <3.5 mEq/L",
      "Serum sodyum >135 mEq/L",
      "Arteryel pH <7.2",
      "Serum glukozu >400 mg/dL",
      "Çocuğun erkek cinsiyette olması"
    ],
    "correctAnswer": "Serum potasyum düzeyi <3.5 mEq/L"
  },
  {
    "qNumber": "26",
    "question": "Aşağıdakilerden hangisi beyin sapı reflekslerinin değerlendirilmesinde kullanılmaktadır?",
    "options": [
      "Okülosefalik manevra",
      "Emme refleksi",
      "Moro refleksi",
      "Patella refleksi",
      "Babinsky refleksi"
    ],
    "correctAnswer": "Okülosefalik manevra"
  },
  {
    "qNumber": "27",
    "question": "Aşağıdakilerden hangisi nutrisyonel riketsin (raşitizm) 3. evre biyokimyasal bulgularından birisidir?",
    "options": [
      "Hipokalsemi",
      "Hipoparatiroidi",
      "Hiperfosfatemi",
      "Hipofosfatazya",
      "Hipomagnezemi"
    ],
    "correctAnswer": "Hipokalsemi"
  },
  {
    "qNumber": "28",
    "question": "3 yaş, erkek hasta 3 aydır günde 3-4 defa, içerisinde mukus ve sindirilmemiş besin içeren dışkılama şikayeti ile başvurdu. Gece tuvalete çıkma, kilo kaybı, halsizlik, iştahsızlık, kusma ve ateş gibi ek şikayetleri yokmuş. Beslenmesi sorgulandığında sık meyve ve meyve suyu tükettiği, şekerli ürünleri çok yediği öğrenildi. Fizik muayenesinde ağırlık ve boyu normaldi. Patolojik bulgusu yoktu. Laboratuvar tetkikleri normal olan hastada öncelikli tanınız nedir?",
    "options": [
      "Kronik nonspesifik (fonksiyonel) ishal",
      "Çölyak hastalığı",
      "Kistik fibrozis",
      "Inflamatuar bağırsak hastalığı",
      "Kısa barsak sendromu"
    ],
    "correctAnswer": "Kronik nonspesifik (fonksiyonel) ishal"
  },
  {
    "qNumber": "29",
    "question": "Geç ergenlik yakınması ile getirilen 16 yaşındaki bir kız çocuğun fizik muayenesinde; genel durumu iyi, ağırlığı 25. persentilde, boyu 1. persentilde, bilateral meme gelişimi Tanner evre 1 ile uyumlu, pubik kıllanması Tanner evre 4 ile uyumlu, kemik yaşı 16 ve bilateral cubitus valgusu olan bu hasta için aşağıdakilerden hangisinin yapılması en doğrudur?",
    "options": [
      "Karyotip analizi",
      "Klinik izlem",
      "Hipofiz MRG",
      "KISS1R mutasyon analizi",
      "Serum AMH düzeyi"
    ],
    "correctAnswer": "Karyotip analizi"
  },
  {
    "qNumber": "30",
    "question": "Akut karaciğer yetmezliği tanısı alan hasta için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Hasta hafif hiponatremik olmalıdır.",
      "Hasta 30 derece başı yukarda, sessiz bir ortamda tutulmalıdır.",
      "Akut karaciğer yetmezliği tespit edilen her hasta acilen karaciğer nakil merkezine sevk edilmelidir.",
      "Hastanın fosfor düzeyi 3 mg/dl' nin üzerinde tutulmalıdır.",
      "Hastanın kan şekerleri 90-120 mg/dl arasında tutulmalıdır."
    ],
    "correctAnswer": "Hasta hafif hiponatremik olmalıdır."
  },
  {
    "qNumber": "31",
    "question": "Çok ağlama yakınması ile pediatriste götürülen 10 günlük bir bebeğin, miadında 3000 gr olarak doğduğu öğreniliyor, muayenesinde hafif ikter dışında belirgin bir patoloji saptanmayan bebeğin biyokimyasal incelemesinde serum kalsiyumu 8.1 mg/dL ve parathormon 45 pg/mL olan hasta için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "İzlemde serum kalsiyum kontrolü yapılmalıdır",
      "Yatırılarak i.v. kalsiyum glukonat tedavisi verilmelidir",
      "Furosemid tedavisi uygulanmalıdır",
      "Genetik değerlendirme yapılmalıdır",
      "50 mg/kg/gün oral kalsiyum tedavisi verilmelidir"
    ],
    "correctAnswer": "İzlemde serum kalsiyum kontrolü yapılmalıdır"
  },
  {
    "qNumber": "32",
    "question": "Bir yaşında erkek hasta kabızlık şikayeti ile başvurdu. Anamnezde doğduğundan beri kabızlığının olduğu öğrenildi. Annesi beslenmesine dikkat ettiğini ancak iştahsız olduğunu söyledi. Fizik muayenesinde, ağırlık ve boy persentili 3. persentilin altında, karnı ise belirgin olarak distandü idi. Rektal tuşede rektumun boş olduğu, işlem sonrası fışkırır tarzda gayta yaptığı görüldü. Bu hastada öncelikli tanınız nedir?",
    "options": [
      "Hirschsprung hastalığı",
      "Fonksiyonel kabızlık",
      "Hiperkalsemi",
      "Hipotroidi",
      "İnek sütü protein allerjisi"
    ],
    "correctAnswer": "Hirschsprung hastalığı"
  },
  {
    "qNumber": "33",
    "question": "Üç yaşında bir erkek çocuğu hayali kişilerle konuşma, anlamsız sözler söyleme, hırçınlık, bilinç değişikliği şikayetleri ile çocuk acil servisine getiriliyor. Göz teması kuramayan hastanın öyküsünden Trabzon'da yaylada yaban mersini (Ligarba benzeri yabani mersin) olarak düşünülen bir yiyeceği anne babasında habersiz olarak tükettiği öğreniliyor. Buna göre bu hasta için aşağıdaki bulgulardan hangisi beklenmez?",
    "options": [
      "Nokta pupil",
      "İleus",
      "İdrar retansiyonu",
      "Mükoz mebran ve deride kuruluk",
      "Flushing"
    ],
    "correctAnswer": "Nokta pupil"
  },
  {
    "qNumber": "34",
    "question": "7 yaşında erkek hasta tonsillektomi operasyonuna alınacaktır. Hastanın hiç kanama öyküsü yok. ailede kanama hastalığı olan da yok. Hastanın ameliyat öncesi yapılan kan tetkikinde aPTT:50 sn, PT.12 sn, INR: 0.9. Bu hasta için aşağıdakilerden hangisi en muhtemel tanıdır?",
    "options": [
      "FXII eksikliği",
      "Ağır hemofili A",
      "Ağır hemofili B",
      "ağır Von Wille Brand hastalığı",
      "Hafif FX eksikliği"
    ],
    "correctAnswer": "FXII eksikliği"
  },
  {
    "qNumber": "35",
    "question": "Aşağıda, Doğum odasındaki yenidoğan canlandırması ile ilgili bazı bilgiler verilmiştir, bunlardan hangisi yanlıştır? (CPAP: Sürekli pozitif hava yolu basıncı, GK: Göğüs kompresyonu, KAH: Kalp atım hızı, KDZ: Kapiller geri dolum zamanı, PBV: Pozitif basınçlı ventilasyon).",
    "options": [
      "KAH <60/dk ilk kez saptandığında GK+PBV, 2. kez saptandığında GK+PBV+Atropin yapılır",
      "KAH>100/dk ve solunum var iken, solunum sıkıntısı gelişen bebeğe CPAP uygulanır",
      "Herhangi bir aşamada bebekte solukluk ve KDZ uzaması saptanırsa serum fizyolojik infüze edilir",
      "Gebelik yaşı <32 hafta olan bebekler kurulanmadan steril bir polietilen poşete konulur",
      "GK yapılmakta olan bir bebekte değerlendirme öncesi müdahale süresi 60 saniyedir"
    ],
    "correctAnswer": "KAH <60/dk ilk kez saptandığında GK+PBV, 2. kez saptandığında GK+PBV+Atropin yapılır"
  },
  {
    "qNumber": "36",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "0 kan grubu von wille brand hastalarında (vWH) von wille brand faktör (vWF) seviyesi daha yüksektir",
      "Hemofilide kanama zamanı normaldir",
      "tip III vWH'da FVIII seviyesi ölçülemeyecek kadar düşüktür",
      "vWH'larının en sık kanama yeri mukozalardır",
      "Tip- vWH'larının %70 inde kanama zamanı normaldir"
    ],
    "correctAnswer": "0 kan grubu von wille brand hastalarında (vWH) von wille brand faktör (vWF) seviyesi daha yüksektir"
  },
  {
    "qNumber": "37",
    "question": "Yenidoğan bebeklerde solunum sıkıntısı yapan hastalıklar ile ilgili olarak aşağıda verilen bilgilerden hangisi doğrudur?. (GY: Gebelik yaşı, MAS: Mekonyum aspirasyon sendromu, PFD: persistan fetal dolaşım, RDS: Respiratuar distres sendromu).",
    "options": [
      "Diyabetik anne bebeklerinde surfaktanın fosfatidil gliserol kısmı eksiktir.",
      "Yaş akciğer hastalığının esas nedeni surfaktan salınımındaki yetersizliktir",
      "Mekonyum steril bir materyal olup MAS'nun neonatal pnömoniye yol açması beklenmez",
      "PFD olan bir bebeğin tedavisinde en etkili tedavi inhale pentoksifilin tedavisidir",
      "Erken neonatal pnömonide tedaviye Vankomisin + Meropenem ile başlanır"
    ],
    "correctAnswer": "Diyabetik anne bebeklerinde surfaktanın fosfatidil gliserol kısmı eksiktir."
  },
  {
    "qNumber": "38",
    "question": "Aşağıdakilerden hangisi demir eksikliği anemisi için yanlıştır?",
    "options": [
      "2. evre demir eksikliği anemisinde hemoglobin düşük bulunur",
      "Eritrosit serbest protoporfirini artar",
      "Demir eksikliği anemisinin en fazla etkilediği sistem santral sinir sistemidir",
      "Hastalarda HbA2 seviyeleri düşük bulunur",
      "Hastallarda MCV/KK(mm3)>13 bulunur"
    ],
    "correctAnswer": "2. evre demir eksikliği anemisinde hemoglobin düşük bulunur"
  },
  {
    "qNumber": "39",
    "question": "Yenidoğanlarda solunum sıkıntısı yapan hastalıklar ile ilgili olarak aşağıda verilen Neden (etiyoloji) - Olası Hastalık ikililerinden yanlış olanı işaretleyiniz.",
    "options": [
      "Maternal aspirin kullanımı - Bronkopulmoner displazi",
      "Postmatürite - Mekonyum aspirasyon sendromu",
      "Diyabetik anne çocuğu - Respiratuar distres sendromu",
      "Koryoamniyonit - Neonatal pnõmoni",
      "Sezaryen doğum - Yaş akciğer hastalığı"
    ],
    "correctAnswer": "Maternal aspirin kullanımı - Bronkopulmoner displazi"
  },
  {
    "qNumber": "40",
    "question": "vit B12 eksikliği olan bir hastada aşağıdaki tetkiklerden hangisini istemezsiniz?",
    "options": [
      "Hemoglobin elektroforezi",
      "retikülosit sayımı",
      "tam idrar tetkiki",
      "serum LDH seviyesi",
      "Gaitada H.pylori antijeni"
    ],
    "correctAnswer": "Hemoglobin elektroforezi"
  },
  {
    "qNumber": "41",
    "question": "İlaç temininde problemin olmadığı sağlık merkezlerinde neonatal konvülsiyonun Acil - İdame tedavisinde ilk sırada önerilen antikonvülsif ilaç / ilaçlar hangileridir?",
    "options": [
      "Fenobarbital - Fenobarbital",
      "Fenobarbital - Fenitoin",
      "Levetirasetam - Fenitoin",
      "Diazepam - Fenobarbital",
      "Diazepam - Levetirasetam"
    ],
    "correctAnswer": "Fenobarbital - Fenobarbital"
  },
  {
    "qNumber": "42",
    "question": "15 günden beri sarılık ve solukluk şikayeti olan hastanın fizik muayenesinde 4 cm dalak ele geliyor. Hastadan aşağıdaki testlerden hangisi tanı koymaya yardımcı bir test değildir",
    "options": [
      "MCV(ortalama eritrosit hacmi)",
      "Retikülosit",
      "D.Coombs testi",
      "periferik yayma",
      "Hemoglobin elektroforezi"
    ],
    "correctAnswer": "MCV(ortalama eritrosit hacmi)"
  },
  {
    "qNumber": "43",
    "question": "Perinatal asfiksi ve Hipoksik iskemik ensefalopati (HİE) için aşağıda verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Perinatal asfiksi ve HİE'li bebeklerde diyabetes insipitus gelişim riski yüksektir",
      "Gebelik yaşı >35 hafta olan Evre 2-3 HIE'li bebeklere hipotermi tedavisi önerilir",
      "Kord kan gazında pH değerinin <7.0 olması perinatal asfiksi için tanı kriteridir",
      "Evre 3 HİE'li bebeklerin tamamı ya sekelli kalır veya ölür",
      "Preterm bebeklerde en sık görülen beyin kanaması germinal matriks kanamasıdır"
    ],
    "correctAnswer": "Perinatal asfiksi ve HİE'li bebeklerde diyabetes insipitus gelişim riski yüksektir"
  },
  {
    "qNumber": "44",
    "question": "11 aylık kız hasta, desteksiz oturamama şikayetleri ile gittiği dış merkezden tarafımıza sevk edilmiş. Hastanın muayenesinde hipoaktif olduğu, iletişim kurmadığı görülüyor. Sadece anne sütü alan hasta ek gıda tüketmiyor. Annenin de bir dönem kansızlık nedeni ile ilaç kullandığı öğreniliyor. Hastanın muayenesinde soluk, hipoaktif olduğu, LAP ve hepatosplenomegalisinin olmadığı görülüyor. Destekli oturabiliyor ancak desteksiz oturma yok. Labaratuvarında Hb:6,5 gr/dl, MCV:106, WBC:4164/mm3, trombosit sayısı 71.000/mm3 olarak tespit ediliyor. Bu hasta ile ilgili olarak aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Bu hastada bu yaş grubunda fizyolojik anemi görülebileceği söylenmeli, hasta 1 ay sonra kontrole çağırılmalıdır.",
      "Hastada B 12 eksikliği düşünülerek kan homosistein ve idrar MMA gönderilmelidir",
      "Ayırıcı tanıda lösemi de düşünülebilir",
      "Anne B 12 düzeyine bakılmalıdır",
      "Hastaya mutlaka periferik yayma yapılmalı ve değerlendirilmelidir."
    ],
    "correctAnswer": "Bu hastada bu yaş grubunda fizyolojik anemi görülebileceği söylenmeli, hasta 1 ay sonra kontrole çağırılmalıdır."
  },
  {
    "qNumber": "45",
    "question": "6 YAŞ ERKEK HASTA, TROMBOSİTOPENİ VE ANEMİ NEDENİYLE DIŞ MERKEZDEN YÖNLENDİRİLİYOR. EKSTREMİTE FİLMLERİNDE RADİUS YOKLUĞU TESPİT EDİLİYOR. BU HASTA İÇİN AŞAĞIDAKİLERDEN HANGİSİ DOĞRUDUR?",
    "options": [
      "HASTADA BAŞ PARMAK ANOMALİSİ OLMAMASI NEDENİ İLE TAR SENDROMU DÜŞÜNÜLEBİLİR",
      "HASTA FANCONİ APLASTİK ANEMİSİ OLABİLİR. HASTADAN DEP TESTİ GÖNDERİLMELİDİR",
      "HASTADA ENFEKSİYONA SEKONDER SİTOPENİ DÜŞÜNÜLÜR. TAKİBE GEREK YOKTUR",
      "HASTADA MALİNİTE DÜŞÜNÜLEREK HEMEN KEMOTERAPİ BAŞLANMALIDIR",
      "HASTADA ITP DÜŞÜNÜLEREK IVIG TEDAVİSİ VERİLEBİLİR"
    ],
    "correctAnswer": "HASTADA BAŞ PARMAK ANOMALİSİ OLMAMASI NEDENİ İLE TAR SENDROMU DÜŞÜNÜLEBİLİR"
  },
  {
    "qNumber": "46",
    "question": "7 YAŞINDA KIZ HASTA, POLİKLİNİĞE HALSİZLİK, İŞTAHSIZLIK VE ATEŞ ŞİKAYETLERİ İLE BAŞVURUYOR. MUAYENESİNDE KARACİĞER VE DALAK 3 CM ELE GELMEKTE, EKSTREMİTELERDE YER YER EKİMOZLAR MEVCUT. ŞİKAYETLERİN YAKLAŞIK 2 HAFTADIR OLDUĞU ÖĞRENİLİYOR. ÖYKÜSÜNDEN BİR KAÇ YIL ÖNCE KARDEŞİNDE DE BENZER ÖYKÜ OLDUĞU VE TEDAVİ EDİLDİĞİ ÖĞRENİLEN HASTA KÖYDE YAŞIYOR VE ÇİĞ SÜTTEN PEYNİR YEME ÖYKÜSÜ DE MEVCUT. LABARATUVARINDA Hb:9,9 gr/dl, trombosit: 104.000/mm3, WBC:3400/MM3. HASTA İLE İLGİLİ OLARAK HANGİSİ YANLIŞTIR?",
    "options": [
      "HASTAYA BU MUAYENE VE LABARATUVAR BULGULARI İLE LÖSEMİ TANISI KONULUR.",
      "HASTADA BRUCELLA ENFEKSİYONU OLABİLİR.",
      "HASTANIN EKİMOZLARI MEVCUT ENFEKSİYONUN KEMİK İLİĞİ TUTULUMUNA BAĞLI OLABİLİR",
      "HASTANIN KARDEŞİNDE DE AYNI HASTALIK OLABİLİR. ALDIĞI TEDAVİ İRDELENMELİDİR",
      "HASTANIN AYIRICI TANISINDA ENFEKSİYONLAR, MALİNİTELER, DEPO HASTALIKLARI OLABİLİR."
    ],
    "correctAnswer": "HASTAYA BU MUAYENE VE LABARATUVAR BULGULARI İLE LÖSEMİ TANISI KONULUR."
  },
  {
    "qNumber": "47",
    "question": "Adrenalin (epinefrin) ile ilgili aşağıdakilerden hangisi yanlıstır?",
    "options": [
      "Adrenalin intravenöz yol ile 1/1000 solüsyon kullanılarak, 0.01 mg/kg dozda verilir.",
      "Adrenalin intravenöz yol ile 1/10.000 solüsyon kullanılarak 0.1 mL/kg dozunda uygulanmalıdır.",
      "Çocuklarda kardiyopulmoner resüsitasyon sırasında intravenöz/intraosseöz uygulanacak adrenalinin ilk ve sonraki dozları 0.01mg/kg' dır.",
      "Cilt altı, kas içi veya endotrakeal yoldan kullanıldığında 1/1000'lik adrenalin ampulleri tercih edilmelidir.",
      "Adrenalinin en yüksek tek dozu 1 mg'dır."
    ],
    "correctAnswer": "Adrenalin intravenöz yol ile 1/1000 solüsyon kullanılarak, 0.01 mg/kg dozda verilir."
  },
  {
    "qNumber": "48",
    "question": "Aşağıdakilerden hangisi lenadenopati biyopsi endikasyonudur?",
    "options": [
      "Tedaviye rağmen düzelmeyen sert fikse 3x2 cm servikal LAP",
      "İki gündür ateş şikayeti olan hastada 2X3 cm servikal kızarık LAP",
      "Bir yıldır olan servikal 2X1 cm LAP",
      "Pansitopenisi olan hastada servikal 2x1 cm LAP",
      "Ateşi 2 gündür olan, dalak 2 cm ele gelen servikal 2x1.5 cm LAP"
    ],
    "correctAnswer": "Tedaviye rağmen düzelmeyen sert fikse 3x2 cm servikal LAP"
  },
  {
    "qNumber": "49",
    "question": "2 yaşında kız hastanın hemoglobin 11 mg'dl, trombosit sayısı 45 000/mm3 MPV (ortalama trombosit volümü) 12 fl, beyaz küre 6500/mm3 bu hastanın ön tanısında aşağıdakilerden hangisi düşünülmez?",
    "options": [
      "Wiskott aldrich sendromu",
      "Alport sendromu",
      "Sebastian sendromu",
      "Fetchner sendromu",
      "Ebstein sendromu"
    ],
    "correctAnswer": "Wiskott aldrich sendromu"
  },
  {
    "qNumber": "50",
    "question": "15 yaşında erkek hasta solunum sıkıntısı şikayeti ile acile başvuruyor. hastanın fizik muyenesinde solunum sesleri bilateral az duyuluyor. Kan sayımında henoglobin 7.5 mg/dl MCV 85 fl, trombosit 48 000/mm3 beyaz küre 120 000/mm3. Bu hasta için aşağıdakilerden hangisi söylenebilir?",
    "options": [
      "Ön mediastende kitlesi olabilir",
      "Hastanın lökositozu enfeksiyona bağlı olabilir.",
      "Mikrositer anemisi vardır",
      "Trombositopenisi için trombosit verilmelidir",
      "Akciğer enfeksiyonu öncelikle düşünülmelidir."
    ],
    "correctAnswer": "Ön mediastende kitlesi olabilir"
  }
];
// Soruların devamı...
questions.push(
  {
    "qNumber": "51",
    "question": "Aşağıdaki boy kısalığı etiyolojilerinden hangisinde kemik yaşı takvim yaşına eşittir?",
    "options": [
      "Ailesel boy kısalığı",
      "Konstitusyonel büyüme ve ergenlik gecikmesi",
      "Konjenital hipotiroidi",
      "Büyüme hormonu eksikliği",
      "Puberte prekoks"
    ],
    "correctAnswer": "Ailesel boy kısalığı"
  },
  {
    "qNumber": "52",
    "question": "Üç aylık erkek hasta gelişme geriliği ve kabızlık şikayetleriyle başvurdu. Fizik muayenede kaba yüz görünümü, guatr ve soğuk cilt mevcuttu. Tanıda aşağıdakilerden hangisini öncelikle düşünürsünüz?",
    "options": [
      "Dishormonogenez",
      "Hipofiz adenomu",
      "Metabolik hastalık",
      "Büyüme hormonu eksikliği",
      "Panhipopituitarizm"
    ],
    "correctAnswer": "Dishormonogenez"
  },
  {
    "qNumber": "53",
    "question": "On yaşında erkek hasta canlı bakış ve çarpıntı şikayetiyle başvurdu. Fizik muayenede ek olarak tremor ve hipertansiyon saptandı, tiroid bezi palpabl idi. Öncelikle hangi ön tanıyı düşünürsünüz?",
    "options": [
      "Graves",
      "Eksojen tiroid hormonu alımı",
      "TSH eksikliği",
      "Tiroid disgenezisi",
      "McCune-Albright sendromu"
    ],
    "correctAnswer": "Graves"
  },
  {
    "qNumber": "54",
    "question": "Aşağıdakilerden hangisi tip 1 diyabette tanı anında öncelikle beklenen semptomlardan değildir?",
    "options": [
      "Büyümede duraksama",
      "Poliüri",
      "Polidipsi",
      "Polifaji",
      "Kilo kaybı"
    ],
    "correctAnswer": "Büyümede duraksama"
  },
  {
    "qNumber": "55",
    "question": "Aşağıdakilerden hangisi hipokalsemi bulgularından değildir?",
    "options": [
      "EKG'de kısa QT",
      "Kardiyak kontraktilite bozukluğu",
      "Tetani",
      "Konvülsiyon",
      "Chvostek bulgusu"
    ],
    "correctAnswer": "EKG'de kısa QT"
  },
  {
    "qNumber": "56",
    "question": "Aşağıdaki ilaç gruplarından hangisi allerjik rinitin bütün belirtilerini en güçlü biçimde baskılar?",
    "options": [
      "Nazal topikal steroidler",
      "Sistemik antihistaminler",
      "Nazal topikal dekonjestanlar",
      "Sistemik dekonjestanlar",
      "Nazal topikal antihistaminler"
    ],
    "correctAnswer": "Nazal topikal steroidler"
  },
  {
    "qNumber": "57",
    "question": "Hangileri Atopik dermatitin majör belirtileridir?\n1-Kaşıntı\n2-Adölesan dönemde fleksural dermatit\n3-İnfantil dönemde ekstensör dermatit\n4-Deri testi pozitifliği\n5-Deride kuruluk",
    "options": [
      "1, 2 ve 3",
      "1, 2, 3 ve 4",
      "Yalnız 1",
      "2 ve 3",
      "Hepsi"
    ],
    "correctAnswer": "1, 2 ve 3"
  },
  {
    "qNumber": "58",
    "question": "Beş yaşındaki erkek çocuk üç haftadır banyoda keselendiğinde, kardeşiyle güreştiğinde, vücudunun herhangi bir bölgesini kaşıdığında temas edilen bölgelerinde kırmızı, kaşıntılı döküntüler ve kabarmalar olması nedeniyle getiriliyor. Bu hasta için en olası tanı hangisidir?",
    "options": [
      "Dermatografik ürtiker",
      "Soğuk ürtikeri",
      "Kolinerjik ürtiker",
      "Vibratuar ürtiker",
      "Kronik idiopatik ürtiker"
    ],
    "correctAnswer": "Dermatografik ürtiker"
  },
  {
    "qNumber": "59",
    "question": "Aşağıdaki spirometrik verilerden hangisi geri dönüşümlü bronş tıkanıklığının belirtisidir?",
    "options": [
      "İnhaler kısa etkili bronkodilatör sonrası FEV1'de (birinci saniyedeki zorlu ekspiratuar hacim) %12 artış",
      "Sistemik kısa etkili kortikosteroid sonrası FVC'de (zorlu vital kapasite) %18 artış",
      "İnhaler kısa etkili bronkodilatör sonrası PEF'de (zirve ekspiratuar akım) %10 artış",
      "Inhaler kısa etkili kortikosteroid sonrası FVC'de %12 artış",
      "Sistemik kısa etkili kortikosteroid sonrası FEV1'de %12 artış"
    ],
    "correctAnswer": "İnhaler kısa etkili bronkodilatör sonrası FEV1'de (birinci saniyedeki zorlu ekspiratuar hacim) %12 artış"
  },
  {
    "qNumber": "60",
    "question": "Viral bir üst solunum yolu enfeksiyonu sonrası atak geçiren bir astımlı hastada aşağıdakilerden hangisinin akut atak tedavisinde yeri yoktur?",
    "options": [
      "Antiviral ajanlar",
      "İnhaler kısa etkili beta agonistler",
      "Oksijen",
      "Sistemik steroidler",
      "Inhaler ipratropium"
    ],
    "correctAnswer": "Antiviral ajanlar"
  },
  {
    "qNumber": "61",
    "question": "Adrenalin etkisinin yetersiz olduğu bir anafilaksi atağında aşağıdakilerden hangisi bir neden değildir?",
    "options": [
      "Hastanın glukagon kullanıyor olması",
      "Hastanın beta-blokür kullanıyor olması",
      "Hastanın ACE inhibitörü kullanıyor olması",
      "Adrenalinin düşük dozda yapılması",
      "Adrenalinin subkutan yapılması"
    ],
    "correctAnswer": "Hastanın glukagon kullanıyor olması"
  },
  {
    "qNumber": "62",
    "question": "Aşağıdaki bulgulardan hangisi immun yetmezlik düşündürmez?",
    "options": [
      "A) Kreşe giden 4 yaşında erkek çocukta yılda 6 defa olan ÜSYE",
      "A) Tedaviye yanıtsız atipik yerleşimli egzema",
      "A) Yılda 3-4 kez tekrarlayan pnömoni ve otit atakları",
      "A) Anne baba arasında akrabalık olması, kardeş ölümü varlığı",
      "A) 1 aylıkken başlayan kronik ishal"
    ],
    "correctAnswer": "A) Kreşe giden 4 yaşında erkek çocukta yılda 6 defa olan ÜSYE"
  },
  {
    "qNumber": "63",
    "question": "Diyabetik ketoasidoz tablosunda gelen bir çocukta aşağıdakilerden hangisi beklenen bir bulgudur?",
    "options": [
      "Serbest yağ asitlerinde artış",
      "Asetoasetat düzeyinde azalma",
      "Hipokolesterolemi",
      "İdrar glukozunda azalma",
      "Hipoosmalalite"
    ],
    "correctAnswer": "Serbest yağ asitlerinde artış"
  },
  {
    "qNumber": "64",
    "question": "Akut odağı olmayan hastaların değerlendirilmesi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır.",
      "Ateşi > 39°C, > 3 ay, beyaz küre >20000 mm3 olan hastaya arka ön akciğer grafisi çekilmelidir.",
      "<1 ay olan her bebek hastaneye yatırılarak tetkik tedavi edilmelidir.",
      "Toksik olan her bebek hastaneye yatırılarak tedavi edilmelidir.",
      "1-3 aylık bebekler risk kriterleri belirlenerek takip tedavi edilmelidir."
    ],
    "correctAnswer": "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır."
  },
  {
    "qNumber": "65",
    "question": "Meningokok hastalığında temaslı profilaksisinde çocuk hastalara aşağıdaki antibiyotiklerden hangisi önerilir?",
    "options": [
      "Rifampisin",
      "Meropenem",
      "Ciprofloksasin",
      "Trimetoprim sulfametoksazol",
      "Amoksisilin klavulonik asit"
    ],
    "correctAnswer": "Rifampisin"
  },
  {
    "qNumber": "66",
    "question": "Aşağıdakilerden hangisi TDT'inin yanlış negatif sonuçlanmasına neden olmaz?",
    "options": [
      "Akut bakteriyel menenjit",
      "Kızamık aşısı",
      "Bruselloz",
      "Kronik böbrek yetmezliği",
      "Lenfoma"
    ],
    "correctAnswer": "Akut bakteriyel menenjit"
  },
  {
    "qNumber": "67",
    "question": "Akut odağı olmayan hastaların değerlendirilmesi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır.",
      "Ateşi > 39°C, > 3 ay, beyaz küre >20000 mm3 olan hastaya arka ön akciğer grafisi çekilmelidir.",
      "<1 ay olan her bebek hastaneye yatırılarak tetkik tedavi edilmelidir.",
      "Toksik olan her bebek hastaneye yatırılarak tedavi edilmelidir.",
      "1-3 aylık bebekler risk kriterleri belirlenerek takip tedavi edilmelidir."
    ],
    "correctAnswer": "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır."
  },
  {
    "qNumber": "68",
    "question": "Aşağıdaki hastalık ve döküntü eşleştirmelerinden hangisi yanlıştır?",
    "options": [
      "Roseola infantum-Forcheimer lekesi",
      "Roseola infantum-Nagayama spot",
      "Kızamık-Koplik lekesi",
      "EBV-Gianotti crosti",
      "Kızıl-Pastia çizgileri"
    ],
    "correctAnswer": "Roseola infantum-Forcheimer lekesi"
  },
  {
    "qNumber": "69",
    "question": "Aşağıdakilerden hangisi androjen fazlalığı ile 46,XX cinsel gelişim bozukluğuna neden olur?",
    "options": [
      "P450 oksiredüktaz eksikliği",
      "Mikst ovotestis varlığı",
      "Kloakal ekstrofi",
      "WNT mutasyonu",
      "17-alfa hidroksilaz eksikliği"
    ],
    "correctAnswer": "P450 oksiredüktaz eksikliği"
  },
  {
    "qNumber": "70",
    "question": "Polikliniğize iki yaşında erkek hasta, yürümeme nedeni ile getirilmiştir. Aileden aldığınız öyküde 29 haftalık doğum sonrası 30 gün yoğun bakımda kaldığını bu süreçte mekanik ventilatör desteği aldığını öğreniyorsunuz. Başını zamanında tutmuş, destekli oturmaya 8 aylıkken başlamış, desteksiz oturma bir buçuk yaş civarında tarifleniyor, ellerinden destek alarak ve oturur şekilde emeklemesi var. Tekli kelimelerle bir kaç kelime konuşuyor, sosyal gülümsemesi var, çevreye ilgili, her iki kolunu cisimlere uzanırken eşit kullanıyor, tonus normal. Alt ekstremite derin tondon refleksleri canlı tespit ettiniz. Babinski cevabı her iki ayakta plantar fleksiyon. Bu hasta ile ilgili aşağıda verilen ifadelerden hangisi doğrudur?",
    "options": [
      "Hastanın serebral palsi ön tanısı ile gecikmeden fizik tedavi alması sağlanmalıdır",
      "Motor gelişim basamakları normal şekilde ilerlemiştir",
      "Hastanın dil gelişimi ve kişisel sosyal gelişiminde problem olması beklenmez",
      "Babinski cevabı plantar fleksiyon 1. motor nöron tutulum bulgusu olarak beklenen bir bulgudur",
      "Hastada öncelikle genetik ve metabolik hastalık düşünürüm"
    ],
    "correctAnswer": "Hastanın serebral palsi ön tanısı ile gecikmeden fizik tedavi alması sağlanmalıdır"
  },
  {
    "qNumber": "71",
    "question": "Yenidoğan muayenesine çağrıldınız, muayene sonrasında tespit ettiğiniz bulgular ve kranial görüntüleme sonuçları ile işaret ettiği risk eşleşmelerinden hangisi doğrudur?",
    "options": [
      "Lumbosakral bölgede kıllanma artışı- spinal disrafizm",
      "Mikrosefali- nörojenik mesane",
      "Lizensefali- ventriküloperitoneal şant gerekliliği",
      "Makrosefali- spinal disrafizm",
      "Dismorfik yüz görünümü- hipoksik iskemik ensefalopati"
    ],
    "correctAnswer": "Lumbosakral bölgede kıllanma artışı- spinal disrafizm"
  },
  {
    "qNumber": "72",
    "question": "Akut romatizmal ateşte en geç ortaya çıkan majör bulgu aşağıdakilerden hangisidir?",
    "options": [
      "Korea",
      "Subkutan nodüller",
      "Eriteme marginatum",
      "Artirit",
      "Artirit"
    ],
    "correctAnswer": "Korea"
  },
  {
    "qNumber": "73",
    "question": "Fallot tetralojisinde görülen hipersiyanotik spel tedavisinde aşağıdakilerden hangisi kullanılmaz?",
    "options": [
      "Dopamin infüzyonu",
      "Uzayan vakalarda uygun solutulma yapıldıktan sonra bikarbonat tedavisi",
      "Morfin sülfat verme",
      "Nazal oksijen verme",
      "Bacakları kalçadan ve dizden fleksiyona getirme"
    ],
    "correctAnswer": "Dopamin infüzyonu"
  },
  {
    "qNumber": "74",
    "question": "Atriyal septal defektler (ASD) için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Kalbin sol boşlukları büyüyebilir",
      "Özellijkle sekundum tip atriyal septal defektler kendiliğinden kapanabilir",
      "Endokardiyal yastık defektinin bir parçası olan ASD, ostium primum tipindedir",
      "İkinci kalp sesinde sabit çiftleşme duyulabilir",
      "En sık ostium sekundum tip ASD görülür"
    ],
    "correctAnswer": "Kalbin sol boşlukları büyüyebilir"
  },
  {
    "qNumber": "75",
    "question": "Fallot tetralojisi için aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "İzlemde kalp yetmezliği gelişebilir",
      "Cerrahi sonrası ömür boyu endokardit proflaksisi önerilir",
      "Telekardiyografide kalpte tahta pabuç görünümü olabilir",
      "Pulmoner odakta sistolik ejeksiyon üfürümü duyulur",
      "En sık görülen siyanotik doğumsal kalp hastalığıdır"
    ],
    "correctAnswer": "İzlemde kalp yetmezliği gelişebilir"
  },
  {
    "qNumber": "76",
    "question": "Beş yaşında erkek çocuk polikliniğinize baş ağrısı şikayeti ile getirildi. Yeni başlayan, şiddeti değişmeyen bir ağrı tarifliyor. Ağrı zamanını sorguladığınızda daha çok akşam saatlerinde olduğunu söylüyor. Baş ağrısı haftada bir defa oluyor ve 4-5 saat kadar devam ediyormuş. Başının daha çok sol tarafında zonklayıcı bir ağrı tarifleniyor. Ağrı kesiciye her zaman yanıt alamadıklarını ancak uyuduğu zaman ağrının azaldığını söylüyorlar. Bulantı ve kusma bazen ağrıya eşlik ediyor, ışık ve ses hassasiyeti belirgin şekilde tarifleniyor. Ağrı varken elindeki tüm işleri bıraktığı ve hareketten kaçındığını öğreniyorsunuz. Bu hastada kranial görüntüleme yapılmalı mı? Doğru açıklama ile birlikte olan en uygun seçeneği işaretleyin",
    "options": [
      "Yeni başlayan, şiddetli bir ağrı ve beş yaşında hasta olması nedeni ile görüntüleme yapılabilir",
      "Hasta migren ağrısı tarifliyor, aura olmadığı için görüntüleme gerekli değil",
      "Fotofobi ve fonofobi tariflendiği için görüntüleme yapılmalı",
      "Kranial görüntüleme tüm baş ağrılarına yapılmalı",
      "Nörolojik muayene bulgusu olmadığı sürece hiçbir baş ağrısına görüntüleme yapılması önerilmez"
    ],
    "correctAnswer": "Yeni başlayan, şiddetli bir ağrı ve beş yaşında hasta olması nedeni ile görüntüleme yapılabilir"
  },
  {
    "qNumber": "77",
    "question": "Çocukluk çağı baş ağrısı ile ilişkili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "a) Baş ağrısında, beyin görüntüleme tanı için en önemli aşamadır. Mutlaka beyin görüntüleme yapılmalıdır.",
      "a) 3 yaşının altında, 10 gündür devam eden şiddetli baş ağrısı ile getirilen bir çocukta muayene bulgularına bakılmaksızın Beyin görüntülemesi istenmelidir",
      "a) Baş ağrısı çocukluk çağında sık görülen bir durumdur, ayrıntılı nörolojik ve fizik muayene tanı açısından en önemli aşamadır, çoğu olğuda tanı koydurur",
      "Sabah şiddetli baş ağrısı, kusma olan bir çocukta kafa için basınç artışı düşünmemiz gerekir",
      "a) Miğren çocukluk çağında nispeden sık görülen bir durumdur, anne-babada migren varlığı tanı için önemli bir ipucudur"
    ],
    "correctAnswer": "a) Baş ağrısında, beyin görüntüleme tanı için en önemli aşamadır. Mutlaka beyin görüntüleme yapılmalıdır."
  },
  {
    "qNumber": "78",
    "question": "Çocukluk dönemindeki Non-Epileptik nöbetlerle ilişkili aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "a) Yenidoğan döneminde, apne sırasında, ağızda çekilme, gözde kayma yada pedal çevirme gibi hareketlerin varlığı, nöbet lehine değerlendirmek gerekir.",
      "a) Yenidoğan döneminde jitterness, tonik nöbetle karışabilir. Uykuda görülmesi önemli bir ayırt edici özelliğidir",
      "Senkop, süt çocukluğunda en sık görülen non-epileptik paroksismal olaydır. Demir eksikliği önemli bir nedendir. Kısa QT varlığı mutlaka incelenmelidir",
      "Non-epileptik nöbet ile epileptik nöbet ayırımında altın standart, beyin MR görüntülemedir",
      "Uyku myoklonusu çocukluk dönemde, atonik nöbet ile karışan nonepileptik olaylardan biridir"
    ],
    "correctAnswer": "a) Yenidoğan döneminde, apne sırasında, ağızda çekilme, gözde kayma yada pedal çevirme gibi hareketlerin varlığı, nöbet lehine değerlendirmek gerekir."
  },
  {
    "qNumber": "79",
    "question": "1. Çocukluk çağı epilepsileri ile ilişkili aşağıdaki cümlelerden hangisi yanlıştır?",
    "options": [
      "Lennox-Gestaut sendromu, süt çocukluğu döneminde düzelebilen, genellikle iyi huylu olarak bilinen bir epilepsi türüdür.",
      "Absans epilepsi, EEG de 3 Hz diken dalga deşarjı ile tanınabilen, çocukluk çağı epieptik sendromlarından biridir",
      "Gestaut epileptik sendromu, bir oksipital lop epilepsisidir. Baş ağrısı, ani görme problemleri oluşturabilir. Bu bulgularla nadiren migren ile karıştırılabilen bir çocukluk çağı epileptik sendromudu",
      "Rolandik Epilepsi, yaş ilişkili kendini sınırlayan bir sendromdur, ancak bazı olğularda nöropsikiyatrik yetersizlik oluşturması, özellikle dikkat eksikliği gelişimi önemli bir sorun olabilir",
      "Landau-Kleffner sendromunda Sendromunda, sözel işitsel ağnozi gelişir."
    ],
    "correctAnswer": "Lennox-Gestaut sendromu, süt çocukluğu döneminde düzelebilen, genellikle iyi huylu olarak bilinen bir epilepsi türüdür."
  },
  {
    "qNumber": "80",
    "question": "Onbir aylık erkek bebek ateş ve huzursuzluk yakınmasıyla getiriliyor. Geçmişte sağlıklı bebek, aşıları tam ve zamanında yapılmış. Fizik incelemede genel durumu orta, ateş ve huzursuzluk dışında patolojik bulgu saptanmıyor. En olası tanınızı seçiniz.",
    "options": [
      "İdrar yolu enfeksiyonu",
      "Sepsis",
      "Menenjit",
      "Akut otitis media",
      "Pnömoni"
    ],
    "correctAnswer": "İdrar yolu enfeksiyonu"
  },
  {
    "qNumber": "81",
    "question": "Dokuz yaşında kız hasta iki günden beri koyu kahverengi idrar yapıyor. Karın ağrısı, idrar yaparken ağrısı, idrara sıkışması olmamış. Hangisi ön tanılarınız arasında yer almaz?",
    "options": [
      "Ürolitiyazis",
      "Akut glomerulonefrit",
      "IgA nefropatisi",
      "IgA vasküliti",
      "Kronik glomerulonefrit"
    ],
    "correctAnswer": "Ürolitiyazis"
  },
  {
    "qNumber": "82",
    "question": "Beş yaşında erkek çocuk. Geçmişte bilinen hastalığı yok. Akranlarına göre benzer gelişimde. 10 gün önce ateşi, burun akıntısı öksürüğü olmuş. Birkaç gün önce göz kapaklarında şişlik başlamış, giderek tüm vücuda yayılmış. Fizik incelemede alt ekstremitelerde +3 gode bırakan ödemi olan hastada ön tanınız aşağıdakilerden hangisi olabilir?",
    "options": [
      "Nefrotik sendrom",
      "Malnutrisyon - Kwashiorkor",
      "Çölyak hastalığı",
      "Kronik karaciğer hastalığı",
      "Sağ kalp yetmezliği"
    ],
    "correctAnswer": "Nefrotik sendrom"
  },
  {
    "qNumber": "83",
    "question": "Herediter trozinemi tip 1 için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Akut (neonatal) formda (ilk 6 ay) progresif siroz, renal tubuler fonksiyon bozukluğu, D vitaminine dirençli rahitis, akut polinöropati krizleri görülür.",
      "İntoksikasyon tipinde metabolik hastalıklarındandır.",
      "Serum ve idrarda süksinil asetoasetat ve süksinil aseton artışı tanısaldır.",
      "Laboratuvarda, serum bilirubinleri, KCFT ve AFP yükselir. Generalize aminoasidüri vardır.",
      "Fumaril asetoasetat hidrolaz enzimi eksiktir."
    ],
    "correctAnswer": "Akut (neonatal) formda (ilk 6 ay) progresif siroz, renal tubuler fonksiyon bozukluğu, D vitaminine dirençli rahitis, akut polinöropati krizleri görülür."
  },
  {
    "qNumber": "84",
    "question": "Sekiz aylık, kız bebek, geçmişte sağlıklı görünümde, büyüme gelişmesi akranları ile benzer özelliklerde imiş. Birkaç gündür ishali ve kusması var. Dün akşamdan itibaren idrar miktarı giderek azalmış ve sabahtan beri idrar çıkarmamış. Ateşi olmuş ama ölçülmemiş. İlaç alımı yok. Fizik incelemede genel durumu kötü, fontaneli ve göz küreleri çökük, ağız mukozası kuru. Aşağıdakilerden hangisi ön tanılarınız arasında yer almaz?",
    "options": [
      "Akut glomerulonefrit",
      "Hemolitik üremik sendrom",
      "Gastroenterite sekonder dehidratasyon",
      "Hipovolemik şok",
      "Septik şok"
    ],
    "correctAnswer": "Akut glomerulonefrit"
  },
  {
    "qNumber": "85",
    "question": "Çocukluk yaş grubunda Kistik fibroziste aşağıdaki gastrointestinal bulgulardan hangisi beklenmez?",
    "options": [
      "Kolelitiyazis ve biliyer kolik",
      "Rektal prolapsus",
      "Hepatik steatoz, bilier fibrozis",
      "Distal intestinal obstrüksiyon sendromu",
      "İnvajinasyon"
    ],
    "correctAnswer": "Kolelitiyazis ve biliyer kolik"
  },
  {
    "qNumber": "86",
    "question": "Çocukluk dönemi aşıları için aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Konjuge pnömokok aşısı 2,4,6. aylarda uygulanır",
      "Suçiçeği (varisella) aşısı 12. ayda tek doz yapılır.",
      "Ölü (inaktif) poliovirüs aşısı (İPA); 2,4,6. ay ve 18.ay da yapılır. Canlı poliovirüs aşısı (OPA), oral yolla IPV'nın 2 dozu tamamlandıktan sonra 6. ve 18. aylarda 2 doz olarak verilir.",
      "Hepatit A aşısında uygulama zamanı: 1. doz, 18. ayın sonunda 2. doz, 24. ayın sonunda yapılır.",
      "Rota Virus aşısı, 1. doz için en erken yaş 6 hafta olarak uygulanabilir ve en geç de 14 hafta+ 6 gün de uygulanabilir. Serisinin son dozu en geç yaş 8 aylıkken yapılabilir."
    ],
    "correctAnswer": "Konjuge pnömokok aşısı 2,4,6. aylarda uygulanır"
  },
  {
    "qNumber": "87",
    "question": "Ensefalopati ve koma nedeni ile başvuran ve hiperamonyemisi saptanan bir bebekte ayırıcı tanı için aşağıdaki tetkiklerden hangisi öncelikle yapılmalıdır?",
    "options": [
      "Kan gazı",
      "Kan şekeri",
      "Karnitin-açilkarnitin profili",
      "Kan aminoasitleri",
      "İdrar organik asit analizi"
    ],
    "correctAnswer": "Kan gazı"
  },
  {
    "qNumber": "88",
    "question": "Annesi tarafından markalı çamaşır suyu içmesi sonrası acile getirilen 3 yaşındaki çocukta aşağıdakilerden hangisi yapılmalıdır?",
    "options": [
      "Oral verilmez ve gözlemde tutulur, takiplerinde sorun olmazsa ek girişim gerekmez.",
      "Öncelikle bol miktarda su içirilerek çamaşır suyunun koroziv etkisi azaltılmaya çalışılır.",
      "Hemen Nasogastrik Sonda takılarak çamaşır suyu boşaltılır.",
      "Acil endoskopi yapılarak koroziv etki derecesi araştırılmalıdır.",
      "Hemen kusuturulur."
    ],
    "correctAnswer": "Oral verilmez ve gözlemde tutulur, takiplerinde sorun olmazsa ek girişim gerekmez."
  },
  {
    "qNumber": "89",
    "question": "Aşağıdakilerden hangisi yabancı cisim aspirasyonu şüphesi ile acil servise başvuran hastanın çekilen akciğer filmi bulguları arasında yer almaz?",
    "options": [
      "Hiçbiri",
      "Normal akciğer filmi",
      "Tek taraflı havalanma fazlalığı",
      "Atelektazi",
      "Radyoopak yabancı cismin kendisi"
    ],
    "correctAnswer": "Hiçbiri"
  },
  {
    "qNumber": "90",
    "question": "Aşağıdakilerden hangisi infantil döneminde görülen alt gastrointestinal kanama nedeni değildir?",
    "options": [
      "Nekrotizan enterokolit",
      "İnvajinasyon",
      "Anal fissür",
      "Polipler",
      "Enfeksiyöz rektal kanama"
    ],
    "correctAnswer": "Nekrotizan enterokolit"
  },
  {
    "qNumber": "91",
    "question": "Çocuklarda cerrahi soruna yönelik öykü alabilme ve muayene ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Karın ağrısı şikayeti ile başvuran çocuk hastanın inguinal bölge, genital bölge ya da anal bölgesinin muayene edilmesine gerek yoktur.",
      "Çocuk hasta mümkün olduğunca çıplak muayene edilmelidir.",
      "Karın muayenesi yapılırken inspeksiyondan sonra palpasyon yapılmadan önce mutlaka barsak sesleri dinlenmelidir.",
      "Yabancı cicim aspirasyonu şüphesi ile başvuran çocuk hastanın akciğer sesleri bilateral olarak dinlenmelidir.",
      "Cerrahi hastadan alınan öykü ayrıntılı alınmalı ve geçirdiği ameliyat, kaza veya mevcut hastalıklar sorgulanmalıdır."
    ],
    "correctAnswer": "Karın ağrısı şikayeti ile başvuran çocuk hastanın inguinal bölge, genital bölge ya da anal bölgesinin muayene edilmesine gerek yoktur."
  },
  {
    "qNumber": "92",
    "question": "Üç haftalık erkek bebek, projektil safrasız kusma şikayeti ile çocuk acil servisine başvuruyor. Bakılan kan gazında metabolik alkolozu olan hastada öncelikli tanınız nedir?",
    "options": [
      "Konjenital hipertrofik pilor stenozu",
      "Anal atrezi",
      "Volvulus",
      "Nekrotizan enterokolit",
      "İdrar yolu enfeksiyonu"
    ],
    "correctAnswer": "Konjenital hipertrofik pilor stenozu"
  },
  {
    "qNumber": "93",
    "question": "3 kez ateşli idrar yolu enfeksiyonu geçirme nedeni ile polikliniğe başvuran 10 aylık erkek bebeğin antenal hidronefrozu olduğu ancak doğum sonrası kontrole getirilmediği öğreniliyor. Fizik muayenede fimozis saptanmayan hastada bundan sonra yapılması gereken tetkik ve tedavi nasıl olmalıdır?",
    "options": [
      "Renal USG ve Voiding Sistoüretrografi istenir.",
      "Tekrar enfeksiyon geçirirse başvurması söylenir, ek tetkik istenmez.",
      "Profilaktik antibiyotik başlanır, ek tetkik istenmez.",
      "MAG3 sintigrafisi istenir.",
      "Sünnet yapılır."
    ],
    "correctAnswer": "Renal USG ve Voiding Sistoüretrografi istenir."
  },
  {
    "qNumber": "94",
    "question": "Aşağıdakilerden hangisi \"Boş Skrotum\" ayırıcı tanısında düşünülmez?",
    "options": [
      "Teratom",
      "Konjenital İnmemiş Testis",
      "Ektopik Testis",
      "Asendan (Çıkan) Testis",
      "Retraktil Testis"
    ],
    "correctAnswer": "Teratom"
  },
  {
    "qNumber": "95",
    "question": "Preadölesan bir kız çocuğunda vajinal kanama varlığında hangisi öncelikle düşünülmez?",
    "options": [
      "K vitamini eksikliği",
      "Genital Travma",
      "Çocuk İstismarı",
      "Yabancı Cisim",
      "EnfeksiyVajinit (Shigella)"
    ],
    "correctAnswer": "K vitamini eksikliği"
  },
  {
    "qNumber": "96",
    "question": "Enürezis nokturna tedavisine ilişkin aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Tedavide uzun vadede en başarılı tedavi yöntemi alarm cihazıdır.",
      "İlaç ya da alarm cihazı ile tedaviden fayda gören olgularda tedavi, fayda görüldükten hemen sonra kesilebilir.",
      "Tedavide çocuğun motivasyonundan çok ailenin motivasyonu önemlidir.",
      "Akşam sıvı kısıtlaması ebeveyn kontrolünde olmalı ve en az 5 saat önce sıvı alımı kısıtlanmalıdır.",
      "Aile çocuğun idrar kaçırma ihtimale karşı gece bezlemelerine devam edebilir."
    ],
    "correctAnswer": "Tedavide uzun vadede en başarılı tedavi yöntemi alarm cihazıdır."
  },
  {
    "qNumber": "97",
    "question": "16 yaş erkek hasta acil servise iki gün önce başlayan kollarında kasılma, yüksek ateş, kendi halinde olmama sebebiyle acile başvuran hasta tarafımıza danışılıyor. Hastanın alınan öyküsünde Otizm Spektrum Bozukluğu ve Anlıksal Yeti Yitimi sebebiyle çocuk ve ergen psikiyatrisi takibi olduğu, sinirlilik, kendine etrafa zarar verme, uygunsuz mastürbatif davranışlar gibi şikayetlerinden dolayı uzun dönemdir birçok ilaç kullandığı öğrenilmiştir. Hastanın güncel tedavisinin risperidon (antipsikotik) 4 mg/gün, aripirazol (antipsikotik) 15 mg/gün ve escitalopram 5 mg/gün olduğu, iki gün önce etrafa zarar verici davranışlarının olması sebebiyle acil servis başvurularında hastaya IM olarak Zuklopentiksol (Clopixol Acuphase) (antipsikotik) 150mg/ml tedavisi uygulandığı bilgisi edinilmiştir. Hastanın bilinen ek bir hastalığı bulunmamaktadır. Hastanın fizik muayenesinde hastanın somnolansta olduğu, üst ve alt extremitede yaygın rijiditesi olduğu tespit edilmiştir. Hastanın vital değerleri KB: 90/50mmHg, Ateş: 39.6°C, Nabız: 122 atım/dk ve solunum sayısı 24/dk olarak tespit edilmiştir. Bu hastada mevcut durumda düşünülmesi gereken en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Nöroleptik malign sendrom",
      "Akut distoni",
      "Serotenerjik sendrom",
      "İdipatik malign katatoni",
      "Antikolinerjik sendrom"
    ],
    "correctAnswer": "Nöroleptik malign sendrom"
  },
  {
    "qNumber": "98",
    "question": "Aşağıdakilerden hangisi çocuk istismarında izlenen yüksek spesifisitesi olan kırıklardan değildir?",
    "options": [
      "Klavikula kırığı",
      "Posterior kosta kırığı",
      "Spinöz proses kırığı",
      "Sternum kırığı",
      "Skapula kırığı"
    ],
    "correctAnswer": "Klavikula kırığı"
  },
  {
    "qNumber": "99",
    "question": "Aşağıdakilerden hangisi pediatrik akciğer grafisi için yanlıştır?",
    "options": [
      "5 yaşına kadar trakeanın sola doğru deviasyon göstermesi normaldir.",
      "Yenidoğanda kardiyotorasik oranın üst sınırı %65'tir.",
      "Hiler vasküler konturlar erişkindeki gibi belirgin değildir.",
      "Anterior bileşke çizgisi izlenmez.",
      "Timus gölgesi nedeni ile aorta ve ana pulmoner arteri seçmek zordur."
    ],
    "correctAnswer": "5 yaşına kadar trakeanın sola doğru deviasyon göstermesi normaldir."
  },
  {
    "qNumber": "100",
    "question": "Aşağıda romatolojik hastalıklar ile sıklıkla görülen ateş süresi eşleştirilmiştir. Doğruyu işaretleyiniz.",
    "options": [
      "Muckle-Wells Sendromu - 4 gün",
      "Mevalonat kinaz eksikliği - 2 gün",
      "Ailesel soğuk otoinflamatuvar sendrom - 12 gün",
      "Periyodik ateş aftöz stomatit farenjit adenit- 1 gün",
      "Ailesel Akdeniz Ateşi - 2 saat"
    ],
    "correctAnswer": "Muckle-Wells Sendromu - 4 gün"
  }
);


// --- Test Mantığı ---
// (Bir öncekiyle aynı, değişiklik yok)

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        // Seçenekleri karıştır
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Karıştırılmış seçenekler için buton oluştur
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
