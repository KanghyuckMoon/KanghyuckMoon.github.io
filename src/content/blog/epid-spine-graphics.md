---
title: 'Spine 그래픽 처리 기술 데모'
description: '에피드게임즈 지원 포트폴리오. Spine을 활용한 볼따구 시스템, 동적 노멀맵을 활용한 림라이트, 실루엣 그림자 구현을 소개합니다.'
pubDate: '2026-12-09'
updatedDate: '2026-12-10'
youtubeId: 'dG7EJyo8Dgg'
portfolio:
  poster: '../../assets/gameplay/epid-spine-graphics.jpg'
  category: '에피드게임즈 지원 포트폴리오'
---

안녕하세요.

에피드게임즈에 지원하기 위해 제작한 기술 데모입니다.

이번에는 Spine을 활용한 볼따구 시스템, 림라이트, 그림자 구현을 소개하겠습니다.

## 1. 볼따구

기존 『트릭컬 리바이브』에 등장하는 볼따구 효과를 재현하고자 했습니다.

<figure class="post-portrait">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="/media/epid-spine-graphics/cheek-stretch-still.png">
    <img src="/media/epid-spine-graphics/cheek-stretch.gif" alt="캐릭터의 볼을 잡아당겼다가 놓으면 볼이 탄력 있게 돌아오는 모습" width="360" height="640" loading="lazy" decoding="async">
  </picture>
  <figcaption>참고 영상 · 귀염 뽀짝 볼따구 늘리기</figcaption>
</figure>

이를 위해 `SkeletonUtilityBone`을 활용했습니다.

SkeletonUtilityBone을 분석하면서 Spine의 본이 `Pose`와 `AppliedPose`를 관리한다는 사실을 확인했습니다.

`Pose`는 본의 로컬 변환 정보를 보관하고, `AppliedPose`는 월드 변환과 제약 조건을 계산할 때 사용됩니다.

SkeletonUtilityBone의 `Override`는 Unity Transform을 이용해 본의 Pose를 변경합니다.

그런데 Override로 변경된 값이 그대로 남으면 Follow로 복귀할 때도 영향을 줄 수 있습니다.

이를 해결하기 위해 `OriginalPose`를 추가했습니다.

OriginalPose는 사용자 조작에 의해 변형되지 않는 기준 포즈를 보관하도록 만든 값입니다.

이를 통해 볼따구를 잡아당기는 동안에도 본이 복귀해야 할 위치를 계산할 수 있게 했습니다.

그리고 Override에서 Follow로 복귀할 때 단순히 위치를 보간하는 것이 아니라, 스프링과 감쇠를 이용해 탄력성을 추가했습니다.

목표 위치를 지나쳤다가 다시 돌아오는 움직임을 통해 볼따구 특유의 쫀득한 느낌을 구현했습니다.

이렇게 기존 『트릭컬 리바이브』의 볼따구를 모방해 보았습니다.

## 2. 림라이트

저는 『카오스 제로 나이트메어』나 『유니콘 오버로드』에서 볼 수 있는 빛 반사 표현을 좋아합니다.

특히 캐릭터의 외곽에 빛이 맺히는 표현은 2D 캐릭터의 입체감을 높여준다고 생각합니다.

<div class="post-reference-pair">
  <figure>
    <img src="/media/epid-spine-graphics/chaos-zero-nightmare.png" alt="카오스 제로 나이트메어 전투에서 캐릭터 실루엣에 흰빛이 맺힌 장면" width="1920" height="1080" loading="lazy" decoding="async">
    <figcaption>『카오스 제로 나이트메어』 <a href="https://www.youtube.com/watch?v=-7puoO8TDKE&t=44s">Gameplay Trailer Part 2 · 0:44</a></figcaption>
  </figure>
  <figure>
    <img src="/media/epid-spine-graphics/unicorn-overlord.png" alt="유니콘 오버로드 전투에서 갑옷과 무기 가장자리에 빛이 맺힌 장면" width="1920" height="1080" loading="lazy" decoding="async">
    <figcaption>『유니콘 오버로드』 <a href="https://www.youtube.com/watch?v=_87m73QAxe8&t=288s">BAI GAMING · 4:48</a></figcaption>
  </figure>
