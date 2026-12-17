# LocalSend — 기기 선택과 파일 전송 치트시트

> LocalSend는 같은 네트워크에서 기기 간 파일·텍스트를 직접 전달하는 도구다. GUI는 송수신을 제공하고, 공식 `localsend-cli`는 터미널에서 보내는 작업을 담당한다.

## 전체 작동 모델 — 전송할 데이터에서 수신까지

```text
송신 데이터 (파일·디렉터리 / 텍스트·stdin)
         │
         ▼
수신 대상 결정
  ├─ 기기 자동 발견 → 목록에서 선택 / 정확한 기기 이름
  └─ 수신 IP 직접 지정 → 자동 발견 생략
         │
         ▼
수신 앱 (전송 요청·수락)
         │
         ▼
TCP 기반 HTTPS 전송 → 수신 기기의 저장 위치
```

발견은 대상 정보를 얻는 단계이고 전송은 선택한 기기에 연결하는 단계다. 수신 앱이 실행 중이어야 하며, 기본 포트는 UDP/TCP 각각 53317이다. HTTPS를 활성화해 사용한다.

## 1. 설치와 사용 환경

```sh
brew install --cask localsend   # GUI (macOS)
brew install localsend-cli       # CLI (macOS/Linux)
localsend-cli --help
```

GUI는 iOS·Android·Windows·macOS·Linux에서 사용할 수 있다. 모바일 기기에는 공식 앱을 설치한다. GUI 수신 탭에서 요청을 수락하는 것이 기본 흐름이다. CLI의 수신 기능은 공식 문서에서 확인되지 않았으므로 송신용으로 구분한다.

## 2. send 명령 읽기

```text
localsend-cli send [--to TARGET] PATH...
                      │           └─ 보낼 파일·디렉터리
                      └─ 수신 기기 이름 또는 IP

localsend-cli send --to TARGET --text TEXT
                                        └─ 문자열 또는 - (stdin)
```

| 선택 방식 | 대상 | 동작 |
|---|---|---|
| `--to` 생략 | 발견된 기기 | 목록에서 선택하고 Enter로 전송 |
| `--to "iPhone"` | 정확하고 유일한 기기 이름 | 자동 발견 결과에서 선택 |
| `--to 192.168.1.20` | 개별 IP 주소 | HTTPS 기본 포트 53317에 직접 탐색 |

기기 이름과 IP는 실제 수신 기기에 맞춰 바꾼다.

```sh
localsend-cli send report.pdf photo.jpg ./project-backup
localsend-cli send --to "iPhone" report.pdf
localsend-cli send --to 192.168.1.20 report.pdf
```

복수 파일과 디렉터리를 한 명령에 전달할 수 있다. 디렉터리는 재귀적으로 수집하며 빈 디렉터리 자체는 전송하지 않는다.

## 3. 텍스트와 파이프라인

| 입력 형태 | 예시 |
|---|---|
| 문자열 | `localsend-cli send --to "iPhone" --text "https://localsend.org"` |
| 표준 입력 | `echo "Hello" \| localsend-cli send --to "iPhone" --text -` |

`--text -`는 stdin에서 텍스트를 읽는다. 파일 경로를 열거하는 모드와 구분한다. 큰 텍스트·바이너리 데이터의 제한은 공식 CLI 문서를 확인한다.

## 4. 자동 발견과 IP 연결 점검

- 목록에 기기가 없으면 수신 앱 실행 여부와 같은 LAN에서의 기기 간 연결, OS 로컬 네트워크 권한, AP Isolation 및 방화벽을 확인한다.
- 멀티캐스트 발견만 실패했다면 IP 직접 지정으로 연결을 확인한다. Tailscale에서는 상대의 Tailnet IP로 접근을 시도할 수 있으나 수신 앱의 접근 가능 포트와 Tailnet 정책에 따라 달라진다.
- 수신 확인·PIN·저장 위치는 수신 GUI의 설정을 확인한다. 신뢰되지 않은 네트워크에서는 자동 수락을 피한다.

## 생태계 (Ecosystem)

| 유형 | 프로젝트 | 역할 |
|---|---|---|
| Core | [LocalSend](https://github.com/localsend/localsend) | GUI 및 공식 CLI |
| Protocol | [LocalSend Protocol](https://github.com/localsend/protocol) | 상호 호환되는 발견·파일 전송 API 명세 |

공식 플러그인 관리자나 테마 생태계는 확인되지 않아 별도로 분류하지 않는다.

- [공식 CLI 문서](https://github.com/localsend/localsend#command-line-interface) · `localsend-cli --help`
- [기기 발견과 로컬 파일 전송 원리](https://github.com/clang-engineer/clang-engineer.github.io/blob/main/_posts/network/2026-12-17-localsend-device-discovery-file-transfer.md) — 멀티캐스트·HTTPS·Tailscale의 관계
