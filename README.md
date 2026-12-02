# MJS.ts

雀魂のWebSocket protobuf APIをTypeScriptから利用するためのラッパーです。

## 必要なもの

- Node.js
- ログイン済みの雀魂アカウント
- 雀魂のOAuth認証情報
- 現在のクライアントのバージョン

## OAuth認証情報の取得

このライブラリでは、次の3つが必須です。

```text
token
uid
client-version
```

### ブラウザの開発者ツールから認証情報取得する方法

1. ブラウザで雀魂にログインする
2. `F12`で開発者ツールを開く
3. `Network`タブを開く
4. ページを再読み込みする
5. `user/login` または `quick-login` を検索する
6. ログインリクエストのレスポンスを開く
7. レスポンス内の次の値を確認する

```json
{
  "uid": "ユーザー識別子",
  "token": "認証トークン"
}
```

設定する値は次の対応です。

```text
MAHJONG_SOUL_OAUTH_UID  = レスポンスの uid
MAHJONG_SOUL_TOKEN      = レスポンスの token
```

認証トークンは第三者に公開しないでください。トークンが漏れた場合は、雀魂からログアウトして再発行してください。

## クライアントバージョンの設定
`MAHJONG_SOUL_CLIENT_VERSION` も必須です。現在のバージョンは、公式Unityバンドルの `docs_version/version.json` から確認できます。

スクリプトを用いて確認する方法。表示まで数十秒かかります。  
```powershell
python scripts/get-client-version.py
```


ゲーム画面から確認する方法。

1. ゲーム内右上の歯車アイコンを開く
2. 画面右下に表示されている現在のバージョンを確認する
3. `v` と `s` の間の文字列だけを取り出す

例えば、画面に次のように表示されている場合、

```text
v0.16.292s.4.0.7
```

`.env` には次のように設定します。

```env
MAHJONG_SOUL_CLIENT_VERSION=0.16.292
```
## Example

### 実行コマンド一覧

| 内容 | コマンド |
| --- | --- |
| 自分のアカウント情報を取得 | `npm.cmd run example:fetch-account` |
| 直近の牌譜一覧を取得 | `npm.cmd run example:recent-records` |
| UUIDまたは牌譜URLから牌譜を取得 | `npm.cmd run example:download-record` |

### アカウント情報を取得する

Example: [`examples/fetch-account.ts`](examples/fetch-account.ts)

```powershell
npm.cmd run example:fetch-account
```

対象ユーザーIDは、`examples/fetch-account.ts` の `accountId` で変更できます。

### 直近の牌譜一覧を取得する

Example: [`examples/recent-records.ts`](examples/recent-records.ts)


```powershell
npm.cmd run example:recent-records
```

ユーザーIDを入力した後、上下キーで次のゲームモードを選択します。

- ヨンマ段位戦
- サンマ段位戦
- ヨンマ友人戦
- サンマ友人戦

各牌譜について、ゲームモード、開始日時、対局者、順位、点数、アカウントIDを表示します。

### 牌譜を取得する

Example: [`examples/download-record.ts`](examples/download-record.ts)

```powershell
npm.cmd run example:download-record
```
牌譜UUIDだけでなく、雀魂の牌譜URLをそのまま貼り付けられます。

取得したJSONは次に保存されます。
```text
temp/records/<牌譜UUID>.json
```

牌譜データの復号は `fetchGameRecord()` 内では行いません。API本来の `ResGameRecord` を取得した後、呼び出し側で明示的に復号します。

```ts
const record = await session.lq.Lobby.fetchGameRecord(uuid);
const decoded = decodeGameRecordData(session.client, record.data!);
```

復号処理は次の構造に対応しています。

```text
ResGameRecord.data
  → Wrapper
  → GameDetailRecords
  → GameAction.result内のWrapper
  → RecordNewRound / RecordDiscardTile など
```

牌譜内の `0s` は赤五索、`1z`〜`7z` は東・南・西・北・白・發・中を表します。

## 参照元・ライセンス

このプロジェクトでは、次のMITライセンスのプロジェクトを参照しています。

- [`Apricot-S/majsoul-client-data`](https://github.com/Apricot-S/majsoul-client-data)：雀魂のクライアントデータ・protobufの取得および生成処理。サブモジュールとして `scripts/majsoul-client-data` に含まれています。
- [`Fat-pig-Cui/misc-code/AccountDecode.py`](https://github.com/Fat-pig-Cui/misc-code/blob/main/AccountDecode.py)：アカウントID・フレンドコード・牌譜IDの変換アルゴリズム。`src/helper/idconverter.ts` の実装で参照しています。

両プロジェクトの著作権表示およびMITライセンス全文は、各リポジトリのライセンスファイルを確認してください。
