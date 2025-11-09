const app = Vue.createApp({
    data() {
        return {
            name: 'Dennis',
            nameRules: [
                v => !!v || 'Name is required',
                v => (v && v.length >= 10) || 'Name is too short'
            ]
        }
    }
});

// vuetify
const vuetify = Vuetify.createVuetify();
app.use(vuetify);

app.mount('#app');