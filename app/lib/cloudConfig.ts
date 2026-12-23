
export const CONFIG = {
  targetUtilisation: 0.70,
  minimumInstances: 1,
  scaleUpDelay: 1,
  hoursPerMonth: 720,
  daysPerMonth: 30,

  rates: {
    small: {
      price: 4,
      capacity: 100
    },
    medium: {
      price: 8,
      capacity: 200
    },
    large: {
      price: 16,
      capacity: 400
    },
    paas: {
      price: 6,
      capacity: 150
    },
    saas: 150,
    reservedDiscount: 0.40,
    onPremiseCost: 240000,
    onPremiseMonths: 36,
    onPremiseMaintenance: 3000,
    storage: 2,
    dataTransfer: 5
  }
};
