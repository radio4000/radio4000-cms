import {page} from '../router/index.js'
import {siteUrl} from './env.js'

class ApplicationRouter extends HTMLElement {
	constructor() {
		super()
	}
	connectedCallback() {
		this.defineRoutes()
		this.renderSite()
		page(window.location.pathname)
	}

	defineRoutes = () => {
		page('*', (data, next) => {
			next()
		})

		page('/', () => {
			this.renderHomePage()
		})

		page('/account', () => {
			this.renderAccountPage()
		})
	}

	renderInitial = () => this.renderSite()

	renderSite() {
		const $navMain = document.createElement('nav-main')
		const $player = document.createElement('radio4000-player')
		$player.channelSlug = 'ko002'
		const $routeContainer = document.createElement('route-container')

		this.append($navMain)
		this.append($player)
		this.append($routeContainer)
	}
	renderHomePage() {
		const $latestChannels = document.createElement('list-channels')
		$latestChannels.setAttribute('limit', 10)
		this.querySelector('route-container').innerHTML = ``
		this.querySelector('route-container').appendChild($latestChannels)
	}
	renderAccountPage() {
		const $authFlow = document.createElement('auth-flow')
		this.querySelector('route-container').innerHTML = ``
		this.querySelector('route-container').appendChild($authFlow)
	}
}

export default ApplicationRouter
