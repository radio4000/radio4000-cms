import { page } from '../router/index.js'
import { camelCase } from '../utils/index.js'

class NavMain extends HTMLElement {
	nav = [
		{
			title: 'Home',
			href: '/'
		},
		{
			title: 'Account',
			href: '/account'
		}
	]

	static get observedAttributes() {
		return ['site-pathname']
	}

	attributeChangedCallback(name, oldValue, newValue) {
		this[camelCase(name)] = newValue
	}

	connectedCallback() {
		this.sitePathname = this.getAttribute('site-pathname')

		/* if we have a router installed, and path-name */
		if (typeof page === 'function' && this.sitePathname) {
			page.base(this.sitePathname)
		}
		this.render()
	}

	render() {
		const $component = this
		$component.innerHTML = ''

		this.nav.forEach(navItem => {
			let $navItem = document.createElement('nav-item')
			let $link = document.createElement('a')
			$link.innerText = navItem.title

			$link.href = navItem.href
			if (typeof page === 'function') {
				$link.onclick = event => {
					page(navItem.href)
					event.preventDefault()
				}
			}

			$navItem.append($link)
			$component.append($navItem)
		})
	}
}

export default NavMain
