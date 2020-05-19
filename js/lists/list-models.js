import {
	onModels
} from '../firebase/api/index.js'

class ListModels extends HTMLElement {
	static get observedAttributes() {
		return ['model-name']
	}

	attributeChangedCallback(name, oldValue, newValue) {
		if (name === 'model-name') {
			this.modelName = newValue
		} else {
			this[name] = newValue
		}
	}

	connectedCallback() {
		this.modelName = this.getAttribute('model-name') || ''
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
			$firebaseApp.addEventListener('firebaseReady', this.handleDatabaseReady)
		}
	}

	disconnectedCallback = () => {
		const $firebaseApp = document.querySelector('firebase-app')
		if ($firebaseApp) {
			$firebaseApp.removeEventListener('firebaseReady', this.handleDatabaseReady)
		}
	}

	handleDatabaseReady = async ({detail}) => {
		this.firebase = detail
		let latestModels
		try {
			latestModels = await onModels(this.firebase, this.modelName)
		} catch (error) {
			console.log('Error getting model', error)
		}

		if (this.limit && typeof this.limit === 'number') {
			this.model = latestModels.slice(0, this.limit)
		} else {
			this.model = latestModels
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
