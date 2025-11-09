const app = Vue.createApp({
    data() {
        return {
            cities: ['Hanoi', 'HCMC', 'DN']
        }
    }
});

// directives
app.directive('highlight', {
    created(el, binding, vnode) {
        el.style.backgroundColor = binding.value;
    }
});

// components
const HomePage = {
    template: `<h1>Home page</h1>`
};
const AboutPage = {
    template: `<h1>About page</h1>`
};
const HelloPage = {
    template: `<h1>Hello {{$route.params.city}}</h1>`
};
// router
const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes: [
        {path: '/', component: HomePage},
        {path: '/about', component: AboutPage},
        {path: '/hello/:city', component: HelloPage}
    ]
});
app.use(router);

app.mount('#app');