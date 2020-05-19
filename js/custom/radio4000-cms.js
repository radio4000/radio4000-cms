import {buildFirebaseDatabase} from './firebase.js'
import { siteUrl, sitePathname } from './env.js'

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
		$navMain.setAttribute('site-url', siteUrl)
		$navMain.setAttribute('site-pathname', sitePathname)

		const $player = document.createElement('radio4000-player')
		$player.channelSlug = 'ko002'

		this.append($firebaseDatabase)
		this.append($navMain)
		this.append($applicationRouter)
		this.append($player)
	}
}

export default Radio4000Cms
