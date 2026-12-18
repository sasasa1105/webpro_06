const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

//データid,県名,地方名,観光地,距離,時間
let station2 = [
  { id:1, name:"秋田", region:"東北", sightsee:"", distance: , time: },
  { id:2, name:"山形", region:"東北", sightsee:"", distance: , time:  },
  { id:3, name:"新潟", region:"東北", sightsee:"", distance: , time: },
  { id:4, name:"群馬", region:"東北", sightsee:"", distance: , time: },
  { id:5, name:"東京", region:"東北", sightsee:"", distance: , time: },
  { id:6, name:"神奈川", region:"東北", sightsee:"", distance: , time: },
  { id:7, name:"千葉", region:"東北", sightsee:"", distance: , time: },
  { id:8, name:"埼玉", region:"東北", sightsee:"", distance: , time: },
  { id:9, name:"富山", region:"東北", sightsee:"", distance: , time: },
  { id:10, name:"京都", region:"東北", sightsee:"", distance: , time: },
  { id:11, name:"大阪", region:"東北", sightsee:"", distance: , time: },
  { id:12, name:"奈良", region:"東北", sightsee:"", distance: , time: },
  { id:13, name:"山口", region:"東北", sightsee:"", distance: , time: },
  { id:14, name:"福岡", region:"東北", sightsee:"", distance: , time: },
  { id:15, name:"熊本", region:"東北", sightsee:"", distance: , time: },
  { id:16, name:"長崎", region:"東北", sightsee:"", distance: , time: },
];

//一覧
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});


// Read
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number,data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_delete', {id: number, data: detail} );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

// Delete
app.post("/keiyo2/sakuzyo/:number", (req, res) => {
  const num = Number(req.params.number);
  if (!Number.isNaN(num) && num >= 0 && num < station2.length) {
    station2.splice(num, 1);
  }
  console.log(station2);
  res.redirect('/keiyo2');
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

