export enum PaymentPeriod {
  Hourly = 1,    // Por Hora
  Daily = 2,     // Diario
  Weekly = 3,    // Semanal
  BiWeekly = 4,  // Quincenal
  Monthly = 5    // Mensual
}

export const PaymentPeriodLabels: Record<PaymentPeriod, string> = {
  [PaymentPeriod.Hourly]: 'Por Hora',
  [PaymentPeriod.Daily]: 'Diario',
  [PaymentPeriod.Weekly]: 'Semanal',
  [PaymentPeriod.BiWeekly]: 'Quincenal',
  [PaymentPeriod.Monthly]: 'Mensual'
};

export const PaymentPeriodOptions = Object.entries(PaymentPeriodLabels).map(([value, label]) => ({
  label,
  value: parseInt(value)
}));
