import type { Creator } from '../types/creator'
import jp from '../assets/JP.png';
import vm from '../assets/VW.webp';
import xp from '../assets/xp.jpeg';
import s from '../assets/s.jpeg';

export const creatorData: Creator[] = [
    {
      mal_id: 1,
      title: 'Jerome Polin',
      year: 1998,
      image: jp,
      score: 5.0,
      synopsis:
      "Jerome Polin adalah kreator konten, YouTuber, dan entrepreneur asal Indonesia yang dikenal melalui channel YouTube Nihongo Mantappu. Ia populer karena kontennya yang menggabungkan edukasi, matematika, kehidupan mahasiswa, dan pengalaman kuliah di Jepang. Jerome pernah menempuh pendidikan di Universitas Waseda, Jepang, dengan beasiswa. Gayanya yang energik dan pembawaannya yang positif membuatnya dikenal sebagai figur yang mempopulerkan belajar matematika dan motivasi pendidikan di kalangan anak muda.",
      platforms:
        {
          youtube: "https://youtube.com/@nihongomantappu?si=kYYoo28n6Rk1iJG7",
          tiktok: "https://www.tiktok.com/@jeromepolin98?_r=1&_t=ZS-94XQ6OqfwuO",
          instagram: "https://www.instagram.com/jeromepolin?igsh=MTlrOTI3czY5bDk0dw==",
        }
    },
    {
      mal_id: 2,
      title: 'Vania Winola',
      year: 2002,
      image: vm,
      score: 4.9,
      synopsis:
      "Vania Winola adalah kreator konten dan mahasiswa Indonesia yang dikenal lewat media sosial, khususnya TikTok dan YouTube. Ia sering membagikan konten seputar kehidupan mahasiswa, belajar, produktivitas, serta pengalaman akademiknya. Vania dikenal dengan gaya konten yang rapi, informatif, dan fokus pada pengembangan diri serta kehidupan kampus.",
      platforms:
      {
        youtube: "https://youtube.com/@vaniawinolaa?si=MjnHLsOv9Z4-Ev2f",
        tiktok: "https://www.tiktok.com/@vaniawinolaa?_r=1&_t=ZS-94XQ77MohVg",
        instagram: "https://www.instagram.com/vaniawinola?igsh=OWd6aWhweGRlOTBx",
      }
    },
    {
      mal_id: 3,
      title: 'Xaviera Putri',
      year: 2004,
      image: xp,
      score: 4.8,
      synopsis:
      "Xaviera Putri adalah mahasiswa Indonesia yang dikenal setelah tampil dalam konten YouTube bersama Jerome Polin dan teman-temannya di Jepang. Ia merupakan mahasiswa berprestasi yang menempuh pendidikan di Korea Selatan. Xaviera sering dikenal karena kepribadiannya yang cerdas, percaya diri, dan kemampuannya dalam bidang akademik. Kehadirannya di berbagai konten edukatif membuatnya populer di kalangan pelajar.",
      platforms:
      {
        youtube: "https://youtube.com/@xavieraputrii?si=0D3sct6_gJEi6NM7",
        tiktok: "https://www.tiktok.com/@xavieraaputri?_r=1&_t=ZS-94XQ5MdcOOY",
        instagram: "https://www.instagram.com/xavieraaputri?igsh=ZWY0ZHhtams4aXAz",
      }
    },
    {
      mal_id: 4,
      title: 'Sandy Kristian',
      year: 2005,
      image: s,
      score: 4.7,
      synopsis:
      "Sandy Kristian adalah kreator konten dan figur media sosial asal Indonesia yang dikenal melalui platform seperti TikTok dan YouTube. Ia sering membuat konten seputar kehidupan sehari-hari, hiburan, serta kolaborasi dengan kreator lain di kalangan anak muda. Kontennya biasanya ringan, komunikatif, dan dekat dengan kehidupan mahasiswa atau generasi muda, sehingga mudah menarik perhatian audiens di media sosial.",
      platforms:
      {
        youtube: "https://youtube.com/@sandy_kristian?si=XIiqqgCD4hL3iQtu",
        tiktok: "https://www.tiktok.com/@sandyk_sk?_r=1&_t=ZS-94XQ3nRichM",
        instagram: "https://www.instagram.com/sandyk_sk?igsh=MW92eGZ3dzcxdGk0dw==",      }
    },
];