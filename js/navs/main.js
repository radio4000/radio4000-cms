import { page } from '../router/index.js'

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
		return ['base-url']
	}

	attributeChangedCallback(name, oldValue, newValue) {
		if (name === 'base-url') {
			this.baseUrl = newValue
		}
		this[name] = newValue
	}

	connectedCallback() {
		this.baseUrl = this.getAttribute('base-url')
		this.render()
	}

	render() {
		const $component = this
		$component.innerHTML = ''

		const buildHref = (itemHref) => {
			return this.baseUrl + itemHref
		}

		this.nav.forEach(navItem => {
			let $navItem = document.createElement('nav-item')
			let $link = document.createElement('a')
			$link.innerText = navItem.title

			$link.href = navItem.href
			if (typeof page === 'function') {
				$link.onclick = event => {
					event.preventDefault()
					page(navItem.href)
				}
			}

			$navItem.append($link)
			$component.append($navItem)
		})
	}
}

export default NavMain
