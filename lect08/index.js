const app = Vue.createApp({});

app.component('app-readjson', {
    data() {
        return {
            message: 'Loading...',
            posts: [
                // {title: 'post 1', body: 'content 1'},
                // {title: 'post 2', body: 'content 2'},
            ]
        }
    },
    template: `
        <strong>{{message}}</strong>
        <ul>
            <li v-for="post of posts">
                <h1>{{post.title}}</h1>
                <p>{{post.body}}</p>
            </li>
        </ul>
    `,
    mounted() {
        // $.getJSON(
        //     'https://jsonplaceholder.typicode.com/posts', 
        //     (data) => {
        //         // 
        //         this.posts = data;
        //         this.message = '';
        //     } 
        // ).fail(
        //     (err) => {
        //         this.message = 'Failed to load posts.'
        //     }
        // );

        fetch('/lect08/posts.json')
        .then((response) => {
            // convert response json body -> js data
            return response.json();
        }).then((data) => {
            this.posts = data;
            this.message = '';
        }).catch(err => {
            this.message = 'Failed to load posts.';
        });
    }
});

app.component('app-create', {
    data(){
        return {
            message: '',
            title: '',
            body: ''
        }
    },
    template: `
        {{message}}
        <form @submit="handleSubmit">
            <div>
                <label for="title">Title</label>
                <input type="text" v-model="title" id="title">
            </div>
            <div>
                <label for="body">Body</label>
                <textarea v-model="body" id="body"></textarea>
            </div>
            <button>Submit</button>
        </form>
    `,
    methods: {
        handleSubmit(event) {
            event.preventDefault(); // stop redirect to action url

            fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST', // default: GET,
                data: JSON.stringify({
                    title: this.title,
                    body: this.body,
                    userId: 1
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(response => {
                return response.json();
            }).then(data => {
                this.message = "Created post successfully"
            }). catch(error => {
                this.message = "Failed to create";
            })
        }
    }
});

app.component('app-delete', {
    data(){
        return {
            message: '',
            title: '',
            body: ''
        }
    },
    template: `
        {{message}}
        <form @submit="handleSubmit">
            <div>
                <label for="title">Title</label>
                <input type="text" v-model="title" id="title">
            </div>
            <div>
                <label for="body">Body</label>
                <textarea v-model="body" id="body"></textarea>
            </div>
            <button>Submit</button>
        </form>
    `,
    mounted() {
        fetch('https://jsonplaceholder.typicode.com/posts/1')
        .then(response => response.json())
        .then(data => {
            this.title = data.title;
            this.body = data.body;
        })
        .catch(err => {
            this.message = '404 post not found';
        });
    },
    methods: {
        handleSubmit(event) {
            event.preventDefault(); // stop redirect to action url

            fetch('https://jsonplaceholder.typicode.com/posts/1', {
                method: 'PUT', // default: GET,
                data: JSON.stringify({
                    title: this.title,
                    body: this.body,
                    userId: 1
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(response => {
                return response.json();
            }).then(data => {
                this.message = "Updated post successfully"
            }). catch(error => {
                this.message = "Failed to update";
            })
        }
    }
});

app.component('app-delete', {
    data(){
        return {
            message: '',
        }
    },
    template: `
        {{message}}
        <form @submit="handleSubmit">
            <div>
                <label for="id">ID</label>
                <input type="text" v-model="id" id="id">
            </div>
            <button>Submit</button>
        </form>
    `,
    methods: {
        handleSubmit(event) {
            event.preventDefault(); // stop redirect to action url

            fetch('https://jsonplaceholder.typicode.com/posts/'+ this.id, {
                method: 'DELETE', // default: GET,
            })
            .then(response => {
                return response.json();
            }).then(data => {
                this.message = "Deleted post successfully"
            }).catch(error => {
                this.message = "Failed to delete";
            })
        }
    }
});

app.mount('#app');