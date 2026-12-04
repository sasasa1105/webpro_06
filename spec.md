# 開発者用仕様書
## データ構造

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
number:/prefecture/:number

add-->entry:新規登録処理

number-->edit:編集
number-->delete:削除
edit:/prefecture/edit/:number
delete:/prefecture/delete/:number

edit-->entry:一覧に戻る
delete-->entry:一覧に戻る



```