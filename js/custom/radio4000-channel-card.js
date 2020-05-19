class Radio4000ChannelCard extends HTMLElement {
	connectedCallback() {
		this.channelId = this.getAttribute('channel-id') || ''
		this.title = this.getAttribute('title') || ''
		this.slug = this.getAttribute('slug') || ''
		this.render()
	}

	render() {
		const $component = this

		let $modelItem = document.createElement('p')

		let $link = document.createElement('a')
		$link.href = `/${this.slug}`
		$link.innerText = this.title

		let $button = document.createElement('button')
		$button.innerText = 'play'
		$button.onclick = () => {
			console.log('clickity', this.channelId)
			const $r4p = document.querySelector('radio4000-player')
			$r4p.channelId = this.channelId
		}
		$modelItem.append($link)
		$modelItem.append($button)

		$component.append($modelItem)
	}
}

customElements.define('radio4000-channel-card', Radio4000ChannelCard)

export default Radio4000ChannelCard
