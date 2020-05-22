import {camelCase} from '../utils/index.js'

import {
	onModels
} from '../firebase/api/index.js'

class ListModels extends HTMLElement {
	static get observedAttributes() {
		return ['model-type']
	}

	attributeChangedCallback(name, oldValue, newValue) {
		this[camelCase(name)] = newValue
	}

	beforeConnectedCallback = () => {}
	connectedCallback() {
		this.beforeConnectedCallback()
		this.modelType = this.getAttribute('model-type') || ''

		let limit = this.getAttribute('limit')
		let limitNumber
		try {
			limitNumber = Number(limit)
		} catch(error) {
			limitNumber = null
		}

		if (limitNumber && typeof limitNumber === 'number') {
			this.limit = limitNumber
		}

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

	disconnectedCallback() {
		const $firebaseApp = document.querySelector('firebase-app')
		if ($firebaseApp) {
			$firebaseApp.removeEventListener('firebaseReady', this.handleDatabaseReady, false)
		}
	}

	handleDatabaseReady = async ({detail}) => {
		this.firebase = detail
		let model
		try {
			model = await onModels(this.firebase, this.modelType)
		} catch (error) {
			console.log('Error getting model', error)
		}

		if (this.limit && typeof this.limit === 'number') {
			this.model = model && model.slice(0, this.limit)
		} else {
			this.model = model
		}

		this.render()
	}

	render() {
		const $component = this

		if (this.model.length) {
			this.model.forEach(item => {
				let jobUrl
				const {
					title
				} = item

				let $modelItem = document.createElement('list-item')

				title && $modelItem.setAttribute('title', title)
				$component.append($modelItem)
			})
		}
	}
}

export default ListModels
