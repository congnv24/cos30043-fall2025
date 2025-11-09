const app = Vue.createApp({});

// components
app.component('app-counter', {
    props: ['initial'],
    data() {
        return {
            count: this.initial ?? 1
        }
    },
    template: `
        <button @click="count++">{{count}}</button>
    `
});

const HomePage = {
    template: `<h1>HomePage</h1>`
};
const AboutPage = {
    template: `<h1>AboutPage</h1>`
};

// router
const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes: [
        {path: '/', component: HomePage},
        {path: '/about', component: AboutPage},
    ]
});
app.use(router);

app.mount('#app');