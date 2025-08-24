import Queue from 'bull';

const jobQueue = new Queue('jobQueue');

export const addJobToQueue = async (jobData: any) => {
  try {
    await jobQueue.add(jobData);
  } catch (error) {
    console.error('Error adding job to queue:', error);
  }
};

jobQueue.process(async (job) => {
  try {
    console.log('Processing job:', job.data);
    // Job processing logic here
  } catch (error) {
    console.error('Error processing job:', error);
  }
});