</div>

이번 『트릭컬 파티마』에서는 이러한 표현이 상대적으로 적어 보였습니다.

<figure>
  <img src="/media/epid-spine-graphics/trickcal-patima.png" alt="트릭컬 파티마 알파 빌드 티저의 조명과 캐릭터 외곽을 살펴볼 수 있는 전투 장면" width="2560" height="1080" loading="lazy" decoding="async">
  <figcaption>『트릭컬 파티마』 림라이트 비교 장면 · <a href="https://www.youtube.com/watch?v=aAN8I7h4zWE&t=38s">ALPHA BUILD TEASER PV 0:38</a></figcaption>
</figure>

그 이유는 외부에서 알 수 없지만, 개인적으로 두 가지 가능성을 생각했습니다.

첫 번째는 아트 제작 비용입니다.

『길티기어』처럼 캐릭터의 명암을 세밀하게 제어하려면 많은 아트 작업이 필요할 수 있습니다.

두 번째는 노멀맵의 제작 및 관리 비용입니다.

Spine 캐릭터는 여러 개의 파츠로 구성되기 때문에, 노멀맵을 수작업으로 제작한다면 파츠마다 별도의 작업이 필요합니다.

또한 노멀맵을 텍스처로 저장하면 메모리와 저장 공간도 추가로 사용하게 됩니다.

그래서 저는 **노멀맵을 미리 제작하지 않고, 필요할 때 동적으로 생성하는 방식**을 시도했습니다.

먼저 파티클 시스템으로 번개 이펙트를 제작했습니다.

그리고 번개를 광원처럼 활용하기 위해 별도의 RenderTexture에 렌더링했습니다.

이 RenderTexture를 Spine 셰이더에 전달하여 번개가 지나가는 위치에 따라 캐릭터의 외곽이 밝아지도록 만들었습니다.

다음으로 노멀맵을 포토샵에서 제작해 효과가 제대로 작동하는지 확인했습니다.

하지만 모든 캐릭터와 파츠의 노멀맵을 직접 제작하는 것은 번거롭습니다.

그래서 **Signed Distance Field, 줄여서 SDF를 이용해 동적으로 노멀 정보를 생성하는 방식**으로 변경했습니다.

### 동적 노멀맵 생성

SDF는 특정 지점에서 물체의 경계까지 얼마나 떨어져 있는지를 나타내는 거리 데이터입니다.

먼저 Spine 아틀라스의 알파 정보를 이용해 파츠의 실루엣을 추출합니다.

그다음 GPU의 Compute Shader에서 Jump Flood Algorithm을 사용해 거리장을 생성합니다.

Jump Flood Algorithm은 여러 픽셀이 주변의 경계 정보를 반복적으로 전달하면서 가까운 경계까지의 거리를 근사하는 알고리즘입니다.

이렇게 만들어진 SDF는 각 픽셀이 경계에서 얼마나 떨어져 있는지에 대한 정보를 갖게 됩니다.

여기서 인접 픽셀 간 거리값의 변화량, 즉 그래디언트를 계산하면 경계가 향하는 방향을 구할 수 있습니다.

이 방향을 이용해 2D 이미지의 표면 방향을 근사하고, 림라이트 계산에 활용합니다.

물론 이 방법으로 얻는 정보가 실제 3D 표면의 노멀과 완전히 같지는 않습니다.

하지만 캐릭터 실루엣을 기준으로 외곽에 빛이 맺히는 효과에는 활용할 수 있습니다.

이렇게 하면 아티스트가 모든 파츠의 노멀맵을 직접 제작하지 않아도 됩니다.

