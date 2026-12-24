import type { Locale } from './locale';
import { strings } from './locale';

export const github = 'https://github.com/KanghyuckMoon';
export const xHandle = '@Bx23pikmin';
export const x = 'https://x.com/Bx23pikmin';
export const youtube = 'https://www.youtube.com/channel/UCShwBIXYUcIGtGz_tNENRrA';

// 값을 넣으면 홈·소개·하단에 연락 버튼이 나타납니다.
export const email: string | undefined = undefined;
export const resume: string | undefined = undefined;

// 공개하면 live를 true로 바꿉니다. 그 전에는 링크 없이 "준비 중"으로 표시합니다.
export const sites = {
  moonswork: { url: 'https://moonswork.stream/', live: false },
  galateapage: { url: 'https://galateapage.moonswork.stream/', live: false },
};

export function makingFor(locale: Locale) {
  const t = strings(locale);
  return [
    {
      title: t('베기 이펙트 생성기', 'Slash Effect Generator', '斬撃エフェクト生成ツール', '斩击特效生成器'),
      text: t('칼의 궤적과 물질의 성질을 숫자로 정하면 불, 물, 번개 베기를 그립니다. 텍스처 없이 코드로 만들고, Unity와 Godot에서 쓰는 플립북으로 뽑습니다.',
        'Set the blade path and material traits as numbers, and it draws fire, water, or lightning slashes. Everything is generated in code without textures and exported as flipbooks for Unity and Godot.',
        '刃の軌道と物質の性質を数値で指定すると、炎・水・雷の斬撃を描きます。テクスチャを使わずコードで生成し、UnityとGodot向けのフリップブックに書き出します。',
        '用数值设定刀刃轨迹和物质特性，即可绘制火、水、雷的斩击。无需贴图，全部由代码生成，并导出为 Unity 和 Godot 可用的序列帧。'),
      image: '/media/making/slash.webp', video: '/media/making/slash.mp4',
    },
    {
      title: t('갈라테아 시리즈', 'Galatea Series', 'ガラテアシリーズ', 'Galatea 系列'),
      text: t('컨셉 그림에서 게임용 3D 모델과 재질을 만드는 도구 모음입니다. 그림은 이 도구로 만들고 있는 몬스터 디플로돈의 머리입니다.',
        'A toolset for building game-ready 3D models and materials from concept art. Shown here is the head of Diplodon, a monster in progress.',
        'コンセプトアートからゲーム用の3Dモデルとマテリアルを作るツール群です。画像は制作中のモンスター、ディプロドンの頭部です。',
        '根据概念图制作游戏 3D 模型和材质的工具集。图中是正在制作的怪物 Diplodon 的头部。'),
      image: '/media/making/diplodon.webp',
    },
    {
      title: t('갈라테아페이지', 'Galatea Page', 'ガラテアページ', 'Galatea Page'),
      text: t('AI로 게임과 3D를 만드는 사람을 위한 기술 자료 사이트입니다. 어떤 기술이 무엇을 하는지 비교하고, 쓰고 있는 AI에 연결할 수 있게 준비하고 있습니다.',
        'A technical library for people making games and 3D art with AI. It compares what each technique does and will connect to the AI tools you already use.',
        'AIでゲームや3Dを作る人のための技術資料サイトです。技術ごとの役割を比較でき、普段使うAIに接続できるように準備しています。',
        '面向用 AI 制作游戏和 3D 的人的技术资料网站。可以比较各项技术的作用，并计划支持连接到你正在使用的 AI。'),
      site: sites.galateapage,
    },
  ];
}
