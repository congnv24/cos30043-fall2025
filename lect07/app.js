const app = Vue.createApp({
    data() {
        return {
            name: 'Phi'
        }
    }
});

// components
app.component('app-counter', {
    data() {
        return {
            number: 1
        }
    },
    template: `
        <h1 id="title">Counter</h1>
        <button @click="number++">{{number}}</button>
    `
});

app.mount('#app');