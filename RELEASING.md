# 패키지 릴리스

## @malib/gear, @malib/gear-validation

두 패키지의 버전은 `@malib/gear`에 의해 결정됩니다. 타입이 변경될 수 있는 `major.minor` 버전 내에서 일치해야 하며, `patch`는 독립적으로 배포합니다.

### 변경 PR

저장소 루트에서 `pnpm changeset`을 실행하고, 작업에 맞는 패키지와 버전 변경을 선택합니다.

- `@malib/gear`에서 major 또는 minor 변경이 발생한 경우 `@malib/gear-validation`도 동일하게 지정합니다.
- `@malib/gear`에서 patch 변경이 발생한 경우 외부 타입 변경은 없으므로 `@malib/gear-validation`는 유지합니다.
- `@malib/gear-validation`의 버그를 수정한 경우 해당 패키지에만 patch를 지정합니다.
- 라이브러리 사용자 동작 변경이 없는 경우 Changeset을 실행하지 않습니다.

공개 타입이나 enum을 추가 혹은 변경했다면 `pnpm --filter @malib/gear-validation generate`를 실행하고 `src/index.ts`를 함께 커밋합니다.
CI 단계에서 생성 파일이 최신인지 검사합니다.

## npm 배포

변경 PR을 `main`에 병합하면 **Version Packages** PR을 생성합니다. 이 PR에서 패키지 버전과 peer 의존성 범위를 확인합니다. PR을 병합하면 npm에 배포됩니다.
