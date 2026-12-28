// Number formats shared by the results screen
const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const whole = new Intl.NumberFormat('en-IE', { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat('en-IE', { maximumFractionDigits: 1 });

export const formatEuro = (value: number) => euro.format(value);
export const formatKwh = (value: number) => `${whole.format(value)} kWh`;
export const formatWhole = (value: number) => whole.format(value);
export const formatDecimal = (value: number) => decimal.format(value);

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
