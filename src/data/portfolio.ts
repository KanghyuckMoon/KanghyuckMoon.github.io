import { github } from './links';
const images = 'https://raw.githubusercontent.com/KanghyuckMoon/KanghyuckMoon/39b50ee997d2eea53953b0a298035afcf4bf6611/assets/cards';
type Group = 'game' | 'system' | 'hardware';
type Project = {
  slug: string; addedAt: string; title: string; group: Group; type: string; stack: string[];
  summary: string; role: string; note: string; repo?: string; cover?: string; video?: string;
  commercial?: {
    artwork: string;
    contributions: string[];
    story: { problem: string; approach: string; result: string };
    related?: string;
    trailer: string;
    steam: string;
    nintendo: string;
  };
};
export const groups = { game: '게임', system: '시스템', hardware: '하드웨어' };
export const projects: Project[] = [
  {
    slug: 'hashire-hebereke-ex', addedAt: '2026-09-03', title: '달려라 헤베레케 EX', group: 'game',
    type: 'CRT 게임즈 · 상용 레이스 액션', stack: ['Unity', 'C#', 'Spine', 'Nintendo Switch'],
    summary: '캐릭터마다 다른 기술을 사용하며 아이템과 장애물이 있는 코스를 달리는 레이스 액션 게임입니다.',
    role: '클라이언트·네트워크 개발 전담 및 개발 리드',
    note: '',
    commercial: {
      artwork: '/media/crt-games/hashire-hebereke-ex.jpg',
      contributions: [
        '게임플레이 로직과 AI 상태 머신을 구현했습니다.',
        '네트워크 플레이를 구현하고 Nintendo Switch 포팅을 맡았습니다.',
        'Spine 갱신 빈도를 조절하고, 같은 메시를 반복 렌더링하는 데 GPU Instancing을 적용했습니다.',
        'Spine 애니메이션을 스프라이트로 대체할 수 있는 도구를 개발했습니다.',
        '맡은 개발은 2026년 2월 퇴사 전에 모두 마쳤습니다.',
      ],
      story: {
        problem: '코스 곳곳의 잔디가 Spine 애니메이션이라, 메시를 각각 갱신하는 CPU 비용과 드로우콜이 Nintendo Switch에서 부담이 됐습니다.',
        approach: '같은 애니메이션을 재생하는 잔디끼리 대표 Spine 메시 하나를 공유하고, GPU Instancing으로 한꺼번에 그렸습니다.',
        result: '잔디를 줄이거나 멈추지 않고, 아트팀이 의도한 움직임을 실제 기기에서 유지했습니다.',
      },
      related: 'epid-spine-optimization',
      trailer: 'https://www.youtube.com/watch?v=EiPUFDYuAqw',
      steam: 'https://store.steampowered.com/app/3948110/Hashire_HEBEREKE_EX/',
      nintendo: 'https://www.nintendo.com/en-gb/Games/Nintendo-Switch-download-software/Hashire-HEBEREKE-EX-3173920.html',
    },
  },
  {
    slug: 'snow-bros-2-special', addedAt: '2025-04-10', title: '스노우 브라더스 2 스페셜', group: 'game',
    type: 'CRT 게임즈 · 상용 아케이드 액션', stack: ['Unity', 'C#', 'GGPO', 'Nintendo Switch'],
    summary: '1994년 아케이드 게임 SNOW BROS. 2를 현대적인 그래픽과 멀티플레이로 다시 만든 작품입니다.',
    role: '넷코드·리더보드 개발 및 콘솔 포팅 참여',
    note: '',
    commercial: {
      artwork: '/media/crt-games/snow-bros-2-special.jpg',
      contributions: [
        'GGPO 기반 롤백 넷코드를 C#으로 포팅하고 Nintendo Switch 호환성을 확보했습니다.',
        '딜레이 넷코드와 리더보드를 구현했습니다.',
        '일부 보스 개발과 콘솔 포팅에 참여했습니다.',
      ],
      story: {
        problem: '공개된 GGPO는 Windows용 C++ 라이브러리라, Unity C# 프로젝트와 Nintendo Switch에서 그대로 쓸 수 없었습니다.',
        approach: 'GGPO의 롤백 구조를 C#으로 포팅하고 Nintendo Switch에서 동작하도록 수정했습니다. 딜레이 방식 넷코드도 따로 구현했습니다.',
        result: 'Nintendo Switch에서도 롤백 넷코드가 동작하게 됐습니다.',
      },
      trailer: 'https://www.youtube.com/watch?v=TMZ_m9mwj28',
      steam: 'https://store.steampowered.com/app/2340640/SNOW_BROS_2_SPECIAL/',
      nintendo: 'https://www.nintendo.com/en-gb/Games/Nintendo-Switch-games/SNOW-BROS-2-SPECIAL-2760881.html',
    },
  },
  { slug:'ggmallstar', addedAt:'2022-11-03', title:'GGMALLSTAR', group:'game', type:'2인 팀 · 대전 격투', stack:['Unity','C#','Behavior Tree'], repo:'GGMALLSTAR', video:'Sk6NfcFM9gY',
    summary:'공격해서 별을 모으면 사용할 수 있는 기술이 늘어나는 대전 격투 게임.',
    role:'UI, 인벤토리, 맵, 캐릭터 AI를 맡았습니다.',
    note:'AI가 단일 기술만 고르는 데서 그치지 않고 연속기를 사용할 수 있도록, 비헤이비어 트리에 콤보 전용 리프 노드를 추가했습니다.' },
  { slug:'sahara', addedAt:'2023-01-28', title:'프로젝트 사하라', group:'game', type:'팀 · 탐색형 어드벤처', stack:['Unity','C#'], repo:'Main_Sahara', video:'5-JIOucYxBU',
    summary:'금속탐지기와 낚시 도구로 사막에 묻힌 물건과 구조물을 찾아내는 졸업 작품.',
    role:'팀장과 프로그래밍을 맡았습니다.',
    note:'모래 아래를 직접 보여주지 않고, 탐지와 끌어올리기를 통해 플레이어가 무엇이 묻혀 있는지 알아가는 게임입니다.' },
  { slug:'galaga82', addedAt:'2021-06-24', title:'Galaga82', group:'game', type:'개인 · 2D 슈팅', stack:['Unity','C#'], repo:'Galaga82project', video:'nYu1aA5PYQE',
    summary:'한 대가 아니라 82대의 기체를 한꺼번에 조종하는 슈팅 게임.',
    role:'학교에서 개인 프로젝트로 제작했습니다.',
    note:'슈팅 게임에서 조작하는 기체의 수를 바꾸면 생존과 점수 경쟁이 어떻게 달라지는지를 시험했습니다.' },
  { slug:'marker-maker', addedAt:'2023-09-29', title:'마커메이커', group:'game', type:'팀 · 메트로배니아', stack:['Unity','C#','Level Tools'], repo:'MarkerMaker', cover:'marker-maker',
    summary:'맵 위에 마커를 그려 벽과 물체를 만들고, 자신만의 길을 찾아가는 게임.',
    role:'마커 시스템, 맵 시스템, 맵 에디터를 구현했습니다.',
    note:'길을 찾는 것과 길을 만드는 것을 한 규칙으로 묶었습니다. 중력·탄성 등 다른 효과를 시험할 수 있는 테스트 레벨도 들어 있습니다.' },
  { slug:'io-game', addedAt:'2023-10-25', title:'IOGame', group:'system', type:'멀티플레이 프로토타입', stack:['Unity','C#','Networking'], repo:'IOGame', cover:'io-game',
    summary:'여러 플레이어가 접속한 공간에서 캐릭터를 생성하고 움직임을 동기화하는 실험.',
    role:'저장소에서 캐릭터 스폰, 입력 기반 이동, 위치 동기화 흐름을 확인할 수 있습니다.',
    note:'입력이 들어온 뒤 캐릭터를 움직이는 것과, 그 움직임을 다른 클라이언트가 보는 것을 분리해 살펴본 프로젝트입니다.' },
  { slug:'vision-game', addedAt:'2026-09-09', title:'AI의 보물찾기', group:'system', type:'2인 팀 · 객체 탐지 게임', stack:['Unity','ONNX','Computer Vision'], repo:'DeepLearningProject', cover:'vision-game',
    summary:'화면에 제시된 물건을 웹캠에 비추면, 객체 탐지 결과로 정답을 판정하는 게임.',
    role:'팀원이 학습한 모델을 ONNX로 변환해 Unity에 연동하고 게임 판정 로직을 구현했습니다.',
    note:'탐지 결과가 화면 위의 박스로 끝나지 않고, 정답 판정과 라운드 진행으로 이어지도록 구성했습니다.' },
  { slug:'pitch-fft', addedAt:'2026-10-01', title:'PitchFFT', group:'hardware', type:'팀 · 음정 검출', stack:['Arduino','Verilog','FPGA'], repo:'Project_Verilog_PitchFFT', cover:'pitch-fft',
    summary:'마이크 입력을 받아 FPGA에서 FFT와 배음 분석으로 음정 후보를 판별하는 장치.',
    role:'Arduino와 FPGA 간 배선, 전압 분압, 테스트벤치 검증을 맡았습니다.',
    note:'입력 신호가 보드 간 인터페이스를 거쳐 판정으로 이어지는 과정을 확인했습니다.' },
  { slug:'project-fan', addedAt:'2026-10-14', title:'Project Fan', group:'hardware', type:'팀 · 스마트 선풍기', stack:['C','ATmega128A','PWM'], repo:'Project_Fan', cover:'project-fan',
    summary:'터치 화면에서 풍속과 좌우 회전을 제어할 수 있는 스마트 선풍기.',
    role:'PWM 기반 서보 회전과 팀 모듈 사이의 핀 배정 조율을 맡았습니다.',
    note:'화면의 좌우 회전 토글이 실제 모터의 왕복 동작으로 이어지도록 구현한 임베디드 프로젝트입니다.' },
];
export const imageFor = (project: Project) => project.commercial?.artwork ?? (project.video ? 'https://i.ytimg.com/vi/' + project.video + '/mqdefault.jpg' : images + '/' + project.cover + '.svg');
export const repoFor = (project: Project) => project.repo ? github + '/' + project.repo : undefined;
export const videoFor = (project: Project) => project.video ? 'https://www.youtube.com/watch?v=' + project.video : null;
import { projectCopy } from './project-translations';
import type { Locale } from './locale';


export function projectFor(project: Project, locale: Locale): Project {
  const copy = projectCopy(project.slug, locale);
  if (!copy) return project;
  return {
    ...project,
    title: copy.title, type: copy.type, summary: copy.summary,
    role: copy.role ?? project.role, note: copy.note ?? project.note,
    commercial: project.commercial && {
      ...project.commercial,
      contributions: copy.contributions ?? project.commercial.contributions,
      story: copy.story ?? project.commercial.story,
    },
  };
}
