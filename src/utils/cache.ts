import NodeCache from 'node-cache';
import { Logger } from './logger';

const cache = new NodeCache({ stdTTL: 3600 });

export const setCache = (key: string, value: any) => {
  try {
    cache.set(key, value);
  } catch (error) {
    Logger.error('Error setting cache:', error);
  }
};

export const getCache = (key: string) => {
  try {
    return cache.get(key);
  } catch (error) {
    Logger.error('Error getting cache:', error);
    return null;
  }
};

export const delCache = (key: string) => {
  try {
    cache.del(key);
  } catch (error) {
    Logger.error('Error deleting cache:', error);
  }
};