const template = document.createElement('template')

template.innerHTML = `
	<style>
		:host {
			--padding: 0.5rem;
			--color-link: blue;
		}
		:host([hidden]) { display: none }
		:host {
			display: flex;
		}
		.Component {
		}
		nav {
			display: flex;
			flex-wrap: wrap;
		}
		nav-item {
			display: flex;
		}
		nav-item a {
			padding: var(--padding);
			color: var(--color-link);
		}
	</style>
	<nav></nav>
`

class NavMain extends HTMLElement {
	nav = [
		{
			title: 'Latest Channels',
			href: '/'
		},
		{
			title: 'Account',
			href: '/account'
		}
	]

	constructor() {
		super()
		this.attachShadow({
			mode: 'open'
		})
		this.shadowRoot.appendChild(template.content.cloneNode(true))
	}

	connectedCallback() {
		this.baseUrl = this.getAttribute('base-url')
		this.render()
	}

	render() {
		const $component = this.shadowRoot.querySelector('nav')

		const buildHref = (itemHref) => {
			return this.baseUrl + itemHref
		}

		this.nav.forEach(navItem => {
			let $navItem = document.createElement('nav-item')
			let $link = document.createElement('a')
			$link.innerText = navItem.title
			$link.href = buildHref(navItem.href)

			$navItem.append($link)
			$component.append($navItem)
		})
	}
}

export default NavMain
