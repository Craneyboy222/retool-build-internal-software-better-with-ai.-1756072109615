import { Analytics } from '../models/analytics';

export const trackEvent = async (projectId: number, data: any) => {
  try {
    await Analytics.create({ projectId, data, generatedAt: new Date() });
  } catch (error) {
    console.error('Error tracking event:', error);
  }
};

export const getAnalytics = async (projectId: number) => {
  try {
    return await Analytics.findAll({ where: { projectId } });
  } catch (error) {
    console.error('Error retrieving analytics:', error);
    throw new Error('Could not fetch analytics');
  }
};