/* =========================================================
   SONG LIST
========================================================= */

const songs = [
  {
    "title": "Munjaane Manjalli",
    "artist": "Raghu Dixit",
    "file": "songs/Munjaane Manjalli (PenduJatt.dev).mp3",
    "cover": "Covers/munjane-manjalli.jpg",
    "duration": 340.32
  },
  {
    "title": "Anthu Inthu",
    "artist": "Udit Narayan, K. S. Chitra",
    "file": "songs/Anthu Inthu (PenduJatt.dev).mp3",
    "cover": "Covers/anthu-inthu.jpg",
    "duration": 291.6
  },
  {
    "title": "Baa Nodu Gelathi",
    "artist": "Sonu Nigam",
    "file": "songs/Baa-Nodu-Gelathi.mp3",
    "cover": "Covers/baa-nodu-gelathi.jpg",
    "duration": 242.28
  },
  {
    "title": "Male Baruvahagide",
    "artist": "Shreya Ghoshal",
    "file": "songs/Male Baruvahagide (PenduJatt.dev).mp3",
    "cover": "Covers/male-baruvaga-haagide.jpg",
    "duration": 283.43
  },
  {
    "title": "Moggina Manasali",
    "artist": "Shreya Ghoshal",
    "file": "songs/Moggina Manasali (PenduJatt.dev).mp3",
    "cover": "Covers/moggina-manasali.jpg",
    "duration": 310.18
  },
  {
    "title": "Avalu",
    "artist": "Rajesh, Gurukiran",
    "file": "songs/Avalu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-avalu.jpg",
    "duration": 251.66
  },
  {
    "title": "Baare Baare Kalyana",
    "artist": "Udit Narayan, K. S. Chithra",
    "file": "songs/Baare Baare Kalyana (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-baare-baare-kalyana.jpg",
    "duration": 211.38
  },
  {
    "title": "Bachiko Nannalli",
    "artist": "R.P. Patnaik, Shreya Ghoshal",
    "file": "songs/Bachiko Nannalli (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-bachiko-nannalli.jpg",
    "duration": 253.99
  },
  {
    "title": "Baninda Baa Chandira",
    "artist": "Sonu Nigam, Gurukiran",
    "file": "songs/Baninda Baa Chandira (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-baninda-baa-chandira.jpg",
    "duration": 245.32
  },
  {
    "title": "Dinavella Hasivilla",
    "artist": "Srinivas, K. S. Chithra, Gurukiran",
    "file": "songs/Dinavella Hasivilla (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-dinavella-hasivilla.jpg",
    "duration": 306.02
  },
  {
    "title": "E Preethi",
    "artist": "Rajesh, Gurukiran",
    "file": "songs/E Preethi (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-e-preethi.jpg",
    "duration": 280.01
  },
  {
    "title": "Ede Chippinalli",
    "artist": "Rajesh, K. S. Chithra, Hamsalekha",
    "file": "songs/Ede Chippinalli (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ede-chippinalli.jpg",
    "duration": 349.41
  },
  {
    "title": "Ee Nanna Kannaane",
    "artist": "Udit Narayan, Mahalakshmi, Gurukiran",
    "file": "songs/Ee Nanna Kannaane (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ee-nanna-kannaane.jpg",
    "duration": 311.72
  },
  {
    "title": "Ee Touchali",
    "artist": "Lakshmi, Gurukiran",
    "file": "songs/Ee Touchali (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ee-touchali.jpg",
    "duration": 248.22
  },
  {
    "title": "El Elinda",
    "artist": "Gurukiran, Anuradha Paudwal",
    "file": "songs/El Elinda (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-el-elinda.jpg",
    "duration": 285.05
  },
  {
    "title": "Ellinda Aarambavo",
    "artist": "Udit Narayan, K. S. Chithra",
    "file": "songs/Ellinda Aarambavo (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ellinda-aarambavo.jpg",
    "duration": 293.04
  },
  {
    "title": "Hamsave Hamsave-Sonu Nigam",
    "artist": "Sonu Nigam, K. S. Chithra",
    "file": "songs/Hamsave Hamsave-Sonu Nigam (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-hamsave-hamsave-sonu-nigam.jpg",
    "duration": 281.6
  },
  {
    "title": "Hrudayada Olage Hruda",
    "artist": "S.P. Balasubrahmanyam, Kavitha Krishnamurthy, Gurukiran",
    "file": "songs/Hrudayada Olage Hruda (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-hrudayada-olage-hruda.jpg",
    "duration": 271.05
  },
  {
    "title": "Jinu Jinugo",
    "artist": "S.P. Balasubrahmanyam, K. S. Chithra, Gurukiran",
    "file": "songs/Jinu Jinugo (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-jinu-jinugo.jpg",
    "duration": 267.02
  },
  {
    "title": "Kaalavannu Tadeyoru",
    "artist": "Hariharan, Gurukiran",
    "file": "songs/Kaalavannu Tadeyoru (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-kaalavannu-tadeyoru.jpg",
    "duration": 306.52
  },
  {
    "title": "Kadalu Datibanda",
    "artist": "Udit Narayan, Gurukiran",
    "file": "songs/Kadalu Datibanda (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-kadalu-datibanda.jpg",
    "duration": 270.94
  },
  {
    "title": "Manase Manase",
    "artist": "Rajesh Krishnan, K. S. Chithra",
    "file": "songs/Manase Manase (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-manase-manase.jpg",
    "duration": 375.98
  },
  {
    "title": "Meghakke Megha",
    "artist": "Hariharan, K. S. Chithra",
    "file": "songs/Meghakke Megha (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-meghakke-megha.jpg",
    "duration": 357.46
  },
  {
    "title": "Missamma Kissamma",
    "artist": "Ramana Gogula, Nanditha",
    "file": "songs/Missamma Kissamma (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-missamma-kissamma.jpg",
    "duration": 275.07
  },
  {
    "title": "Moda Modalu",
    "artist": "Kaviraj, Rajesh Krishnan, Nanditha",
    "file": "songs/Moda Modalu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-moda-modalu.jpg",
    "duration": 326.95
  },
  {
    "title": "Monalisa",
    "artist": "Sonu Nigam, Vasundhara Das, Valeesha-Sandeep",
    "file": "songs/Monalisa (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-monalisa.jpg",
    "duration": 272.01
  },
  {
    "title": "Mysore Mallige",
    "artist": "Rajesh Krishnan, K. S. Chithra, K. Kalyan",
    "file": "songs/Mysore Mallige (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-mysore-mallige.jpg",
    "duration": 242.13
  },
  {
    "title": "Naanu Hotthare Edhbittu",
    "artist": "Raju Ananthaswamy, Aradhana, Gurukiran",
    "file": "songs/Naanu Hotthare Edhbittu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-naanu-hotthare-edhbittu.jpg",
    "duration": 242.81
  },
  {
    "title": "Nannali Naanilla",
    "artist": "Udit Narayan, Shamitha, Gurukiran",
    "file": "songs/Nannali Naanilla (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-nannali-naanilla.jpg",
    "duration": 253.02
  },
  {
    "title": "Nannolave",
    "artist": "Rajesh Krishnan, K. S. Chithra",
    "file": "songs/Nannolave (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-nannolave.jpg",
    "duration": 333.66
  },
  {
    "title": "Nee Amrithadhare",
    "artist": "Nagathihalli Chandrashekhar, Harish Raghavendra, Supriya Lohith",
    "file": "songs/Nee Amrithadhare (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-nee-amrithadhare.jpg",
    "duration": 285.78
  },
  {
    "title": "Neene Nanna Dreamalli",
    "artist": "Vidya",
    "file": "songs/Neene Nanna Dreamalli (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-neene-nanna-dreamalli.jpg",
    "duration": 282.67
  },
  {
    "title": "Neene Neene",
    "artist": "R.P. Patnaik, Kunal Ganjawala",
    "file": "songs/Neene Neene (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-neene-neene.jpg",
    "duration": 293.83
  },
  {
    "title": "Nijana Nijana",
    "artist": "Rajesh, Venkat Narayan",
    "file": "songs/Nijana Nijana (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-nijana-nijana.jpg",
    "duration": 364.02
  },
  {
    "title": "O Aajare",
    "artist": "Udit Narayan, Mahalakshmi",
    "file": "songs/O Aajare (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-o-aajare.jpg",
    "duration": 272.72
  },
  {
    "title": "O Sona",
    "artist": "Hariharan, Kichcha Sudeepa",
    "file": "songs/O Sona (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-o-sona.jpg",
    "duration": 352.13
  },
  {
    "title": "Oora Kannu",
    "artist": "Raju Ananthaswamy, Sonu Kakkar",
    "file": "songs/Oora Kannu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-oora-kannu.jpg",
    "duration": 296.96
  },
  {
    "title": "Preethi Neenillade",
    "artist": "Sonu Nigam, K. S. Chithra",
    "file": "songs/Preethi Neenillade (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-preethi-neenillade.jpg",
    "duration": 336.33
  },
  {
    "title": "Preethi Yeke",
    "artist": "R.P. Patnaik",
    "file": "songs/Preethi Yeke (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-preethi-yeke.jpg",
    "duration": 319.71
  },
  {
    "title": "Preethiye Ninna",
    "artist": "Rajesh Krishnan, Swarnalatha",
    "file": "songs/Preethiye Ninna (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-preethiye-ninna.jpg",
    "duration": 283.01
  },
  {
    "title": "Priya Priya",
    "artist": "S.P. Balasubrahmanyam, Sangeetha, Deva",
    "file": "songs/Priya Priya (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-priya-priya.jpg",
    "duration": 253.52
  },
  {
    "title": "Saagariye",
    "artist": "—",
    "file": "songs/Saagariye (PenduJatt.dev).mp3",
    "cover": "favicon.png",
    "duration": 262.11
  },
  {
    "title": "Sadillade",
    "artist": "Udit Narayan, Sowmya Raoh, Gurukiran",
    "file": "songs/Sadillade (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-sadillade.jpg",
    "duration": 293.22
  },
  {
    "title": "Serithu Mana",
    "artist": "Sonu Nigam, Shreya Goshal, Gurukiran",
    "file": "songs/Serithu Mana (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-serithu-mana.jpg",
    "duration": 302.16
  },
  {
    "title": "Srigandada Gombe",
    "artist": "Rajesh Krishnan, K. S. Chithra, K. Kalyan",
    "file": "songs/Srigandada Gombe (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-srigandada-gombe.jpg",
    "duration": 328.88
  },
  {
    "title": "Telephone Gelathi",
    "artist": "Rajesh Krishnan",
    "file": "songs/Telephone Gelathi (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-telephone-gelathi.jpg",
    "duration": 330.0
  },
  {
    "title": "Usiraguve Hasiraguve",
    "artist": "K. Kalyan, Srinivas, Shreya Ghoshal",
    "file": "songs/Usiraguve Hasiraguve (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-usiraguve-hasiraguve.jpg",
    "duration": 261.8
  },
  {
    "title": "Usire Usire",
    "artist": "Rajesh Krishnan",
    "file": "songs/Usire Usire (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-usire-usire.jpg",
    "duration": 339.02
  },
  {
    "title": "Vasantha Masadalli",
    "artist": "Unni Krishnan, Anuradha Sriram, Kichcha Sudeepa",
    "file": "songs/Vasantha Masadalli (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-vasantha-masadalli.jpg",
    "duration": 344.45
  },
  {
    "title": "Yamini Yamini",
    "artist": "S.P. Balasubrahmanyam, K. S. Chithra",
    "file": "songs/Yamini Yamini (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-yamini-yamini.jpg",
    "duration": 291.94
  },
  {
    "title": "Yello Jogappa",
    "artist": "Shankarmahadevan, Sunitha S. Murali, Gurukiran",
    "file": "songs/Yello Jogappa (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-yello-jogappa.jpg",
    "duration": 322.09
  },
  {
    "title": "Yendu Kanda Kanasu",
    "artist": "K. Kalyan, Rajesh Krishnan, Kavita Krishnamurthy",
    "file": "songs/Yendu Kanda Kanasu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-yendu-kanda-kanasu.jpg",
    "duration": 348.37
  },
  {
    "title": "Hoo Kanasa Jokali",
    "artist": "Hemanth, Nandhitha, Sadhu Kokila",
    "file": "songs/Hoo Kanasa Jokali (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-hoo-kanasa-jokali.jpg",
    "duration": 268.56
  },
  {
    "title": "En Chanda",
    "artist": "Shreya Goshal, Mani Sharma",
    "file": "songs/En Chanda (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-en-chanda.jpg",
    "duration": 307.36
  },
  {
    "title": "Jothe Jotheyali",
    "artist": "Puneeth Rajkumar, Shreya Ghoshal",
    "file": "songs/Jothe Jotheyali (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-jothe-jotheyali.jpg",
    "duration": 298.79
  },
  {
    "title": "Surya Kannu",
    "artist": "Rajesh Krishnan, V. Harikrishna",
    "file": "songs/Surya Kannu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-surya-kannu.jpg",
    "duration": 150.75
  },
  {
    "title": "Isthanu",
    "artist": "Udit Narayan, Nanditha",
    "file": "songs/Isthanu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-isthanu.jpg",
    "duration": 258.93
  },
  {
    "title": "Ninnidale",
    "artist": "Sonu Nigam",
    "file": "songs/Ninnidale (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ninnidale.jpg",
    "duration": 78.65
  },
  {
    "title": "Jaji Mallige",
    "artist": "Vijay Ragavendra, Shreya Goshal, S.A. Rajkumar",
    "file": "songs/Jaji Mallige (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-jaji-mallige.jpg",
    "duration": 319.01
  },
  {
    "title": "Ade Bhoomi Ade Baanu",
    "artist": "Sonu Nigam",
    "file": "songs/Ade Bhoomi Ade Baanu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ade-bhoomi-ade-baanu.jpg",
    "duration": 324.39
  },
  {
    "title": "Summane Summane",
    "artist": "Bombay Jayashri, V. Harikrishna",
    "file": "songs/Summane Summane (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-surya-kannu.jpg",
    "duration": 287.74
  },
  {
    "title": "Ee Sanje Yakagide",
    "artist": "Sonu Nigam",
    "file": "songs/Ee Sanje Yakagide (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ee-sanje-yakagide.jpg",
    "duration": 312.11
  },
  {
    "title": "Nee Sheetala",
    "artist": "Sonu Nigam, K. S. Chithra, R.P. Patnaik",
    "file": "songs/Nee Sheetala (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-nee-sheetala.jpg",
    "duration": 261.02
  },
  {
    "title": "Yeno Onthara",
    "artist": "Shaan, Shreya Ghoshal",
    "file": "songs/Yeno Onthara (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-yeno-onthara.jpg",
    "duration": 297.8
  },
  {
    "title": "Ondonde",
    "artist": "Rajesh, Raksha Arvindu, Sadhu Kokila",
    "file": "songs/Ondonde (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ondonde.jpg",
    "duration": 272.74
  },
  {
    "title": "Kavithe Kavithe",
    "artist": "Vijay Prakash, V. Harikrishna",
    "file": "songs/Kavithe Kavithe (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-kavithe-kavithe.jpg",
    "duration": 254.82
  },
  {
    "title": "Ninaane Ninaane",
    "artist": "Kunal Ganjawala, K. S. Chithra, Sadhu Kokila",
    "file": "songs/Ninaane Ninaane (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ninaane-ninaane.jpg",
    "duration": 305.19
  },
  {
    "title": "Saviyo Saviyo",
    "artist": "R. P. Patnaik, Sonu Nigam, Shreya Ghoshal",
    "file": "songs/Saviyo Saviyo (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-saviyo-saviyo.jpg",
    "duration": 333.53
  },
  {
    "title": "Mungaru Maleye",
    "artist": "Yogaraj Bhat, Sonu Nigam",
    "file": "songs/Mungaru Maleye (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-mungaru-maleye.jpg",
    "duration": 289.99
  },
  {
    "title": "Yenaithu Nanage Ee Dina",
    "artist": "Kunal Ganjawala, Mani Sharma",
    "file": "songs/Yenaithu Nanage Ee Dina (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-yenaithu-nanage-ee-dina.jpg",
    "duration": 301.61
  },
  {
    "title": "Haage Summane",
    "artist": "Sonu Nigam",
    "file": "songs/Haage Summane (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-haage-summane.jpg",
    "duration": 292.47
  },
  {
    "title": "Minchagi Neenu",
    "artist": "Sonu Nigam, V. Harikrishna",
    "file": "songs/Minchagi Neenu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-minchagi-neenu.jpg",
    "duration": 265.46
  },
  {
    "title": "Nenapirali Preethi Patavalla",
    "artist": "Chethan Sosca, K. S. Chithra, Hamsalekha",
    "file": "songs/Nenapirali Preethi Patavalla (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-nenapirali-preethi-patavalla.jpg",
    "duration": 374.02
  },
  {
    "title": "Mathu Nannolu",
    "artist": "Sonu Nigam, Shreya Goshal, V. Harikrishna",
    "file": "songs/Mathu Nannolu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-mathu-nannolu.jpg",
    "duration": 311.72
  },
  {
    "title": "Ommomme Heegu",
    "artist": "Aisha Chennai, Jubin",
    "file": "songs/Ommomme Heegu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ommomme-heegu.jpg",
    "duration": 257.62
  },
  {
    "title": "Hudugi Hudugi",
    "artist": "Kunal Ganjawala",
    "file": "songs/Hudugi Hudugi (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-hudugi-hudugi.jpg",
    "duration": 311.01
  },
  {
    "title": "Aaradha Gaaya",
    "artist": "Vishal Mishra, Yogaraj Bhat",
    "file": "songs/Aaradha Gaaya (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-aaradha-gaaya.jpg",
    "duration": 320.97
  },
  {
    "title": "Aramage",
    "artist": "Sonu Nigam, Shreya Ghoshal, Mano Murthy",
    "file": "songs/Aramage (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-aramage.jpg",
    "duration": 293.67
  },
  {
    "title": "Avarivarajothe",
    "artist": "Sonu Nigam, Anuradha Bhat",
    "file": "songs/Avarivarajothe (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-avarivarajothe.jpg",
    "duration": 253.31
  },
  {
    "title": "Bisilu Kudureyondu",
    "artist": "Rajesh Krishnan, Yogaraj Bhat",
    "file": "songs/Bisilu Kudureyondu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-bisilu-kudureyondu.jpg",
    "duration": 202.95
  },
  {
    "title": "Chendutiya Pakkadali",
    "artist": "Sonu Nigam",
    "file": "songs/Chendutiya Pakkadali (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-chendutiya-pakkadali.jpg",
    "duration": 330.81
  },
  {
    "title": "Chinna Hele Hegiruve",
    "artist": "Sonu Nigam, Shreya Ghoshal",
    "file": "songs/Chinna Hele Hegiruve (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-chinna-hele-hegiruve.jpg",
    "duration": 313.29
  },
  {
    "title": "Ello Maleyagide",
    "artist": "Sonu Nigam, Mano Murthy",
    "file": "songs/Ello Maleyagide (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ello-maleyagide.jpg",
    "duration": 249.08
  },
  {
    "title": "Eradu Jadeyannu",
    "artist": "Sonu Nigam, Shreya Ghoshal",
    "file": "songs/Eradu Jadeyannu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-eradu-jadeyannu.jpg",
    "duration": 285.44
  },
  {
    "title": "Gaganave Baagi",
    "artist": "Shreya Ghoshal",
    "file": "songs/Gaganave Baagi (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-gaganave-baagi.jpg",
    "duration": 281.29
  },
  {
    "title": "Geleyane",
    "artist": "V.Nagendra Prasad, Kichcha Sudeepa, Dr. Shamitha Malnad",
    "file": "songs/Geleyane (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-geleyane.jpg",
    "duration": 236.33
  },
  {
    "title": "Hrudayave Bayaside Ninnane",
    "artist": "Sonu Nigam",
    "file": "songs/Hrudayave Bayaside Ninnane (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-hrudayave-bayaside-ninnane.jpg",
    "duration": 253.39
  },
  {
    "title": "Jotheyalli Nee Baro",
    "artist": "Shaan, Shreya Goshal, Sujeet Shetty",
    "file": "songs/Jotheyalli Nee Baro (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-jotheyalli-nee-baro.jpg",
    "duration": 285.1
  },
  {
    "title": "Just Maath Maathalli",
    "artist": "Raghu Dixit",
    "file": "songs/Just Maath Maathalli (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-munjaane-manjalli.jpg",
    "duration": 155.48
  },
  {
    "title": "Kaddu Kaddu",
    "artist": "Rajesh Krishna, Chitra",
    "file": "songs/Kaddu Kaddu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-kaddu-kaddu.jpg",
    "duration": 301.09
  },
  {
    "title": "Kalli Ivallu",
    "artist": "V. Harikrishna, V.Nagendra Prasad, Sonu Nigam, Shreya Ghoshal",
    "file": "songs/Kalli Ivallu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-kalli-ivallu.jpg",
    "duration": 314.93
  },
  {
    "title": "Matinalli Helalarenu",
    "artist": "Sonu Nigam",
    "file": "songs/Matinalli Helalarenu (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-chinna-hele-hegiruve.jpg",
    "duration": 324.91
  },
  {
    "title": "Midiva Ninna",
    "artist": "Sonu Nigam, Shreya Ghoshal",
    "file": "songs/Midiva Ninna (PenduJatt.dev).mp3",
    "cover": "Covers/midiva-ninna.jpg",
    "duration": 291.74
  },
  {
    "title": "Naa Naguva Modalene",
    "artist": "Shreya Ghoshal, Mano Murthy",
    "file": "songs/Naa Naguva Modalene (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ello-maleyagide.jpg",
    "duration": 271.6
  },
  {
    "title": "Nanna Tuttialli",
    "artist": "Udit Narayan, Sowmya Raoh",
    "file": "songs/Nanna Tuttialli (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-nanna-tuttialli.jpg",
    "duration": 260.18
  },
  {
    "title": "Nee Nenedare",
    "artist": "Sonu Nigam",
    "file": "songs/Nee Nenedare (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-nee-nenedare.jpg",
    "duration": 262.3
  },
  {
    "title": "Neeli Neeli",
    "artist": "Javed Ali, Shreya Ghoshal",
    "file": "songs/Neeli Neeli (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-neeli-neeli.jpg",
    "duration": 269.79
  },
  {
    "title": "Neenendare Nannage Ishta Kano",
    "artist": "Sonu Nigam, Priya Hemesh",
    "file": "songs/Neenendare Nannage Ishta Kano (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-neenendare-nannage-ishta-kano.jpg",
    "duration": 278.1
  },
  {
    "title": "Ninagende Visheshavaada Maahithi",
    "artist": "Manikanth Kadri, Hansika Iyer",
    "file": "songs/Ninagende Visheshavaada Maahithi (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-ninagende-visheshavaada-maahithi.jpg",
    "duration": 266.76
  },
  {
    "title": "Nudisale",
    "artist": "Yogaraj Bhat, Sonu Nigam, Anuradha Sriram",
    "file": "songs/Nudisale (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-nudisale.jpg",
    "duration": 288.42
  },
  {
    "title": "Thangaliyalli",
    "artist": "S. Narayan, Shreya Ghoshal, Karthik",
    "file": "songs/Thangaliyalli (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-thangaliyalli.jpg",
    "duration": 257.91
  },
  {
    "title": "Thara",
    "artist": "Kichcha Sudeepa, Dr. Shamitha Malnad, Ghouse Peer",
    "file": "songs/Thara (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-geleyane.jpg",
    "duration": 280.06
  },
  {
    "title": "Udisuve",
    "artist": "Sonu Nigam",
    "file": "songs/Udisuve (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-udisuve.jpg",
    "duration": 292.49
  },
  {
    "title": "Upavasa",
    "artist": "Sonu Nigam, Shreya Ghoshal, Ghouse Peer",
    "file": "songs/Upavasa (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-upavasa.jpg",
    "duration": 246.02
  },
  {
    "title": "Yello Jhinugiruva",
    "artist": "Shreya Ghoshal",
    "file": "songs/Yello Jhinugiruva (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-munjaane-manjalli.jpg",
    "duration": 284.63
  },
  {
    "title": "Yenappa",
    "artist": "Tippu, Ghouse Peer",
    "file": "songs/Yenappa (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-upavasa.jpg",
    "duration": 210.13
  },
  {
    "title": "Yeno Yeno Aagide",
    "artist": "Haricharan, Apoorva Sridhar, Kaviraj",
    "file": "songs/Yeno Yeno Aagide (PenduJatt.dev).mp3",
    "cover": "Covers/embedded-bisilu-kudureyondu.jpg",
    "duration": 306.42
  }
];

