<template>
    <h1 id="title">Counter</h1>
    <button @click="number++">{{number}}</button>
</template>

<script>
    export default {
        name: 'app-counter',
        data() {
            return {
                number: 1
            }
        }, 
        methods: {

        }
    }
</script>
<style>
    
</style>