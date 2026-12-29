# 💆 마고비 · 마사지비교앱 PWA

`마고비 · 마사지비교앱`을 피클 앱 없이 아무 모바일 브라우저에서나 열 수 있게 만든 독립 실행형 웹앱(PWA)입니다.

- 배포 주소: <https://kty26901419-dev.github.io/magobi/>
- 저장소: <https://github.com/kty26901419-dev/magobi>

## 담긴 것

- **전국 1,654곳** 마사지 매장의 공개 가격 비교 (타이 760 · 베트남 57 · 중국 296 · 스웨디시 724 · 아로마 1,312 등, 2026-12-29 기준)
- **📍 내 주변 (GPS)**: `navigator.geolocation` 으로 현재 위치를 받아 Haversine 직선거리 계산 → 카드에 `📍 0.8km` 배지 · 반경 필터(`전체 / 1km / 3km / 5km / 10km`) · `거리순` 정렬. 위치 권한이 없으면 시·도→시·구→동네 필터와 정식 웹앱(크롬) GPS 안내를 표시합니다. 좌표가 없는 매장은 거리 표시 없이 거리순 맨 뒤에 배치합니다.
- **3단 동네 필터**: 시·도 → 시·구 세부지역 → 동네 (예: 경기 → 수원 → 인계동, 경기 → 화성 → 반송동)
- **플랫폼별 최저 공개가 비교 막대** + 플랫폼별 전체 공개 가격 목록(레코드마다 실제 출처 링크)
- **실제 매장 사진**(공개 페이지에 게시된 사진) + 없거나 못 불러오면 유형별 분위기 예시 이미지(`assets/mood_*.jpg` 8장 — 타이·베트남·중국·아로마·스웨디시·커플·발마사지·스포츠)로 폴백
- **상세 시트 하단 액션**: `플랫폼 열기 ↗`(새 창) · `매장 전화`(tel:) · **`주소 복사`** · `가격 제보하기`
- **플랫폼별 `플랫폼 열기 ↗` · `매장 정보 출처` 줄의 `주소 복사` 버튼**
  - 일반 브라우저·PWA: 클립보드 API(`navigator.clipboard.writeText`) 우선 → 실패하면 숨김 `<textarea>` + `document.execCommand('copy')` 폴백
  - 둘 다 막힌 화면(샌드박스·일부 인앱 브라우저): 주소가 담긴 선택 가능한 입력칸 안내창으로 폴백(길게 눌러 직접 복사)
  - 복사 성공 토스트: `주소를 복사했어요 — 브라우저에 붙여넣기해 열어 주세요!`
- **PWA**: `manifest.webmanifest` + `sw.js`(`magobi-v2`) — 앱 셸·분위기 이미지 캐시, 외부 이미지 호스트는 패스스루

## 파일 구성

```
index.html               앱 본체 (단일 파일, 데이터·스타일·스크립트 인라인)
manifest.webmanifest     PWA 매니페스트 (딥틸 #0A6C5C)
sw.js                    서비스 워커 (CACHE_NAME: magobi-v2)
icons/icon-192.png       앱 아이콘 192
icons/icon-512.png       앱 아이콘 512 (maskable 겸용)
icons/apple-touch-icon.png  iOS 홈 화면 아이콘 180
assets/mood_thai.jpg     타이 분위기 예시
assets/mood_viet.jpg     베트남 분위기 예시
assets/mood_china.jpg    중국 분위기 예시
assets/mood_aroma.jpg    아로마 분위기 예시
assets/mood_swedish.jpg  스웨디시 분위기 예시
assets/mood_couple.jpg   커플 분위기 예시
assets/mood_foot.jpg     발마사지 분위기 예시
assets/mood_sports.jpg   스포츠 분위기 예시
.nojekyll                GitHub Pages Jekyll 처리 생략
```

## 업데이트 방법

1. 작업 폴더에서 `build/mapick-test/template.html` 을 고치고 `python3 build/mapick-test/build_mapick.py` 로 `mini-apps/mapick-proto/index.html` 재빌드
2. 그 파일을 이 저장소의 `index.html` 로 복사
3. `sw.js` 의 `CACHE_NAME` 버전을 올림 (예: `magobi-v2`)
4. 커밋 후 `main` 브랜치에 푸시 → GitHub Pages 자동 반영 (1~2분)

## 안내

- 좌표(`lat`/`lng`)는 마사지모아 공개 상세 페이지의 WGS84 지도 좌표이며, 기존 67곳 중 좌표가 없는 65곳은 공개 도로명 주소를 OpenStreetMap Nominatim으로 지오코딩했습니다(2곳은 미확보 → null, 거리 표시 없음).

- 가격·매장 정보는 공개 웹 페이지에서 수집한 데이터이며, 방문 전 가격을 다시 확인하는 것이 좋습니다.
- 이 저장소에는 개인정보(이름·전화번호·이메일·토큰)가 포함되지 않습니다.
