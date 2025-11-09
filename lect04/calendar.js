const app = Vue.createApp({
    data() {
        return {
            view: 'week',
            background: 'background: lavender'
        }
    },
    methods: {
        changeView(newView) {
            this.view = newView;
        },
        changeBackground() {
            this.background = 'background: red'
        }
    }
});
app.mount('#app');