// ========================================
// セミナー 物理基礎 SRS - config.js
// 作成日時: 2026-03-26T20:30:00+09:00
// テンプレート: ネクステタイプ v2.0
// ========================================
// ★ index.html は編集不要。教材固有設定はここに集約。
// ========================================

var APP_CONFIG = {

  // ========================================
  // 1. アプリ識別（★最重要: 他教材と重複するとデータ破壊）
  // ========================================
  APP_NAME: "セミナー 物理基礎 SRS",          // ホーム画面タイトル
  STORAGE_KEY: "seminar-phys-srs-v1",         // localStorageキー（一意必須）
  EXPORT_PREFIX: "seminar-phys-srs",          // JSONエクスポートファイル名
  SW_CACHE_NAME: "seminar-phys-srs-v1",       // sw.jsのCACHE_NAMEと一致させる

  // ========================================
  // 2. クラウド同期
  // ========================================
  GAS_URL: "https://script.google.com/macros/s/AKfycbxiAH1DO6ucEsrpr0xlLS9gGFGwZvi_0ajUeakE8CdWrZ4b6NrM2rKf0-P70ryALMiK/exec",  // GASデプロイURL（空文字ならローカルのみ）

  // ========================================
  // 3. 配色（表紙の海・青空系から抽出、目に優しいトーンに調整）
  //    セミナー物理基礎の表紙: 青空＋海のブルー系
  //    → ソフトスカイブルー〜スレートブルーに変換
  // ========================================
  COLORS: {
    // ページ背景・カード
    pageBg:       "#F3F6F9",      // ほんのりブルーがかったライトグレー
    cardBorder:   "#C7D4DF",      // カード枠線（薄いスレートブルー）
    cardBg:       "#FFFFFF",      // カード背景（白）

    // テキスト
    textPrimary:  "#1A2736",      // 主テキスト（ダークネイビー）
    textSecondary:"#456078",      // 補足テキスト（中間ブルーグレー）
    textMuted:    "#7A91A5",      // 薄いテキスト（ライトスレート）

    // ボタン
    btnPrimaryBg:    "#2E6B99",   // プライマリボタン背景（落ち着いたスカイブルー）
    btnPrimaryFg:    "#FFFFFF",   // プライマリボタン文字（白）
    btnSecondaryBg:  "#EBF1F6",   // セカンダリボタン背景（薄いブルー）
    btnSecondaryFg:  "#2E6B99",   // セカンダリボタン文字（スカイブルー）
    btnSecondaryBorder: "#B5C8D8",// セカンダリボタン枠線

    // 入力フィールド
    inputBorder:  "#B5C8D8",      // 入力枠線
    inputBg:      "#FAFCFD",      // 入力背景

    // ステータス
    statusOk:     "#2D8A4E",      // 正常（緑）
    statusError:  "#C53030",      // エラー（赤）
    statusMuted:  "#7A91A5",      // 無効（スレート）

    // 判定ボタン（○わかった / ◎余裕）※全教材で緑系統を維持
    judgeCorrectBg:     "#D4EDDA",  // ○背景
    judgeCorrectFg:     "#155724",  // ○文字
    judgeCorrectBorder: "#A3D9A3",  // ○枠線
    judgeEasyBg:        "#C3E6CB",  // ◎背景
    judgeEasyFg:        "#0B4F1A",  // ◎文字
    judgeEasyBorder:    "#82C891",  // ◎枠線

    // バッジ
    badgeNewBg:     "#E3EFF7",    // 新規（薄いスカイブルー）
    badgeNewFg:     "#2E6B99",    // 新規文字
    badgeGradBg:    "#D4EDDA",    // 卒業（緑）
    badgeGradFg:    "#1B5E20",    // 卒業文字
    badgeNeutralBg: "#E8E8E8",    // 中立（グレー）
    badgeNeutralFg: "#666666",    // 中立文字
    badgePendingBg: "#FFF3E0",    // 未復習（オレンジ系）
    badgePendingFg: "#E65100",    // 未復習文字

    // GAS接続状態
    gasOkBg:   "#E8F5E9",         // 接続OK背景
    gasOkFg:   "#2E7D32",         // 接続OK文字
    gasWarnBg: "#FFF3E0",         // 未設定背景
    gasWarnFg: "#E65100",         // 未設定文字

    // コード表示・診断
    codeBg:    "#EEF2F6",         // コードブロック背景
    diagBg:    "#F5F5F5",         // 診断ボタン背景
    diagFg:    "#333333",         // 診断ボタン文字
    diagBorder:"#CCCCCC"          // 診断ボタン枠線
  },

  // ========================================
  // 4. UI文言（セミナー物理基礎に最適化）
  // ========================================
  LABELS: {
    unitName:          "問題",                                         // 管理単位の名称
    registerBtn:       "問題を登録する",                                 // ホーム画面の登録ボタン
    registerTitle:     "問題登録",                                       // 登録画面のタイトル
    idLabel:           "問題番号",                                       // 入力フィールドのラベル
    idPlaceholder:     "例: 15, 基本例題3, 発展42",                      // プレースホルダー
    idHint:            "セミナー物理基礎の問題番号や例題番号を入力（50文字以内）", // 入力ヒント
    listTitle:         "登録一覧",                                       // 一覧画面のタイトル
    listUnit:          "問",                                            // 単位
    csvTitle:          "まとめて取り込み",                                // CSV取込画面のタイトル
    reviewUnit:        "問",                                            // 復習単位
    cardHint:          "セミナー物理基礎で該当の問題を解いてください",       // カード画面のヒント
    searchPlaceholder: "問題番号で検索..."                                // 検索プレースホルダー
  }
};
