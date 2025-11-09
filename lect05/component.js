const app = Vue.createApp({
    // data
    
});

// define components
app.component('app_counter', {
    props: ['initial', 'color'],
    data() {
        return {
            number: this.initial ?? 1
        }
    }, 
    template: `
        <button 
            :style="'background:'+color" 
            @click="number++">
            {{number}}
        </button>
    `
    // methods
    // computed
});

app.mount('#app');