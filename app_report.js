"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

//データ:id,県名,地方名,観光地,距離,時間
let prefecture = [
  { id:1, name:"秋田", region:"東北", sightsee:"ナマハゲ資料館", distance:450 , time:3.0 },
  { id:2, name:"山形", region:"東北", sightsee:"加茂水族館", distance:290 , time:2.4  },
  { id:3, name:"新潟", region:"甲信越", sightsee:"湯沢", distance:255 , time:1.5 },
  { id:4, name:"群馬", region:"関東", sightsee:"草津温泉", distance:98 , time:1.5 },
  { id:5, name:"東京", region:"関東", sightsee:"浅草", distance:0 , time:0 },
  { id:6, name:"神奈川", region:"関東", sightsee:"みなとみらい", distance:29 , time:0.5 },
  { id:7, name:"千葉", region:"関東", sightsee:"ディズニー", distance:39 , time:0.5 },
  { id:8, name:"埼玉", region:"関東", sightsee:"イオンレイクタウン", distance:24 , time:0.5 },
  { id:9, name:"富山", region:"北陸", sightsee:"藤子・F・不二雄ふるさとギャラリー", distance:250 , time:2.1 },
  { id:10, name:"京都", region:"関西", sightsee:"清水寺", distance:365 , time:2.2 },
  { id:11, name:"大阪", region:"関西", sightsee:"道頓堀", distance:400 , time:2.5 },
  { id:12, name:"奈良", region:"関西", sightsee:"鹿公園", distance:370 , time:2.8 },
  { id:13, name:"山口", region:"中国", sightsee:"関門トンネル", distance:770 , time:3.5 },
  { id:14, name:"福岡", region:"九州", sightsee:"門司港", distance:885 , time:3.0 },
  { id:15, name:"熊本", region:"九州", sightsee:"熊本城", distance:890 , time:3.5 },
  { id:16, name:"長崎", region:"九州", sightsee:"ハウステンボス", distance:960 , time:3.5 },
  { id:17, name:"沖縄", region:"沖縄", sightsee:"国際通り", distance:1550 , time:4.0 },
];

//一覧表示
app.get("/prefecture", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('prefecture', {data: prefecture} );
});

//新規登録フォーム表示
app.get("/prefecture/create", (req, res) => {
  res.redirect('/public/prefecture_new.html');
});


//詳細表示
app.get("/prefecture/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = prefecture[ number ];
  res.render('prefecture_detail', {id: number,data: detail} );
});

// Delete
app.get("/prefecture/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = prefecture[ number ];
  res.render('prefecture_delete', {id: number, data: detail} );
});

//新規登録
app.post("/prefecture", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = prefecture.length + 1;
  const name = req.body.name;
  const region = req.body.region;
  const sightsee = req.body.sightsee;
  const distance = req.body.distance;
  const time = req.body.time;
  prefecture.push( { id:id, name:name, region:region, sightsee:sightsee, distance:distance , time:time } );
  console.log(  );
  res.render('prefecture', {data:prefecture } );
});

//編集フォーム表示
app.get("/prefecture/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = prefecture[ number ];
  res.render('prefecture_edit', {id: number, data: detail} );
});

// Update
app.post("/prefecture/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  prefecture[req.params.number].name = req.body.name;
  prefecture[req.params.number].region = req.body.region;
  prefecture[req.params.number].sightsee = req.body.sightsee;
  prefecture[req.params.number].distance = req.body.distance;
  prefecture[req.params.number].time = req.body.time;
  console.log( prefecture );
  res.redirect('/prefecture' );
});

// Delete
app.post("/prefecture/sakuzyo/:number", (req, res) => {
  const num = Number(req.params.number);
  if (!Number.isNaN(num) && num >= 0 && num < prefecture.length) {
    prefecture.splice(num, 1);
  }
  console.log(prefecture);
  res.redirect('/prefecture');
});




//データ:id,作品名,原作,ジャンル,シーズン数,制作会社
let anime = [
  { id: 1, name: "文豪ストレイドックス", origin: "漫画「文豪ストレイドックス」原作：朝霧カフカ，作画：春河35", genre: "バトルアクション", season: 5, company: "BONES" },
  { id: 2, name: "推しの子", origin: "漫画「推しの子」原作：赤坂アカ，作画：横槍メンゴ", genre: "転生・サスペンス", season: 3, company: "動画工房" },
  { id: 3, name: "葬送のフリーレン", origin: "漫画「葬送のフリーレン」原作：山田鐘人，作画：アベツカサ", genre: "ファンタジー", season: 2, company: "マッドハウス" },
  { id: 4, name: "薬屋のひとりごと", origin: "小説「薬屋のひとりごと」著者：日向夏", genre: "謎解きミステリー", season: 3, company: "TOHO animation STUDIO、OLM" },
  { id: 5, name: "先輩はおとこのこ", origin: "漫画「先輩はおとこのこ」著者：ぽむ", genre: "学園，恋愛", season: 1, company: "project No.9" },
  { id: 6, name: "ゆるキャン△", origin: "漫画「ゆるキャン△」著者：あfろ", genre: "キャンプ，旅行", season: 3, company: "C-Station，エイトビット" },
  { id: 7, name: "ハイキュー", origin: "漫画「ハイキュー」著者：古舘春一", genre: "スポーツ", season: 4, company: "プロダクションI.G" },
  { id: 8, name: "メダリスト", origin: "漫画「メダリスト」著者：つるまいかだ", genre: "スポーツ", season: 2, company: "ENGI" },
  { id: 9, name: "かくしごと", origin: "漫画「かくしごと」著者：久米田康治", genre: "ハートフルコメディ", season: 1, company: "亜細亜堂" },
  { id: 10, name: "殺戮の天使", origin: "ゲーム「殺戮の天使」作者：真田まこと", genre: "サイコホラー", season: 1, company: "J.C.STAFF" },
];

