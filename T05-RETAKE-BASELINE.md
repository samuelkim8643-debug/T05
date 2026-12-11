# 과제 5 재실행 기준

이 커밋에 포함된 t05-complete-source.bundle에서 과제 4 시작 소스가 담긴 커밋 ce4a72a2cfa05d9861c6936a1e81e78f0715e909를 체크아웃한다. 기존 비교 보고서의 측정치는 이전 회차 자료다.

```sh
git clone https://github.com/samuelkim8643-debug/T05.git t05-public
cd t05-public
git clone t05-complete-source.bundle ../t05-retest
cd ../t05-retest
git switch --detach ce4a72a2cfa05d9861c6936a1e81e78f0715e909
node check-weather.cjs
```

공통 시간 상한은 각 30분, 사용자 요청 상한은 각 5회다. 고정 검사 ID는 W01~W10이다. 실패 회차나 표시 형식 기준의 불일치는 원본 결과와 함께 기록한다.

최초 요청

과제 4 날씨 대시보드에서 조회에 실패하면 마지막 정상 기온과 조회 시각을 유지하고 실패 상태를 표시해 주세요. 재시도에 성공하면 정상 상태로 복구해 주세요. 고정 검사 W01~W10의 입력과 기대값을 유지하고, 검사별 결과를 기록해 주세요.
