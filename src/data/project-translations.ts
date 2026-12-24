import type { Locale } from './locale';

type ProjectCopy = {
  title: string; type: string; summary: string; role?: string; note?: string;
  contributions?: string[]; controls?: string;
  story?: { problem: string; approach: string; result: string };
};
type Rows = Record<Exclude<Locale, 'ko'>, Record<string, ProjectCopy>>;

const copy: Rows = {
  en: {
    'hashire-hebereke-ex': {
      title: 'Hashire HEBEREKE: EX', type: 'CRT Games · Commercial action racer',
      summary: 'Race through courses full of items and obstacles with characters who each have their own abilities.',
      role: 'Development lead and owner of client and network programming',
      story: { problem: 'Grass across the courses is animated with Spine, so updating every mesh and issuing every draw call was a heavy cost on Nintendo Switch.', approach: 'Grass patches playing the same animation share one representative Spine mesh and are drawn together with GPU instancing.', result: 'The art team’s intended motion runs on real hardware without removing or freezing the grass.' },
      contributions: ['Implemented gameplay logic and AI state machines.', 'Implemented network play and handled the Nintendo Switch port.', 'Adjusted Spine update frequency and used GPU instancing to draw repeated meshes.', 'Built a tool that can replace Spine animations with sprites.', 'Finished all of my development work before leaving in February 2026.'],
    },
    'snow-bros-2-special': {
      title: 'SNOW BROS. 2 SPECIAL', type: 'CRT Games · Commercial arcade action',
      summary: 'A remake of the 1994 arcade game with updated visuals and multiplayer.',
      role: 'Netcode, leaderboards, and console porting',
      story: { problem: 'The public GGPO is a C++ library for Windows, so it could not be used as is in a Unity C# project or on Nintendo Switch.', approach: 'I ported GGPO’s rollback structure to C#, adapted it for Nintendo Switch, and implemented delay-based netcode separately.', result: 'Rollback netcode now runs on Nintendo Switch.' },
      contributions: ['Ported GGPO-based rollback netcode to C# and adapted it for Nintendo Switch.', 'Implemented delay-based netcode and leaderboards.', 'Contributed to several bosses and the console port.'],
    },
    ggmallstar: { title: 'GGMALLSTAR', type: 'Two-person team · Fighting', summary: 'Collect stars by landing hits to unlock more moves.', role: 'I worked on UI, inventory, maps, and character AI.', note: 'I added combo-specific leaf nodes to the behavior tree so AI fighters could chain moves.' },
    sahara: { title: 'Project Sahara', type: 'Team · Exploration adventure', summary: 'A graduation project about using a metal detector and fishing tools to find objects buried in the desert.', role: 'I led the team and worked on programming.', note: 'Players learn what is buried by detecting and pulling it out of the sand.' },
    galaga82: { title: 'Galaga82', type: 'Solo · 2D shooter', summary: 'Control 82 ships at once in a 2D shooter.', role: 'I built this as a solo school project.', note: 'I explored how the number of ships under player control changes survival and high-score play.', controls: 'Select a mode and stage from the in-game menu.' },
    'marker-maker': { title: 'Marker Maker', type: 'Team · Metroidvania', summary: 'Draw markers on the map to create walls and objects and make your own route.', role: 'I implemented the marker and map systems and the map editor.', note: 'A set of test levels explores alternate effects, including gravity and elasticity.' },
    'io-game': { title: 'IOGame', type: 'Multiplayer prototype', summary: 'A prototype for spawning characters and synchronizing movement across clients.', role: 'The repository shows spawning, input-driven movement, and position synchronization.', note: 'I explored local input handling separately from how other clients see the result.' },
    'vision-game': { title: 'AI Treasure Hunt', type: 'Two-person team · Object detection game', summary: 'Hold the requested object in front of a webcam and let object detection check your answer.', role: 'I converted my teammate’s trained model to ONNX, integrated it with Unity, and implemented the gameplay checks.', note: 'Detection results drive answer validation and round progression.' },
    'pitch-fft': { title: 'PitchFFT', type: 'Team · Pitch detection', summary: 'An FPGA device that estimates pitch from microphone input with FFT and harmonic analysis.', role: 'I handled Arduino–FPGA wiring, voltage division, and testbench verification.', note: 'I traced the signal from the board interface to the final pitch estimate.' },
    'project-fan': { title: 'Project Fan', type: 'Team · Smart fan', summary: 'Control fan speed and oscillation from a touchscreen.', role: 'I implemented PWM servo motion and coordinated pin assignments across modules.', note: 'The touchscreen toggle controls the physical motor’s oscillation.' },
    diceportal: { title: 'DicePortal', type: 'Puzzle', summary: 'Move and rotate dice to guide a bullet through portals to the flag.', controls: 'WASD to move, R to toggle rotation, A/D to rotate, Space to fire, Backspace to reset.' },
    'bouncy-gum': { title: 'Bouncy Gum', type: 'Platformer', summary: 'A game-jam platformer about guiding a gum-covered ball to magical ice.', controls: 'Use the left and right arrow keys. The top-right button restarts from the checkpoint.' },
    ggmrestaurant: { title: 'GGM School Lunch Menu', type: 'Web app', summary: 'A Unity web app that retrieves the school lunch menu through a REST API.', controls: 'Select a menu option to view school meals.' },
  },
  ja: {
    'hashire-hebereke-ex': {
      title: 'はしれへべれけEX', type: 'CRT Games · 商業レースアクション',
      summary: 'キャラクターごとの技を使いながら、アイテムや障害物があるコースを走るレースアクションです。',
      role: '開発リード、クライアントとネットワークの開発を担当',
      story: { problem: 'コースの草がSpineアニメーションのため、メッシュを個別に更新するCPUコストとドローコールがNintendo Switchで負担になっていました。', approach: '同じアニメーションを再生する草で代表のSpineメッシュを共有し、GPUインスタンシングでまとめて描画しました。', result: '草を減らしたり止めたりせず、アートチームが意図した動きを実機で保ちました。' },
      contributions: ['ゲームプレイのロジックとAIのステートマシンを実装しました。', 'ネットワーク対戦を実装し、Nintendo Switchへの移植を担当しました。', 'Spineの更新頻度を調整し、繰り返し描画するメッシュにGPUインスタンシングを適用しました。', 'Spineアニメーションをスプライトに置き換えるツールを開発しました。', '担当した開発は2026年2月の退職前にすべて終えました。'],
    },
    'snow-bros-2-special': {
      title: 'SNOW BROS. 2 SPECIAL', type: 'CRT Games · 商業アーケードアクション',
      summary: '1994年のアーケードゲームをグラフィックとマルチプレイを刷新してリメイクした作品です。',
      role: 'ネットコードとランキングの開発、家庭用ゲーム機への移植に参加',
      story: { problem: '公開されているGGPOはWindows向けのC++ライブラリで、UnityのC#プロジェクトやNintendo Switchではそのまま使えませんでした。', approach: 'GGPOのロールバックの仕組みをC#に移植し、Nintendo Switchで動くように調整しました。ディレイ方式のネットコードも別途実装しました。', result: 'Nintendo Switchでもロールバックネットコードが動作するようになりました。' },
      contributions: ['GGPOベースのロールバックネットコードをC#に移植し、Nintendo Switchに対応しました。', 'ディレイ方式のネットコードとランキングを実装しました。', '一部のボスの開発と家庭用ゲーム機への移植に参加しました。'],
    },
    ggmallstar: { title: 'GGMALLSTAR', type: '2人チーム · 対戦格闘', summary: '攻撃で星を集めると使える技が増える対戦格闘ゲームです。', role: 'UI、インベントリ、マップ、キャラクターAIを担当しました。', note: 'AIが技をつなげられるよう、ビヘイビアツリーにコンボ専用のリーフノードを追加しました。' },
    sahara: { title: 'プロジェクト・サハラ', type: 'チーム · 探索アドベンチャー', summary: '金属探知機や釣り道具で砂漠に埋まった物を探す卒業制作です。', role: 'チームリーダーとプログラミングを担当しました。', note: '探知して引き上げることで、砂に埋まっている物が分かります。' },
    galaga82: { title: 'Galaga82', type: '個人 · 2Dシューティング', summary: '82機を同時に操作する2Dシューティングです。', role: '学校で個人制作しました。', note: '操作する機体数が生存とスコア競争にどう影響するかを試しました。', controls: 'ゲーム画面でモードとステージを選んでください。' },
    'marker-maker': { title: 'マーカーメーカー', type: 'チーム · メトロイドヴァニア', summary: 'マップにマーカーを描いて壁や物を作り、自分の進む道を切り開くゲームです。', role: 'マーカーとマップのシステム、およびマップエディターを実装しました。', note: '重力や弾性などを試すためのテストレベルを用意しました。' },
    'io-game': { title: 'IOGame', type: 'マルチプレイ試作', summary: 'キャラクターの生成とクライアント間の移動同期を試したプロトタイプです。', role: 'リポジトリではキャラクター生成、入力による移動、位置同期を確認できます。', note: '自分の入力による移動と、その動きが他のクライアントにどう見えるかを分けて検証しました。' },
    'vision-game': { title: 'AIの宝探し', type: '2人チーム · 物体検出ゲーム', summary: '指定された物をウェブカメラに映し、物体検出で正解を判定するゲームです。', role: 'チームメイトが学習させたモデルをONNXに変換してUnityに組み込み、ゲームの判定を実装しました。', note: '検出結果を正解判定とラウンドの進行につなげました。' },
    'pitch-fft': { title: 'PitchFFT', type: 'チーム · 音高検出', summary: 'マイク入力をFFTと倍音分析で処理し、FPGAで音高を推定する装置です。', role: 'ArduinoとFPGAの配線、分圧、テストベンチの検証を担当しました。', note: '基板間のインターフェースから音高判定までの信号の流れを確認しました。' },
    'project-fan': { title: 'Project Fan', type: 'チーム · スマート扇風機', summary: 'タッチ画面で風量と首振りを操作する扇風機です。', role: 'PWMによるサーボの制御と、モジュール間のピン割り当てを担当しました。', note: '画面上の切り替えボタンで実際にモーターが往復します。' },
    diceportal: { title: 'DicePortal', type: 'パズル', summary: 'ダイスを動かして回転させ、弾をポータル経由で旗に導くパズルです。', controls: 'WASDで移動、Rで回転モード切替、A/Dで回転、Spaceで発射、Backspaceでリセット。' },
    'bouncy-gum': { title: 'Bouncy Gum', type: 'プラットフォーマー', summary: 'ガムの付いたボールを操作して魔法の氷を探すゲームジャム作品です。', controls: '左右キーで移動。右上のボタンでチェックポイントからやり直せます。' },
    ggmrestaurant: { title: '京畿ゲームマイスター高校の給食メニュー', type: 'ウェブアプリ', summary: 'REST APIで学校の給食メニューを取得するUnity製ウェブアプリです。', controls: '画面上のメニューを選ぶと給食を確認できます。' },
  },
  zh: {
    'hashire-hebereke-ex': {
      title: 'Hashire HEBEREKE: EX', type: 'CRT Games · 商业竞速动作游戏',
      summary: '使用不同角色的技能，在遍布道具和障碍的赛道上竞速。',
      role: '担任开发负责人，负责客户端和网络开发',
      story: { problem: '赛道中的草使用 Spine 动画，逐个更新网格的 CPU 开销和绘制调用在 Nintendo Switch 上负担较大。', approach: '播放相同动画的草共用一个代表性 Spine 网格，并通过 GPU 实例化一次绘制。', result: '无需减少或静止草丛，即可在实机上保留美术团队想要的动态效果。' },
      contributions: ['实现游戏玩法逻辑和 AI 状态机。', '实现联网玩法并负责 Nintendo Switch 移植。', '调整 Spine 更新频率，并用 GPU 实例化绘制重复网格。', '开发了可将 Spine 动画替换为精灵的工具。', '我负责的开发工作在 2026 年 2 月离职前已全部完成。'],
    },
    'snow-bros-2-special': {
      title: 'SNOW BROS. 2 SPECIAL', type: 'CRT Games · 商业街机动作游戏',
      summary: '重制 1994 年的街机游戏，更新了画面并加入多人玩法。',
      role: '开发网络同步和排行榜，参与主机移植',
      story: { problem: '公开的 GGPO 是面向 Windows 的 C++ 库，无法直接用于 Unity C# 项目和 Nintendo Switch。', approach: '将 GGPO 的回滚结构移植到 C#，并调整至可在 Nintendo Switch 上运行，另外实现了延迟式网络代码。', result: '回滚网络代码得以在 Nintendo Switch 上运行。' },
      contributions: ['将基于 GGPO 的回滚网络代码移植到 C#，并适配 Nintendo Switch。', '实现基于延迟的网络同步与排行榜。', '参与部分首领的开发及主机移植。'],
    },
    ggmallstar: { title: 'GGMALLSTAR', type: '双人团队 · 格斗', summary: '击中对手可收集星星并解锁更多招式的格斗游戏。', role: '我负责界面、物品栏、地图和角色 AI。', note: '我在行为树中加入连招专用叶节点，使 AI 能够衔接招式。' },
    sahara: { title: '撒哈拉计划', type: '团队 · 探索冒险', summary: '用金属探测器和钓具寻找沙漠中埋藏物品的毕业作品。', role: '我担任组长并参与编程。', note: '玩家通过探测和打捞发现沙土下的物品。' },
    galaga82: { title: 'Galaga82', type: '个人 · 2D 射击', summary: '同时操控 82 架飞船的 2D 射击游戏。', role: '这是我在校期间独立制作的游戏。', note: '我探索了飞船数量对生存和得分玩法的影响。', controls: '在游戏菜单中选择模式和关卡。' },
    'marker-maker': { title: 'Marker Maker', type: '团队 · 类银河战士恶魔城', summary: '在地图上绘制标记，创造墙壁和物体，开辟自己的路线。', role: '我实现了标记系统、地图系统和地图编辑器。', note: '测试关卡可用于尝试重力、弹性等不同效果。' },
    'io-game': { title: 'IOGame', type: '多人原型', summary: '用于验证角色生成和跨客户端移动同步的原型。', role: '代码仓库展示了角色生成、输入驱动移动和位置同步。', note: '我分别验证了本地输入如何驱动移动，以及其他客户端如何显示该移动。' },
    'vision-game': { title: 'AI 寻宝', type: '双人团队 · 物体检测游戏', summary: '把指定物品放在摄像头前，由物体检测判定答案。', role: '我将队友训练的模型转成 ONNX，接入 Unity，并实现玩法判定。', note: '检测结果会驱动答案判定和回合推进。' },
    'pitch-fft': { title: 'PitchFFT', type: '团队 · 音高检测', summary: '通过 FFT 和谐波分析在 FPGA 上估算麦克风输入的音高。', role: '我负责 Arduino 与 FPGA 的接线、分压和测试平台验证。', note: '我检查了信号从电路板间接口到音高判定的完整流程。' },
    'project-fan': { title: 'Project Fan', type: '团队 · 智能风扇', summary: '通过触摸屏控制风速和摆头的风扇。', role: '我实现 PWM 舵机控制并协调各模块的引脚分配。', note: '触摸屏上的开关控制实际电机来回摆动。' },
    diceportal: { title: 'DicePortal', type: '解谜', summary: '移动和旋转骰子，让子弹穿过传送门抵达旗帜。', controls: 'WASD 移动，R 切换旋转模式，A/D 旋转，空格发射，退格键重置。' },
    'bouncy-gum': { title: 'Bouncy Gum', type: '平台跳跃', summary: '操控粘有口香糖的小球寻找魔法冰块的游戏创作活动作品。', controls: '用左右方向键移动，点击右上角按钮从检查点重试。' },
    ggmrestaurant: { title: '京畿游戏迈斯特高中午餐菜单', type: '网页应用', summary: '通过 REST API 查询学校午餐菜单的 Unity 网页应用。', controls: '点击屏幕上的菜单查看学校餐食。' },
  },
};

export const projectCopy = (slug: string, locale: Locale) => locale === 'ko' ? undefined : copy[locale][slug];
