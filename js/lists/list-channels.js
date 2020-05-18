import ListModels from './list-models.js'

class ListChannels extends ListModels {

	/* constructor() {
		 super()
		 this.setattribute('model-name', 'channels')
		 }

		 render() {
		 const $component = this.shadowroot.queryselector('.component')
		 const shadow = this.shadowroot

		 if (this.model && this.model.length) {
		 this.model.foreach(item => {
		 let joburl
		 const {
		 id,
		 title,
		 slug
		 } = item

		 let $modelitem = document.createelement('list-item-channel')
		 title && $modelitem.setattribute('title', title)
		 title && $modelitem.setattribute('slug', slug)
		 id && $modelitem.setattribute('channel-id', id)

		 $component.appendchild($modelitem)
		 })
		 }
		 } */
}

export default ListChannels
