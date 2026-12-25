# 복담 · 2027 새해 카드

눈 내리는 마을의 복주머니를 눌러 이름이나 별명과 양력 생년월일을 입력하면 한 해의 총운이 열립니다. 같은 입력에는 같은 문구 조합이 나오는 오락용 앱입니다. 앱은 입력값을 서버로 보내거나 별도 저장하지 않습니다.

## 내 컴퓨터에서 열기

이 폴더에서 로컬 웹 서버를 실행해 index.html을 여세요.

## GitHub Pages에 올리기

1. GitHub에서 새 공개 저장소를 만드세요. 이름은 bokdam-2027을 권장합니다.
2. 이 저장소의 파일을 저장소 최상위에 올리고 Commit changes를 누르세요. index.html이 하위 폴더에 있으면 첫 화면이 열리지 않습니다.
3. Settings → Pages → Build and deployment에서 Deploy from a branch를 선택하고 main과 /(root)를 지정한 뒤 Save를 누르세요.
4. 게시가 끝나면 Visit site를 눌러 확인하세요. 공유할 주소는 이때 열리는 웹페이지 주소입니다.

## 수정 및 이용 조건

index.html에 화면, 애니메이션, 운세 문구가 들어 있습니다. 그림을 바꾸려면 같은 이름의 WebP 파일로 교체하세요.

LICENSE의 MIT 조건은 index.html에 적용됩니다. AI로 생성한 겨울 마을 삽화 winter-village.webp 및 링크 미리보기 그림 bokdam-2027-card.jpg는 해당 라이선스에 포함되지 않습니다.

## 달력 및 오행 계산

음력 입력은 윤달 여부를 확인하고 양력으로 변환합니다. 만세력은 한국 표준시, 자정 날짜 변경 기준입니다. 출생 시각이 없으면 정오로 연·월·일주를 구하고 시주는 제외합니다. 오행은 천간과 지지의 대표 오행을 하나씩 셉니다. 운세 문구는 오락용입니다.

## 빌드와 배포

index.html, winter-village.webp, bokdam-2027-card.jpg, vendor.js를 같은 폴더에 두세요. 이미지를 저장하려면 로컬 HTTP 서버나 GitHub Pages에서 여세요. PNG에는 이름이 포함되고 복사한 주소에는 입력 정보가 포함되지 않습니다.

라이브러리를 다시 묶으려면 Node.js 환경에서 `npm ci` 후 `npm run build`를 실행하세요. manseryeok, korean-lunar-calendar, canvas-confetti, @tsparticles/preset-snow, html2canvas를 사용합니다. 외부 패키지의 라이선스는 THIRD-PARTY.txt에 기록했습니다. 코드의 MIT 조건은 직접 작성한 vendor-entry.js에도 적용됩니다.

다른 주소로 배포할 때는 index.html의 canonical, Open Graph, Twitter 이미지 URL과 shareAddress를 새 주소로 변경하세요.
