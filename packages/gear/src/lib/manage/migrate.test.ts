import {
  Gear as GearV4,
  GearCapability,
  YggdrasilType,
  getYggdrasilScroll,
} from '@malib/gearV4';
import { Gear } from '../Gear';
import { migrate } from './migrate';
import {
  GearDataV1,
  GearDataV2,
  GearDataV3,
  GearDataV4,
  GearTypeV1,
  GearTypeV2,
  GearTypeV3,
  GearTypeV4,
} from './types';

describe('migrate', () => {
  it('GearDataV1을 GearDataV2로 마이그레이션한다.', () => {
    const data = {
      meta: {
        id: 1000000,
        version: 1,
      },
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV1.cap,
      req: {},
      attributes: {},
    } satisfies GearDataV1;
    expect(migrate(data, 2)).toEqual({
      id: 1000000,
      version: 2,
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV3.cap,
      req: {},
      attributes: {},
    });
  });

  it('GearDataV2를 GearDataV2로 마이그레이션한다.', () => {
    const data = {
      id: 1000000,
      version: 2,
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV2.cap,
      req: {},
      attributes: {},
    } satisfies GearDataV2;
    expect(migrate(data, 2)).toEqual(data);
  });

  it('GearDataV1을 GearDataV3로 마이그레이션한다.', () => {
    const data = {
      meta: {
        id: 1000000,
        version: 1,
      },
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV1.cap,
      req: { job: 10, class: 123 },
      attributes: {},
    } satisfies GearDataV1;
    expect(migrate(data, 3)).toEqual({
      id: 1000000,
      version: 3,
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV3.cap,
      req: { job: { class: 10, jobs: [123] } },
      attributes: {},
    });
  });

  it('version 인자를 전달하지 않으면 GearDataV5로 마이그레이션한다.', () => {
    const data = {
      id: 1000000,
      version: 2,
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV2.cap,
      req: { job: 10, class: 123 },
      attributes: {},
    } satisfies GearDataV2;
    expect(migrate(data)).toEqual({
      id: 1000000,
      version: 5,
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV3.cap,
      req: { job: { class: 10, jobs: [123] } },
      attributes: {},
    });
  });

  it('GearDataV2에서 job만 있는 경우 마이그레이션한다.', () => {
    const data = {
      id: 1000000,
      version: 2,
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV2.cap,
      req: { job: 1 },
      attributes: {},
    } satisfies GearDataV2;
    expect(migrate(data, 3)).toEqual({
      id: 1000000,
      version: 3,
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV3.cap,
      req: { job: { class: 1 } },
      attributes: {},
    });
  });

  it('GearDataV2에서 class만 있는 경우 마이그레이션한다.', () => {
    const data = {
      id: 1000000,
      version: 2,
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV2.cap,
      req: { class: 101 },
      attributes: {},
    } satisfies GearDataV2;
    expect(migrate(data, 3)).toEqual({
      id: 1000000,
      version: 3,
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV3.cap,
      req: { job: { jobs: [101] } },
      attributes: {},
    });
  });

  it('GearDataV2에서 job, class 모두 없는 경우 마이그레이션한다.', () => {
    const data = {
      id: 1000000,
      version: 2,
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV2.cap,
      req: {},
      attributes: {},
    } satisfies GearDataV2;
    expect(migrate(data, 3)).toEqual({
      id: 1000000,
      version: 3,
      name: '테스트용 장비',
      icon: '1000000',
      type: GearTypeV3.cap,
      req: {},
      attributes: {},
    });
  });

  it('GearDataV3을 GearDataV4로 마이그레이션한다.', () => {
    const data = {
      id: 1452000,
      version: 3,
      name: '테스트용 무기',
      icon: '1452000',
      type: GearTypeV3.bow,
      req: {},
      attributes: {},
      soulSlot: {
        soul: {
          name: '테스트용 소울',
          skill: '테스트용 소울 스킬',
          option: { attackPowerRate: 3 },
          chargeFactor: 2,
        },
        charge: 1000,
        chargeOption: { attackPower: 20 },
      },
    } satisfies GearDataV3;
    expect(migrate(data, 4)).toEqual({
      id: 1452000,
      version: 4,
      name: '테스트용 무기',
      icon: '1452000',
      type: GearTypeV4.bow,
      req: {},
      attributes: {},
      soulWeapon: {
        enchanted: true,
        soul: {
          name: '테스트용 소울',
          option: { attackPowerRate: 3 },
        },
      },
    });
  });

  it('GearDataV3의 soulSlot이 없는 경우 GearDataV4로 마이그레이션한다.', () => {
    const data = {
      id: 1452000,
      version: 3,
      name: '테스트용 무기',
      icon: '1452000',
      type: GearTypeV3.bow,
      req: {},
      attributes: {},
    } satisfies GearDataV3;
    expect(migrate(data, 4)).toEqual({
      id: 1452000,
      version: 4,
      name: '테스트용 무기',
      icon: '1452000',
      type: GearTypeV4.bow,
      req: {},
      attributes: {},
    });
  });

  it.each(['위대한 카링의 소울', '위대한 스우의 소울'])(
    'GearDataV3의 소울 이름이 위대한으로 시작하는 경우 증폭 가능한 소울로 마이그레이션한다.',
    (name) => {
      const data = {
        id: 1452000,
        version: 3,
        name: '테스트용 무기',
        icon: '1452000',
        type: GearTypeV3.bow,
        req: {},
        attributes: {},
        soulSlot: {
          soul: {
            name,
            skill: '테스트용 소울 스킬',
            option: { attackPowerRate: 3 },
          },
        },
      } satisfies GearDataV3;

      expect(migrate(data, 4).soulWeapon).toEqual({
        enchanted: true,
        soul: {
          name,
          option: { attackPowerRate: 3 },
          magnificent: true,
        },
      });
    },
  );

  it.each(['기운찬 카링의 소울', '테스트용 위대한 소울', ''])(
    'GearDataV3의 소울 이름이 위대한으로 시작하지 않는 경우 magnificent를 추가하지 않는다.',
    (name) => {
      const data = {
        id: 1452000,
        version: 3,
        name: '테스트용 무기',
        icon: '1452000',
        type: GearTypeV3.bow,
        req: {},
        attributes: {},
        soulSlot: {
          soul: {
            name,
            skill: '테스트용 소울 스킬',
            option: { str: 24 },
          },
        },
      } satisfies GearDataV3;

      expect(migrate(data, 4).soulWeapon).toEqual({
        enchanted: true,
        soul: {
          name,
          option: { str: 24 },
        },
      });
    },
  );

  it('GearDataV3의 소울 슬롯에 소울이 없는 경우 소울웨폰 상태만 마이그레이션한다.', () => {
    const data = {
      id: 1452000,
      version: 3,
      name: '테스트용 무기',
      icon: '1452000',
      type: GearTypeV3.bow,
      req: {},
      attributes: {},
      soulSlot: {},
    } satisfies GearDataV3;

    expect(migrate(data, 4).soulWeapon).toEqual({ enchanted: true });
  });

  describe('v4 성장 출처', () => {
    const base: GearDataV4 = {
      version: 4,
      id: 1000000,
      icon: '1000000',
      name: '모자',
      type: GearTypeV4.cap,
      req: { level: 120 },
      attributes: { canScroll: GearCapability.Can },
      scrollUpgradeableCount: 7,
    };
    it.each(Object.values(YggdrasilType))(
      '%s 일반·고급 주문서 이름을 복원한다.',
      (type) => {
        for (const advanced of [false, true]) {
          const old = new GearV4(structuredClone(base));
          const scroll = getYggdrasilScroll(old, type, advanced);
          old.applyScroll(scroll);
          old.applyGrowth({ [type]: 2 });
          old.attributes.growthExp = 37;
          const gear = new Gear(migrate(old.data, 5));
          expect(gear.data.growth).toEqual({
            levels: old.data.growth!.levels,
            scroll: scroll.name,
          });
          expect(gear.data.growthOption).toEqual({ [type]: 2 });
          expect(gear.attributes.growthLevel).toBe(2);
          expect(gear.attributes.growthExp).toBe(37);
          gear.resetUpgrade();
          expect(gear.data.growth).toBeUndefined();
        }
      },
    );
    it('장비 고유 성장은 출처 키를 생략하고 주문서 초기화 후에도 유지한다.', () => {
      const levels = { 1: { exp: 70 } };
      const gear = new Gear(
        migrate({ ...base, growth: { source: 'growth', levels } }),
      );
      expect(gear.data.growth).not.toHaveProperty('scroll');
      gear.resetUpgrade();
      expect(gear.data.growth).toEqual({ levels });
    });
    it('판별할 수 없는 성장 주문서는 기존 수치를 보존하고 주문서 초기화 시 제거한다.', () => {
      const step = { option: { str: [1, 3] as [number, number] } };
      const invalidLevels: Array<NonNullable<GearDataV4['growth']>['levels']> =
        [
          { 1: step },
          { 1: step, 2: step, 4: step },
          { 1: step, 2: step, 3: { option: { dex: [1, 3] } } },
          { 1: step, 2: step, 3: { option: { str: [2, 3] } } },
        ];
      for (const levels of invalidLevels) {
        const gear = new Gear(
          migrate({
            ...base,
            growthOption: { str: 2 },
            growth: { source: 'scroll', levels },
          }),
        );
        expect(gear.data.growth).toEqual({
          scroll: '알 수 없는 이그드라실 주문서',
          levels,
        });
        expect(gear.growthOption.str).toBe(2);
        gear.resetUpgrade();
        expect(gear.data.growth).toBeUndefined();
      }
    });
  });

  it('GearDataV4를 GearDataV4로 마이그레이션한다.', () => {
    const data = {
      id: 1452000,
      version: 4,
      name: '테스트용 무기',
      icon: '1452000',
      type: GearTypeV4.bow,
      req: {},
      attributes: {},
      soulWeapon: { enchanted: false },
    } satisfies GearDataV4;
    expect(migrate(data, 4)).toEqual(data);
  });
});
