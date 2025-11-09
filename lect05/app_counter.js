const AppCounter = {
    props: ['initial', 'color'],
    data() {
        return {
            number: this.initial
        }
    }, 
    template: `
        <button 
            :style="'background:'+color" 
            @click="number++">
            {{number}}
        </button>
    `
    // methods
    // computed
}