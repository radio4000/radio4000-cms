import '../firebase/with-auth.js'
import '../firebase/with-database.js'

class Radio4000PageHome extends HTMLElement {
	constructor() {
		super()
	}
	connectedCallback() {
		this.render()
	}

	render() {
		let $withDatabase = document.createElement('with-database')
		let $withAuth = document.createElement('with-auth')
		this.append($withDatabase)
		this.append($withAuth)
	}
}

customElements.define('radio4000-page-home', Radio4000PageHome)

export default Radio4000PageHome
