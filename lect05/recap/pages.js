const app = Vue.createApp({
    data() {
        return {
            page: 'home'
        }
    },
    mounted() {
        // resolve path -> page
    }
});

// define components
const HomePage = {
    // data
    template: `<h1>Home page</h1>`
};
const AboutPage = {
    // data
    template: `<h1>About page</h1>`
};
const ContactPage = {
    // data
    template: `<h1>Contact page</h1>`
};

// router
const router = VueRouter.createRouter({
  history: VueRouter.createWebHashHistory(),
  routes: [
    {path: '/', component: HomePage},
    {path: '/about', component: AboutPage},
    {path: '/contact', component: ContactPage},
  ]
});
app.use(router);

app.mount('#app');