const template = document.createElement('template')

template.innerHTML = `
	<style>
		:host([hidden]) { display: none }
		:host {
			display: flex;
		}
		.Component {
		}
	</style>
	<div class="Component"></div>
`

class ListItemChannel extends HTMLElement {
	constructor() {
		super()
		this.attachShadow({
			mode: 'open'
		})
		this.shadowRoot.appendChild(template.content.cloneNode(true))
	}

	connectedCallback() {
		this.channelId = this.getAttribute('channel-id') || ''
		this.title = this.getAttribute('title') || ''
		this.slug = this.getAttribute('slug') || ''
		this.render()
	}

	render() {
		const $component = this.shadowRoot.querySelector('.Component')

		let $modelItem = document.createElement('p')
		$modelItem.innerText = this.title

		let $button = document.createElement('button')
		$button.innerText = 'play'
		$button.onclick = () => {
			console.log('clickity', this.channelId)
			const $r4p = document.querySelector('radio4000-player')
			$r4p.channelId = this.channelId
		}
		$modelItem.append($button)

		$component.append($modelItem)
	}
}

export default ListItemChannel
