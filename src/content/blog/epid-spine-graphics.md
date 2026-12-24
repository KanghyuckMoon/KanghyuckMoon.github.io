---
title: 'Spine 그래픽 처리 기술 데모'
description: 'Spine 캐릭터의 탄력 있는 볼 당기기, SDF로 만든 동적 림라이트, 겹쳐도 짙어지지 않는 실루엣 그림자를 구현했습니다.'
pubDate: '2026-12-09'
updatedDate: '2026-12-24'
youtubeId: 'dG7EJyo8Dgg'
portfolio:
  poster: '../../assets/gameplay/epid-spine-graphics.jpg'
  category: '기술 데모 · Unity 6 / Spine / URP'
---

<dl class="summary">
  <div><dt>볼 당기기</dt><dd>당기는 동안에도 원래 애니메이션 위치를 따로 추적하고, 놓으면 감쇠 스프링으로 돌아갑니다.</dd></div>
  <div><dt>림라이트</dt><dd>아틀라스 알파에서 Compute Shader로 거리장(SDF)을 만들어, 노멀맵을 그리지 않고 번개가 지나가는 쪽 윤곽을 밝힙니다.</dd></div>
  <div><dt>그림자</dt><dd>Spine 메시를 다시 써서 바닥에 눕히고, 공유 마스크에 <code>BlendOp Max</code>로 모아 한 번만 합성합니다.</dd></div>
</dl>

에피드게임즈의 『트릭컬 리바이브』와 『트릭컬 파티마』에서 본 표현을 참고해, 외부에서 볼 수 있는 결과만으로 구현 방법을 추정하고 직접 만들어 본 데모입니다. 실제 게임의 내부 구현과는 다를 수 있습니다. 셰이더 코드를 작성할 때는 AI의 도움을 받았습니다.

## 1. 볼 당기기

<figure class="post-portrait">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="/media/epid-spine-graphics/cheek-stretch-still.webp">
    <img src="/media/epid-spine-graphics/cheek-stretch.webp" alt="캐릭터의 볼을 잡아당겼다가 놓으면 볼이 탄력 있게 돌아오는 모습" width="360" height="640" loading="lazy" decoding="async">
  </picture>
  <figcaption>참고 영상 · 귀염 뽀짝 볼따구 늘리기</figcaption>
</figure>

`SkeletonUtilityBone`을 `Override`로 바꾸면 Unity Transform으로 본을 움직일 수 있습니다. 문제는 놓았을 때입니다. 드래그한 값이 본의 `Pose`에 남으므로, 다음 프레임에는 애니메이션이 가리키던 위치인지 드래그한 위치인지 구분할 수 없습니다.

그래서 Spine 런타임의 본에 조작의 영향을 받지 않는 기준 포즈 `OrgPose`를 추가하고, 매 프레임 다음 순서로 처리합니다.

1. 애니메이션을 적용하기 직전에 당긴 본의 위치를 `OrgPose`로 되돌립니다.
2. 애니메이션이 적용된 뒤의 위치를 이번 프레임의 목표로 기록합니다.
3. 당기는 중이면 마우스 위치를, 놓은 뒤면 목표에 스프링 변위를 더한 값을 본에 넣습니다.

스프링은 감쇠 진동의 해를 그대로 계산하므로 프레임 시간이 흔들려도 발산하지 않습니다. 목표를 살짝 지나쳤다가 자리를 잡으면서 쫀득한 느낌이 납니다.

## 2. 노멀맵 없는 림라이트

<div class="post-reference-pair">
  <figure>
    <img src="/media/epid-spine-graphics/chaos-zero-nightmare.webp" alt="카오스 제로 나이트메어 전투에서 캐릭터 실루엣에 흰빛이 맺힌 장면" width="1920" height="1080" loading="lazy" decoding="async">
    <figcaption>『카오스 제로 나이트메어』 <a href="https://www.youtube.com/watch?v=-7puoO8TDKE&t=44s">Gameplay Trailer Part 2 · 0:44</a></figcaption>
  </figure>
  <figure>
    <img src="/media/epid-spine-graphics/unicorn-overlord.webp" alt="유니콘 오버로드 전투에서 갑옷과 무기 가장자리에 빛이 맺힌 장면" width="1920" height="1080" loading="lazy" decoding="async">
    <figcaption>『유니콘 오버로드』 <a href="https://www.youtube.com/watch?v=_87m73QAxe8&t=288s">BAI GAMING · 4:48</a></figcaption>
  </figure>
</div>

『카오스 제로 나이트메어』와 『유니콘 오버로드』처럼 캐릭터 가장자리에 빛이 맺히면 2D 캐릭터도 입체적으로 보입니다. 보통은 파츠마다 노멀맵을 그려야 하는데, Spine 캐릭터는 파츠가 많아 제작과 관리 비용이 큽니다. 이 데모에서는 이미 있는 아틀라스 알파만으로 만들어 봤습니다.

<figure class="flow" role="img" aria-label="아틀라스 알파에서 거리장을 만들고, 기울기로 바깥 방향을 구해 번개 빛과 비교하는 흐름">
  <ol><li><b>아틀라스 알파</b>파츠 영역별 경계 찾기</li><li><b>Jump Flood</b>Compute Shader로 거리 근사</li><li><b>SDF 아틀라스</b>RHalf 한 장에 저장</li><li><b>Spine 셰이더</b>기울기 × 번개 방향</li></ol>
