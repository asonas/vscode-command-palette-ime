# VSCode Command Palette IME

macOS用のVSCode拡張機能で、コマンドパレットを開く際に自動的に英語IMEに切り替えます。

## 機能

- `Cmd+Shift+P`でコマンドパレットを開く際、自動的に指定されたIME（デフォルト：英語）に切り替え
- ユーザーが設定可能なIME選択
- InputSourceSelectorの自動検出とエラーハンドリング

## 必要な条件

この拡張機能を使用するには、[InputSourceSelector](https://github.com/minoki/InputSourceSelector)がインストールされている必要があります。

### InputSourceSelectorのインストール

```bash
# GitHubからダウンロード
git clone https://github.com/minoki/InputSourceSelector.git
cd InputSourceSelector

# コンパイル
make

# システムパスにコピー（オプション）
sudo cp InputSourceSelector /usr/local/bin/
```

## 設定

VSCodeの設定（`settings.json`）で以下の項目を設定できます：

```json
{
  "commandPaletteIme.enabled": true,
  "commandPaletteIme.targetInputSource": "com.apple.keylayout.US",
  "commandPaletteIme.inputSourceSelectorPath": "InputSourceSelector"
}
```

### 設定項目

- `commandPaletteIme.enabled`: IME切り替え機能の有効/無効
- `commandPaletteIme.targetInputSource`: 切り替え先のIME ID
- `commandPaletteIme.inputSourceSelectorPath`: InputSourceSelectorコマンドのパス

### 利用可能なIME IDの確認

ターミナルで以下のコマンドを実行して、システムで利用可能なIME IDを確認できます：

```bash
InputSourceSelector list
```

## 使用方法

1. 拡張機能をインストール
2. InputSourceSelectorをインストール
3. 必要に応じて設定を調整
4. `Cmd+Shift+P`でコマンドパレットを開くと、自動的に英語IMEに切り替わります

## 開発

```bash
# 依存関係のインストール
npm install

# コンパイル
npm run compile

# ウォッチモード
npm run watch
```

## ライセンス

MIT