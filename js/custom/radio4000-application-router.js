import {page} from '../router/index.js'
import {siteUrl} from './env.js'

class ApplicationRouter extends HTMLElement {
	constructor() {
		super()
	}
	connectedCallback() {
		this.defineRoutes()
		page(window.location.pathname)
	}

	defineRoutes = () => {
		page('/', () => {
			this.renderHomePage()
		})

		page('/account', () => {
			this.renderAccountPage()
		})
	}

	renderHomePage() {
		let $latestChannels = document.createElement('list-models')
		$latestChannels.setAttribute('model-name', 'channels')
		$latestChannels.setAttribute('limit', 10)
		this.innerHTML = ``
		this.appendChild($latestChannels)
	}
	renderAccountPage() {
		let $authFlow = document.createElement('auth-flow')
		this.innerHTML = ``
		this.appendChild($authFlow)
	}
}

export default ApplicationRouter
