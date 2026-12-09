# @malib/gear-validation

`@malib/gear`의 공개 타입을 검사하는 `is*`, `assert*` 함수를 제공합니다. `@malib/gear`와 동일한 `major.minor` 버전이어야 합니다.

## Installation

```sh
# Npm
npm install @malib/gear @malib/gear-validation
# Yarn
yarn add @malib/gear @malib/gear-validation
# Pnpm
pnpm add @malib/gear @malib/gear-validation
```

## Examples

```ts
import { assertGearData, isGearData } from '@malib/gear-validation';

function readGear(json: string) {
  const value: unknown = JSON.parse(json);
  assertGearData(value);
  return value;
}

function getGearName(value: unknown) {
  return isGearData(value) ? value.name : undefined;
}
```
