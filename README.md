# My Tech Story

**My Tech Story**는 IT 입문자가 자신의 수행 경험, 미션 목표, 관심 기술을 바탕으로 시각화 중심의 학습 웹사이트를 만드는 대화형 Agent Skill입니다.

「버티다 보면 아는 말 사전」의 교육 철학을 이어받아, 앞 장면에서 만난 기술을 다음 장면에서 다시 사용합니다. 장면을 따라가며 기술이 필요한 이유와 기술 사이의 관계를 자기 말로 설명하는 것이 목표입니다.

현재 **S4 Codex 설치와 호출 검증 단계**이며, `my-tech-story`의 목표 버전은 **v0.1 Beta**입니다.

## 시작할 때 준비할 것

| 만들고 싶은 이야기 | 준비할 자료 |
| --- | --- |
| **Experience Story** · 내가 해 본 일 정리 | GitHub 저장소, 작업 기록 또는 증빙 |
| **Mission Preview** · 미션 수행 전 흐름 파악 | 공유 가능한 미션 목표와 요구사항 |
| **Learning Story** · 관심 기술을 순서대로 이해 | 관심 기술, 학습 목표, 현재 이해 수준 |

## Codex CLI에서 설치하고 호출하기

Codex CLI에 로그인한 뒤, 이 저장소의 루트에서 아래 명령을 실행합니다. `project_dir`는 스토리를 제작할 Git 프로젝트의 절대 경로로 바꿉니다. 스킬 폴더 전체를 복사하면 해당 프로젝트에서 참고 문서와 웹 템플릿도 함께 사용할 수 있습니다.

```sh
project_dir="/path/to/your-project"
mkdir -p "$project_dir/.agents/skills"
cp -R skills/my-tech-story "$project_dir/.agents/skills/"
codex -C "$project_dir"
```

새 Codex 대화에서 **`$my-tech-story`**를 입력합니다. 선택 메뉴가 나오면 번호나 자유 입력으로 진행합니다. 모드와 자료를 호출할 때 함께 입력해도 됩니다. 셸에서 첫 응답만 확인하려면 `codex exec -C "$project_dir" '$my-tech-story'`를 실행합니다. 프로젝트 경로와 스킬 탐색에 관한 설명은 공식 안내를 참고하세요. [Codex 스킬 공식 문서](https://learn.chatgpt.com/docs/build-skills)

## 제작 과정

1. 자료를 검토하고 제작 모드에 맞는 질문으로 아직 확인하지 못한 정보를 모읍니다.
2. Story Brief에서 학습 목표, 범위, 공개 가능 자료를 확인하고 제작 방향을 승인합니다.
3. 이야기와 지식 배치를 정한 뒤 실제 시각화 시안을 검토하고 승인합니다.
4. 승인한 시안을 구현하고 로컬 브라우저에서 실행과 탐색을 검수합니다.

기존 작업을 이어갈 때는 마지막으로 승인한 산출물이나 재개 기록을 제공하세요.

## 검증 환경

| 환경 | S4 확인 범위 |
| --- | --- |
| Codex CLI 0.177.4 · macOS | 분리된 프로젝트에서 `codex exec`로 새 세션을 시작해 스킬을 로딩하고 호출했습니다. 세 제작 모드의 인터뷰와 Story Brief 작성을 확인했습니다. |
| Codex 대화형 화면과 IDE 확장 | 호환성 미검증 |
| Claude Code·ChatGPT | 호환성 미검증 |

## 기본 웹 템플릿

저장소에서 템플릿 폴더를 복사하고 브라우저로 `index.html`을 직접 열면 자동 조명의 작동 원리를 설명하는 교육용 예시를 세 장면으로 볼 수 있습니다. [템플릿 파일](skills/my-tech-story/assets/web-template/index.html)

## 프로젝트 문서

- [스킬 본체](skills/my-tech-story/SKILL.md) — 대화 시작부터 웹사이트 검수까지 실행 지침
- [v0.1 설계서](docs/skill-design-v0.1.md) — 학습 설계, 검수, 플랫폼 호환 및 베타 계획
- [작업 재개 문서](docs/RESUME.md) — 현재 검증 상태와 다음 단계
- [저장소 작업 지침](AGENTS.md) — 기여 범위와 Git 작업 규칙
