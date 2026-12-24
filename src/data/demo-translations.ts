import type { Locale } from './locale';

type Demo = { title: string; description: string; sections: Array<[string, string]> };
const demos: Record<Exclude<Locale, 'ko'>, Record<string, Demo>> = {
  en: {
    'epid-spine-optimization': {
      title: 'Spine Optimization Demo',
      description: 'Finding Spine’s CPU bottlenecks with the profiler and reducing them with prioritized updates, fewer mesh rebuilds, and GPU instancing.',
      sections: [
        ['Prioritized updates', 'Unity Profiler and Deep Profiling pointed to Spine animation processing and mesh updates as CPU bottlenecks. I built an UpdateManager, wired the Spine runtime into it through IUpdate, and kept game logic on a fixed 60 Hz tick. Each character gets a priority from 0 to 4. With Update Managing and Limit 60 FPS enabled, raising the count from 10 to 200 shows the priority-0 goblin updating less often under load while the priority-4 dinosaur keeps a higher update rate. With 100 of each, the interval formula gives 106.25 updates per tick at the highest load level instead of 200 (a calculated count, not a timing).'],
        ['Fixed-step logic and LateMeshUpdate', 'Stock Spine builds a mesh once per frame, but tying it to a fixed 60 Hz tick means two builds in a 30 FPS frame. With LateMeshUpdate on, Spine runs only on the last tick of a frame and advances by all elapsed ticks at once, so playback speed stays the same. The trade-off is that transitions and events from skipped ticks are handled together on that last tick, so tick-accurate logic should not rely on Spine events. One gap remains: combined with the reduced update rates, a character whose turn never falls on a last tick can miss updates, so a shipping version should carry the missed turn over. The approach follows the fixed-step catch-up in XNA.'],
        ['GPU instancing and mesh reuse', 'I adapted the Spine shader for GPU instancing and used Graphics.DrawMeshInstanced to draw shared geometry and material with different transforms. This reduces draw calls, but the instances share a mesh shape. Independently animated vertex poses need separate mesh data or GPU-side animation. Reusing an existing mesh is a separate technique that can save CPU mesh generation work.'],
      ],
    },
    'epid-spine-graphics': {
      title: 'Spine Graphics Demo',
      description: 'Elastic cheek dragging, dynamic rim lighting from an SDF, and silhouette shadows that never darken where parts overlap.',
      sections: [
        ['Elastic cheek interaction', 'I used SkeletonUtilityBone to let a Unity Transform override the Spine bone. Pose stores the local transform and AppliedPose is used for world transforms and constraints. I added OriginalPose to retain an unmodified return target while the cheek is dragged. Returning from Override to Follow uses a damped spring, so the cheek overshoots and settles.'],
        ['Rim light and dynamic normals', 'A lightning particle effect is rendered to a separate RenderTexture, which the Spine shader samples to light the edges. I first checked the effect against hand-made normals, then generated normal information from an SDF. The atlas alpha defines the silhouette, a GPU compute shader uses the Jump Flood Algorithm to approximate edge distance, and the distance gradient provides an approximate normal. The field is generated once at startup and reused. The gradient is taken in screen space, so parts rotated in the atlas or by their bones need no extra correction. It is a 2D outline direction, not a true surface normal, and light can also catch on inner seams between parts.'],
        ['Silhouette shadows', 'I reused the existing Spine mesh with a shadow material. The vertex shader compresses height around the feet and shifts vertices sideways in proportion to their height, so the projected shadow follows the animation. Blending translucent parts separately would darken overlaps, so a URP ScriptableRendererFeature builds a shared mask with BlendOp Max and composites it once. A single-channel R8 mask and lower resolution can reduce mobile costs, while per-character tint or ordering can require separate masks.'],
      ],
    },
  },
  ja: {
    'epid-spine-optimization': {
      title: 'Spine最適化 技術デモ',
      description: 'SpineのCPUボトルネックをプロファイラーで特定し、優先度付き更新、メッシュ生成の削減、GPUインスタンシングで減らしました。',
      sections: [
        ['優先度に応じた更新', 'Unity ProfilerとDeep Profilingで、Spineのアニメーション処理とメッシュ更新にCPUコストがかかることを確認しました。UpdateManagerからIUpdateを通してSpineランタイムを呼び出し、ゲームロジックの更新を60 Hzに固定しました。優先度は0〜4です。Update ManagingとLimit 60 FPSを有効にして10体から200体に増やすと、負荷に応じて優先度0のゴブリンの更新頻度が下がり、優先度4の恐竜は高い更新頻度を維持します。100体ずつの場合、最大負荷での更新数は1ティックあたり200から106.25に減ります（間隔の式による計算値で、計測した時間ではありません）。'],
        ['固定ステップとLateMeshUpdate', '標準のSpineは1フレームに1回メッシュを作りますが、60 Hzの固定ティックに結び付けると、30 FPSでは1フレームに2回作ることになります。LateMeshUpdateではフレーム最後のティックだけでSpineを動かし、経過したティック分の時間をまとめて進めるため、再生速度は変わりません。その代わり、途中のティックで起きる切替やイベントは最後にまとめて処理されます。また、更新間隔の調整と併用すると、順番が最後のティックに当たらないキャラクターが更新を逃すことがあります。実際のゲームでは、逃した順番を次に持ち越す処理が必要です。XNAの固定ステップ方式を参考にしました。'],
        ['GPUインスタンシングとメッシュ再利用', 'SpineのシェーダーをGPUインスタンシングに対応させ、Graphics.DrawMeshInstancedで同じメッシュとマテリアルを個別のTransformで描画しました。ドローコールは減りますが、インスタンスは同じ形状を共有します。頂点アニメーションを個別に再生するには、メッシュデータを分けるかGPU側でアニメーションを処理する必要があります。生成済みメッシュの再利用は、CPU側の生成コストを抑える別の手法です。'],
      ],
    },
    'epid-spine-graphics': {
      title: 'Spineグラフィックス 技術デモ',
      description: '弾む頬の操作、SDFによる動的リムライト、重なっても濃くならないシルエットの影を実装しました。',
      sections: [
        ['弾む頬の操作', 'SkeletonUtilityBoneを使い、UnityのTransformでSpineのボーンを上書きしました。Poseはローカル変換を保持し、AppliedPoseはワールド変換と制約の計算に使われます。操作中も戻り先を保持できるようOriginalPoseを追加し、OverrideからFollowに戻すときには減衰付きのばねで一度行き過ぎてから収まる動きを作りました。'],
        ['リムライトと動的な法線', '稲妻のパーティクルを別のRenderTextureに描画し、Spineシェーダーがそれを参照して輪郭を照らします。最初は手作業の法線マップで検証し、その後SDFから法線を生成する方式に変更しました。アトラスのアルファで輪郭を取り、Compute ShaderでJump Flood Algorithmによる距離場を生成します。距離場は起動時に一度だけ作って使い回します。勾配は画面座標で求めるため、アトラスやボーンで回転したパーツも補正は不要です。得られるのは2Dの輪郭方向で、実際の表面法線ではなく、パーツの継ぎ目にも光が出ることがあります。'],
        ['シルエットの影', '生成済みのSpineメッシュを影用マテリアルで再利用しました。頂点シェーダーで足元を基準に高さを圧縮し、高さに比例して横方向にずらします。半透明のパーツが重なって濃くなるのを防ぐため、URPのScriptableRendererFeatureで共有マスクを作り、BlendOp Maxで最大値を取って画面に一度だけ合成します。R8の単一チャンネルと解像度の調整でモバイルの負荷を抑えられます。キャラクターごとに色や順序が違う場合は別マスクなどの設計が必要です。'],
      ],
    },
  },
  zh: {
    'epid-spine-optimization': {
      title: 'Spine 优化技术演示',
      description: '用性能分析器找出 Spine 的 CPU 瓶颈，并通过按优先级更新、减少网格生成和 GPU 实例化来降低开销。',
      sections: [
        ['按优先级更新', '通过 Unity Profiler 和 Deep Profiling 确认 Spine 动画处理及网格更新是 CPU 瓶颈。UpdateManager 通过 IUpdate 调用 Spine 运行时，同时让游戏逻辑以固定 60 Hz 更新。角色的优先级可设为 0 至 4。开启 Update Managing 与 Limit 60 FPS 后，将角色数从 10 增至 200，负载升高时，优先级为 0 的哥布林先降低更新频率，优先级为 4 的恐龙仍保持较高频率。各放 100 个时，最高负载下每次更新的角色数由 200 降至 106.25（按间隔公式计算，并非实测时间）。'],
        ['固定逻辑步长与 LateMeshUpdate', '标准 Spine 每帧生成一次网格，但绑定到 60 Hz 固定更新后，30 FPS 时一帧会生成两次。开启 LateMeshUpdate 后，Spine 只在每帧最后一次更新时运行，并一次推进累计的时间，因此播放速度不变。代价是中间更新里的动画切换和事件会在最后一并处理。另外，与更新间隔调整同时开启时，若角色的轮次总不落在最后一次更新上，就可能漏掉更新；用于正式游戏时需要把漏掉的轮次顺延。该做法参考了 XNA 的固定步长方式。'],
        ['GPU 实例化与网格复用', '调整 Spine 着色器以支持 GPU 实例化，并使用 Graphics.DrawMeshInstanced，以不同变换绘制共享网格和材质。这能减少绘制调用，但实例共用同一网格形状。各自独立的顶点动画需要单独的网格数据或 GPU 动画方案。复用已生成的网格是另一种方法，可降低 CPU 侧网格生成的开销。'],
      ],
    },
    'epid-spine-graphics': {
      title: 'Spine 图形技术演示',
      description: '实现了弹性捏脸交互、基于 SDF 的动态轮廓光，以及重叠处不会变深的剪影阴影。',
      sections: [
        ['弹性捏脸交互', '通过 SkeletonUtilityBone，让 Unity Transform 覆盖 Spine 骨骼。Pose 保存局部变换，AppliedPose 用于计算世界变换和约束。我新增 OriginalPose 保存拖拽时的原始回归目标。从 Override 返回 Follow 时使用带阻尼的弹簧，使脸颊先越过目标再逐渐回位。'],
        ['轮廓光与动态法线', '将闪电粒子绘制到独立的 RenderTexture，再由 Spine 着色器采样以照亮轮廓。先用手工法线贴图验证效果，再改为从 SDF 动态生成法线。利用图集的 Alpha 提取剪影，通过 Compute Shader 上的 Jump Flood Algorithm 近似计算边界距离，并用距离梯度估算方向。距离场在启动时生成一次后重复使用。梯度在屏幕空间计算，因此图集中或随骨骼旋转的部件无需额外校正。得到的是 2D 轮廓方向，而非真实表面法线，部件接缝处也可能出现光边。'],
        ['剪影阴影', '使用阴影材质复用已生成的 Spine 网格。顶点着色器以双脚为基准压缩高度，并随高度产生横向偏移，使投影跟随动画。为避免半透明部件叠加变暗，通过 URP ScriptableRendererFeature 生成共享遮罩，以 BlendOp Max 取最大值，最后合成一次。单通道 R8 和较低分辨率可降低移动平台开销。角色需要独立的颜色或排序时，可考虑使用不同遮罩。'],
      ],
    },
  },
};

export const demoCopy = (id: string, locale: Locale) => locale === 'ko' ? undefined : demos[locale][id];
