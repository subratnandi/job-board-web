import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Helper functions for localStorage
const getJobsFromStorage = () => {
  try {
    const jobs = localStorage.getItem('jobs');
    if (jobs) {
      return JSON.parse(jobs);
    }
  } catch (error) {
    console.error('Error loading jobs from localStorage:', error);
  }
  return null;
};

const saveJobsToStorage = (jobs) => {
  try {
    localStorage.setItem('jobs', JSON.stringify(jobs));
  } catch (error) {
    console.error('Error saving jobs to localStorage:', error);
  }
};

// Initial data
const initialJobsData = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'Tech Corp',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$90,000 - $120,000',
    description: 'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building user interfaces and implementing design systems.',
    requirements: ['React', 'JavaScript', 'HTML/CSS', '3+ years experience'],
    postedDate: '2023-12-01',
    applicationLink: '#'
  },
  {
    id: 2,
    title: 'Backend Engineer',
    company: 'Data Systems',
    location: 'Remote',
    type: 'Full-time',
    salary: '$100,000 - $130,000',
    description: 'Join our backend team to build scalable systems and APIs for our growing platform.',
    requirements: ['Node.js', 'Python', 'SQL', 'AWS'],
    postedDate: '2023-12-05',
    applicationLink: '#'
  },
  {
    id: 3,
    title: 'UX Designer',
    company: 'Creative Labs',
    location: 'San Francisco, CA',
    type: 'Contract',
    salary: '$70,000 - $90,000',
    description: 'Design beautiful user experiences for our products and work closely with the development team.',
    requirements: ['Figma', 'UI/UX Design', 'User Research'],
    postedDate: '2023-12-10',
    applicationLink: '#'
  }
];

// Load initial data from localStorage or use default
const storedJobs = getJobsFromStorage();
const initialJobs = storedJobs || initialJobsData;

// Save initial data to localStorage if not present
if (!storedJobs) {
  saveJobsToStorage(initialJobsData);
}

// Async thunks
export const fetchJobs = createAsyncThunk('jobs/fetchJobs', async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const jobs = getJobsFromStorage() || initialJobsData;
  return jobs;
});

export const fetchJobById = createAsyncThunk('jobs/fetchJobById', async (jobId) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const jobs = getJobsFromStorage() || initialJobsData;
  const job = jobs.find(j => j.id === parseInt(jobId));
  if (!job) throw new Error('Job not found');
  return job;
});

export const addNewJob = createAsyncThunk('jobs/addNewJob', async (jobData, { getState }) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const jobs = getJobsFromStorage() || initialJobsData;
  const newId = jobs.length > 0 ? Math.max(...jobs.map(j => j.id)) + 1 : 1;
  
  const newJob = {
    id: newId,
    ...jobData,
    postedDate: new Date().toISOString().split('T')[0],
    applicationLink: '#'
  };
  
  const updatedJobs = [...jobs, newJob];
  saveJobsToStorage(updatedJobs);
  
  return newJob;
});

const jobsSlice = createSlice({
  name: 'jobs',
  initialState: {
    items: initialJobs,
    currentJob: null,
    loading: false,
    error: null,
    totalCount: initialJobs.length
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch jobs
      .addCase(fetchJobs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.totalCount = action.payload.length;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Fetch job by ID
      .addCase(fetchJobById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchJobById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentJob = action.payload;
      })
      .addCase(fetchJobById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Add new job
      .addCase(addNewJob.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addNewJob.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
        state.totalCount += 1;
        saveJobsToStorage(state.items);
      })
      .addCase(addNewJob.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default jobsSlice.reducer;