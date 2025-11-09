const app = Vue.createApp({
    components: {
        paginate: VuejsPaginateNext
    },
    data() {
        return {
            message: 'Loading...',
            posts: [],
            currentPage: 1,
            perPage: 5,
            search: ''
        }
    },
    async mounted() {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts')
            const data = await response.json();
            this.posts = data;
            this.message = '';
        } catch(error) {
            this.message = error;
        }
    },
    computed: {
        filteredPosts() {
            return this.posts.filter(item => 
                item.title.toLowerCase().match(this.search.toLowerCase()));
        },
        getItems() {
            const start = Number(this.perPage) * (this.currentPage-1);
            const end = start + Number(this.perPage);
            alert(this.perPage + ": "+this.currentPage + ": " + start + ": " + end);
            
            return this.filteredPosts.slice(start, end);
        },
        pageCount() {
            return Math.ceil(this.filteredPosts.length / this.perPage);
        }
    },
});

app.mount('#app');