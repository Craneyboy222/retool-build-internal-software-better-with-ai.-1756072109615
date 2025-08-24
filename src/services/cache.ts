import Redis from 'ioredis';

const redis = new Redis();

export const getCache = async (key: string) => {
  return await redis.get(key);
};

export const setCache = async (key: string, value: any, expiration: number = 3600) => {
  await redis.set(key, JSON.stringify(value), 'EX', expiration);
};

export const deleteCache = async (key: string) => {
  await redis.del(key);
};
