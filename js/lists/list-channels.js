import ListModels from './list-models.js'

class ListChannels extends ListModels {
	'model-name' = 'channels'

	render() {
		let $component = this

		if (this.model && this.model.length) {
			this.model.forEach(item => {
				let joburl
				const {
					id,
					title,
					slug
				} = item

				let $modelItem = document.createElement('list-item-channel')
				title && $modelItem.setAttribute('title', title)
				slug && $modelItem.setAttribute('slug', slug)
				id && $modelItem.setAttribute('channel-id', id)

				$component.append($modelItem)
			})
		}
	}
}

export default ListChannels
