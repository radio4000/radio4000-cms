import ListModels from './list-models.js'

class ListChannels extends ListModels {

	constructor() {
		super()
		this.setAttribute('model-name', 'channels')
	}

	render() {
		const $component = this.shadowRoot.querySelector('.Component')

		if (this.model && this.model.length) {
			this.model.forEach(item => {
				let jobUrl
				const {
					id,
					title,
					slug
				} = item

				let $modelItem = document.createElement('list-item-channel')
				title && $modelItem.setAttribute('title', title)
				title && $modelItem.setAttribute('slug', slug)
				id && $modelItem.setAttribute('channel-id', id)
				console.log('render channels, $component, list-item-channel', $component, $modelItem)
				$component.append($modelItem)
			})
		}
	}
}

export default ListChannels