또한 생성한 거리장을 캐싱하여 동일한 파츠에 대해서는 매번 다시 계산하지 않도록 할 수 있습니다.

실제 게임에서는 필요한 캐릭터의 노멀 데이터만 생성하고, 더 이상 필요하지 않은 데이터는 메모리에서 해제하는 방식으로 확장할 수 있을 것입니다.

다만 실시간 생성에도 GPU 연산 비용이 발생하므로, 정적 노멀맵을 저장하는 방식과 어느 쪽이 유리한지는 캐릭터 수와 사용 빈도에 따라 달라집니다.

## 3. 그림자

『트릭컬 파티마』는 『트릭컬 리바이브』와 다르게 캐릭터의 모양을 따라가는 그림자가 표현됩니다.

와우!

<figure class="post-portrait" style="max-width:248px">
  <img src="/media/epid-spine-graphics/trickcal-revive-shadow.png" alt="트릭컬 리바이브 캐릭터 발밑에 보이는 타원형 그림자" width="248" height="247" loading="lazy" decoding="async">
  <figcaption>『트릭컬 리바이브』 캐릭터 발밑의 타원형 그림자</figcaption>
</figure>

<figure>
  <img src="/media/epid-spine-graphics/trickcal-patima-shadow-037.png" alt="트릭컬 파티마 전투에서 보스의 실루엣이 바닥 오른쪽으로 길게 드리워진 장면" width="2560" height="1080" loading="lazy" decoding="async">
  <figcaption>『트릭컬 파티마』 보스의 실루엣을 따라 바닥에 드리워진 그림자 · <a href="https://www.youtube.com/watch?v=aAN8I7h4zWE&t=37s">티저 0:37</a></figcaption>
</figure>

<figure>
  <img src="/media/epid-spine-graphics/trickcal-patima-shadow-101-a.png" alt="트릭컬 파티마 동굴 전투에서 오른쪽 적의 발밑에서 바닥으로 뻗는 그림자" width="2560" height="1080" loading="lazy" decoding="async">
  <figcaption>『트릭컬 파티마』 동굴 전투에서 오른쪽 적이 드리우는 그림자 · <a href="https://www.youtube.com/watch?v=aAN8I7h4zWE&t=61s">티저 1:01</a></figcaption>
</figure>

<figure>
  <img src="/media/epid-spine-graphics/trickcal-patima-shadow-101-b.png" alt="트릭컬 파티마의 같은 동굴 전투를 다른 각도에서 본 화면과 오른쪽 적의 바닥 그림자" width="2560" height="1080" loading="lazy" decoding="async">
  <figcaption>『트릭컬 파티마』 같은 동굴 전투를 다른 각도에서 본 장면 · <a href="https://www.youtube.com/watch?v=aAN8I7h4zWE&t=61s">티저 1:01</a></figcaption>
</figure>

이러한 그림자를 구현하는 방법은 여러 가지가 있겠지만, 저는 두 가지를 생각했습니다.

첫 번째는 Spine의 메시를 재사용해 그림자처럼 렌더링하는 방법입니다.

두 번째는 3D 광원과 그림자 시스템에 대응하도록 캐릭터의 렌더링 방식을 구성하는 방법입니다.

『트릭컬 파티마』의 배경은 3D로 제작된 것처럼 보입니다.

특히 PV에서 카메라가 회전하는 장면을 보면서 두 번째 방법을 사용했을 가능성을 생각했습니다.

물론 실제 내부 구현 방식은 알 수 없습니다.

저는 두 방법 중에서 **Spine 메시를 재사용하는 첫 번째 방식**으로 구현해 보았습니다.

### Spine 메시를 활용한 그림자

먼저 Spine에서 제공하는 `RenderExistingMesh`를 이용했습니다.

