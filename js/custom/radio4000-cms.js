import {buildFirebaseDatabase} from './firebase.js'

class Radio4000Cms extends HTMLElement {
	constructor() {
		super()
	}
	connectedCallback() {
		this.render()
	}

	render() {
		const $firebaseDatabase = buildFirebaseDatabase()
		const $applicationRouter = document.createElement('radio4000-application-router')
		this.append($firebaseDatabase)
		this.append($applicationRouter)
	}
}

export default Radio4000Cms