// Keep the visible playlist and normal next/previous order alphabetical.
songs.sort((left, right) => left.title.localeCompare(right.title, "en", { sensitivity: "base" }));


/* =========================================================
   PLAYER STATE AND ELEMENTS
========================================================= */

let currentSongIndex = 0;
let isShuffled = false;
let shuffleOrder = [];
let shufflePosition = -1;

const audio = new Audio();
audio.preload = "metadata";

const player = document.getElementById("player");
const albumImage = document.getElementById("albumImage");
const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");
const playButton = document.getElementById("playButton");
const playIcon = document.getElementById("playIcon");
const nextButton = document.getElementById("nextButton");
const previousButton = document.getElementById("previousButton");
const shuffleButton = document.getElementById("shuffleButton");
const playlistButton = document.getElementById("playlistButton");
const playlistPanel = document.getElementById("playlistPanel");
const closePlaylist = document.getElementById("closePlaylist");
const progress = document.getElementById("progress");
const progressFill = document.getElementById("progressFill");
const currentTimeElement = document.getElementById("currentTime");
const durationElement = document.getElementById("duration");
const indiaTime = document.getElementById("indiaTime");


/* =========================================================
   SONG LOADING AND PLAYBACK
========================================================= */

function updateMediaSessionMetadata(song) {
  if (!("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;

  navigator.mediaSession.metadata = new MediaMetadata({
    title: song.title,
    artist: song.artist || "Kannada Playlist",
    album: "Kannada Playlist",
    artwork: [{
      src: new URL(song.cover, document.baseURI).href
    }]
  });
}

function updateMediaSessionPlaybackState(state) {
  if ("mediaSession" in navigator) {
    navigator.mediaSession.playbackState = state;
  }
}

function loadSong(index, preserveShuffleOrder = false) {
  const song = songs[index];
  if (!song) return;

  if (isShuffled && !preserveShuffleOrder) {
    resetShuffleOrder(index);
  }

  currentSongIndex = index;
  audio.pause();
  audio.src = encodeURI(song.file);
  audio.load();

  songTitle.textContent = song.title;
  artistName.textContent = song.artist;
  albumImage.src = encodeURI(song.cover);
  albumImage.alt = `${song.title} cover`;
  progressFill.style.width = "0%";
  currentTimeElement.textContent = "0:00";
  durationElement.textContent = "--:--";

  updatePlaylistHighlight();
  updateMediaSessionMetadata(song);
}

function playSong() {
  audio.play().catch(function (error) {
    console.error("Audio playback failed:", error);
    console.error("File being played:", audio.src);
  });
}

function stopSong() {
  audio.pause();
  audio.currentTime = 0;
  progressFill.style.width = "0%";
  currentTimeElement.textContent = "0:00";
}

function updatePlayButton(isPlaying) {
  const label = isPlaying ? "Stop" : "Play";
  playIcon.className = isPlaying ? "icon-stop" : "icon-play";
  playButton.setAttribute("aria-label", label);
  playButton.title = label;
}

playButton.addEventListener("click", function () {
  if (audio.paused) {
    playSong();
  } else {
    stopSong();
  }
});

audio.addEventListener("play", function () {
  updateMediaSessionPlaybackState("playing");
  player.classList.add("playing");
  updatePlayButton(true);
});

audio.addEventListener("pause", function () {
  updateMediaSessionPlaybackState("paused");
  player.classList.remove("playing");
  updatePlayButton(false);
});

audio.addEventListener("ended", nextSong);

audio.addEventListener("error", function () {
  console.error("Could not load audio:", audio.src);
});

audio.addEventListener("loadedmetadata", function () {
  if (Number.isFinite(audio.duration)) {
    durationElement.textContent = formatTime(audio.duration);
  }
});

audio.addEventListener("timeupdate", function () {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;

  const percentage = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = `${percentage}%`;
  currentTimeElement.textContent = formatTime(audio.currentTime);
});


/* =========================================================
   PREVIOUS, NEXT, AND SHUFFLE
========================================================= */

function resetShuffleOrder(startIndex = currentSongIndex) {
  const upcomingIndexes = songs
    .map(function (_, index) { return index; })
    .filter(function (index) { return index !== startIndex; });

  for (let index = upcomingIndexes.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [upcomingIndexes[index], upcomingIndexes[randomIndex]] = [
      upcomingIndexes[randomIndex],
      upcomingIndexes[index]
    ];
  }

  shuffleOrder = [startIndex, ...upcomingIndexes];
  shufflePosition = 0;
}

function getNextIndex() {
  if (!songs.length) return -1;
  if (!isShuffled || songs.length < 2) {
    return (currentSongIndex + 1) % songs.length;
  }

  if (
    shuffleOrder.length !== songs.length ||
    shufflePosition < 0 ||
    shuffleOrder[shufflePosition] !== currentSongIndex
  ) {
    resetShuffleOrder(currentSongIndex);
  }

  if (shufflePosition >= shuffleOrder.length - 1) {
    resetShuffleOrder(currentSongIndex);
  }

  shufflePosition += 1;
  return shuffleOrder[shufflePosition];
}

function nextSong() {
  if (!songs.length) return;
  const nextIndex = getNextIndex();
  if (nextIndex < 0) return;
  loadSong(nextIndex, true);
  playSong();
}

function previousSong() {
  if (!songs.length) return;

  if (isShuffled) {
    if (shufflePosition > 0) {
      shufflePosition -= 1;
      loadSong(shuffleOrder[shufflePosition], true);
    } else {
      audio.currentTime = 0;
      progressFill.style.width = "0%";
      currentTimeElement.textContent = "0:00";
    }
    playSong();
    return;
  }

  const previousIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(previousIndex);
  playSong();
}

nextButton.addEventListener("click", nextSong);
previousButton.addEventListener("click", previousSong);

function setMediaSessionAction(action, handler) {
  if (!("mediaSession" in navigator) || typeof navigator.mediaSession.setActionHandler !== "function") return;

  try {
    navigator.mediaSession.setActionHandler(action, handler);
  } catch (error) {
    // Some browsers expose Media Session without supporting every action.
  }
}

setMediaSessionAction("play", playSong);
setMediaSessionAction("pause", function () { audio.pause(); });
setMediaSessionAction("previoustrack", previousSong);
setMediaSessionAction("nexttrack", nextSong);

shuffleButton.addEventListener("click", function () {
  const wasPlaying = !audio.paused;
  isShuffled = !isShuffled;

  if (isShuffled) {
    resetShuffleOrder(currentSongIndex);
    if (songs.length > 1) {
      const shuffledIndex = getNextIndex();
      loadSong(shuffledIndex, true);
      if (wasPlaying) playSong();
    }
  } else {
    shuffleOrder = [];
    shufflePosition = -1;
  }

  shuffleButton.classList.toggle("active", isShuffled);
  const shuffleLabel = isShuffled ? "Shuffle on" : "Shuffle off";
  shuffleButton.title = shuffleLabel;
  shuffleButton.setAttribute("aria-label", shuffleLabel);
  shuffleButton.setAttribute("aria-pressed", String(isShuffled));
});


/* =========================================================
   SEEK BAR AND TIME DISPLAY
========================================================= */

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

progress.addEventListener("click", function (event) {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;

  const rect = progress.getBoundingClientRect();
  const fraction = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  audio.currentTime = fraction * audio.duration;
});


/* =========================================================
   INDIA TIME
========================================================= */

function updateIndiaTime() {
  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(new Date());

  indiaTime.textContent = time.toUpperCase();
}

updateIndiaTime();
setInterval(updateIndiaTime, 30000);


/* =========================================================
   PLAYLIST PANEL
========================================================= */

function createPlaylist() {
  const frame = document.querySelector(".playlist-frame");
  frame.replaceChildren();

  songs.forEach(function (song, index) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "local-song";

    const number = document.createElement("span");
    number.className = "local-song-number";
    number.textContent = String(index + 1);

    const cover = document.createElement("span");
    cover.className = "playlist-cover";
    const image = document.createElement("img");
    image.src = encodeURI(song.cover);
    image.alt = `${song.title} cover`;
    cover.appendChild(image);

    const info = document.createElement("span");
    info.className = "local-song-info";
    const title = document.createElement("strong");
    title.textContent = song.title;
    const artist = document.createElement("small");
    artist.textContent = song.artist;
    info.append(title, artist);

    const play = document.createElement("span");
    play.className = "local-song-play";
    play.textContent = "▶";
    play.setAttribute("aria-hidden", "true");

    item.append(number, cover, info, play);
    item.addEventListener("click", function () {
      loadSong(index);
      playSong();
      playlistPanel.classList.remove("open");
    });

    frame.appendChild(item);
  });

  updatePlaylistHighlight();
}

function updatePlaylistHighlight() {
  document.querySelectorAll(".local-song").forEach(function (item, index) {
    item.style.background = index === currentSongIndex
      ? "rgba(217,150,82,0.16)"
      : "rgba(255,255,255,0.045)";
  });
}

playlistButton.addEventListener("click", function () {
  playlistPanel.classList.add("open");
});

closePlaylist.addEventListener("click", function () {
  playlistPanel.classList.remove("open");
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    playlistPanel.classList.remove("open");
  }
});

