# 開発者用仕様書1s
## 概要
わたしが行ったことがある県についてまとめたページである．

## データ構造
扱うデータの項目，型を示す．
項目|型
-|-
id|整数
県名|文字列
所属地方名|文字列
観光地例|文字列
東京からの距離(km)|数値
東京からの最短所要時間(h)|数値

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
number:/prefecture/:id

add-->entry:新規登録処理

number-->edit:編集
number-->delete:削除
edit:/prefecture/:id/edit
delete:/prefecture/:id/delete

edit-->entry:一覧に戻る
delete-->entry:一覧に戻る



```

## HTTPメソッドとリソース名
操作|メソッド|リソース名|処理
-|-|-|-
一覧表示|GET|/prefecture|県の一覧を表示
新規登録フィーム表示|GET|/prefecture/create|入力フォームを表示
新規登録|POST|/prefecture|入力データを登録
詳細表示|GET|/prefecture/:id|指定の県の詳細を表示
編集フォーム表示|GET|/prefecture/:id/edit|指定の県の編集フォームを表示
編集保存|POST|/prefecture/:id|入力データを更新
削除|POST|/prefecture/:id/delete|指定の県を削除