export enum MenuItem {
  RED = "RED",
  GREEN = "GREEN",
  BLUE = "BLUE",
  YELLOW = "YELLOW",
  PINK = "PINK",
  PURPLE = "PURPLE",
  ORANGE = "ORANGE",
}

export const MENU_PRICES: Record<MenuItem, number> = {
  [MenuItem.RED]: 50,
  [MenuItem.GREEN]: 40,
  [MenuItem.BLUE]: 30,
  [MenuItem.YELLOW]: 50,
  [MenuItem.PINK]: 80,
  [MenuItem.PURPLE]: 90,
  [MenuItem.ORANGE]: 120,
};

export const DOUBLE_DISCOUNT_ITEMS = new Set([
  MenuItem.ORANGE,
  MenuItem.PINK,
  MenuItem.GREEN,
]);

export const MEMBER_DISCOUNT_RATE = 0.1;
export const DOUBLE_ORDER_DISCOUNT_RATE = 0.05;