function formatPlaylistDuration(totalSeconds) {
  const totalMinutes = Math.floor(totalSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  return `${minutes}m`;
}

function updatePlaylistDuration() {
  const durationLabel = document.getElementById("playlistTotalDuration");
  const totalSeconds = songs.reduce(function (total, song) {
    return total + (Number(song.duration) || 0);
  }, 0);

  const songLabel = songs.length === 1 ? "song" : "songs";
  durationLabel.textContent = `${songs.length} ${songLabel} · ${formatPlaylistDuration(totalSeconds)}`;
}

const sceneVideo = document.getElementById("sceneVideo");
const scene = document.querySelector(".scene");
let activeBackgroundVideo = "";
let activeSceneName = "";

// India time: morning 05:00–15:59, evening 16:00–19:59, rainy night otherwise.
function getIndiaHour() {
  return Number(new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    hourCycle: "h23"
  }).format(new Date()));
}

function updateBackgroundScene() {
  const hour = getIndiaHour();
  const sceneName = hour >= 5 && hour < 16
    ? "morning"
    : hour >= 16 && hour < 20
      ? "evening"
      : "night";

  if (sceneName !== activeSceneName) {
    scene.classList.remove("morning", "evening", "night");
    scene.classList.add(sceneName);
    activeSceneName = sceneName;
  }

  const source = sceneName === "morning"
    ? sceneVideo.dataset.morningSrc
    : sceneName === "evening"
      ? sceneVideo.dataset.eveningSrc
      : sceneVideo.dataset.nightSrc;

  sceneVideo.muted = true;
  sceneVideo.volume = 0;

  if (source !== activeBackgroundVideo) {
    sceneVideo.pause();
    activeBackgroundVideo = source;
    sceneVideo.src = source;
    sceneVideo.load();
  }

  if (sceneVideo.paused) {
    sceneVideo.play().catch(function () {});
  }
}

