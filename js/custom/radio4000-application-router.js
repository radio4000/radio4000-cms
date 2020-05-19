import {page} from '../router/index.js'
import {sitePathname} from './env.js'

class ApplicationRouter extends HTMLElement {
	constructor() {
		super()
	}
	connectedCallback() {
		this.defineRoutes()
		/* transition to current route when loaded */
		page(window.location.pathname)
	}

	defineRoutes = () => {
		/* if we have a router installed, and path-name */
		if (typeof page === 'function' && sitePathname) {
			page.base(this.sitePathname)
		}

		page('/', () => {
			this.renderHomePage()
		})

		page('/account', () => {
			this.renderAccountPage()
		})
	}

	renderHomePage() {
		let $latestChannels = document.createElement('list-channels')
		$latestChannels.setAttribute('model-name', 'channels')
		$latestChannels.setAttribute('limit', 10)
		this.innerHTML = ``
		this.append($latestChannels)
	}
	renderAccountPage() {
		let $authFlow = document.createElement('auth-flow')
		this.innerHTML = ``
		this.append($authFlow)
	}
}

customElements.define('radio4000-application-router', ApplicationRouter)

export default ApplicationRouter
