# 開発者用仕様書
## 概要
吹奏楽の楽器についてまとめたページである．

## データ構造
扱うデータの項目，キーの名前，型を示す．
項目|キー名|型
-|-|-
ID | id | 整数
楽器名 | name | 文字列
属 | family | 文字列
音域 | range | 文字列
調性 | key | 文字列
代表曲 | piece | 文字列

## ページ遷移
楽器の一覧を表示する．
楽器名をクリックすることでその楽器の詳細ページに飛ぶ．
新規登録をクリックすることで新しく楽器を登録することができる．
詳細ページにある編集をクリックすることでその楽器のデータを編集することができる．
詳細ページにある削除をクリックすることでその楽器のデータを削除することができる．

### ページ遷移図

```mermaid
stateDiagram-v2
[*] --> entry: 吹奏楽の楽器一覧
entry: /instrument

entry --> add: 新規登録
entry --> number: 詳細表示
add: /instrument/create
number: /instrument/:number

add --> entry: 新規登録処理

number --> edit: 編集
number --> delete: 削除
edit: /instrument/edit/:number
delete: /instrument/delete/:number

edit --> entry: 一覧に戻る
delete --> entry: 一覧に戻る

 ```

## HTTPメソッドとリソース名
操作|メソッド|リソース名|処理
-|-|-|-
一覧表示 | GET | /instrument | 楽器の一覧を表示
新規登録フォーム表示 | GET | /instrument/create | 入力フォームを表示
新規登録 | POST | /instrument | 入力データを登録
詳細表示 | GET | /instrument/:number | 指定の楽器の詳細を表示
編集フォーム表示 | GET | /instrument/edit/:number | 指定の楽器の編集フォームを表示
編集保存 | POST | /instrument/update/:number | 入力データを更新
削除確認表示 | GET | /instrument/delete/:number | 指定の楽器の削除確認画面を表示
削除 | POST | /instrument/sakuzyo/:number | 指定の楽器を削除

## リソース名ごとの機能の詳細

リソース名 | 受け取るデータ | 処理
-|-|-
GET /instrument | なし | 保持しているすべての楽器データを取得し，一覧画面（`views/instrument.ejs`）を描画して返す．
GET /instrument/create | なし | 新規登録用の静的HTML（`/public/instrument_new.html`）へリダイレクトする．
POST /instrument | フォームデータ（`name`, `family`, `range`, `key`, `piece`） | 新しい `id`（現在の配列長 + 1）を採番して配列 `instrument` に追加し，一覧画面（`views/instrument.ejs`）を描画して返す．
GET /instrument/:number | URLパラメータ `number` | 該当する楽器のデータを取得し，詳細画面（`views/instrument_detail.ejs`）を描画して返す．
GET /instrument/edit/:number | URLパラメータ `number` | 該当する楽器のデータを取得し，編集画面（`views/instrument_edit.ejs`）を描画して返す．
POST /instrument/update/:number | URLパラメータ `number`，フォームデータ（`name`, `family`, `range`, `key`, `piece`） | 配列の該当要素を新しい入力データで上書き更新し，`/instrument` へリダイレクトする．
GET /instrument/delete/:number | URLパラメータ `number` | 該当する楽器のデータを取得し，削除確認画面（`views/instrument_delete.ejs`）を描画して返す．
POST /instrument/sakuzyo/:number | URLパラメータ `number` | `splice` を用いて配列から該当する要素を削除し，`/instrument` へリダイレクトする．