updateBackgroundScene();
setInterval(updateBackgroundScene, 60000);

const listenerStatus = document.getElementById("listenerStatus");
const listenerCountElement = document.getElementById("listenerCount");
let listenerSocket = null;
let listenerReconnectTimer = null;
let listenerPingTimer = null;
let listenerReconnectDelay = 1000;
let listenerLastPongAt = 0;
let listenerPageIsLeaving = false;
let listenerIsActive = false;

function renderListenerCount(state, count) {
  listenerStatus.dataset.state = state;
  listenerCountElement.textContent = state === "live" && Number.isSafeInteger(count)
    ? count.toLocaleString("en-IN")
    : "—";

  listenerStatus.setAttribute(
    "aria-label",
    state === "live"
      ? `${count} ${count === 1 ? "person is" : "people are"} listening`
      : state === "connecting"
        ? "Connecting to live listener count"
        : "Live listener count unavailable"
  );
}

function sendListenerActivity(active) {
  listenerIsActive = Boolean(active && !audio.paused);

  if (listenerSocket && listenerSocket.readyState === WebSocket.OPEN) {
    listenerSocket.send(JSON.stringify({
      type: "activity",
      active: listenerIsActive
    }));
  }
}

function scheduleListenerReconnect() {
  if (listenerPageIsLeaving || listenerReconnectTimer !== null) return;

  const delay = listenerReconnectDelay;
  listenerReconnectDelay = Math.min(listenerReconnectDelay * 2, 30000);
  listenerReconnectTimer = window.setTimeout(function () {
    listenerReconnectTimer = null;
    connectListenerCounter();
  }, delay);
}

