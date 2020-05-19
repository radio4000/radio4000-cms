import {page} from '../router/index.js'
import {sitePathname} from './env.js'
import './radio4000-channel-router.js'
import './radio4000-channels.js'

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
			page.base(sitePathname)
		}

		page('/', () => {
			this.renderHomePage()
		})

		page('/account', () => {
			this.renderAccountPage()
		})

		page('/:channel', (context) => {
			const {channel} = context.params
			if (channel) {
				this.renderChannelPage(channel)
			}
		})
	}

	renderHomePage() {
		this.innerHTML = ``
		let $latestChannels = document.createElement('radio4000-channels')
		$latestChannels.setAttribute('model-name', 'channels')
		$latestChannels.setAttribute('limit', 10)
		this.append($latestChannels)
	}
	renderAccountPage() {
		this.innerHTML = ``
		let $authFlow = document.createElement('auth-flow')
		this.append($authFlow)
	}
	renderChannelPage(channelSlug) {
		this.innerHTML = ``
		let $channelRouter = document.createElement('radio4000-channel-router')
		$channelRouter.setAttribute('slug', channelSlug)
		this.append($channelRouter)
	}
}

customElements.define('radio4000-application-router', ApplicationRouter)

export default ApplicationRouter
