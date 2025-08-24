import Redis from 'ioredis';

const redis = new Redis();

export const cacheSet = async (key: string, value: any) => {
  try {
    await redis.set(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error setting cache:', error);
  }
};

export const cacheGet = async (key: string) => {
  try {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting cache:', error);
    return null;
  }
};