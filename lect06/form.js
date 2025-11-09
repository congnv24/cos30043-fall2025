const app = Vue.createApp({
    data() {
        return {
            name: 'Dennis',
            age: 20,
            errors: {}
        }
    },
    methods: {
        handleSubmit(event) {
            this.errors = {};

            // validate form data
            if (!this.name.trim()) {
                this.errors.name = 'Name is missing';
            }

            if (this.name.length < 6) {
                this.errors.name = 'Name is at least 6 characters';
            }

            if (!this.age) {
                this.errors.age = 'age is missing';
            }

            // if any error -> prevent redirecting
            if (Object.keys(this.errors).length > 0) {
                event.preventDefault();
            }
        }
    }
});
app.mount('#app');