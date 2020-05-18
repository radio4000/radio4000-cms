import {
	onModels
} from '../firebase/api/index.js'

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

class ListModels extends HTMLElement {
	model = []

	constructor() {
		super()
		this.attachShadow({
			mode: 'open'
		})
		this.shadowRoot.appendChild(template.content.cloneNode(true))
	}

	connectedCallback() {
		this.model = this.getAttribute('model') || ''

		if (window.firebase) {
			this.handleDatabaseReady({
				detail: window.firebase
			})
		}

		const $firebaseApp = document.querySelector('firebase-app')
		if ($firebaseApp) {
			$firebaseApp.addEventListener('firebaseReady', this.handleDatabaseReady, false)
		}
	}

	handleDatabaseReady = async ({detail}) => {
		this.firebase = detail
		let latestModels
		try {
			latestModels = await onModels(this.firebase, this.model)
		} catch (error) {
			console.log('Error getting model', error)
		}
		this.model = latestModels
		this.render()
	}

	render() {
		const $component = this.shadowRoot.querySelector('.Component')

		if (this.model.length) {
			this.model.forEach(item => {
				let jobUrl
				const {
					id,
					title
				} = item

				let $modelItem = document.createElement('list-item')

				title && $modelItem.setAttribute('title', title)
				id && $modelItem.setAttribute('model-id', id)
				$component.append($modelItem)
			})
		}
	}
}

export default ListModels
