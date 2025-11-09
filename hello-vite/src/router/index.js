import {createRouter, createWebHashHistory} from "vue-router";
import HomeView from "../views/HomeView.vue";
import AboutView from "../views/AboutView.vue";
import JobDetail from "../components/JobDetail.vue";

const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        {path: '/', component: HomeView},
        {path: '/about', component: AboutView},
        {path: '/job/:id', component: JobDetail}
    ]
});

export default router;