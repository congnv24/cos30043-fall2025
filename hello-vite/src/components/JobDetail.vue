<template>
    <h2>Job Details</h2>
    <p>{{ job.title }}</p>
</template>

<script>
    export default {
        props: ['job']
    }
</script>