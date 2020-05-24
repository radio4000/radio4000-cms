import { page, buildLink } from './router.js'
import '../firebase/auth-status.js'

class Radio4000NavMain extends HTMLElement {
	nav = [
		{
			title: 'Home',
			href: '/'
		},
		{
			title: 'Account',
			href: '/account',
			showAuth: true
		},
		{
			title: 'Channels',
			href: '/channels'
		},
		{
			title: 'New channel',
			href: '/new'
		}
	]

	connectedCallback() {
		this.sitePathname = this.getAttribute('site-pathname')
		this.render()
	}

	render() {
		const $component = this
		$component.innerHTML = ''

		this.nav.forEach(navItem => {
			let $navItem = document.createElement('nav-item')
			let $link = buildLink(navItem)

			if (navItem.showAuth) {
				let $authStatus = document.createElement('auth-status')
				$authStatus.setAttribute('quiet', true)
				$authStatus.setAttribute('visual', true)
				$link.append($authStatus)
			}

			$navItem.append($link)
			$component.append($navItem)
		})
	}
}

customElements.define('radio4000-nav-main', Radio4000NavMain)

export default Radio4000NavMain
