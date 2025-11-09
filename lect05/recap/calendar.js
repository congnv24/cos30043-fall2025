const app = Vue.createApp({
    data() {
        return {
            view: 'month'
        }
    },

    methods: {
        setView(view) {
            this.view = view;
        }
    }
});

app.mount('#app');