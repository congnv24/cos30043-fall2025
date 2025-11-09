<template>
    <h1>HomeView</h1>
    <JobList></JobList>
</template>

<script>
import JobList from '../components/JobList.vue';

    export default {
        components: {
            JobList
        },
        name: "HomeView"
    }
</script>