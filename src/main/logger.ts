const IS_DEV = process.env.NODE_ENV === 'development';

export const logger = {
  info: IS_DEV ? console.info.bind(console) : () => {},
  warn: IS_DEV ? console.warn.bind(console) : () => {},
  error: IS_DEV ? console.error.bind(console) : () => {},
};
