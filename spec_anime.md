# 開発者用仕様書
## 概要
おすすめのアニメについてまとめたページである．

## データ構造
扱うデータの項目，キーの名前，型を示す．
項目|キー名|型
-|-|-
ID | id | 整数 
作品名 | name | 文字列 
原作 | origin | 文字列 
ジャンル | genre | 文字列 
シーズン数 | season | 数値 
制作会社 | company | 文字列

## ページ遷移
アニメの一覧を表示する．
作品名をクリックすることでそのアニメの詳細ページに飛ぶ．
新規登録をクリックすることで新しくアニメを登録することができる．
詳細ページにある編集をクリックすることでそのアニメのデータを編集することができる．
詳細ページにある削除をクリックすることでそのアニメのデータを削除することができる．

### ページ遷移図

```mermaid
stateDiagram-v2
[*] --> entry: おすすめアニメ一覧
entry: /anime

entry --> add: 新規登録
entry --> number: 詳細表示
add: /anime/create
number: /anime/:number

add --> entry: 新規登録処理

number --> edit: 編集
number --> delete: 削除
edit: /anime/edit/:number
delete: /anime/delete/:number

edit --> entry: 一覧に戻る
delete --> entry: 一覧に戻る
 ```

## HTTPメソッドとリソース名
操作|メソッド|リソース名|処理
-|-|-|-
一覧表示 | GET | /anime	| アニメの一覧を表示
新規登録フォーム表示 | GET | /anime/create | 入力フォームを表示
新規登録 | POST | /anime |入力データを登録
詳細表示 | GET | /anime/:number | 指定のアニメの詳細を表示
編集フォーム表示 | GET | /anime/edit/:number | 指定のアニメの編集フォームを表示
編集保存 | POST | /anime/update/:number | 入力データを更新
削除確認表示 | GET | /anime/delete/:number | 指定のアニメの削除確認画面を表示
削除 | POST | /anime/sakuzyo/:number | 指定のアニメを削除

## リソース名ごとの機能の詳細

リソース名 | 受け取るデータ | 処理
-|-|-
GET /anime | なし | 保持しているすべてのアニメデータを取得し，一覧画面（`views/anime.ejs`）を描画して返す．
GET /anime/create | なし | 新規登録用の静的HTML（`/public/anime_new.html`）へリダイレクトする．
POST /anime | フォームデータ（`name`, `region`, `sightsee`, `distance`, `time`） | 新しい `id`（現在の配列長 + 1）を採番して配列 `anime` に追加し，一覧画面（`views/anime.ejs`）を描画して返す．
GET /anime/:number | URLパラメータ `number` | 該当するアニメのデータを取得し，詳細画面（`views/anime_detail.ejs`）を描画して返す．
GET /anime/edit/:number | URLパラメータ `number` | 該当するアニメのデータを取得し，編集画面（`views/anime_edit.ejs`）を描画して返す．
POST /anime/update/:number | URLパラメータ `number`，フォームデータ（name, origin, genre, season, company） | 配列の該当要素を新しい入力データで上書き更新し，`/anime` へリダイレクトする．
GET /anime/delete/:number | URLパラメータ `number` | 該当する県のデータを取得し，削除確認画面（`views/anime_delete.ejs`）を描画して返す．
POST /anime/sakuzyo/:number | URLパラメータ `number` | `splice` を用いて配列から該当する要素を削除し，`/anime` へリダイレクトする．