RenderExistingMesh는 이미 생성된 Spine 메시를 재사용하여 다른 머티리얼로 렌더링할 수 있도록 지원합니다.

따라서 그림자를 만들기 위해 Spine의 애니메이션이나 메시를 처음부터 다시 계산할 필요가 없습니다.

이렇게 재사용한 메시에 그림자 전용 머티리얼을 적용했습니다.

그림자 셰이더에서는 Vertex Shader를 이용해 메시의 형태를 변형합니다.

먼저 캐릭터의 발 위치를 기준으로 Y축을 압축해 그림자가 바닥에 눕도록 만들었습니다.

그리고 정점의 높이에 비례해 X축 위치를 이동시켜 그림자가 한쪽으로 기울어지도록 했습니다.

이렇게 하면 캐릭터가 움직일 때 그림자도 함께 변형되면서, 별도의 그림자 애니메이션 없이 캐릭터의 실루엣을 따라가는 그림자를 만들 수 있습니다.

하지만 여기서 한 가지 문제가 발생했습니다.

### 그림자 중복 문제

Spine 캐릭터는 머리카락, 얼굴, 몸통 등 여러 파츠로 구성되어 있습니다.

이 파츠들을 모두 반투명한 검은색으로 렌더링하면, 파츠가 겹치는 부분이 더 어둡게 표현됩니다.

예를 들어 투명도가 35%인 그림자 두 개가 겹치면 최종 불투명도는 약 58%가 됩니다.

이 상태에서는 캐릭터의 실루엣이 아니라 파츠가 겹친 흔적까지 그림자에 나타납니다.

이를 해결하기 위해 **그림자를 화면에 바로 그리지 않고, 먼저 하나의 마스크로 합성하는 방식**을 구현했습니다.

URP의 `ScriptableRendererFeature`를 이용해 그림자 전용 RenderTexture를 생성했습니다.

그다음 Spine의 투영된 메시를 해당 RenderTexture에 렌더링합니다.

이때 일반적인 알파 블렌딩 대신 `BlendOp Max`를 사용합니다.

일반적인 알파 블렌딩은 파츠가 겹칠수록 불투명도가 증가하지만, Max 블렌딩은 겹치는 픽셀에서 가장 높은 알파값을 선택합니다.

따라서 파츠가 여러 개 겹치더라도 그림자가 계속 짙어지는 현상을 방지할 수 있습니다.

마스크를 생성한 뒤에는 이를 화면에 한 번만 합성합니다.

이 과정에서 그림자의 색상과 투명도를 조절하고, 필요하다면 블러를 추가해 부드러운 그림자로 표현할 수 있습니다.

### 모바일 환경을 고려한 설계

여기서 중요한 점은 RenderTexture를 캐릭터마다 생성하지 않는다는 것입니다.

기존에 제가 사용했던 방식은 캐릭터별로 RenderTexture를 생성한 뒤 그림자를 표현하는 방식이었습니다.

하지만 이번에는 여러 캐릭터의 그림자를 하나의 공유 마스크에 합성하도록 만들었습니다.

또한 그림자에는 RGB 색상 정보가 필요하지 않으므로, 단일 채널인 R8 포맷을 사용해 메모리 사용량을 줄일 수 있습니다.

마스크의 해상도를 낮추면 픽셀 처리 비용도 절약할 수 있습니다.

물론 추가 메시 렌더링과 마스크 합성 비용은 여전히 발생합니다.

또한 캐릭터별로 그림자 색상이나 정렬 순서를 다르게 처리해야 한다면 마스크를 분리하는 등의 추가 설계가 필요합니다.

하지만 다수의 Spine 캐릭터가 등장하고 동일한 그림자 표현을 공유하는 상황에서는 충분히 활용할 수 있는 방식이라고 생각합니다.

이렇게 Spine의 기존 메시를 재사용하면서도 파츠가 겹치는 문제를 해결한 실루엣 그림자 시스템을 구현했습니다.
