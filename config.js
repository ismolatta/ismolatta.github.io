// Sayfanın değişen bilgileri burada. Spotify listeleri ayrı dosyada: playlists.js
// IMDb verisi 2026-11-20'de profilden okundu (listeler 2026-12-01'de); IMDb'de değişirse burayı güncelle.
// poster / covers: m.media-amazon.com/images/M/<id>._V1_… resminin <id> kısmı.
window.SITE_CONFIG = {
  imdb: 'https://www.imdb.com/user/p.glvdjq2lhknwihwqka3c6ugyl4/',

  // LinkedIn profil linki (boşsa Career'daki buton gizlenir).
  linkedin: 'https://www.linkedin.com/in/ismailokutucu/',

  // Pinterest profil linki (boşsa Design'daki buton gizlenir).
  pinterest: 'https://tr.pinterest.com/macrotus/_profile/',

  // Pinterest panoları (2026-12-01'de profilden okundu). slug = pinterest.com/macrotus/<slug>/
  // covers = panonun ilk pinlerinin resmi: i.pinimg.com/<boyut>/<buradaki kısım>
  boards: [
    { slug: 'best-arsenal-jerseys', title: 'Best Arsenal Jerseys', pins: 5, covers: ['2b/be/fe/2bbefe2d02e6ec21628f6e6f44e1ee5e.jpg', '90/46/e7/9046e746bfd1d2d602ca09a2c59b5f72.jpg', '33/68/66/336866b883c5ad720606b6e5689567db.jpg'] },
    { slug: 'best-barcelona-jerseys', title: 'Best Barcelona Jerseys', pins: 5, covers: ['93/18/c9/9318c913f22de3ac6af50506ad99b001.jpg', '62/92/eb/6292eb9b277d309765ae5b5f48078779.jpg', 'fa/08/01/fa080181889dd0fc80efcee9fe44d64b.jpg'] },
  ],

  // Spotify kullanıcı kimliği (profil linkindeki /user/… kısmı).
  spotifyUser: 'iokutucu92',

  // Player ilk açıldığında çalınacak liste (playlists.js'teki id).
  firstPlaylist: '6Sumz33nIhv0j72U7fGDIz', // 😎 Car

  // Takip edilen sanatçılardan en çok beğenilen şarkısı olan ilk 20 (2026-11-29'da Liked Songs'tan sayıldı;
  // 99 takip, 5,008 beğeni). liked = o sanatçının yer aldığı beğenilen şarkı sayısı (featuring dahil).
  // photo: i.scdn.co/image/<photo> (open.spotify.com/oembed?url=<sanatçı linki> → thumbnail_url).
  artists: [
    { id: '7dGJo4pcD2V6oG8kP0tJRR', name: 'Eminem', liked: 51, photo: 'ab67616100005174a00b11c129b27a88fc72f36b' },
    { id: '2yMN0IP20GOaN6q0p0zL5k', name: 'Tarkan', liked: 47, photo: 'ab676161000051749c5050e9882dd7513b83d250' },
    { id: '0YC192cP3KPCRWx8zr8MfZ', name: 'Hans Zimmer', liked: 44, photo: 'ab67616100005174371632043a8c12bb7eeeaf9d' },
    { id: '5pKCCKE2ajJHZ9KAiaK11H', name: 'Rihanna', liked: 42, photo: 'ab67616100005174cb565a8e684e3be458d329ac' },
    { id: '1KXTegXtnCPKXjRaX1llcD', name: 'Sagopa Kajmer', liked: 41, photo: 'ab676161000051746eb76d24f4d5055fbf2642c3' },
    { id: '79D4dipwR6scV8AN3dm7gW', name: 'Seth MacFarlane', liked: 38, photo: 'ab6761610000517428c2dea644b78257ccfb4520' },
    { id: '3eVuump9qyK0YCQQo4mKbc', name: 'Barış Manço', liked: 37, photo: 'ab676161000051749ba87ad4475b7f4e31309962' },
    { id: '0EmeFodog0BfCgMzAIvKQp', name: 'Shakira', liked: 37, photo: 'ab6761610000517417f15f351cba70561ad8bcac' },
    { id: '64M6ah0SkkRsnPGtGiRAbb', name: 'Bebe Rexha', liked: 35, photo: 'ab676161000051747623b3d99b9adc3200b834de' },
    { id: '06HL4z0CvFAxyc27GXpf02', name: 'Taylor Swift', liked: 35, photo: 'ab6761610000517412184bdd29403de54cb9d9c7' },
    { id: '1Cs0zKBU1kc0i8ypK3B9ai', name: 'David Guetta', liked: 33, photo: 'ab67616100005174f150017ca69c8793503c2d4f' },
    { id: '26dSoYclwsYLMAKD3tpOr4', name: 'Britney Spears', liked: 31, photo: 'ab67616100005174a82576e3d9f02b310e15a262' },
    { id: '1Xyo4u8uXC1ZmMpatF05PJ', name: 'The Weeknd', liked: 31, photo: 'ab67616100005174c1719ac9e6a75c1c25835018' },
    { id: '6jJ0s89eD6GaHleKKya26X', name: 'Katy Perry', liked: 30, photo: 'ab67616100005174cd50e745cf782f905769f482' },
    { id: '1l7ZsJRRS8wlW3WfJfPfNS', name: 'Christina Aguilera', liked: 28, photo: 'ab676161000051744a69ef1c3d566709985ce452' },
    { id: '4kLvhMAuCloLxoP1aVM7Lr', name: 'Michael Giacchino', liked: 28, photo: 'ab676161000051749945209ac13720afd7eea2e3' },
    { id: '0C8ZW7ezQVs4URX5aX7Kqx', name: 'Selena Gomez', liked: 28, photo: 'ab67616100005174815e520e3ce7fe210046ba66' },
    { id: '2w9zwq3AktTeYYMuhMjju8', name: 'INNA', liked: 26, photo: 'ab67616100005174571bd5587850d252e8fc892d' },
    { id: '40KlwpvpKEQtZTJgbml8lT', name: 'Teoman', liked: 26, photo: 'ab6761610000517429dd9e6f9584afd24a3c05be' },
    { id: '0p4nmQO2msCgU4IF37Wi3j', name: 'Avril Lavigne', liked: 25, photo: 'ab67616100005174cea575e8c9519d4367984256' },
  ],

  // IMDb → Favorite titles, profildeki sırayla.
  favorites: [
    { id: 'tt1375666', title: 'Inception', years: '2010', type: 'Film', poster: 'MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@' },
    { id: 'tt0816692', title: 'Interstellar', years: '2014', type: 'Film', poster: 'MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@' },
    { id: 'tt0133093', title: 'The Matrix', years: '1999', type: 'Film', poster: 'MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@' },
    { id: 'tt0468569', title: 'The Dark Knight', years: '2008', type: 'Film', poster: 'MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@' },
    { id: 'tt0372784', title: 'Batman Begins', years: '2005', type: 'Film', poster: 'MV5BMzA2NDQzZDEtNDU5Ni00YTlkLTg2OWEtYmQwM2Y1YTBjMjFjXkEyXkFqcGc@' },
    { id: 'tt0421384', title: 'Kurtlar Vadisi', years: '2003–2005', type: 'TV', poster: 'MV5BMGE1ZWIwNWItNzU3My00M2Q1LWE1YWMtZGEwNWVlM2E1MmI4XkEyXkFqcGc@' },
    { id: 'tt2085059', title: 'Black Mirror', years: '2011–', type: 'TV', poster: 'MV5BODcxMWI2NDMtYTc3NC00OTZjLWFmNmUtM2NmY2I1ODkxYzczXkEyXkFqcGc@' },
    { id: 'tt1119644', title: 'Fringe', years: '2008–2013', type: 'TV', poster: 'MV5BMWVlMmE1MmEtNjhjMC00MDdmLWIzZGMtNjc1YTZmNDc2MWExXkEyXkFqcGc@' },
    { id: 'tt0182576', title: 'Family Guy', years: '1999–', type: 'TV', poster: 'MV5BNTZlMGQ1YjEtMzVlNC00ZmMxLTk0MzgtZjdkYTU1NmUxNTQ0XkEyXkFqcGc@' },
    { id: 'tt6524350', title: 'Big Mouth', years: '2017–2025', type: 'TV', poster: 'MV5BMTU0YjUyNDctYmM0OC00OWU5LWJmNTMtODY5Njc4MzVlMWE2XkEyXkFqcGc@' },
  ],

  // IMDb → Favorite people, ada göre alfabetik.
  people: [
    { id: 'nm1676221', name: 'Andy Samberg', photo: 'MV5BNDg3NDk3ODI0Ml5BMl5BanBnXkFtZTgwOTE3MTE4NTM@' },
    { id: 'nm0122987', name: 'Bill Burr', photo: 'MV5BMTQwNDgwODg3NV5BMl5BanBnXkFtZTcwMTY5OTM3MQ@@' },
    { id: 'nm3102998', name: 'Bo Burnham', photo: 'MV5BNmJiNzA4ZGEtZDc5YS00MjhiLWEwNzUtMTk0YWM4NmQ3MTMzXkEyXkFqcGc@' },
    { id: 'nm0186505', name: 'Bryan Cranston', photo: 'MV5BMTA2NjEyMTY4MTVeQTJeQWpwZ15BbWU3MDQ5NDAzNDc@' },
    { id: 'nm0948000', name: 'Cem Yılmaz', photo: 'MV5BMTU5NzYxMDM3N15BMl5BanBnXkFtZTgwMDEzMTE4MTE@' },
    { id: 'nm0000288', name: 'Christian Bale', photo: 'MV5BMTkxMzk4MjQ4MF5BMl5BanBnXkFtZTcwMzExODQxOA@@' },
    { id: 'nm0634240', name: 'Christopher Nolan', photo: 'MV5BNjE3NDQyOTYyMV5BMl5BanBnXkFtZTcwODcyODU2Mw@@' },
    { id: 'nm0005277', name: "Conan O'Brien", photo: 'MV5BMTMyMTAwMzQ0NF5BMl5BanBnXkFtZTcwNzM5MTU5MQ@@' },
    { id: 'nm0000197', name: 'Jack Nicholson', photo: 'MV5BMTQ3OTY0ODk0M15BMl5BanBnXkFtZTYwNzE4Njc4' },
    { id: 'nm0000206', name: 'Keanu Reeves', photo: 'MV5BNDEzOTdhNDUtY2EyMy00YTNmLWE5MjItZmRjMmQzYTRlMGRkXkEyXkFqcGc@' },
    { id: 'nm0000138', name: 'Leonardo DiCaprio', photo: 'MV5BMjI0MTg3MzI0M15BMl5BanBnXkFtZTcwMzQyODU2Mw@@' },
    { id: 'nm0000190', name: 'Matthew McConaughey', photo: 'MV5BMTg0MDc3ODUwOV5BMl5BanBnXkFtZTcwMTk2NjY4Nw@@' },
    { id: 'nm0315041', name: 'Ricky Gervais', photo: 'MV5BMjQzOTEzMTk1M15BMl5BanBnXkFtZTgwODI1Mzc0MDI@' },
    { id: 'nm0000375', name: 'Robert Downey Jr.', photo: 'MV5BNzg1MTUyNDYxOF5BMl5BanBnXkFtZTgwNTQ4MTE2MjE@' },
    { id: 'nm1500155', name: 'Robert Pattinson', photo: 'MV5BNzk0MDQ5OTUxMV5BMl5BanBnXkFtZTcwMDM5ODk5Mg@@' },
    { id: 'nm1258970', name: 'Russell Brand', photo: 'MV5BMTUxMzA2Nzk0N15BMl5BanBnXkFtZTcwMDgwMTEwNQ@@' },
    { id: 'nm0331516', name: 'Ryan Gosling', photo: 'MV5BMTQzMjkwNTQ2OF5BMl5BanBnXkFtZTgwNTQ4MTQ4MTE@' },
    { id: 'nm0005351', name: 'Ryan Reynolds', photo: 'MV5BMzRiNDhiMDQtYWZkMS00ZjU5LTg5NzUtOTc4NzE2Yzc0ZWUwXkEyXkFqcGc@' },
    { id: 'nm0532235', name: 'Seth MacFarlane', photo: 'MV5BMTgyNDk3OTI2NF5BMl5BanBnXkFtZTcwMDA4NjU5OA@@' },
    { id: 'nm0302108', name: 'Zach Galifianakis', photo: 'MV5BMTQwNzI3NjIwMV5BMl5BanBnXkFtZTcwMzA1OTIwMw@@' },
  ],

  // IMDb → Lists. covers = listenin ilk üç öğesinin resmi.
  lists: [
    {
      id: 'ls548417842', title: 'Best Movie of the Year',
      covers: ['MV5BOWNjYWM3NWItOGE0ZS00MWRjLThiZWEtYjc4ZmNmMmU5ZTVmXkEyXkFqcGc@', 'MV5BYzc1NWUwMDgtNGZlMS00ZmYzLWIzMzktNmMxMmY1MTUzNWExXkEyXkFqcGc@', 'MV5BZTk5ODY0MmQtMzA3Ni00NGY1LThiYzItZThiNjFiNDM4MTM3XkEyXkFqcGc@'],
    },
    {
      id: 'ls548427357', title: 'Best Music Video of the Year',
      covers: ['MV5BNjBjNmU3OTItZDdjYy00NzlmLWE5NDEtMzJlMjBjZTIwNDNhXkEyXkFqcGc@', 'MV5BODA5ZjY2NzctOWQ1MS00YjhkLTkwOTItNjcxNjVkNjFkN2MwXkEyXkFqcGc@', 'MV5BNTI2NTE3NjktODhiNi00ZDlhLTliM2UtMDY2NTNmNTliNjhkXkEyXkFqcGc@'],
    },
    {
      id: 'ls4114976423', title: 'Best Batman Movies',
      covers: ['MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@', 'MV5BMzA2NDQzZDEtNDU5Ni00YTlkLTg2OWEtYmQwM2Y1YTBjMjFjXkEyXkFqcGc@', 'MV5BMTk4ODQzNDY3Ml5BMl5BanBnXkFtZTcwODA0NTM4Nw@@'],
    },
    {
      id: 'ls4114287130', title: 'Best MCU Movies',
      covers: ['MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@', 'MV5BZTk5ODY0MmQtMzA3Ni00NGY1LThiYzItZThiNjFiNDM4MTM3XkEyXkFqcGc@', 'MV5BMTczNTI2ODUwOF5BMl5BanBnXkFtZTcwMTU0NTIzMw@@'],
    },
    {
      id: 'ls4119703238', title: 'Best Superheros',
      covers: ['MV5BMTkxMzk4MjQ4MF5BMl5BanBnXkFtZTcwMzExODQxOA@@', 'MV5BNzg1MTUyNDYxOF5BMl5BanBnXkFtZTgwNTQ4MTE2MjE@', 'MV5BNWFmNmI2NmYtNDUyYi00MDZhLTk0ZmEtODY0MmM5NGQxMWEwXkEyXkFqcGc@'],
    },
    {
      id: 'ls4119773824', title: 'Best Villains',
      covers: ['MV5BMTI2NTY0NzA4MF5BMl5BanBnXkFtZTYwMjE1MDE0', 'MV5BMTQ1MzYyMjQ0Nl5BMl5BanBnXkFtZTcwMTA0ODkyMg@@', 'MV5BYTU0NjUyMjktNTBkNS00ZWFjLTgyZmUtZjVhMmU1YTVkOTM2XkEyXkFqcGc@'],
    },
    {
      id: 'ls4119752354', title: 'Best Animated Movies',
      covers: ['MV5BODI4NzMyNjE0MF5BMl5BanBnXkFtZTgwMTcwNzI0MzE@', 'MV5BYjk4OGFmZmYtYWE4NC00MzM4LTkwZTItODdhMjk3NTZjMmI5XkEyXkFqcGc@', 'MV5BMTY3NjY0MTQ0Nl5BMl5BanBnXkFtZTcwMzQ2MTc0Mw@@'],
    },
    {
      id: 'ls4119700268', title: 'Best Revenge Movies',
      covers: ['MV5BZDEwOTRjNjgtOGY0MC00NGYxLWFmYmQtNjc1ZjVhMTc0OWUxXkEyXkFqcGc@', 'MV5BMTk0MDQ3MzAzOV5BMl5BanBnXkFtZTgwNzU1NzE3MjE@', 'MV5BZmMyYzJlZmYtY2I3NC00NjAyLTkyZWItZjdjZDI1YTYyYTEwXkEyXkFqcGc@'],
    },
    {
      id: 'ls4119760744', title: 'Best Space Movies',
      covers: ['MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@', 'MV5BM2ZmNjQ2MzAtNDlhNi00MmQyLWJhZDMtNmJiMjFlOWY4MzcxXkEyXkFqcGc@', 'MV5BNWE5MGI3MDctMmU5Ni00YzI2LWEzMTQtZGIyZDA5MzQzNDBhXkEyXkFqcGc@'],
    },
    {
      id: 'ls4119760745', title: 'Best Time Travel Movies',
      covers: ['MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@', 'MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@', 'MV5BMDQwNDY0M2MtOGFmNy00ZjI5LTkzN2ItMzg5M2IwZTZjY2MyXkEyXkFqcGc@'],
    },
  ],
};
