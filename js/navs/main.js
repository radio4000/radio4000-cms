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
		return ['site-url', 'site-pathname']
	}

	attributeChangedCallback(name, oldValue, newValue) {
		this[camelCase(name)] = newValue
	}

	connectedCallback() {
		this.siteUrl = this.getAttribute('site-url')
		this.sitePathname = this.getAttribute('site-pathname')
		this.render()
	}

	buildHref = (itemHref) => {
		return [
			this.siteUrl,
			this.sitePathname,
			itemHref
		].filter(item => item).join('')
	}

	buildPageHref = (itemHref) => {
		return [
			this.sitePathname,
			itemHref
		].filter(item => item).join('')
	}

	render() {
		const $component = this
		$component.innerHTML = ''

		this.nav.forEach(navItem => {
			let $navItem = document.createElement('nav-item')
			let $link = document.createElement('a')
			$link.innerText = navItem.title

			$link.href = this.buildHref(navItem.href)

			/* if we have a router installed */
			if (typeof page === 'function') {
				$link.onclick = event => {
					/* page needs the exact url as defined for our routes */
					page(this.buildPageHref(navItem.href))
					event.preventDefault()
				}
			}

			$navItem.append($link)
			$component.append($navItem)
		})
	}
}

export default NavMain
