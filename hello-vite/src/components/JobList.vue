<template>
    <h1>Job List</h1>
    <ul>
        <li v-for="job of jobs">
            <button @click="selectedJob=job">{{ job.title }}</button>
        </li>
    </ul>
    
    <JobDetail :job="selectedJob" v-if="selectedJob"></JobDetail>
</template>
<script>
    import jobs from '../data/jobs.json';
import JobDetail from './JobDetail.vue';

    export default {
        components: {
            JobDetail,
        },
        data() {
            return {
                jobs,
                selectedJob: null
            }
        }
    }
</script>