# 開発者用仕様書
## 概要
わたしが行ったことがある県についてまとめたページである．

## データ構造
扱うデータの項目，キーの名前，型を示す．
項目|キー名|型
-|-|-
ID | id | 整数 
県名 | name | 文字列 
所属地方名 | region | 文字列 
観光地例 | sightsee | 文字列 
東京からの距離(km) | distance | 数値 
東京からの最短所要時間(h) | time | 数値 

## ページ遷移
県の一覧を表示する．
県名をクリックすることでその県の詳細ページに飛ぶ．
新規登録をクリックすることで新しく県を登録することができる．
詳細ページにある編集をクリックすることでその県のデータを編集することができる．

### ページ遷移図

```mermaid
stateDiagram-v2
[*]-->entry:行ったことある県一覧
entry:/prefecture

entry-->add:新規登録
entry-->number:詳細表示
add:/public/prefecture/create
number: /prefecture/:number

add-->entry:新規登録処理

number-->edit:編集
number-->delete:削除
edit: /prefecture/edit/:number
delete: /prefecture/delete/:number

edit-->entry:一覧に戻る
delete-->entry:一覧に戻る



```

## HTTPメソッドとリソース名
操作|メソッド|リソース名|処理
-|-|-|-
一覧表示|GET|/prefecture|県の一覧を表示
新規登録フォーム表示|GET|/prefecture/create|入力フォームを表示
新規登録|POST|/prefecture|入力データを登録
詳細表示|GET|/prefecture/:number|指定の県の詳細を表示
編集フォーム表示|GET|/prefecture/edit/:number|指定の県の編集フォームを表示
編集保存|POST|/prefecture/delete/:number|入力データを更新
削除|POST|/prefecture/sakuzyo/:number|指定の県を削除

## リソース名ごとの機能の詳細

リソース名 | 受け取るデータ | 処理
-|-|-
GET /prefecture | なし | 保持しているすべての都道府県データを取得し，一覧画面（`views/prefecture.ejs`）を描画して返す．
GET /prefecture/create | なし | 新規登録用の静的HTML（`/public/prefecture_new.html`）へリダイレクトする．
POST /prefecture | フォームデータ（`name`, `region`, `sightsee`, `distance`, `time`） | 新しい `id`（現在の配列長 + 1）を採番して配列 `prefecture` に追加し，一覧画面（`views/prefecture.ejs`）を描画して返す．
GET /prefecture/:number | URLパラメータ `number` | 該当する県のデータを取得し，詳細画面（`views/prefecture_detail.ejs`）を描画して返す．
GET /prefecture/edit/:number | URLパラメータ `number` | 該当する県のデータを取得し，編集画面（`views/prefecture_edit.ejs`）を描画して返す．
POST /prefecture/update/:number | URLパラメータ `number`，フォームデータ（`name`, `region`, `sightsee`, `distance`,`time`） | 配列の該当要素を新しい入力データで上書き更新し，`/prefecture` へリダイレクトする．
GET /prefecture/delete/:number | URLパラメータ `number` | 該当する県のデータを取得し，削除確認画面（`views/prefecture_delete.ejs`）を描画して返す．
POST /prefecture/sakuzyo/:number | URLパラメータ `number` | `splice` を用いて配列から該当する要素を削除し，`/prefecture` へリダイレクトする．
