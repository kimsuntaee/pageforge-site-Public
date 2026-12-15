# 페이지포지 원페이지 사이트

영업용 단일 페이지입니다. 배포는 아직 하지 않았습니다(승인 후 GitHub Pages 예정).

## 파일

| 파일 | 역할 | 크기 |
|---|---|---|
| `index.html` | 본문 전체(한국어 5개 섹션 + 영어 요약 + 푸터) | 18 KB |
| `styles.css` | 디자인·반응형·인쇄 스타일 (외부 라이브러리 없음) | 18 KB |
| `script.js` | 모바일 메뉴, 이메일 복사, 현재 섹션 표시, 헤더 그림자 | 4 KB |
| `assets/` | 샘플 이미지 4장, OG 카드, 파비콘 | 380 KB |
| `_tools/build_assets.py` | 샘플 이미지를 원본 산출물에서 잘라·줄여 만드는 스크립트 | — |
| `_tools/verify.py` | 구조·가격·렌더 검증 스크립트 | — |
| `_preview/` | 검증용 스크린샷 (배포 대상 아님) | — |

**배포할 것은 `index.html`, `styles.css`, `script.js`, `assets/` 네 가지뿐입니다.**
`_tools/`, `_preview/` 는 작업용이라 올리지 않습니다.

## 섹션

1. 히어로 — 한 줄 소개, 주요 서비스 3개(가격 포함), 이메일 버튼, 이력 3줄
2. 서비스·가격 — 8행 표(모바일에서는 카드로 전환), 하단 주의 3개(일정/하지 않는 일/자료)
3. 샘플 — 이 페이지 자체 소개 + 실제 산출물 4장(피치덱·강의슬라이드·워크북·강의영상)
4. 진행 방식 — 상담 → 시안 → 납품 3단계 + 약속 3줄
5. English — 해외 의뢰용 요약(같은 가격, 원화 기준) + Fiverr 링크
6. 문의 — 이메일 링크, 주소 복사 버튼

## 값 (승인된 그대로 — 바꾸지 말 것)

- 원페이지 랜딩·홈페이지 150,000원부터 / 업무 자동화 80,000원부터 / 데이터 수집·정리 150,000원부터
- 구글시트·노션 자동화 120,000원
- PPT·피치덱 10장 60,000 · 20장 110,000 · 30장 150,000원
- 사업계획서·제안서 정리 200,000원 / 작성 보조 포함 350,000원
- 영상 편집 1분 이내 80,000 · 3~5분 150,000 · 10분 200,000 · 30분 300,000원
- 인쇄용 워크북·전자책 상담 후 결정
- 문의: kimsuntae0504@naver.com (전화번호는 넣지 않음)

## 검사

```bash
cd output/pageforge-site
PLAYWRIGHT_BROWSERS_PATH=/workspace/tmp/pwbrowsers \
LD_LIBRARY_PATH=/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu \
python3 _tools/verify.py
```

태그 짝, 로컬 참조·앵커, 금지 표현(보장·최고·1위 등), 전화번호 유무, 가격 8행 대조,
콘솔 오류, 360/390/834/1280px 가로 넘침, 이미지 로드, 모바일 메뉴, 복사 버튼을 확인하고
`_preview/` 에 스크린샷을 남깁니다.

## 배포할 때 (GitHub Pages, 연결 승인 후)

```bash
# 1) 사이트 파일만 담은 임시 폴더로 저장소를 만든다 (_tools, _preview 는 제외)
cd /workspace/output
mkdir -p /tmp/pageforge-deploy && cp -r pageforge-site/index.html pageforge-site/styles.css \
  pageforge-site/script.js pageforge-site/assets /tmp/pageforge-deploy/
cd /tmp/pageforge-deploy
git init -b main && git add -A && git commit -m "PageForge one-page site"

# 2) 저장소 생성 후 올린다 (gh 는 사용자의 GitHub 연결로 이미 로그인돼 있다)
gh repo create pageforge-site --public --source=. --remote=origin --push

# 3) Pages 켜기
gh api -X POST repos/{owner}/pageforge-site/pages -f source[branch]=main -f source[path]=/
```

- 주소는 `https://<계정>.github.io/pageforge-site/` 형태가 됩니다.
- `index.html` 의 `og:url`, `og:image` 를 실제 주소(`https://…/assets/og-cover.jpg`)로 바꾸고 다시 커밋합니다.
- 배포 후 주소를 크몽·숨고·프리랜서닷컴·Fiverr 프로필에 붙입니다.

## 문구 원칙

- 사실만 씁니다: 1인 스튜디오, 이랜드 스파오 팀장 2017–2020, 현재 PPT·문서·영상·자동화 제작.
- 최상급·보장 표현 금지. 촬영·앱 개발·결제 연동은 하지 않는다고 명시.
- 가상 고객·후기·수상·성과 수치 금지. 템플릿용 가상 회사(Northwind Labs)는 그렇게 표시.