//一覧表示
app.get("/anime", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('anime', { data: anime });
});

//新規登録フォーム表示
app.get("/anime/create", (req, res) => {
  res.redirect('/public/anime_new.html');
});

//詳細表示
app.get("/anime/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = anime[number];
  res.render('anime_detail', { id: number, data: detail });
});

// Delete
app.get("/anime/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = anime[number];
  res.render('anime_delete', { id: number, data: detail });
});

//新規登録
app.post("/anime", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = anime.length + 1;
  const name = req.body.name;
  const origin = req.body.origin;
  const genre = req.body.genre;
  const season = req.body.season;
  const company = req.body.company;
  anime.push({ id: id, name: name, origin: origin, genre: genre, season: season, company: company });
  console.log(anime);
  res.render('anime', { data: anime });
});

//編集フォーム表示
app.get("/anime/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = anime[number];
  res.render('anime_edit', { id: number, data: detail });
});

// Update
app.post("/anime/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  anime[req.params.number].name = req.body.name;
  anime[req.params.number].origin = req.body.origin;
  anime[req.params.number].genre = req.body.genre;
  anime[req.params.number].season = req.body.season;
  anime[req.params.number].company = req.body.company;
  console.log(anime);
  res.redirect('/anime');
});

// Delete
app.post("/anime/sakuzyo/:number", (req, res) => {
  const num = Number(req.params.number);
  if (!Number.isNaN(num) && num >= 0 && num < anime.length) {
    anime.splice(num, 1);
  }
  console.log(anime);
  res.redirect('/anime');
});




//データ:id,楽器名,属,音域,調性,代表曲
let instrument = [
  { id: 1, name: "フルート", family: "木管", range: "C4 ～ C7", key: "C", piece: "『アルルの女』より「メヌエット」" },
  { id: 2, name: "オーボエ", family: "木管", range: "B♭3 〜 A6", key: "C", piece: "白鳥の湖" },
  { id: 3, name: "B♭クラリネット", family: "木管", range: "D3 〜 B♭6", key: "B♭", piece: "クラリネットを壊しちゃった" },
  { id: 4, name: "アルトサックス", family: "木管", range: "D♭3〜A♭5", key: "E♭", piece: "ガラスの香り" },
  { id: 5, name: "トランペット", family: "金管", range: "E3〜B♭5", key: "B♭", piece: "トランペットふきの休日" },
  { id: 6, name: "トロンボーン", family: "金管", range: "E2〜C5", key: "B♭", piece: "トロンボーン協奏曲 変ロ長調" },
  { id: 7, name: "ホルン", family: "金管", range: "B1〜F5", key: "F", piece: "ホルン協奏曲" },
  { id: 8, name: "ユーフォニアム", family: "金管", range: "E2〜G4", key: "B♭", piece: "ファンタジー" },
  { id: 9, name: "チューバ", family: "金管", range: "F1〜C4", key: "B♭", piece: "組曲『展覧会の絵』より「ビドロ」" },
  { id: 10, name: "マリンバ", family: "打楽器", range: "A2〜C7", key: "C", piece: "雅〜3人のマリンバ奏者のための" },
];

//一覧表示
app.get("/instrument", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('instrument', { data: instrument });
});

//新規登録フォーム表示
app.get("/instrument/create", (req, res) => {
  res.redirect('/public/instrument_new.html');
});

//詳細表示
app.get("/instrument/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = instrument[number];
  res.render('instrument_detail', { id: number, data: detail });
});

// Delete
app.get("/instrument/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = instrument[number];
  res.render('instrument_delete', { id: number, data: detail });
});

//新規登録
app.post("/instrument", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = instrument.length + 1;
  const name = req.body.name;
  const family = req.body.family;
  const range = req.body.range;
  const key = req.body.key;
  const piece = req.body.piece;
  instrument.push({ id: id, name: name, family: family, range: range, key: key, piece: piece });
  console.log(instrument);
  res.render('instrument', { data: instrument });
});

//編集フォーム表示
app.get("/instrument/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = instrument[number];
  res.render('instrument_edit', { id: number, data: detail });
});

// Update
app.post("/instrument/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  instrument[req.params.number].name = req.body.name;
  instrument[req.params.number].family = req.body.family;
  instrument[req.params.number].range = req.body.range;
  instrument[req.params.number].key = req.body.key;
  instrument[req.params.number].piece = req.body.piece;
  console.log(instrument);
  res.redirect('/instrument');
});

// Delete
app.post("/instrument/sakuzyo/:number", (req, res) => {
  const num = Number(req.params.number);
  if (!Number.isNaN(num) && num >= 0 && num < instrument.length) {
    instrument.splice(num, 1);
  }
  console.log(instrument);
  res.redirect('/instrument');
});


app.listen(8080, () => console.log("Example app listening on port 8080!"));