function connectListenerCounter() {
  if (listenerPageIsLeaving) return;
  if (!window.WebSocket || !window.location.host) {
    renderListenerCount("offline", null);
    return;
  }

  if (listenerSocket && listenerSocket.readyState < WebSocket.CLOSING) return;

  renderListenerCount("connecting", null);

  const endpoint = new URL("/api/listeners", window.location.href);
  endpoint.protocol = endpoint.protocol === "https:" ? "wss:" : "ws:";
  const socket = new WebSocket(endpoint.toString());
  listenerSocket = socket;

  socket.addEventListener("open", function () {
    listenerReconnectDelay = 1000;
    listenerLastPongAt = Date.now();
    sendListenerActivity(listenerIsActive && !audio.paused);

    listenerPingTimer = window.setInterval(function () {
      if (socket.readyState !== WebSocket.OPEN) return;
      if (Date.now() - listenerLastPongAt > 50000) {
        socket.close(4000, "Listener counter heartbeat timed out");
        return;
      }
      socket.send("ping");
    }, 20000);
  });

  socket.addEventListener("message", function (event) {
    if (event.data === "pong") {
      listenerLastPongAt = Date.now();
      return;
    }

    try {
      const message = JSON.parse(event.data);
      if (message.type === "count" && Number.isSafeInteger(message.count)) {
        listenerLastPongAt = Date.now();
        renderListenerCount("live", message.count);
      }
    } catch (error) {
      console.warn("Ignored an unreadable listener-counter message.", error);
    }
  });

  socket.addEventListener("close", function () {
    if (listenerPingTimer !== null) {
      window.clearInterval(listenerPingTimer);
      listenerPingTimer = null;
    }

    if (listenerSocket === socket) {
      listenerSocket = null;
      renderListenerCount("offline", null);
      scheduleListenerReconnect();
    }
  });

  socket.addEventListener("error", function () {
    socket.close();
  });
}

audio.addEventListener("play", function () {
  sendListenerActivity(true);
});

audio.addEventListener("pause", function () {
  sendListenerActivity(false);
});

audio.addEventListener("error", function () {
  sendListenerActivity(false);
});

window.addEventListener("pagehide", function () {
  listenerPageIsLeaving = true;

  if (listenerReconnectTimer !== null) {
    window.clearTimeout(listenerReconnectTimer);
    listenerReconnectTimer = null;
  }
  if (listenerPingTimer !== null) {
    window.clearInterval(listenerPingTimer);
    listenerPingTimer = null;
  }
  if (listenerSocket && listenerSocket.readyState < WebSocket.CLOSING) {
    listenerSocket.close(1000, "Page closed");
  }
});

window.addEventListener("pageshow", function () {
  if (!listenerPageIsLeaving) return;
  listenerPageIsLeaving = false;
  connectListenerCounter();
});

connectListenerCounter();


loadSong(0);
createPlaylist();
updatePlaylistDuration();
