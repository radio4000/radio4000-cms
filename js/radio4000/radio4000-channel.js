import ListModel from '../lists/list-model.js'

class Radio4000Channel extends ListModel {
	beforeConnectedCallback = () => {
		this.setAttribute('model-type', 'channels')
	}
	render() {
		if (!this.model) return

		const $component = this
		const {
			title,
			slug
		} = this.model

		let $channelCard = document.createElement('radio4000-channel-card')
		title && $channelCard.setAttribute('title', title)
		title && $channelCard.setAttribute('slug', slug)

		$component.append($channelCard)
	}
}

customElements.define('radio4000-channel', Radio4000Channel)

export default Radio4000Channel
