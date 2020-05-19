import { page, buildHref } from './router.js'

class Radio4000NavMain extends HTMLElement {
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

	connectedCallback() {
		this.sitePathname = this.getAttribute('site-pathname')
		this.render()
	}

	render() {
		const $component = this
		$component.innerHTML = ''

		this.nav.forEach(navItem => {
			let $navItem = document.createElement('nav-item')
			let $link = document.createElement('a')
			$link.innerText = navItem.title

			const href = buildHref(navItem.href)
			$link.href = href
			if (typeof page === 'function') {
				$link.onclick = event => {
					page(href)
					event.preventDefault()
				}
			}

			$navItem.append($link)
			$component.append($navItem)
		})
	}
}

customElements.define('radio4000-nav-main', Radio4000NavMain)

export default Radio4000NavMain
