export interface User {
  username: string;
  password: string;
}

export interface UsersData {
  validUsers: {
    standard: User;
    problem: User;
  };
  invalidUsers: {
    locked: User;
    invalidCreds: User;
  };
}

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface CheckoutData {
  validCheckout: CheckoutInfo;
  invalidCheckout: CheckoutInfo;
}

export interface TestData {
  users: UsersData;
  checkout: CheckoutData;
}

export interface SummaryPrices {
  subtotal: number;
  tax: number;
  total: number;
}