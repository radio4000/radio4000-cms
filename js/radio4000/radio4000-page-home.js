class Radio4000PageHome extends HTMLElement {
	constructor() {
		super()
	}
	connectedCallback() {
		/* this.render() */
	}

	render() {
		let $channel = document.createElement('channel-create')
		this.append($channel)
	}
}

customElements.define('radio4000-page-home', Radio4000PageHome)

export default Radio4000PageHome
