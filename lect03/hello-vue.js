// create vue app
const app = Vue.createApp({
    data() {
        return {
            name: 'Chi',
            image: 'https://cafefcdn.com/203337114487263232/2025/5/27/photo-1-15701318129601055612935-17482570567201613350350-1748310092482-17483100925931342364075.jpg',

            // images: [
            //     'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrrCD1xl-hpUxqReVTvKu5fzrJG_8KhwJhCQ&s',
            //     'https://hips.hearstapps.com/hmg-prod/images/dog-puppy-on-garden-royalty-free-image-1586966191.jpg?crop=0.752xw:1.00xh;0.175xw,0&resize=1200:*'
            // ],

            images: [
                // {text: 'cat', value: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrrCD1xl-hpUxqReVTvKu5fzrJG_8KhwJhCQ&s'},
                // {text: 'dog', value: 'https://hips.hearstapps.com/hmg-prod/images/dog-puppy-on-garden-royalty-free-image-1586966191.jpg?crop=0.752xw:1.00xh;0.175xw,0&resize=1200:*'}
            ],
            text: '',
            value: ''
        }
    },
    methods: {
        handleAdd() {
            this.images.push({
                text: this.text, 
                value: this.value
            });
        }
    },
    computed: {
        nonDuplicatedImages() {
            const uniqueArray = this.images.filter((obj, index, self) =>
                index === self.findIndex((o) => o.text === obj.text)
            );
            return uniqueArray;
        }
    }
});
// mount to template div
app.mount('#app');