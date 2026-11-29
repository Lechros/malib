import { GearUpgradeOption, GearCapability, GearGrowthData } from '../data';
import { ErrorCode, GearError } from '../error';
import { Gear } from '../Gear';
import { addOptions } from '../gearOption';
import { isDragonGear, isMechanicGear } from '../gearType';
import { ReadonlyGear } from '../ReadonlyGear';

/**
 * 주문서
 */
export interface Scroll {
  /** 주문서 이름 */
  name: string;
  /** 주문서 아이콘 */
  icon?: string;
  /** 주문서 옵션 */
  option: Partial<GearUpgradeOption>;
  /** 이그드라실 주문서로 부여하는 성장 정보 */
  growth?: GearGrowthData & { source: 'scroll' };
}

/**
 * 장비가 주문서 강화를 지원하는지 여부를 확인합니다.
 * @param gear 확인할 장비.
 * @returns 지원할 경우 `true`; 아닐 경우 `false`.
 */
export function supportsUpgrade(gear: ReadonlyGear): boolean {
  return gear.attributes.canScroll === GearCapability.Can;
}

/**
 * 장비에 주문서 실패를 적용할 수 있는 상태인지 여부를 확인합니다.
 * @param gear 확인할 장비.
 * @returns 적용할 수 있을 경우 `true`; 아닐 경우 `false`.
 */
export function canFailScroll(gear: ReadonlyGear): boolean {
  return checkFailScroll(gear) === undefined;
}

function checkFailScroll(gear: ReadonlyGear) {
  if (!supportsUpgrade(gear)) return ErrorCode.Upgrade_FailScroll_NotSupported;
  if (gear.scrollUpgradeableCount <= 0)
    return ErrorCode.Upgrade_FailScroll_NoRemainingUpgradeCount;
  return undefined;
}

/**
 * 장비에 주문서 실패를 적용합니다.
 * @param gear 적용할 장비.
 *
 * @throws {@link GearError}
 * 주문서 실패를 적용할 수 없는 상태의 장비일 경우.
 */
export function failScroll(gear: Gear) {
  const code = checkFailScroll(gear);
  if (code !== undefined) {
    throw new GearError(code, { gear });
  }
  gear.data.scrollUpgradeableCount = gear.scrollUpgradeableCount - 1;
  gear.data.scrollResilienceCount = gear.scrollResilienceCount + 1;
}

/**
 * 장비가 주문서 실패로 차감된 업그레이드 가능 횟수를 복구할 수 있는 상태인지 여부를 확인합니다.
 * @param gear 확인할 장비.
 * @returns 복구할 수 있을 경우 `true`; 아닐 경우 `false`.
 */
export function canResileScroll(gear: ReadonlyGear): boolean {
  return checkResileScroll(gear) === undefined;
}

function checkResileScroll(gear: ReadonlyGear) {
  if (!supportsUpgrade(gear))
    return ErrorCode.Upgrade_ResileScroll_NotSupported;
  if (gear.scrollResilienceCount <= 0)
    return ErrorCode.Upgrade_ResileScroll_NoResilienceCount;
  return undefined;
}

/**
 * 장비의 주문서 실패로 차감된 업그레이드 가능 횟수를 1회 복구합니다.
 * @param gear 복구할 장비.
 *
 * @throws {@link GearError}
 * 업그레이드 가능 횟수를 복구할 수 없는 상태의 장비일 경우.
 */
export function resileScroll(gear: Gear) {
  const code = checkResileScroll(gear);
  if (code !== undefined) {
    throw new GearError(code, { gear });
  }
  gear.data.scrollResilienceCount = gear.scrollResilienceCount - 1;
  gear.data.scrollUpgradeableCount = gear.scrollUpgradeableCount + 1;
}

/**
 * 장비의 주문서 강화를 초기화할 수 있는지 여부를 확인합니다.
 * @param gear 확인할 장비.
 * @returns 초기화할 수 있을 경우 `true`; 아닐 경우 `false`.
 */
export function canResetUpgrade(gear: ReadonlyGear): boolean {
  return checkResetUpgrade(gear) === undefined;
}

function checkResetUpgrade(gear: ReadonlyGear) {
  if (!supportsUpgrade(gear)) return ErrorCode.Upgrade_Reset_NotSupported;
  return undefined;
}

/**
 * 장비의 주문서 강화를 초기화합니다.
 * @param gear 초기화할 장비.
 *
 * @throws {@link GearError}
 * 주문서 강화를 초기화할 수 없는 장비일 경우.
 */
export function resetUpgrade(gear: Gear) {
  const code = checkResetUpgrade(gear);
  if (code !== undefined) {
    throw new GearError(code, { gear });
  }
  gear.data.upgradeOption = {};
  gear.data.scrollUpgradeableCount = gear.scrollTotalUpgradeableCount;
  gear.data.scrollUpgradeCount = undefined;
  gear.data.scrollResilienceCount = undefined;
  if (gear.data.growth?.source === 'scroll') {
    gear.data.growth = undefined;
    gear.data.growthOption = undefined;
    gear.attributes.growthLevel = undefined;
    gear.attributes.growthExp = undefined;
  }
}

/**
 * 장비에 주문서를 적용할 수 있는 상태인지 여부를 확인합니다.
 * @param gear 확인할 장비.
 * @param scroll 적용할 주문서. 생략할 경우 일반적인 주문서 적용 가능 여부만 확인합니다.
 * @returns 적용할 수 있을 경우 `true`; 아닐 경우 `false`.
 */
export function canApplyScroll(gear: ReadonlyGear, scroll?: Scroll): boolean {
  return checkApplyScroll(gear, scroll) === undefined;
}

export function checkYggdrasilGearType(gear: ReadonlyGear) {
  if (isMechanicGear(gear.type) || isDragonGear(gear.type))
    return ErrorCode.Yggdrasil_UnsupportedGearType;
  return undefined;
}

function checkApplyScroll(gear: ReadonlyGear, scroll?: Scroll) {
  if (!supportsUpgrade(gear)) return ErrorCode.Upgrade_ApplyScroll_NotSupported;
  if (gear.scrollUpgradeableCount <= 0)
    return ErrorCode.Upgrade_ApplyScroll_NoRemainingUpgradeCount;
  if (scroll?.growth) {
    if (gear.growth) return ErrorCode.Upgrade_ApplyScroll_AlreadyGrowing;
    return checkYggdrasilGearType(gear);
  }
  return undefined;
}

/**
 * 장비에 주문서를 적용합니다.
 * @param gear 적용할 장비.
 * @param scroll 적용할 주문서.
 *
 * @throws {@link GearError}
 * 주문서를 적용할 수 없는 상태의 장비일 경우.
 */
export function applyScroll(gear: Gear, scroll: Scroll) {
  const code = checkApplyScroll(gear, scroll);
  if (code !== undefined) {
    throw new GearError(code, { gear });
  }
  gear.data.upgradeOption ??= {};
  addOptions(gear.data.upgradeOption, scroll.option);
  gear.data.scrollUpgradeableCount = gear.scrollUpgradeableCount - 1;
  gear.data.scrollUpgradeCount = gear.scrollUpgradeCount + 1;
  if (scroll.growth) {
    gear.data.growth = scroll.growth;
    gear.data.growthOption = undefined;
    gear.attributes.growthLevel = 1;
    gear.attributes.growthExp = 0;
  }
}
