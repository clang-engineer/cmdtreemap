# cmdtreemap

`cmdtreemap`은 CLI 도구의 관계와 변화 흐름을 터미널에서 탐색하는 도구다.
블로그의 `data/tool-catalog.json`과 같은 도구 지도 데이터를 사용한다.
핵심은 목록이 아니라 `top → htop → btop` 같은 관계 흐름에서 문제·개선점·남은 한계를 파악하는 것이다.
화살표는 데이터에 정의된 대안·보완 등의 관계이며, 실제 출시 연대순을 뜻하지 않는다.

```text
기본 명령어 → 대안 도구 → 문제 → 해결 → 경계 → tldr → 공식 문서
```

도구 변화의 관점, 환경별 선택과 자료 보강 기준은 [CLI reference](https://clang-engineer.github.io/reference/tools/tool-map/)를 참고한다.

## 관계 이유 표시 원칙

터미널 트리에는 도구 이름 뒤에 핵심 개선점을 표시한다.

```text
cat
└─ bat [대안] — 구문강조 · 줄번호
```

- 트리: `solution`의 쉼표 구분 항목 중 앞의 1~2개를 최대 48자로 요약한다. 관계 유형이 있으면 이름 뒤에 대안·대체·보완·래퍼·특화 등의 라벨을 표시한다.
- 상세: `기존 도구의 문제 → 새 도구의 개선점 → 남은 한계` 순서로 전체 내용을 보여준다. 문제가 없으면 `why`를 사용한다.
- 이유나 개선점을 독립 노드로 만들지 않는다. 트리 깊이나 펼치기 단계를 추가하지 않고 도구를 선택한다.
- 이 표시는 데이터에 정의된 대안·보완 관계이며, 실제 탄생 배경이나 계보를 입증하는 것은 아니다.

## 구조와 소유권

Go 모델과 터미널 UI는 `internal/`에서 관리한다. 웹 지도는 별도 npm 패키지
`@clang.engineer/reference-explorer`가 담당하므로 cmdtreemap 아래에는 웹 렌더러를 두지 않는다.

카탈로그와 치트시트의 원본은 [블로그](https://github.com/clang-engineer/clang-engineer.github.io/blob/main/data/tool-catalog.json)에서 관리한다.
Go 내장용 `catalog.json`은 `make prepare` 또는 `go generate`로 생성하는 스냅샷이다. 로컬 블로그 작업을 검증하려면 `make prepare CATALOG=/path/to/blog/data/tool-catalog.json`을 실행한다.
일반 실행과 테스트는 내장 스냅샷을 사용하므로 네트워크 없이도 동작한다(의존성 설치 및 tldr 요청 제외).

## CLI 실행

개발 중에는 프로젝트 루트에서 실행한다.

```bash
cd /path/to/cmdtreemap
make cli
```

빌드 후 실행하려면:

```bash
go generate
go build -o cmdtreemap .
./cmdtreemap
```

### CLI 키보드

| 키 | 동작 |
|---|---|
| `↑`/`k`, `↓`/`j` | tree 이동 |
| `Enter` | 명령어 선택·상세 보기 |
| `/` | tree 필터 |
| `Tab` | 상세 패널로 이동 |
| `t` | 상세 화면에서 tldr 표시 |
| `b`, `Esc` | 뒤로 가기 |
| `q`, `Ctrl+C` | 종료 |

## 개발 및 배포

- 공통 카탈로그: [블로그 데이터](https://raw.githubusercontent.com/clang-engineer/clang-engineer.github.io/main/data/tool-catalog.json)
- 웹 탐색: [Devkit](https://clang-engineer.github.io/devkit/)
- 웹 UI 원본: [reference-explorer](https://github.com/clang-engineer/reference-explorer)

카탈로그 변경은 블로그에서 진행하고 `make prepare`로 내장 데이터를 갱신한 후 `make test`, `go vet ./...`, `make build`를 실행한다. 생성된 catalog.json도 커밋한다.
