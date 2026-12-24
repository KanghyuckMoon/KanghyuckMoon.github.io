import type { Locale } from './locale';
import { strings } from './locale';

export const github = 'https://github.com/KanghyuckMoon';
export const xHandle = '@Bx23pikmin';
export const x = 'https://x.com/Bx23pikmin';
export const youtube = 'https://www.youtube.com/channel/UCShwBIXYUcIGtGz_tNENRrA';

// 값을 넣으면 홈·소개·하단에 연락 버튼이 나타납니다.
export const email: string | undefined = 'moonkanghyuck@gmail.com';
export const resume: string | undefined = undefined;

// 공개하면 live를 true로 바꿉니다. 그 전에는 링크 없이 "개발 중"으로 표시합니다.
export const sites = {
  moonswork: { url: 'https://moonswork.stream/', live: true },
  galateapage: { url: 'https://galateapage.moonswork.stream/', live: false },
};

export function makingFor(locale: Locale) {
  const t = strings(locale);
  return {
    // 메인: 개발 중인 갈라테아시리즈
    main: [
      {
        title: t('갈라테아페이지', 'Galatea Page', 'ガラテアページ', 'Galatea Page'),
        text: t('AI로 게임과 3D를 만드는 사람이 어떤 기술을 쓸지 찾고 비교하는 자료 사이트입니다.',
          'A library where people making games and 3D art with AI can find and compare techniques.',
          'AIでゲームや3Dを作る人が、使う技術を探して比較できる資料サイトです。',
          '供用 AI 制作游戏和 3D 的人查找、比较技术的资料网站。'),
        site: sites.galateapage,
      },
      {
        title: t('갈라테아모델러', 'Galatea Modeler', 'ガラテアモデラー', 'Galatea Modeler'),
        text: t('레퍼런스 그림에서 캐릭터와 몬스터의 3D 모델을 만드는 도구입니다.',
          'Builds 3D models of characters and monsters from reference art.',
          '参考画像からキャラクターやモンスターの3Dモデルを作るツールです。',
          '根据参考图制作角色和怪物 3D 模型的工具。'),
      },
      {
        title: t('갈라테아맵스', 'Galatea Maps', 'ガラテアマップス', 'Galatea Maps'),
        text: t('게임용 텍스처와 재질을 만드는 도구입니다.',
          'Creates textures and materials for games.',
          'ゲーム用のテクスチャとマテリアルを作るツールです。',
          '制作游戏贴图和材质的工具。'),
      },
      {
        title: t('갈라테아모션', 'Galatea Motion', 'ガラテアモーション', 'Galatea Motion'),
        text: t('게임 캐릭터의 동작을 만드는 도구입니다.',
          'Creates motion for game characters.',
          'ゲームキャラクターの動きを作るツールです。',
          '制作游戏角色动作的工具。'),
      },
    ] as { title: string; text: string; site?: { url: string; live: boolean } }[],
    // 서브: 이미 보여 줄 것이 있는 작업물
    sub: [
      {
        title: t('베기 이펙트 생성기', 'Slash Effect Generator', '斬撃エフェクト生成ツール', '斩击特效生成器'),
        text: t('칼의 궤적과 물질의 성질을 숫자로 정하면 불, 물, 번개 베기 이펙트를 그려 Unity와 Godot용 플립북으로 뽑습니다.',
          'Set the blade path and material traits as numbers, and it draws fire, water, or lightning slashes and exports flipbooks for Unity and Godot.',
          '刃の軌道と物質の性質を数値で決めると、炎・水・雷の斬撃を描き、UnityとGodot用のフリップブックに書き出します。',
          '用数值设定刀刃轨迹和物质特性，即可绘制火、水、雷的斩击，并导出为 Unity 和 Godot 可用的序列帧。'),
        image: '/media/making/slash.webp', video: '/media/making/slash.mp4',
        repo: 'https://github.com/KanghyuckMoon/slashfx',
      },
      {
        title: t('몬스터 디플로돈', 'Diplodon the Monster', 'モンスター「ディプロドン」', '怪物 Diplodon'),
        text: t('갈라테아모델러로 만들고 있는 몬스터입니다.', 'A monster being made with Galatea Modeler.', 'ガラテアモデラーで制作中のモンスターです。', '正在用 Galatea Modeler 制作的怪物。'),
        image: '/media/making/diplodon.webp',
      },
    ] as { title: string; text: string; image: string; video?: string; repo?: string }[],
  };
}