</figure>

1. 번개 파티클을 별도 RenderTexture에 그리고 흐리게 만들어, 화면 공간의 광원으로 씁니다.
2. 아틀라스의 파츠 영역마다 알파 경계를 찾고, Jump Flood Algorithm으로 가장 가까운 경계까지의 거리를 근사합니다. 시작할 때 한 번 만들어 머티리얼에 연결하고 계속 다시 씁니다.
3. 셰이더에서 거리의 기울기로 바깥쪽 방향을 구하고, 번개 밝기가 커지는 방향과 비교해 마주 보는 가장자리만 밝힙니다.

기울기는 텍스처 좌표가 아니라 **화면 좌표**에서 구합니다. 아틀라스에 회전되어 들어간 파츠나 본을 따라 돌아간 파츠도 화면에서 보이는 방향 그대로 계산되므로, 회전을 따로 보정하지 않아도 됩니다. 대신 화면 미분은 2×2 픽셀 단위로 계산되어, 확대하면 방향이 계단처럼 보일 수 있습니다.

이 방향은 실루엣에서 추정한 2D 윤곽 방향이고, 실제 표면의 노멀은 아닙니다. 얼굴 안쪽의 굴곡은 표현하지 못합니다. 파츠마다 거리장을 만들기 때문에 파츠끼리 맞닿은 안쪽 경계에도 빛이 맺힐 수 있습니다. 데모는 아틀라스 한 페이지만 지원합니다.

![Spine 캐릭터 뒤로 번개 파티클이 지나가는 데모 화면](../../assets/gameplay/epid-spine-graphics.jpg)

위 그림은 데모에서 캐릭터 뒤로 번개가 지나가는 장면입니다. 번개가 움직일 때 가장자리가 밝아지는 모습은 맨 위 영상에서 볼 수 있습니다.

## 3. 겹쳐도 짙어지지 않는 그림자

<div class="post-reference-pair">
<figure>
  <img src="/media/epid-spine-graphics/trickcal-patima-shadow-037.webp" alt="트릭컬 파티마 전투에서 보스의 실루엣이 바닥 오른쪽으로 길게 드리워진 장면" width="2560" height="1080" loading="lazy" decoding="async">
  <figcaption>『트릭컬 파티마』 보스의 실루엣을 따라 바닥에 드리워진 그림자 · <a href="https://www.youtube.com/watch?v=aAN8I7h4zWE&t=37s">티저 0:37</a></figcaption>
</figure>
<figure>
  <img src="/media/epid-spine-graphics/trickcal-patima-shadow-101-a.webp" alt="트릭컬 파티마 동굴 전투에서 오른쪽 적의 발밑에서 바닥으로 뻗는 그림자" width="2560" height="1080" loading="lazy" decoding="async">
  <figcaption>『트릭컬 파티마』 동굴 전투에서 오른쪽 적이 드리우는 그림자 · <a href="https://www.youtube.com/watch?v=aAN8I7h4zWE&t=61s">티저 1:01</a></figcaption>
</figure>
</div>

캐릭터 모양을 따라가는 그림자를 만드는 방법으로 두 가지를 생각했습니다. 3D 광원과 그림자맵에 맞춰 렌더링을 바꾸는 방법과, Spine 메시를 다시 그리는 방법입니다. 기존 2D 렌더링을 유지할 수 있는 두 번째를 골랐습니다.

Spine 공식 예제에 들어 있는 `RenderExistingMesh`를 써서 이미 만들어진 메시를 다시 그리므로 애니메이션이나 메시를 새로 계산하지 않습니다. 그림자 셰이더와 마스크 합성은 새로 만들었습니다. 버텍스 셰이더가 발 위치를 기준으로 높이를 누르고, 높이에 비례해 옆으로 밀어 바닥에 눕힙니다.

### 파츠가 겹치는 문제

Spine 캐릭터는 여러 파츠로 이루어져 있어, 반투명한 검은색으로 그대로 그리면 겹친 곳이 더 어두워집니다. 불투명도 35%인 그림자 두 장이 겹치면 약 58%가 됩니다.

그래서 URP `ScriptableRendererFeature`로 그림자를 먼저 마스크 한 장에 모읍니다. 이때 `BlendOp Max`로 픽셀마다 가장 큰 값만 남기고, 마지막에 색과 투명도, 흐림을 적용해 화면에 한 번 합성합니다. 마스크는 반투명 물체를 그리기 직전에 만들어 둡니다.

- 캐릭터마다 RenderTexture를 만들지 않고 화면 전체가 마스크 한 장을 함께 씁니다.
- 색이 필요 없으므로 단일 채널 `R8`을 쓰고, 해상도는 기본값이 화면의 절반입니다.
- Unity 6 Render Graph와 이전 호환 모드를 모두 지원합니다.

마스크에는 캐릭터 구분이 없습니다. 캐릭터마다 그림자 색이나 앞뒤 순서가 달라야 한다면 마스크를 나눠야 합니다.
