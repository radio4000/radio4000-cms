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
		$firebaseDatabase.hidden = true

		const $applicationRouter = document.createElement('radio4000-application-router')

		const $navMain = document.createElement('nav-main')
		const $player = document.createElement('radio4000-player')
		$player.channelSlug = 'ko002'

		this.append($firebaseDatabase)
		this.append($navMain)
		this.append($applicationRouter)
		this.append($player)
	}
}

export default Radio4000Cms
