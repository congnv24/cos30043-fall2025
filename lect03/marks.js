const app = Vue.createApp({
    data() {
        return {
            filterName: '',
            filterSubject: '',
            allMarks: [
				{sName:'Amy', subject:'Math', mark:'90'},
				{sName:'Amy', subject:'English', mark:'80'},
				{sName:'Bill', subject:'Math', mark:'70'},
				{sName:'Bill', subject:'English', mark:'95'}
            ]
        }
    },
    computed: {
        filteredMarks() {
            return this.allMarks.filter(item => 
                item.sName.toLowerCase().match(this.filterName.toLowerCase()) && 
                item.subject.toLowerCase().match(this.filterSubject.toLowerCase())
            )
        }
    }
});

app.mount('#app');