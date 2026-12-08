# 비공개 글

공개 포트폴리오는 GitHub Pages에 있습니다. 비공개 글과 계정은 별도 Cloudflare D1 데이터베이스에 저장하고 Worker에서 로그인과 글별 권한을 확인합니다. 실제 본문, 사용자 목록, 비밀번호가 들어 있는 파일은 공개 저장소에 추가하지 마세요.

## 첫 배포

이 디렉터리에서 실행합니다. Cloudflare 계정에 Workers와 D1을 만들 수 있어야 합니다.

1. `npx wrangler@4 login`으로 로그인합니다.
2. `npx wrangler@4 d1 create bx23-private-blog`를 실행하고, 발급된 ID로 [wrangler.jsonc](wrangler.jsonc)의 `database_id`를 바꿉니다.
3. `npx wrangler@4 d1 execute bx23-private-blog --remote --file schema.sql`로 테이블을 생성합니다.
4. `npx wrangler@4 deploy`로 배포합니다.
5. Worker의 HTTPS 주소를 GitHub 저장소 변수 `PRIVATE_BLOG_URL`에 설정하고 GitHub Pages 배포 워크플로를 실행합니다. 공개 블로그에 비공개 글 로그인 링크가 나타납니다.

## 글 올리기와 초대

```sh
node manage.mjs remote user reader01
node manage.mjs remote post studio-notes "작업 노트" "C:/private-documents/studio-notes.txt"
node manage.mjs remote grant studio-notes reader01
```

첫 명령이 출력한 아이디와 생성된 비밀번호를 해당 독자에게만 전달합니다. 본문은 UTF-8 텍스트 파일을 사용하며 줄바꿈을 유지합니다. 같은 주소의 글을 수정하려면 같은 식별자로 `post`를 다시 실행하세요. 권한을 받은 기존 독자는 수정된 글을 볼 수 있습니다.

- 글의 열람을 철회하려면 `node manage.mjs remote revoke studio-notes reader01`을 실행합니다.
- 비밀번호를 다시 발급하려면 같은 아이디로 `user`를 다시 실행합니다. 기존 로그인 세션을 폐기하고 글 권한은 유지합니다.
- 계정을 삭제하려면 `node manage.mjs remote remove-user reader01`을 실행합니다. 기존 세션과 글 권한이 함께 삭제됩니다.

## 로컬 확인

`npx wrangler@4 d1 execute bx23-private-blog --local --file schema.sql`로 로컬 테이블을 만듭니다. 관리 명령에서 `remote` 대신 `local`을 사용한 후 `npx wrangler@4 dev --local`을 실행합니다. 테스트에는 가상 독자와 샘플 글만 사용하세요.
